#!/usr/bin/env bash
set -e

mkdir -p /app/environment/publisher
cp /app/solution/release-publisher.mjs /app/environment/publisher/release-publisher.mjs

cd /app/environment/publisher
if [ -f package.json ]; then
    npm install --silent
fi

node release-publisher.mjs
