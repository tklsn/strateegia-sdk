#!/bin/bash
# Shortcut for generate.cjs, which does the work. Usage: ./generate.sh [module...]
exec node "$(dirname "$0")/generate.cjs" "$@"
