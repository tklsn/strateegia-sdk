#!/bin/bash

declare -A apis=(
  ["users"]="Users"
  ["tools"]="Tools"
  ["templates"]="Templates"
  ["projects"]="Projects"
)

base_url="https://api.strateegia.digital"

for module in "${!apis[@]}"; do
  npx swagger-typescript-api \
    -p "${base_url}/${module}/v3/api-docs" \
    -o "src/${module}" \
    -n 'index.ts' \
    --api-class-name "${apis[$module]}" \
    -r --route-types \
    --single-http-client
done
