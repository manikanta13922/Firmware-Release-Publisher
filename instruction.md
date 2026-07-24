# Task: Firmware Release Publisher

## Overview
Build an automated Node.js release publisher tool that processes firmware build manifests, signs release bundles securely using OpenSSL cryptographic tools, reconciles state using DuckDB, and publishes signed bundles to a local distribution gateway over HTTP with strict idempotency tracking.

## Requirements & Specifications

### 1. Data Ingestion & Reconciliation (DuckDB)
- Ingest and process the build manifest data from the absolute path: `/app/fixtures/build_manifest.csv`.
- Reconcile records by collapsing duplicate entries and filtering out withdrawn bundles according to the `supersedes_id` relationship rules.
- Maintain persistent publication state using a local DuckDB database (`releases.duckdb`).

### 2. Cryptographic Signing (OpenSSL CMS)
- Locate and utilize the currently active code-signing credentials stored at absolute path: `/app/keys/current/` (`current.cert.pem` and `current.key.pem`).
- Ensure the publisher explicitly bypasses any revoked or legacy signing credentials.
- Generate valid cryptographic signatures for each release bundle using OpenSSL CMS (`openssl cms -sign`).

### 3. Distribution Gateway Integration & Idempotency
- Communicate securely with the local Express distribution gateway over HTTP.
- Enforce idempotency using request tokens formatted strictly as `token-<bundle_id>`.
- Transmit the payload containing the bundle descriptor, signature, and request token.
- Capture and log publication receipts returned by the gateway.

### 4. Required Output Format
When executed, the script must output status lines matching the exact golden output specification:
- `BUNDLE <bundle_id> SIGNED KEY=<key_id>`
- `BUNDLE <bundle_id> PUBLISHED RECEIPT=<receipt_id> TOKEN=<token> STATUS=PUBLISHED`

## Success Condition
The task is successfully satisfied when the verification test suite executes cleanly, processes all valid bundles, and matches the expected publication report without encountering untrusted signature or validation errors.