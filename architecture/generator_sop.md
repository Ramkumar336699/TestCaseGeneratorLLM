# 📋 Test Case Generation SOP

## 🎯 Goal
Generate structured, deterministic JSON test cases using local Ollama (llama3.2).

## 📥 Inputs
- `user_input`: Requirements description or source code snippet.
- `model`: Defaults to `llama3.2:3b`.
- `prompt_template`: The specific system prompt provided by the user.

## ⚙️ Tool Logic (Navigation Layer)
1. **Initialize**: Call `tools/ollama_client.py` with the input data.
2. **Payload Construction**:
   - Combine the `prompt_template` (System) and `user_input` (User).
   - Request output in clear **Plain Text** or **Markdown**.
3. **Execution**: Send request to `http://localhost:11434/api/chat`.
4. **Validation**: Check if the response contains meaningful test case headings.
5. **Output**: Display the raw text in the UI and save to `.tmp/latest_test_cases.txt`.

## ⚠️ Edge Cases
- **Ollama Offline**: Tool must return a "Connection Error" signal.
- **Empty Logic**: If no test cases are generated, return an error explaining the missing context.

