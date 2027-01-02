"""Room cleaning: which robot vacuum can clean each room, and in which mode (vacuum, vacuum and mop together, or vacuum first and then mop).

The rooms come from the areas mapped in Home Assistant's own vacuum settings when there are any (HA 2026.3+), else
from the names of the rooms in the robot's maps (Roborock: roborock.get_maps), matched with the area's name or aliases.
The tablets and the web panel only show the result (`clean` in each room) and call pine3_wall.clean_room, which sets
the mode first and only then starts, so a robot never washes a room that was meant to be only vacuumed.
"""

from __future__ import annotations

from datetime import datetime
import logging
import re
from typing import Any

from homeassistant.core import CALLBACK_TYPE, Context, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_call_later

from .const import DOMAIN, EVENT_UPDATED
from .discovery import _fold

_LOGGER = logging.getLogger(__name__)

VACUUM = "vacuum"
VAC_AND_MOP = "vac_and_mop"
VAC_THEN_MOP = "vac_then_mop"
MODES = (VACUUM, VAC_AND_MOP, VAC_THEN_MOP)

RETRY = 60  # seconds: the robot isn't ready yet (Home Assistant is starting, the robot is offline...)
REFRESH = 600  # seconds: rooms renamed or added in the robot's app
SMALL_WORDS = {"de", "do", "da", "dos", "das", "o", "a", "the", "of"}
# settings that aren't a level: the robot decides, or uses what its app has for each room
AUTOMATIC = {"custom", "customized", "custom_water_flow", "smart_mode", "vac_followed_by_mop"}
WET_LEVELS = ("standard", "medium", "moderate", "mild", "low")  # a middle water flow, in the words of each model


def _words(name: str) -> tuple[str, ...]:
    """'Quarto do Pedro' and 'quarto pedro' are the same room."""
    words = re.findall(r"\w+", _fold(name))
    return tuple(w for w in words if w not in SMALL_WORDS) or tuple(words)


