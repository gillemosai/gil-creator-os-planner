#!/usr/bin/env python3
"""
Gil CreatorOS Planner — Servidor local leve (zero dependências externas).

Serve a interface web em http://127.0.0.1:4173 e persiste os dados do usuário
em data/meus-dados.json (arquivo ignorado pelo Git para proteger dados privados
e facilitar sincronização em dual boot Linux/Windows na mesma pasta).
"""

import argparse
import json
import os
import socket
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DATA_FILE = DATA_DIR / "meus-dados.json"
DEFAULT_PORT = 4173


def is_port_in_use(host: str, port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.5)
        return s.connect_ex((host, port)) == 0


class PlannerHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format: str, *args) -> None:
        # Mantém o terminal limpo no uso diário
        if os.environ.get("CREATOROS_DEBUG") == "1":
            super().log_message(format, *args)

    def _send_json(self, payload: dict, status: int = 200) -> None:
        raw = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json({"ok": True, "storage": "file", "file": str(DATA_FILE.name)})
            return

        if parsed.path == "/api/state":
            if not DATA_FILE.exists():
                self._send_json({"exists": False, "data": None})
                return
            try:
                content = json.loads(DATA_FILE.read_text(encoding="utf-8"))
                self._send_json({"exists": True, "data": content})
            except Exception as exc:
                self._send_json({"exists": False, "error": str(exc)}, status=500)
            return

        super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/state":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 5 * 1024 * 1024:
                    self._send_json({"ok": False, "error": "Payload inválido"}, status=400)
                    return
                body = self.rfile.read(length)
                data = json.loads(body.decode("utf-8"))
                DATA_DIR.mkdir(parents=True, exist_ok=True)
                tmp_file = DATA_FILE.with_suffix(".json.tmp")
                tmp_file.write_text(
                    json.dumps(data, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )
                tmp_file.replace(DATA_FILE)
                self._send_json({"ok": True})
            except Exception as exc:
                self._send_json({"ok": False, "error": str(exc)}, status=500)
            return

        self._send_json({"ok": False, "error": "Rota não encontrada"}, status=404)


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor local do Gil CreatorOS Planner")
    parser.add_argument("--host", default="127.0.0.1", help="Endereço de escuta (padrão: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help=f"Porta (padrão: {DEFAULT_PORT})")
    parser.add_argument("--open", action="store_true", help="Abre o navegador automaticamente")
    args = parser.parse_args()

    url = f"http://{args.host}:{args.port}"

    if is_port_in_use(args.host, args.port):
        print(f"Gil CreatorOS Planner já está rodando em {url}")
        if args.open:
            webbrowser.open(url)
        return

    server = ThreadingHTTPServer((args.host, args.port), PlannerHandler)
    print(f"Gil CreatorOS Planner rodando em {url}")
    print(f"Dados salvos localmente em: {DATA_FILE}")

    if args.open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando Gil CreatorOS Planner...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
