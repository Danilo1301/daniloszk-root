#!/bin/bash

set -e

echo "================================="
echo "Building all apps..."
echo "================================="

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

"$ROOT_DIR"/apps/daniloszk-app/scripts/build.sh
"$ROOT_DIR"/apps/leite-app/scripts/build.sh

echo "================================="
echo "All apps built successfully"
echo "================================="