import requests
import json
import sys
import os

# 🛠️ Ollama Deterministic Client
# Layer 3: Tools (Atomic and testable)

OLLAMA_URL = "http://localhost:11434/api/chat"

def generate_test_cases(user_input, model="llama3.2:3b"):
    """
    Sends a request to local Ollama and returns parsed JSON test cases.
    """
    
    # SYSTEM_PROMPT Placeholder - This will be replaced by the shared prompt
    system_prompt = (
        "You are an expert software tester. "
        "Generate test cases for the following code/requirements in JSON format. "
        "Follow this schema: "
        "{ 'test_cases': [{ 'id': 'TC-1', 'title': '...', 'description': '...', 'steps': [], 'expected_result': '...' }] }"
    )

    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_input}
        ],
        "stream": False,
        "format": "json"
    }

    try:
        response = requests.post(OLLAMA_URL, json=payload, timeout=60)
        response.raise_for_status()
        
        result = response.json()
        raw_content = result.get('message', {}).get('content', '')
        
        # Parse content as JSON to ensure validity
        test_data = json.loads(raw_content)
        
        # Save to .tmp/ for intermediate operations as per Phase 3 protocol
        os.makedirs(".tmp", exist_ok=True)
        with open(".tmp/latest_test_cases.json", "w") as f:
            json.dump(test_data, f, indent=2)
            
        return test_data

    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        return None

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python ollama_client.py '<user_input>'")
        sys.exit(1)
        
    input_text = sys.argv[1]
    output = generate_test_cases(input_text)
    if output:
        print(json.dumps(output, indent=2))
    else:
        sys.exit(1)
