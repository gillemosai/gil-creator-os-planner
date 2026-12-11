#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
URL="http://127.0.0.1:4173"

# Inicia o servidor local em segundo plano se ainda não estiver rodando
if ! python3 -c "import socket; s=socket.socket(); s.settimeout(0.4); exit(0 if s.connect_ex(('127.0.0.1', 4173))==0 else 1)" 2>/dev/null; then
  nohup python3 "$DIR/server.py" --port 4173 >/dev/null 2>&1 &
  for _ in $(seq 1 20); do
    if python3 -c "import socket; s=socket.socket(); s.settimeout(0.3); exit(0 if s.connect_ex(('127.0.0.1', 4173))==0 else 1)" 2>/dev/null; then
      break
    fi
    sleep 0.2
  done
fi

# Abre em modo aplicativo dedicado (janela limpa sem abas) se o Chrome/Chromium estiver disponível
if command -v google-chrome-stable >/dev/null 2>&1; then
  exec google-chrome-stable --app="$URL" --class=GilCreatorOSPlanner >/dev/null 2>&1 &
elif command -v google-chrome >/dev/null 2>&1; then
  exec google-chrome --app="$URL" --class=GilCreatorOSPlanner >/dev/null 2>&1 &
elif command -v chromium >/dev/null 2>&1; then
  exec chromium --app="$URL" --class=GilCreatorOSPlanner >/dev/null 2>&1 &
else
  exec xdg-open "$URL" >/dev/null 2>&1 &
fi
