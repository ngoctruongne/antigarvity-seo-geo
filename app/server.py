#!/usr/bin/env python3
"""Local-only web server for Claude SEO & GEO Command Studio.

Binds strictly to 127.0.0.1 (never exposed to LAN/internet) and only executes
allowlisted scripts via scripts/runtime.py.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import webbrowser
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent.parent
APP_DIR = ROOT_DIR / "app"
RUNTIME_PY = ROOT_DIR / "scripts" / "runtime.py"

ALLOWED_SCRIPTS = {
    "page_checks.py",
    "transport_check.py",
    "sitemap_discovery.py",
    "parse_html.py",
    "content_quality.py",
    "agentic_check.py",
    "agent_ux_check.py",
    "schema_ecommerce_validate.py",
    "drift_baseline.py",
    "drift_compare.py",
    "drift_history.py",
    "google_auth.py",
    "backlinks_auth.py",
    "crawl_site.py",
}


def discover_audits() -> list[dict]:
    """List local *-audit directories and their primary report files."""
    audits = []
    for entry in sorted(ROOT_DIR.iterdir()):
        if entry.is_dir() and entry.name.endswith("-audit"):
            key_files = []
            for candidate in [
                "FULL-AUDIT-REPORT.md",
                "ACTION-PLAN.md",
                "GEO-ANALYSIS.md",
                "COMPARISON-PAGE.md",
                "audit-data.json",
                "comparison-schema.json",
            ]:
                if (entry / candidate).is_file():
                    key_files.append(candidate)
            for html_file in sorted(entry.glob("*.html")):
                key_files.append(html_file.name)
            audits.append({"dir": entry.name, "files": key_files})
    return audits


class StudioHandler(SimpleHTTPRequestHandler):
    """Serve app/index.html, *-audit files, and local allowlisted script execution."""

    def translate_path(self, path: str) -> str:
        parsed = urlparse(path).path.lstrip("/")
        if not parsed or parsed == "index.html":
            return str(APP_DIR / "index.html")
        parts = parsed.split("/", 1)
        if parts[0].endswith("-audit"):
            candidate = (ROOT_DIR / parsed).resolve()
            if str(candidate).startswith(str(ROOT_DIR.resolve())):
                return str(candidate)
        return str(APP_DIR / "nonexistent")

    def _send_json(self, payload: dict, status: int = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        if urlparse(self.path).path == "/api/status":
            self._send_json({"ok": True, "audits": discover_audits()})
            return
        super().do_GET()

    def do_POST(self) -> None:
        if urlparse(self.path).path != "/api/run":
            self._send_json({"error": "Not found"}, HTTPStatus.NOT_FOUND)
            return

        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 16384:
            self._send_json({"error": "Invalid request body"}, HTTPStatus.BAD_REQUEST)
            return

        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON"}, HTTPStatus.BAD_REQUEST)
            return

        script = body.get("script")
        args = body.get("args", [])
        if script not in ALLOWED_SCRIPTS or not isinstance(args, list):
            self._send_json({"error": "Script not allowlisted"}, HTTPStatus.FORBIDDEN)
            return

        safe_args = [str(a) for a in args[:10]]
        cmd = [sys.executable, str(RUNTIME_PY), "run", script, *safe_args]
        try:
            proc = subprocess.run(
                cmd,
                cwd=str(ROOT_DIR),
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=90,
            )
            self._send_json(
                {
                    "returncode": proc.returncode,
                    "stdout": proc.stdout,
                    "stderr": proc.stderr,
                }
            )
        except subprocess.TimeoutExpired:
            self._send_json({"error": "Command timed out (90s)"}, HTTPStatus.GATEWAY_TIMEOUT)

    def log_message(self, format: str, *args) -> None:
        # Keep terminal clean
        pass


def main() -> None:
    port = int(os.environ.get("CLAUDE_SEO_STUDIO_PORT", "8765"))
    server = ThreadingHTTPServer(("127.0.0.1", port), StudioHandler)
    url = f"http://127.0.0.1:{port}/"
    print(f"Claude SEO Command Studio running locally at {url}")
    print("Press Ctrl+C to stop.")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
        server.server_close()


if __name__ == "__main__":
    main()
