#!/bin/bash

set -e

APP_NAME="daniloszk-app"

echo "================================="
echo "Building $APP_NAME..."
echo "================================="

ROOT_DIR="$(cd "$(dirname "$0")/../../../" && pwd)"
APP_DIR="$ROOT_DIR/apps/$APP_NAME"

# --------------------------
# SERVER
# --------------------------

echo "[SERVER] Installing dependencies..."

cd "$APP_DIR/server"

npm install

echo "[SERVER] Building..."

npm run build

# --------------------------
# CLIENT
# --------------------------

echo "[CLIENT] Installing dependencies..."

cd "$APP_DIR/client"

npm install

echo "[CLIENT] Building..."

npm run build

echo "================================="
echo "$APP_NAME build completed"
echo "================================="