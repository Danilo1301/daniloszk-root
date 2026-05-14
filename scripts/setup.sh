#!/bin/bash

set -e

echo "================================="
echo "DaniloSZK Setup Started"
echo "================================="

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

chmod +x "$ROOT_DIR"/scripts/*.sh
chmod +x "$ROOT_DIR"/apps/*/scripts/*.sh

# Instalar PM2
if ! command -v pm2 &> /dev/null
then
    echo "Installing PM2..."

    npm install -g pm2
fi

# Build
"$ROOT_DIR"/scripts/build.sh

# Start
"$ROOT_DIR"/scripts/start.sh

echo "================================="
echo "Setup Completed"
echo "================================="