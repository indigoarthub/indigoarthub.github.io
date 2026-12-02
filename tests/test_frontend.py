import os
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).parent.parent

def test_core_files_exist():
    assert (ROOT / "index.html").exists()
    assert (ROOT / "artisans.json").exists()
    assert (ROOT / "manifest.json").exists()
    assert (ROOT / "sw.js").exists()
    assert (ROOT / "js" / "gallery-loader.js").exists()
    assert (ROOT / "js" / "currency.js").exists()
    assert (ROOT / "js" / "admin-dashboard.js").exists()
    assert (ROOT / "pages" / "dashboard.html").exists()
    assert (ROOT / "pages" / "login.html").exists()

def test_manifest_json_valid():
    manifest_path = ROOT / "manifest.json"
    with open(manifest_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    assert "name" in data
    assert "start_url" in data

def test_artisans_json_valid():
    artisans_path = ROOT / "artisans.json"
    with open(artisans_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    assert isinstance(data, list) or isinstance(data, dict)
    assert len(data) > 0

def test_html_structure():
    pages = [
        ROOT / "index.html",
        ROOT / "pages" / "gallery.html",
        ROOT / "pages" / "dashboard.html",
        ROOT / "pages" / "login.html",
    ]
    for page in pages:
        assert page.exists(), f"Page {page} missing"
        content = page.read_text(encoding="utf-8")
        assert "<html" in content.lower()
        assert "<body" in content.lower()

def test_js_syntax():
    js_files = list((ROOT / "js").glob("*.js"))
    assert len(js_files) > 0
    for js in js_files:
        res = subprocess.run(["node", "--check", str(js)], capture_output=True, text=True)
        assert res.returncode == 0, f"JS syntax error in {js}: {res.stderr}"