class Cleaner:
    """The rooms each robot vacuum can clean."""

    def __init__(self, hass: HomeAssistant, settings: dict[str, Any]) -> None:
        self.hass = hass
        self.settings = settings
        self.maps: dict[str, list[dict[str, Any]]] = {}  # vacuum -> [{flag, name, rooms: {segment: name}}]
        self._wet: dict[str, str] = {}  # vacuum -> the water flow last used, to put it back
        self._timer: CALLBACK_TYPE | None = None
        self._stopped = False

    # ---------------------------------------------------------------- the robots and their maps

    def _vacuums(self) -> list[er.RegistryEntry]:
        entries = er.async_get(self.hass).entities.values()
        return sorted((e for e in entries if e.entity_id.startswith("vacuum.") and not e.disabled_by), key=lambda e: e.entity_id)

    async def async_refresh(self, _now: datetime | None = None) -> None:
        """Read the maps now and again later (sooner while a robot hasn't answered)."""
        self._cancel()
        robots = [e.entity_id for e in self._vacuums() if e.platform == "roborock"]
        if not robots or self._stopped:
            return
        maps, missing = {}, False
        for vacuum in robots:
            if found := await self._read_maps(vacuum):
                maps[vacuum] = found
            else:
                missing = True
                if vacuum in self.maps:
                    maps[vacuum] = self.maps[vacuum]  # offline for a moment: keep what we know
        if self._stopped:
            return
        if maps != self.maps:
            self.maps = maps
            self.hass.bus.async_fire(EVENT_UPDATED)
        self._cancel()  # another refresh may have finished meanwhile
        self._timer = async_call_later(self.hass, RETRY if missing else REFRESH, self.async_refresh)

    async def _read_maps(self, vacuum: str) -> list[dict[str, Any]]:
        if not self.hass.services.has_service("roborock", "get_maps"):
            return []
        try:
            res = await self.hass.services.async_call("roborock", "get_maps", {"entity_id": vacuum}, blocking=True, return_response=True)
            found = ((res or {}).get(vacuum) or {}).get("maps") or []
            return [
                {"flag": m.get("flag"), "name": m.get("name") or "", "rooms": {int(k): str(v) for k, v in (m.get("rooms") or {}).items()}}
                for m in found
            ]
        except Exception as err:  # noqa: BLE001 - another integration's answer: try again later
            _LOGGER.debug("roborock.get_maps failed for %s: %s", vacuum, err)
            return []

    def _cancel(self) -> None:
        if self._timer:
            self._timer()
            self._timer = None

    @callback
    def async_stop(self) -> None:
        self._stopped = True
        self._cancel()

    # ---------------------------------------------------------------- rooms

    def _mapped(self, vacuum: str) -> dict[str, list[str]]:
        """The areas chosen for the robot's segments in Home Assistant (the vacuum's settings)."""
        entry = er.async_get(self.hass).async_get(vacuum)
        return ((entry.options.get("vacuum") or {}).get("area_mapping") or {}) if entry else {}

    def _current_map(self, vacuum: str) -> dict[str, Any] | None:
        """The map (floor) the robot is on; None when that isn't known."""
        maps = self.maps.get(vacuum) or []
        if len(maps) == 1:
            return maps[0]
        for select in self._selects(vacuum):
            state = self.hass.states.get(select.entity_id)
            if state and (hit := next((m for m in maps if m["name"] and m["name"] == state.state), None)):
                return hit
        return None

    def segments(self, vacuum: str, area_id: str) -> list[tuple[Any, int]]:
        """The room's segments in the robot's maps: (map flag, segment)."""
        maps = self.maps.get(vacuum) or []
        if mapped := self._mapped(vacuum).get(area_id):
            known = {(str(m["flag"]), seg): m["flag"] for m in maps for seg in m["rooms"]}
            out = []
            for sid in mapped:
                flag, _, seg = str(sid).partition("_")
                if seg.isdigit() and (flag, int(seg)) in known:
                    out.append((known[(flag, int(seg))], int(seg)))
            return out
        area = ar.async_get(self.hass).async_get_area(area_id)
        if not area:
            return []
        want = {_words(n) for n in (area.name, *(a for a in area.aliases if isinstance(a, str)))}
        return [(m["flag"], seg) for m in maps for seg, name in m["rooms"].items() if _words(name) in want]

    def _by_area(self, vacuum: str, area_id: str) -> bool:
        """Home Assistant itself can clean this area (vacuum.clean_area): any brand with its areas mapped."""
        return bool(self._mapped(vacuum).get(area_id)) and self.hass.services.has_service("vacuum", "clean_area")

    def vacuum_for(self, area_id: str) -> str | None:
        """The robot for a room: the one that is on that floor, if more than one knows it."""
        known = []
        for entry in self._vacuums():
            segs = self.segments(entry.entity_id, area_id)
            if not segs and not self._by_area(entry.entity_id, area_id):
                continue
            now = self._current_map(entry.entity_id)
            known.append((bool(now and segs and now["flag"] not in [f for f, _ in segs]), entry.entity_id))
        return min(known)[1] if known else None

    def annotate(self, home: dict[str, Any]) -> None:
        """Adds `clean` ({entity, modes}) to the rooms a robot can clean."""
        for room in home["rooms"]:
            if vacuum := self.vacuum_for(room["id"]):
                room["clean"] = {"entity": vacuum, "modes": self.modes(vacuum)}

    # ---------------------------------------------------------------- modes

    def _selects(self, vacuum: str) -> list[er.RegistryEntry]:
        ents = er.async_get(self.hass)
        entry = ents.async_get(vacuum)
        if not entry or not entry.device_id:
            return []
        return [e for e in er.async_entries_for_device(ents, entry.device_id) if e.entity_id.startswith("select.")]

    def _select(self, vacuum: str, *keys: str) -> tuple[str, list[str]] | None:
        """One of the robot's selects by its translation key (or entity id): (entity, options)."""
        for e in self._selects(vacuum):
            if e.translation_key in keys or any(e.entity_id.endswith(f"_{k}") for k in keys):
                state = self.hass.states.get(e.entity_id)
                options = (state.attributes.get("options") if state else None) or (e.capabilities or {}).get("options") or []
                return e.entity_id, list(options)
        return None

    def _mode_select(self, vacuum: str) -> str | None:
        found = self._select(vacuum, "cleaning_mode")
        return found[0] if found and {VACUUM, VAC_AND_MOP} <= set(found[1]) else None

    def _water_select(self, vacuum: str) -> tuple[str, list[str]] | None:
        """The water flow, when the robot can also turn it off (vacuum only)."""
        found = self._select(vacuum, "mop_intensity", "water_flow")
        return found if found and "off" in found[1] and self._wet_levels(found[1]) else None

    @staticmethod
    def _wet_levels(options: list[str]) -> list[str]:
        return [o for o in options if o != "off" and o not in AUTOMATIC]

    def modes(self, vacuum: str) -> list[str]:
        if not self._mode_select(vacuum) and not self._water_select(vacuum):
            return [VACUUM]
        return list(MODES) if self._has_then_mop(vacuum) or self._roborock(vacuum) else [VACUUM, VAC_AND_MOP]

    def _has_then_mop(self, vacuum: str) -> bool:
        """Home Assistant's own cleaning mode offers "vacuum, then mop" (python-roborock 7.43+) and keeps the order right by itself."""
        found = self._select(vacuum, "cleaning_mode")
        return bool(found and VAC_THEN_MOP in found[1])

    def _roborock(self, vacuum: str) -> Any:
        """What the Roborock integration holds for a robot that can vacuum first and mop after (None: it can't, or not known).

        Until then no entity says it, so this looks inside the integration; if that ever changes shape, the mode isn't offered.
        """
        ents = er.async_get(self.hass)
        entry = ents.async_get(vacuum)
        config = self.hass.config_entries.async_get_entry(entry.config_entry_id) if entry and entry.config_entry_id else None
        device = dr.async_get(self.hass).async_get(entry.device_id) if entry and entry.device_id else None
        if not config or config.domain != "roborock" or not device:
            return None
        try:
            for c in config.runtime_data.v1:
                if ("roborock", c.duid) in device.identifiers:
                    return c.properties_api if c.properties_api.device_features.is_clean_then_mop_mode_supported is True else None
        except (AttributeError, TypeError):
            pass
        return None

    async def _set_order(self, vacuum: str, api: Any, then_mop: bool, context: Context | None) -> None:
        """Vacuum everything first and mop after, or both together: the command of the Roborock app, with the settings in use.

        The robot keeps the order until it is told otherwise, so it is also sent to go back.
        """
        await api.status.refresh()
        status, features = api.status, api.device_features
        params = {"fan_power": int(status.fan_power), "water_box_mode": int(status.water_box_mode), "type": int(then_mop)}
        if features.is_clean_route_setting_supported and status.mop_mode is not None:
            params["mop_mode"] = int(status.mop_mode)
        if then_mop and getattr(features, "is_ctm_with_repeat_supported", False):
            params["repeat"] = 1
        data = {"entity_id": vacuum, "command": "app_set_clean_sequence_type", "params": params}
        await self.hass.services.async_call("vacuum", "send_command", data, blocking=True, context=context)

    async def _set_mode(self, vacuum: str, mode: str, context: Context | None) -> None:
        if self._has_then_mop(vacuum):
            return await self._set_motors(vacuum, mode, context)
        await self._set_motors(vacuum, VAC_AND_MOP if mode == VAC_THEN_MOP else mode, context)
        if not (api := self._roborock(vacuum)):
            return
        try:
            await self._set_order(vacuum, api, mode == VAC_THEN_MOP, context)
        except Exception as err:  # the library's own errors too
            if mode == VAC_THEN_MOP:
                raise HomeAssistantError(self._say("O robô não aceitou aspirar e depois lavar", "The robot didn't accept vacuum then mop")) from err
            _LOGGER.warning("Could not put the cleaning order of %s back to normal: %s", vacuum, err)

    async def _set_motors(self, vacuum: str, mode: str, context: Context | None) -> None:
        """The suction, the water and the route of a mode."""
        async def choose(entity: str, option: str) -> None:
            state = self.hass.states.get(entity)
            if not state or state.state != option:
                await self.hass.services.async_call("select", "select_option", {"entity_id": entity, "option": option}, blocking=True, context=context)

        def fan() -> str | None:
            state = self.hass.states.get(vacuum)
            return state.attributes.get("fan_speed") if state else None

        async def set_fan(speed: str) -> None:
            state = self.hass.states.get(vacuum)
            if speed != fan() and state and speed in (state.attributes.get("fan_speed_list") or []):
                await self.hass.services.async_call("vacuum", "set_fan_speed", {"entity_id": vacuum, "fan_speed": speed}, blocking=True, context=context)

        found = self._select(vacuum, "mop_intensity", "water_flow")
        water, levels = (found[0], self._wet_levels(found[1])) if found else (None, [])
        flow = self.hass.states.get(water) if water else None
        if flow and flow.state in levels:
            self._wet[vacuum] = flow.state
        wet = self._wet.get(vacuum)
        suction = fan()

        if select := self._mode_select(vacuum):
            state = self.hass.states.get(select)
            if state and state.state == mode:
                return
            await choose(select, mode)
            # the robot goes back to its default suction and water flow with each change of mode: put the ones in use back
            if suction and suction != "off" and suction not in AUTOMATIC:
                await set_fan(suction)
            if mode != VACUUM and water and wet in levels:
                await choose(water, wet)
            return

        if not self._water_select(vacuum):
            return  # it only vacuums
        assert water
        if mode == VACUUM:
            await choose(water, "off")
        else:
            await choose(water, wet if wet in levels else next((w for w in WET_LEVELS if w in levels), levels[0]))
        if route := self._select(vacuum, "mop_mode"):
            now = self.hass.states.get(route[0])
            if now and now.state in AUTOMATIC and "standard" in route[1]:
                await choose(route[0], "standard")
        if suction == "off" or suction in AUTOMATIC:  # mop only, or left to the robot
            await set_fan("balanced")

    # ---------------------------------------------------------------- cleaning

    def _say(self, pt: str, en: str) -> str:
        return en if self.settings.get("language") == "en" else pt

    async def async_clean(self, area_ids: str | list[str], mode: str = VACUUM, vacuum: str | None = None, context: Context | None = None) -> None:
        """Clean one or more rooms, in one go. The errors are shown on the panel, in its language.

        Every room is checked before anything starts, so a robot never cleans only some of the rooms asked for.
        """
        jobs: dict[str, tuple[list[str], list[int]]] = {}  # robot -> (areas, segments of its map)
        for area_id in dict.fromkeys([area_ids] if isinstance(area_ids, str) else area_ids):
            robot, segs = self._check(area_id, mode, vacuum)
            areas, found = jobs.setdefault(robot, ([], []))
            if areas and bool(found) != bool(segs):  # can't be one job: known only by Home Assistant or only by the map
                raise ServiceValidationError(self._say("O robô não consegue limpar estas divisões juntas", "The robot can't clean these rooms together"))
            areas.append(area_id)
            found.extend(x for x in segs if x not in found)
        for robot, (areas, segs) in jobs.items():
            await self._set_mode(robot, mode, context)
            if segs:
                # what the Roborock integration itself sends to clean rooms of the current map
                data = {"entity_id": robot, "command": "app_segment_clean", "params": [{"segments": segs}]}
                await self.hass.services.async_call("vacuum", "send_command", data, blocking=True, context=context)
            else:
                await self.hass.services.async_call("vacuum", "clean_area", {"entity_id": robot, "cleaning_area_id": areas}, blocking=True, context=context)

    def _check(self, area_id: str, mode: str, vacuum: str | None) -> tuple[str, list[int]]:
        """The robot for a room and the room's segments on the map it is on (none: Home Assistant cleans it by area)."""
        area = ar.async_get(self.hass).async_get_area(area_id)
        name = area.name if area else area_id
        vacuum = vacuum or self.vacuum_for(area_id)
        segs = self.segments(vacuum, area_id) if vacuum else []
        if not vacuum or not (segs or self._by_area(vacuum, area_id)):
            raise ServiceValidationError(self._say(f"O robô não conhece esta divisão: {name}", f"The robot doesn't know this room: {name}"))
        state = self.hass.states.get(vacuum)
        if not state or state.state in ("unavailable", "unknown"):
            raise HomeAssistantError(self._say("O robô não está disponível", "The robot is not available"))
        modes = self.modes(vacuum)
        if mode == VAC_THEN_MOP and mode not in modes and VAC_AND_MOP in modes:
            raise ServiceValidationError(self._say("Este robô não consegue aspirar e depois lavar", "This robot can't vacuum and then mop"))
        if mode not in modes:
            raise ServiceValidationError(self._say("Este robô não lava", "This robot can't mop"))
        if segs and (now := self._current_map(vacuum)):
            segs = [(f, s) for f, s in segs if f == now["flag"]]
            if not segs:
                raise ServiceValidationError(self._say(f"O robô está noutro piso: {name}", f"The robot is on another floor: {name}"))
        return vacuum, [s for _, s in segs]


def cleaner(hass: HomeAssistant) -> Cleaner:
    return hass.data[DOMAIN]["cleaner"]
