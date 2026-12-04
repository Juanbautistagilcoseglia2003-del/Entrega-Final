#!/bin/zsh
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo 'Instalá Node.js 24 o superior y volvé a abrir este archivo.'
  read -r '?Presioná Enter para cerrar.'
  exit 1
fi
if [[ ! -f .env ]]; then cp .env.example .env; fi
echo 'Preparando Nexo. La primera instalación necesita conexión a Internet.'
npm install --no-audit --no-fund
npm run db:init
echo 'Cuando indique que está listo, abrí http://localhost:3000'
npm run dev
