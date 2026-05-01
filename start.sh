#!/bin/bash

trap 'echo ""; echo "Stopping mock providers..."; kill $(jobs -p) 2>/dev/null; wait' INT TERM EXIT

export FAILURE_RATE="${FAILURE_RATE:-0.2}"

echo "Starting CAS provider mocks (FAILURE_RATE=$FAILURE_RATE)"

node providers/nhtsa.js &
node providers/vinlink.js &
node providers/blackbook.js &
node providers/dat.js &
node providers/fusable.js &

wait
