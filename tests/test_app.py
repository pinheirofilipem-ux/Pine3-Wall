"""The panel as an app on a phone (PWA): the install page, its manifest and icons."""

import json
import struct
from pathlib import Path

from aiohttp import web
from aiohttp.test_utils import make_mocked_request

from custom_components.pine3_wall import APP_DIR, AppView
from custom_components.pine3_wall.const import APP_FILES_URL, APP_URL, PANEL_URL_PATH


def _png_size(path: Path) -> tuple[int, int]:
    data = path.read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", path
    return struct.unpack(">II", data[16:24])


def test_manifest():
    m = json.loads((APP_DIR / "manifest.json").read_text())
    assert m["start_url"].startswith(f"/{PANEL_URL_PATH}?kiosk")
    assert m["scope"] == "/" and m["display"] == "standalone" and m["id"] == APP_URL
    for icon in m["icons"]:
        assert icon["src"].startswith(f"{APP_FILES_URL}/")
        w, h = _png_size(APP_DIR / icon["src"].removeprefix(f"{APP_FILES_URL}/"))
        assert icon["sizes"] == f"{w}x{h}"
    assert any(i["purpose"] == "maskable" for i in m["icons"])
    assert _png_size(APP_DIR / "apple-touch-icon.png") == (180, 180)


def test_install_page():
    html = (APP_DIR / "index.html").read_text()
    # every file the page and the manifest point to is in app/
    for name in ("manifest.json", "apple-touch-icon.png", "icon-192.png"):
        assert f"{APP_FILES_URL}/{name}" in html and (APP_DIR / name).is_file()
    assert 'crossorigin="use-credentials"' in html  # the manifest also loads behind a login proxy
    assert f'"/{PANEL_URL_PATH}?kiosk"' in html


async def test_view_serves_the_page():
    """The page needs no login (it holds no data); the panel it opens does."""
    assert AppView.requires_auth is False and AppView.url == APP_URL
    resp = await AppView().get(make_mocked_request("GET", APP_URL))
    assert isinstance(resp, web.FileResponse)
    assert Path(resp._path) == APP_DIR / "index.html"
    assert resp.headers["Cache-Control"] == "no-cache"


async def test_routes(hass, hass_client_no_auth):
    """The page and its files are both reachable on Home Assistant's server, without a login."""
    from unittest.mock import AsyncMock, patch

    from homeassistant.setup import async_setup_component
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    from custom_components.pine3_wall import async_setup_entry
    from custom_components.pine3_wall.const import DOMAIN

    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    with patch("homeassistant.components.panel_custom.async_register_panel", new=AsyncMock()), \
         patch.object(hass.config_entries, "async_forward_entry_setups", new=AsyncMock()):
        assert await async_setup_entry(hass, entry)
    client = await hass_client_no_auth()
    for path in (APP_URL, f"{APP_FILES_URL}/manifest.json", f"{APP_FILES_URL}/apple-touch-icon.png", f"{APP_FILES_URL}/icon-512.png"):
        assert (await client.get(path)).status == 200, path
