#!/usr/bin/env bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
set -euo pipefail
cd "$(dirname "$0")/.."

run() {
  bun test --concurrency=1 "$@"
}

run tests/core/wallet
run tests/core/services
run tests/core/chain
run tests/cli
run tests/utils tests/compatibility tests/property-based
run tests/golden tests/sdk
run tests/e2e tests/comprehensive src/types
