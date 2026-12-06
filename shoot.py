#!/usr/bin/env python3
"""Render this entry's screenshots from its own code in headless Chrome.

Serves game/ on 127.0.0.1, loads each ?shot= state from shots.json, saves a
1280x720 JPEG per shot into screenshots/. Nothing is edited or composited:
the files are exactly what the browser painted.
"""
import json
import subprocess
import sys
import time
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
REPO = HERE
GAME = REPO / "game"
OUT = REPO / "screenshots"
CHROME = (
    Path.home()
    / ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
)
PORT = 8123


def main() -> int:
    shots = json.loads((REPO / "shots.json").read_text())
    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"],
        cwd=GAME,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(1.5)
    try:
        OUT.mkdir(parents=True, exist_ok=True)
        for shot in shots:
            name, query = shot["name"], shot["query"]
            tmp = Path(f"/tmp/marrow-bay-{name}.png")
            cmd = [
                str(CHROME),
                "--headless",
                "--no-sandbox",
                "--enable-unsafe-swiftshader",
                "--window-size=1280,720",
                "--hide-scrollbars",
                "--virtual-time-budget=6000",
                f"--screenshot={tmp}",
                f"http://127.0.0.1:{PORT}/index.html{query}",
            ]
            print(f"shooting {name} {query}", flush=True)
            run = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
            console = [ln for ln in run.stderr.splitlines() if "CONSOLE" in ln]
            if console:
                print("  console:", console[:5])
            if not tmp.exists():
                print(f"  FAILED: no image for {name}")
                print("  stderr tail:", run.stderr[-1500:])
                return 1
            img = Image.open(tmp).convert("RGB")
            if img.size != (1280, 720):
                print(f"  WARNING: size {img.size}, expected 1280x720")
            jpg = OUT / name
            quality = 88
            while True:
                img.save(jpg, "JPEG", quality=quality)
                if jpg.stat().st_size <= 256 * 1024 or quality <= 40:
                    break
                quality -= 8
            print(f"  {name}: {jpg.stat().st_size} bytes, quality {quality}")
    finally:
        server.terminate()
    print("done")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
