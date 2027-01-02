"""Cleaning a room with the robot vacuum, in the chosen mode."""

from types import SimpleNamespace

import pytest
from homeassistant.core import HomeAssistant, SupportsResponse
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.pine3_wall.cleaning import Cleaner
from custom_components.pine3_wall.services import async_setup_services
from custom_components.pine3_wall.websocket import _model, async_setup_api, async_unload_api

VAC = "vacuum.robot"
MAPS = [
    {"flag": 0, "name": "Piso 0", "rooms": {16: "sala", 17: "Cozinha"}},
    {"flag": 1, "name": "Piso 1", "rooms": {16: "Quarto Pedro", 18: "Office"}},
]


class Robot:
    """A fake Roborock: its services change the states, and `calls` keeps their order."""

    def __init__(self, hass: HomeAssistant, new: bool = True, mop: bool = True) -> None:
        self.hass, self.calls, self.maps, self.refuse = hass, [], MAPS, False
        entry = MockConfigEntry(domain="roborock")
        entry.add_to_hass(hass)
        self.entry = entry
        areas, self.ents = ar.async_get(hass), er.async_get(hass)
        self.areas = {n: areas.async_create(n).id for n in ("Sala", "Cozinha", "Quarto do Pedro", "Escritório", "Garagem")}
        areas.async_update(self.areas["Escritório"], aliases={"office"})
        device = dr.async_get(hass).async_get_or_create(config_entry_id=entry.entry_id, identifiers={("roborock", "r")}, name="Robot")

        def entity(domain: str, name: str, state: str, attrs: dict, key: str | None = None) -> None:
            self.ents.async_get_or_create(domain, "roborock", name, suggested_object_id=name, device_id=device.id, config_entry=entry, translation_key=key)
            hass.states.async_set(f"{domain}.{name}", state, attrs)

        entity("vacuum", "robot", "docked", {"fan_speed": "turbo", "fan_speed_list": ["off", "balanced", "turbo", "custom"]})
        entity("select", "robot_mapa", "Piso 0", {"options": ["Piso 0", "Piso 1"]}, "selected_map")
        if mop:
            entity("select", "robot_agua", "intense", {"options": ["off", "mild", "standard", "intense", "custom"]}, "mop_intensity")
            if new:
                entity("select", "robot_modo", "vac_and_mop", {"options": ["vacuum", "vac_and_mop", "mop", "custom"]}, "cleaning_mode")

        async def get_maps(call):
            return {VAC: {"maps": self.maps}}

        async def select(call):
            self.calls.append((call.data["entity_id"], call.data["option"]))
            self._set(call.data["entity_id"], call.data["option"])
            if call.data["entity_id"] == "select.robot_modo":  # the real one goes back to its defaults
                self._set("select.robot_agua", "off" if call.data["option"] == "vacuum" else "standard")
                self._set(VAC, "docked", fan_speed="balanced")

        async def fan(call):
            self.calls.append(("fan", call.data["fan_speed"]))
            self._set(VAC, "docked", fan_speed=call.data["fan_speed"])

        async def command(call):
            command, params = call.data["command"], call.data["params"]
            if command == "app_segment_clean":
                params = params[0]["segments"]
            elif self.refuse:
                raise HomeAssistantError("no")
            self.calls.append((command, params))

        hass.services.async_register("roborock", "get_maps", get_maps, supports_response=SupportsResponse.ONLY)
        hass.services.async_register("select", "select_option", select)
        hass.services.async_register("vacuum", "set_fan_speed", fan)
        hass.services.async_register("vacuum", "send_command", command)

    def _set(self, entity: str, state: str, **attrs) -> None:
        self.hass.states.async_set(entity, state, {**self.hass.states.get(entity).attributes, **attrs})


async def _cleaner(hass: HomeAssistant, **settings) -> Cleaner:
    c = Cleaner(hass, {"language": "pt", **settings})
    await c.async_refresh()
    c._cancel()
    return c


async def test_rooms_by_name_and_alias(hass: HomeAssistant) -> None:
    r = Robot(hass)
    c = await _cleaner(hass)
    assert c.segments(VAC, r.areas["Sala"]) == [(0, 16)]
    assert c.segments(VAC, r.areas["Quarto do Pedro"]) == [(1, 16)]
    assert c.segments(VAC, r.areas["Escritório"]) == [(1, 18)]
    assert c.vacuum_for(r.areas["Garagem"]) is None


