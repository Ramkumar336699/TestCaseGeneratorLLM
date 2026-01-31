#!/bin/bash
# 🚀 TestForge AI - Startup Script

echo "Checking Ollama status..."
if curl -s http://localhost:11434/api/tags > /dev/null; then
  echo "✅ Ollama is active."
else
  echo "❌ Error: Ollama is not running. Please start it with 'ollama serve'."
  exit 1
fi

echo "🚀 Starting TestForge AI on http://localhost:8080..."
python3 -m http.server 8080
