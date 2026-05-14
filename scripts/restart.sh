#!/bin/bash

set -e

echo "Restarting apps..."

pm2 restart all

echo "Apps restarted"