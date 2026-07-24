#!/usr/bin/env bash
set -e

# Automatically move into the environment directory if executed from the root folder
if [ -d "environment" ]; then
  cd environment
fi

node publisher/release-publisher.mjs --report