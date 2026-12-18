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
    "content_humanize.py",
    "keyword_discover.py",
    "preload_check.py",
    "portability_check.py",
    "validate_audit_data.py",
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


def _utf8_env() -> dict[str, str]:
    env = os.environ.copy()
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    return env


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
                "AGENTIC-READINESS.md",
                "CONTENT-AUDIT.md",
                "COMPARISON-PAGE.md",
                "audit-data.json",
                "comparison-schema.json",
            ]:
                if (entry / candidate).is_file():
                    key_files.append(candidate)
            for html_file in sorted(entry.glob("*.html")):
                key_files.append(html_file.name)
            crawl_rel = f"{entry.name}/raw/crawl-summary.json"
            has_crawl = (entry / "raw" / "crawl-summary.json").is_file()
            audits.append(
                {
                    "dir": entry.name,
                    "files": key_files,
                    "has_crawl": has_crawl,
                    "crawl_path": crawl_rel if has_crawl else None,
                }
            )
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
        route = urlparse(self.path).path
        if route == "/api/status":
            self._send_json({"ok": True, "audits": discover_audits()})
            return
        if route == "/api/doctor":
            try:
                proc = subprocess.run(
                    [sys.executable, str(RUNTIME_PY), "doctor", "--json"],
                    cwd=str(ROOT_DIR),
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    env=_utf8_env(),
                    timeout=30,
                )
                self._send_json(
                    {
                        "returncode": proc.returncode,
                        "stdout": proc.stdout,
                        "stderr": proc.stderr,
                    }
                )
            except Exception as exc:  # noqa: BLE001
                self._send_json({"error": str(exc)}, HTTPStatus.INTERNAL_SERVER_ERROR)
            return
        super().do_GET()

    def do_POST(self) -> None:
        route = urlparse(self.path).path
        if route == "/api/humanize":
            self._handle_humanize()
            return
        if route != "/api/run":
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

        safe_args = [str(a) for a in args[:12]]
        if script == "keyword_discover.py" and "--crawl" in safe_args:
            idx = safe_args.index("--crawl")
            if idx + 1 < len(safe_args):
                crawl_target = (ROOT_DIR / safe_args[idx + 1]).resolve()
                if not str(crawl_target).startswith(str(ROOT_DIR.resolve())) or not crawl_target.is_file():
                    self._send_json(
                        {"error": "File crawl-summary.json không hợp lệ hoặc chưa tồn tại."},
                        HTTPStatus.BAD_REQUEST,
                    )
                    return

        cmd = [sys.executable, str(RUNTIME_PY), "run", script, *safe_args]
        try:
            proc = subprocess.run(
                cmd,
                cwd=str(ROOT_DIR),
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                env=_utf8_env(),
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
            self._send_json(
                {"error": "Quá thời gian chờ 90 giây khi chạy script local."},
                HTTPStatus.GATEWAY_TIMEOUT,
            )

    def _handle_humanize(self) -> None:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 262144:
            self._send_json(
                {"error": "Nội dung trống hoặc vượt quá giới hạn 256 KB."},
                HTTPStatus.BAD_REQUEST,
            )
            return
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON"}, HTTPStatus.BAD_REQUEST)
            return

        text = str(body.get("text", ""))
        cmd = [sys.executable, str(RUNTIME_PY), "run", "content_humanize.py", "--json"]
        try:
            proc = subprocess.run(
                cmd,
                input=text,
                cwd=str(ROOT_DIR),
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                env=_utf8_env(),
                timeout=30,
            )
            if proc.returncode != 0:
                self._send_json(
                    {"error": proc.stderr or "Lỗi khi chạy content_humanize.py"},
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                )
                return
            self._send_json(json.loads(proc.stdout))
        except Exception as exc:  # noqa: BLE001
            self._send_json({"error": str(exc)}, HTTPStatus.INTERNAL_SERVER_ERROR)

    def log_message(self, fmt: str, *args: object) -> None:
        sys.stderr.write(f"[studio] {fmt % args}\n")


def main() -> int:
    port = int(os.environ.get("CLAUDE_SEO_STUDIO_PORT", "8765"))
    open_browser = "--no-browser" not in sys.argv
    url = f"http://127.0.0.1:{port}/"
    server = ThreadingHTTPServer(("127.0.0.1", port), StudioHandler)
    print(f"Claude SEO Command Studio đang chạy tại {url} (chỉ Local 127.0.0.1)")
    if open_browser:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng server.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
