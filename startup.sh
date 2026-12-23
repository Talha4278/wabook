#!/bin/sh
set -eu
cd /workspace
export WHATSAPP_PHONE_NUMBER_ID="${WHATSAPP_PHONE_NUMBER_ID:-1324830960717933}"
export WHATSAPP_VERIFY_TOKEN="${WHATSAPP_VERIFY_TOKEN:-wabook-verify}"
node scripts/preview.mjs stop || true
if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:8080/; then
  exit 0
fi
npm run db:migrate >>/tmp/app-startup.log 2>&1 || true
npm run dev >>/tmp/app-startup.log 2>&1 &
