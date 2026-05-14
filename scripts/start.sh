#!/bin/bash

set -e

echo "================================="
echo "Starting apps..."
echo "================================="

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

cd "$ROOT_DIR"

pm2 start ecosystem.config.js

pm2 save

echo "================================="
echo "Apps started"
echo "================================="