# 📜 Project Constitution: Local LLM Testcase Generator

## 🎯 Purpose
A local tool to generate high-quality, deterministic test cases using Ollama models based on user input (requirements or code).

## 🏛️ Architecture: A.N.T.
- **A**tom (UI/Styling)
- **N**erve (Logic/API)
- **T**ool (Ollama Integration)

## 🛠️ Protocol: B.L.A.S.T.
- **B**lueprint: Define requirements and schema.
- **L**ink: Connect to Ollama.
- **A**rchitect: Build the core engine.
- **S**tylize: Create a premium UI.
- **T**rigger: Final testing and launch.

## 📏 Behavioral Rules
- Always use local LLM (Ollama).
- Follow the shared prompt for consistency.
- **Output Preference**: Generate test cases in a clear, readable TEXT format (Markdown).


## 📊 Data-First Schema (Payload Shapes)

### Input Payload (To Ollama)
```json
{
  "model": "llama3.2",
  "messages": [
    {
      "role": "system",
      "content": "SYSTEM_PROMPT_WITH_TEMPLATE (Requesting Text/Markdown)"
    },
    {
      "role": "user",
      "content": "USER_CODE_OR_REQUIREMENTS"
    }
  ],
  "stream": false
}
```


### Output Payload (From Ollama)
```json
{
  "test_cases": [
    {
      "id": "TC-001",
      "title": "String",
      "description": "String",
      "preconditions": ["List of strings"],
      "steps": ["List of strings"],
      "expected_result": "String",
      "code_snippet": "String (Actual code for the test)"
    }
  ],
  "summary": "String explaining the coverage"
}
```

## 🛰️ Maintenance Log (Phase 5 Tracking)

| Version | Date | Event | Result |
| :--- | :--- | :--- | :--- |
| v1.0.0 | 2026-01-25 | Initial Deployment (Local) | Successfully launched local UI on port 8080. |
| v1.0.1 | 2026-01-25 | Automation Handshake | Verified local Ollama loop. |

### 🛠️ Long-term Stability Rules
1. **Model Swapping**: If `llama3.2:3b` is slow, backup model is `mistral`.
2. **CORS Handling**: If browser blocking occurs, ensure Ollama is run with `OLLAMA_ORIGINS="*"`.
3. **Data Integrity**: All generated tests are stored in `.tmp/` via the Python client for audit trails.