async def test_ha_area_mapping_wins(hass: HomeAssistant) -> None:
    r = Robot(hass)
    r.ents.async_update_entity_options(VAC, "vacuum", {"area_mapping": {r.areas["Garagem"]: ["0_17"]}})
    c = await _cleaner(hass)
    assert c.segments(VAC, r.areas["Garagem"]) == [(0, 17)]
    assert c.segments(VAC, r.areas["Sala"]) == [(0, 16)]  # not mapped: still by name


async def test_mode_is_set_before_starting(hass: HomeAssistant) -> None:
    r = Robot(hass)
    c = await _cleaner(hass)
    await c.async_clean(r.areas["Sala"], "vacuum")
    assert r.calls == [("select.robot_modo", "vacuum"), ("fan", "turbo"), ("app_segment_clean", [16])]
    r.calls.clear()
    await c.async_clean(r.areas["Sala"], "vac_and_mop")  # back with the suction and the water flow in use before
    assert r.calls == [("select.robot_modo", "vac_and_mop"), ("fan", "turbo"), ("select.robot_agua", "intense"), ("app_segment_clean", [16])]
    r.calls.clear()
    await c.async_clean(r.areas["Cozinha"], "vac_and_mop")  # already in that mode
    assert r.calls == [("app_segment_clean", [17])]


async def test_older_integration_uses_the_water_flow(hass: HomeAssistant) -> None:
    r = Robot(hass, new=False)
    r._set(VAC, "docked", fan_speed="off")
    c = await _cleaner(hass)
    assert c.modes(VAC) == ["vacuum", "vac_and_mop"]
    await c.async_clean(r.areas["Sala"], "vacuum")
    assert r.calls == [("select.robot_agua", "off"), ("fan", "balanced"), ("app_segment_clean", [16])]
    r.calls.clear()
    await c.async_clean(r.areas["Sala"], "vac_and_mop")
    assert r.calls == [("select.robot_agua", "intense"), ("app_segment_clean", [16])]


async def test_does_not_start_if_the_mode_fails(hass: HomeAssistant) -> None:
    r = Robot(hass)

    async def fail(call):
        raise HomeAssistantError("no")

    hass.services.async_register("select", "select_option", fail)
    c = await _cleaner(hass)
    with pytest.raises(HomeAssistantError):
        await c.async_clean(r.areas["Sala"], "vacuum")
    assert r.calls == []


async def test_errors(hass: HomeAssistant) -> None:
    r = Robot(hass, mop=False)
    c = await _cleaner(hass)
    assert c.modes(VAC) == ["vacuum"]
    with pytest.raises(ServiceValidationError, match="não lava"):
        await c.async_clean(r.areas["Sala"], "vac_and_mop")
    with pytest.raises(ServiceValidationError, match="noutro piso"):
        await c.async_clean(r.areas["Quarto do Pedro"])
    with pytest.raises(ServiceValidationError, match="não conhece"):
        await c.async_clean(r.areas["Garagem"])
    r._set(VAC, "unavailable")
    with pytest.raises(HomeAssistantError, match="disponível"):
        await c.async_clean(r.areas["Sala"])
    assert r.calls == []


async def test_other_brands_through_clean_area(hass: HomeAssistant) -> None:
    r = Robot(hass)
    r.maps = []  # no Roborock maps: Home Assistant's own area cleaning
    r.ents.async_update_entity_options(VAC, "vacuum", {"area_mapping": {r.areas["Garagem"]: ["x"]}})
    c = await _cleaner(hass)
    assert c.vacuum_for(r.areas["Garagem"]) is None  # Home Assistant before 2026.3

    async def clean_area(call):
        r.calls.append(("clean_area", call.data["cleaning_area_id"]))

    hass.services.async_register("vacuum", "clean_area", clean_area)
    await c.async_clean(r.areas["Garagem"], "vac_and_mop")
    assert r.calls == [("clean_area", [r.areas["Garagem"]])]


