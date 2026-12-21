#!/bin/bash
set -eu
node production/prepare.mjs
mkdir -p /tmp/opencode/frames
node production/capture.cjs "${1:-0}" "${2:-4410}"
