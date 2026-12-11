#!/bin/sh

while :
do
  node dist/main.js || true

  echo "Restart after 5 seconds"
  sleep 5
done