async def test_model_and_service(hass: HomeAssistant) -> None:
    r = Robot(hass)
    for name in ("Sala", "Garagem"):
        e = r.ents.async_get_or_create("light", "test", name)
        r.ents.async_update_entity(e.entity_id, area_id=r.areas[name])
        hass.states.async_set(e.entity_id, "on")
    await async_setup_api(hass)
    await async_setup_services(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    rooms = {x["name"]: x for x in _model(hass)["rooms"]}
    assert rooms["Sala"]["clean"] == {"entity": VAC, "modes": ["vacuum", "vac_and_mop"]}
    assert "clean" not in rooms["Garagem"]
    await hass.services.async_call("pine3_wall", "clean_room", {"area_id": r.areas["Sala"]}, blocking=True)
    assert r.calls[-1] == ("app_segment_clean", [16])
    async_unload_api(hass)


async def test_several_rooms_in_one_cleaning(hass: HomeAssistant) -> None:
    r = Robot(hass)
    c = await _cleaner(hass)
    await c.async_clean([r.areas["Cozinha"], r.areas["Sala"], r.areas["Sala"]], "vac_and_mop")
    assert r.calls == [("app_segment_clean", [17, 16])]
    r.calls.clear()
    with pytest.raises(ServiceValidationError, match="noutro piso: Quarto do Pedro"):  # nothing starts
        await c.async_clean([r.areas["Sala"], r.areas["Quarto do Pedro"]], "vacuum")
    assert r.calls == []
    await async_setup_api(hass)
    await async_setup_services(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    await hass.services.async_call("pine3_wall", "clean_room", {"area_id": [r.areas["Sala"], r.areas["Cozinha"]], "mode": "vac_and_mop"}, blocking=True)
    assert r.calls == [("app_segment_clean", [16, 17])]
    async_unload_api(hass)


def _then_mop(r: Robot, supported: bool = True) -> None:
    """The robot as Home Assistant has it without that option: the function is only known inside the Roborock integration."""

    async def refresh() -> None:
        r.calls.append(("refresh",))

    status = SimpleNamespace(fan_power=104, water_box_mode=203, mop_mode=300, refresh=refresh)
    features = SimpleNamespace(is_clean_then_mop_mode_supported=supported, is_clean_route_setting_supported=True, is_ctm_with_repeat_supported=True)
    r.entry.runtime_data = SimpleNamespace(v1=[SimpleNamespace(duid="r", properties_api=SimpleNamespace(status=status, device_features=features))])


SETTINGS = {"fan_power": 104, "water_box_mode": 203, "mop_mode": 300}


async def test_vacuum_then_mop(hass: HomeAssistant) -> None:
    r = Robot(hass)
    _then_mop(r)
    c = await _cleaner(hass)
    assert c.modes(VAC) == ["vacuum", "vac_and_mop", "vac_then_mop"]
    await c.async_clean(r.areas["Sala"], "vac_then_mop")
    assert r.calls == [("refresh",), ("app_set_clean_sequence_type", {**SETTINGS, "type": 1, "repeat": 1}), ("app_segment_clean", [16])]
    r.calls.clear()
    await c.async_clean(r.areas["Sala"], "vac_and_mop")  # the robot keeps the order: it has to be undone
    assert r.calls == [("refresh",), ("app_set_clean_sequence_type", {**SETTINGS, "type": 0}), ("app_segment_clean", [16])]


async def test_vacuum_then_mop_from_home_assistant(hass: HomeAssistant) -> None:
    r = Robot(hass)
    r._set("select.robot_modo", "vac_and_mop", options=["vacuum", "vac_and_mop", "vac_then_mop", "mop"])
    _then_mop(r)
    c = await _cleaner(hass)
    await c.async_clean(r.areas["Sala"], "vac_then_mop")
    assert r.calls == [("select.robot_modo", "vac_then_mop"), ("fan", "turbo"), ("select.robot_agua", "intense"), ("app_segment_clean", [16])]


async def test_vacuum_then_mop_refused_or_unsupported(hass: HomeAssistant) -> None:
    r = Robot(hass)
    _then_mop(r, supported=False)
    c = await _cleaner(hass)
    assert c.modes(VAC) == ["vacuum", "vac_and_mop"]
    with pytest.raises(ServiceValidationError, match="depois lavar"):
        await c.async_clean(r.areas["Sala"], "vac_then_mop")
    _then_mop(r)
    r.refuse = True
    with pytest.raises(HomeAssistantError, match="não aceitou"):
        await c.async_clean(r.areas["Sala"], "vac_then_mop")
    assert ("app_segment_clean", [16]) not in r.calls
    await c.async_clean(r.areas["Sala"], "vac_and_mop")  # the usual modes still work
    assert r.calls[-1] == ("app_segment_clean", [16])
