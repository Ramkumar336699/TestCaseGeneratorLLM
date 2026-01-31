# 🚀 TestForge AI - Local Test Case Generator

An innovative, privacy-focused AI tool that generates comprehensive test cases using local LLM power.

## 🏗️ Architecture

```mermaid
graph TD
    User([User]) --> UI["index.html (Premium Dashboard)"]
    UI --> Logic["app.js (Handshake Layer)"]
    Logic --> Ollama["Ollama Local LLM (localhost:11434)"]
    Ollama --> Logic
    Logic --> UI
    UI --> Export["Export Options (CSV/JSON/Text)"]
    
    subgraph Local_Runtime
        UI
        Logic
        Ollama
    </div>
```

## 🛠️ Tech Stack
- **AI Engine**: Ollama (`llama3.2:3b`)
- **Frontend**: Vanilla SPA (HTML5/CSS3/JavaScript)
- **Styling**: Modern dark-mode aesthetics with glassmorphism
- **Logic**: A.N.T. (Atom, Nerve, Tool) Architecture

## 🌟 Key Features
- **Privacy First**: No data leaves your machine; everything runs locally.
- **Structured Output**: Generates clean, actionable test cases.
- **Multiple Exports**: Download results as CSV, JSON, or plain text.
- **Real-time Feedback**: Visual status indicator for Ollama connectivity.

## 🚀 Getting Started

### Prerequisites
1. Install [Ollama](https://ollama.com/).
2. Pull the required model:
   ```bash
   ollama pull llama3.2:3b
   ```

### Running Locally
1. Start Ollama (`ollama serve`).
2. Clone this repository (once pushed).
3. Run the startup script:
   ```bash
   chmod +x start.sh
   ./start.sh
   ```
4. Access the dashboard at [http://localhost:8080](http://localhost:8080).

## 📁 Project Structure
- `architecture/`: Technical SOPs and logic definitions.
- `tools/`: Helper scripts for API interactions.
- `index.html`: Main UI dashboard.
- `app.js`: Core application logic and API integration.
- `style.css`: Premium styling and animations.
- `.tmp/`: Local storage for generated test case audit trails.
