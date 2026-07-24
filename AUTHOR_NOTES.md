# Author Notes: Firmware Release Publisher Task

## Proof A: Empty Run (Score = 0)
When the evaluation harness runs against a clean container where environment/publisher/ contains no solution implementation, the test suite fails to execute the publisher, resulting in a score of 0.

## Proof B: Solution Run (Score = 1)
When the reference solution (solution/publish.sh executing the publisher logic) is active, the test suite successfully reconciles data, signs artifacts with the current key via OpenSSL CMS, communicates with the gateway, persists tokens in DuckDB, and reproduces the expected output, resulting in a score of 1.
