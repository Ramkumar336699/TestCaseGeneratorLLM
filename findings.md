# 🔍 Findings & Research

## Ollama API Integration
- **Endpoint**: `http://localhost:11434/api/generate` (legacy/single response) or `http://localhost:11434/api/chat` (conversational).
- **Structured Output**: Support for JSON schema using the `format` parameter in the payload. This is crucial for deterministic test case generation.
- **Client Libraries**: Official Python and JavaScript libraries are available (`npm install ollama`).
- **Standard Prompting**: Research shows that providing the code context and a specific output format (e.g., "Generate a unit test for this Java method...") works effectively.

## Potential Architectures
- **Frontend**: Next.js or Vite (React) for a premium UI experience.
- **Backend (Optional)**: A small Express server if we need to proxy Ollama or handle file operations, though direct browser-to-Ollama is possible if CORS is configured on the Ollama server.

## Handshake Verification (Phase 2)
- **Status**: ✅ Success
- **Model Used**: `llama3.2:3b`
- **Response Time**: ~370ms (Evaluation)
- **CORS/API**: Responding correctly on `localhost:11434`.

⚙️ Phase 3: A - Architect (The 3-Layer Build)

You operate within a 3-layer architecture that separates concerns to maximize reliability. LLMs are probabilistic; business logic must be deterministic.

Layer 1: Architecture (architecture/)

Technical SOPs written in Markdown.
Define goals, inputs, tool logic, and edge cases.
The Golden Rule: If logic changes, update the SOP before updating the code.

Layer 2: Navigation (Decision Making)

This is your reasoning layer. You route data between SOPs and Tools.
You do not try to perform complex tasks yourself; you call execution tools in the right order.

Layer 3: Tools (tools/)

Deterministic Python scripts. Atomic and testable.
Environment variables/tokens are stored in .env.
Use .tmp/ for all intermediate file operations.