#!/bin/bash
# 🤝 Ollama Handshake Script (BLAST Phase 2)

echo "🚀 Verifying Ollama Connection..."
curl -s -X POST http://localhost:11434/api/generate -d '{
  "model": "llama3.2:3b",
  "prompt": "Say hello from Ollama! This is a test for the Local TestCase Generator handshake.",
  "stream": false
}' | jq .
