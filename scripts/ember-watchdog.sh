#!/data/data/com.termux/files/usr/bin/bash

PROJECT="$HOME/ember-ai"
SERVICE="$1"

while true; do
  if [ "$SERVICE" = "backend" ]; then
    cd "$PROJECT"
    python -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
  elif [ "$SERVICE" = "frontend" ]; then
    cd "$PROJECT/frontend"
    npm run dev -- --host 127.0.0.1
  else
    echo "Unknown service: $SERVICE"
    exit 1
  fi

  echo "$SERVICE exited. Restarting in 5 seconds..."
  sleep 5
done
