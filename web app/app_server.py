"""Serve the YK JEE learning space and its server-side question solver."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import logging
import os
import sys
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
PROJECT_ROOT = ROOT.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))
from groq_bridge import UserInputError, process_question

PORT = int(os.environ.get("PORT", os.environ.get("WEB_APP_PORT", "8000")))
MAX_REQUEST_BYTES = 60 * 1024 * 1024
STATIC_ROOT_FILES = {"/styles.css", "/finishing.css", "/accretion.css", "/app.js", "/config.js"}
ALLOWED_ORIGINS = {
    "https://yklearn-orbit.hf.space",
    "https://yklearn-orbit.static.hf.space",
    "https://yklearn-orbit.vercel.app",
    "https://yk-learn-orbit.vercel.app",
    *(
        o.strip().rstrip("/")
        for o in os.environ.get("ALLOWED_ORIGINS", "").split(",")
        if o.strip()
    ),
}


def _is_allowed_origin(origin: str, host: str, forwarded_host: str = "") -> bool:
    if not origin:
        return False
    parsed = urlsplit(origin)
    origin_base = f"{parsed.scheme}://{parsed.netloc}".casefold()
    if origin_base in {o.casefold() for o in ALLOWED_ORIGINS}:
        return True
    hostname = (parsed.hostname or "").casefold()
    if parsed.scheme == "https" and hostname.endswith(".vercel.app") and (
        hostname.startswith("yklearn-orbit") or hostname.startswith("yk-learn-orbit")
    ):
        return True
    origin_netloc = parsed.netloc.casefold()
    for candidate_host in (host, forwarded_host):
        if candidate_host and origin_netloc == candidate_host.split(",")[0].strip().casefold():
            return True
    if parsed.hostname in {"127.0.0.1", "localhost"}:
        return True
    return False


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _cors_origin(self):
        origin = self.headers.get("Origin", "").strip()
        host = self.headers.get("Host", "")
        forwarded = self.headers.get("X-Forwarded-Host", "")
        return origin if _is_allowed_origin(origin, host, forwarded) else ""

    def _send_cors_headers(self):
        cors_origin = self._cors_origin()
        if cors_origin:
            self.send_header("Access-Control-Allow-Origin", cors_origin)
            self.send_header("Vary", "Origin")

    def do_OPTIONS(self):
        cors_origin = self._cors_origin()
        if not cors_origin:
            self.send_error(403, "Origin not allowed")
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", cors_origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "86400")
        self.send_header("Vary", "Origin")
        self.end_headers()

    def do_GET(self):
        req_path = urlsplit(self.path).path
        if req_path == "/health":
            self._send_json(200, {"ok": True, "service": "yklearn-orbit-api"})
            return
        if req_path == "/":
            self.path = "/static/index.html"
        elif req_path in STATIC_ROOT_FILES or req_path.startswith("/assets/"):
            self.path = f"/static{self.path}"
        return super().do_GET()

    def do_POST(self):
        if urlsplit(self.path).path != "/api/solve":
            self.send_error(404, "Not found")
            return
        origin = self.headers.get("Origin", "").strip()
        host = self.headers.get("Host", "")
        forwarded = self.headers.get("X-Forwarded-Host", "")
        if not _is_allowed_origin(origin, host, forwarded):
            self._send_json(403, {"error": "This request must come from the learning space page."})
            return
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid request size."})
            return
        if content_length < 1 or content_length > MAX_REQUEST_BYTES:
            self._send_json(413, {"error": "Request is empty or too large. Keep each file under 10 MB and upload up to four files."})
            return
        try:
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
            result = process_question(payload)
            self._send_json(200, result)
        except UnicodeDecodeError:
            self._send_json(400, {"error": "The request was not valid UTF-8."})
        except json.JSONDecodeError:
            self._send_json(400, {"error": "The request body was not valid JSON."})
        except UserInputError as exc:
            self._send_json(400, {"error": str(exc)})
        except Exception:
            logging.exception("Unhandled question processing error")
            self._send_json(500, {"error": "The question could not be processed. Check the server configuration and try again."})

    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        req_path = urlsplit(getattr(self, "path", "/")).path
        if req_path.startswith("/static/assets/") or req_path.endswith((".css", ".js", ".png", ".jpg", ".jpeg", ".webp", ".svg")):
            self.send_header("Cache-Control", "public, max-age=86400")
        else:
            self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    default_host = "0.0.0.0" if os.environ.get("PORT") else "127.0.0.1"
    server = ThreadingHTTPServer((os.environ.get("WEB_APP_HOST", default_host), PORT), AppHandler)
    print(f"YK learning space is running at http://127.0.0.1:{PORT}")
    print("Press Ctrl+C to stop the local server.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()
