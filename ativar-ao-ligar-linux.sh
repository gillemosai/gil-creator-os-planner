#!/usr/bin/env bash
# Instala o Gil CreatorOS Planner como aplicativo no menu do Linux,
# ativa a abertura automática ao ligar o PC e fixa na barra (GNOME / Zorin OS).
set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_ID="gil-creator-os-planner.desktop"
APPS_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
AUTOSTART_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/autostart"

mkdir -p "$APPS_DIR" "$AUTOSTART_DIR"
chmod +x "$DIR/abrir-planner.sh" "$DIR/server.py"

DESKTOP_CONTENT="[Desktop Entry]
Version=1.0
Type=Application
Name=Gil CreatorOS Planner
GenericName=Planner Diário de Conteúdo e Vendas
Comment=Painel diário local-first para vídeos semanais, vendas e portfólio GitHub
Exec=/usr/bin/env bash \"$DIR/abrir-planner.sh\"
Icon=$DIR/assets/icon.svg
Terminal=false
Categories=Office;Utility;Development;
StartupNotify=true
StartupWMClass=GilCreatorOSPlanner
X-GNOME-Autostart-enabled=true"

printf "%s\n" "$DESKTOP_CONTENT" > "$APPS_DIR/$APP_ID"
printf "%s\n" "$DESKTOP_CONTENT" > "$AUTOSTART_DIR/$APP_ID"

if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$APPS_DIR" >/dev/null 2>&1 || true
fi

# Fixa na barra de favoritos do GNOME / Zorin OS
if command -v gsettings >/dev/null 2>&1; then
  CURRENT="$(gsettings get org.gnome.shell favorite-apps 2>/dev/null || true)"
  if [ -n "$CURRENT" ] && [[ "$CURRENT" != *"$APP_ID"* ]]; then
    UPDATED="$(python3 -c "import ast, sys; lst = ast.literal_eval(sys.argv[1]); lst.append(sys.argv[2]); print(repr(lst))" "$CURRENT" "$APP_ID")"
    gsettings set org.gnome.shell favorite-apps "$UPDATED" && echo "Fixado na barra de aplicativos!"
  fi
fi

echo "Pronto! Gil CreatorOS Planner instalado como app e configurado para abrir ao ligar o PC."
echo "Menu: $APPS_DIR/$APP_ID"
echo "Autostart: $AUTOSTART_DIR/$APP_ID"
