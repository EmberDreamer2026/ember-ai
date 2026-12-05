#!/data/data/com.termux/files/usr/bin/bash

PROJECT="$HOME/ember-ai"

for service in backend frontend; do
  PID_FILE="$PROJECT/logs/$service.pid"

  if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")

    if kill -0 "$PID" 2>/dev/null; then
      kill "$PID"
      echo "$service stopped."
    else
      echo "$service is not running."
    fi

    rm -f "$PID_FILE"
  fi
done

termux-wake-unlock
echo "Ember AI stopped."
