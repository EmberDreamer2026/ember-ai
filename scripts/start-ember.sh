#!/data/data/com.termux/files/usr/bin/bash

PROJECT="$HOME/ember-ai"
LOG_DIR="$PROJECT/logs"

mkdir -p "$LOG_DIR"

termux-wake-lock

nohup bash "$PROJECT/scripts/ember-watchdog.sh" backend \
  >> "$LOG_DIR/backend.log" 2>&1 &

echo $! > "$PROJECT/logs/backend.pid"

nohup bash "$PROJECT/scripts/ember-watchdog.sh" frontend \
  >> "$LOG_DIR/frontend.log" 2>&1 &

echo $! > "$PROJECT/logs/frontend.pid"

echo "Ember AI started."
