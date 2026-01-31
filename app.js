const API_URL = "http://localhost:11434/api/chat";
const generateBtn = document.getElementById('generate-btn');
const btnText = document.getElementById('btn-text');
const btnSpinner = document.getElementById('btn-spinner');
const userInput = document.getElementById('user-input');
const resultsContainer = document.getElementById('results-container');
const statusText = document.getElementById('status-text');
const modelSelect = document.getElementById('model-select');

// Handshake verification immediately
async function checkOllama() {
    try {
        const response = await fetch("http://localhost:11434/api/tags");
        if (response.ok) {
            statusText.innerText = "Ollama Active";
        } else {
            throw new Error();
        }
    } catch (error) {
        statusText.innerText = "Ollama Offline";
        statusText.parentElement.style.borderColor = "var(--error-color)";
        statusText.parentElement.style.color = "var(--error-color)";
        statusText.parentElement.style.background = "rgba(218, 54, 51, 0.1)";
    }
}

checkOllama();

generateBtn.addEventListener('click', async () => {
    const text = userInput.value.trim();
    if (!text) {
        alert("Please enter some code or requirements.");
        return;
    }

    // UI State: Loading
    generateBtn.disabled = true;
    btnText.innerText = "Generating...";
    btnSpinner.style.display = "block";
    resultsContainer.innerHTML = '<div class="loading-spinner" style="margin: 5rem auto;"></div>';

    try {
        const payload = {
            model: modelSelect.value,
            messages: [
                {
                    role: "system",
                    content: `You are an expert test engineer. Your task is to generate MULTIPLE comprehensive test cases for the provided input.

CRITICAL: You MUST generate AT LEAST 3-5 different test cases. Do NOT generate just one test case.

For each test case, use this EXACT format:
---TEST CASE---
ID: [unique identifier like TC-001, TC-002, TC-003, etc.]
TITLE: [brief descriptive title]
DESCRIPTION: [what this test case validates]
STEPS:
1. [first step]
2. [second step]
3. [etc...]
EXPECTED: [expected result/outcome]
---END---

IMPORTANT REQUIREMENTS:
1. Generate AT LEAST 3-5 test cases minimum
2. Cover POSITIVE test cases (valid scenarios that should succeed)
3. Cover NEGATIVE test cases (invalid inputs that should fail gracefully)
4. Cover EDGE cases (boundary conditions, special characters, etc.)
5. Each test case must have a unique ID (TC-001, TC-002, TC-003, etc.)
6. Be thorough and specific in your steps

Example structure:
- TC-001: Valid/Successful scenario
- TC-002: Invalid input scenario
- TC-003: Edge case scenario
- TC-004: Another negative scenario
- TC-005: Boundary condition scenario

Remember: ALWAYS generate multiple test cases, never just one!`
                },
                {
                    role: "user",
                    content: `GENERATE AT LEAST 5 DIFFERENT TEST CASES (TC-001, TC-002, TC-003, TC-004, TC-005) for the following requirement:

${text}

Remember: I need MULTIPLE test cases (minimum 5), not just one!`
                }
            ],
            stream: false
        };

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();
        const resultText = data.message.content;

        displayResults(resultText);

    } catch (error) {
        resultsContainer.innerHTML = `<div style="color: var(--error-color); padding: 1rem;">Error: ${error.message}</div>`;
    } finally {
        generateBtn.disabled = false;
        btnText.innerText = "🚀 Generate Test Cases";
        btnSpinner.style.display = "none";
    }
});

function parseTestCases(text) {
    const testCases = [];

    // Try structured format first (---TEST CASE---)
    let blocks = text.split('---TEST CASE---').filter(block => block.trim());

    // If structured format not found, try parsing plain text format
    if (blocks.length <= 1) {
        // Split by common test case delimiters
        blocks = text.split(/\*\*Test Case \d+:/i);

        // If still no blocks, try splitting by "Test Case" without asterisks
        if (blocks.length <= 1) {
            blocks = text.split(/Test Case \d+:/i);
        }
    }

    blocks.forEach((block, index) => {
        if (!block.trim()) return;

        const content = block.indexOf('---END---') > -1
            ? block.substring(0, block.indexOf('---END---'))
            : block;

        // Try to extract ID
        let id = null;
        const idMatch = content.match(/\*\*ID:\*\*\s*(.+?)(?:\n|$)/i) ||
            content.match(/ID:\s*(.+?)(?:\n|$)/i) ||
            content.match(/\*\*\s*\*\*ID:\*\*\s*(.+?)(?:\n|$)/i);
        if (idMatch) {
            id = idMatch[1].replace(/\*\*/g, '').trim();
        } else if (index > 0) {
            // Generate ID from index if not found
            id = `TC-${String(index).padStart(3, '0')}`;
        }

        // Try to extract Title
        let title = null;
        const titleMatch = content.match(/\*\*Title:\*\*\s*(.+?)(?:\n|$)/i) ||
            content.match(/Title:\s*(.+?)(?:\n|$)/i) ||
            content.match(/\*\*\s*\*\*Title:\*\*\s*(.+?)(?:\n|$)/i);
        if (titleMatch) {
            title = titleMatch[1].replace(/\*\*/g, '').trim();
        }

        // Try to extract Description
        let description = '';
        const descMatch = content.match(/\*\*Description:\*\*\s*(.+?)(?=\*\*Steps?:|Steps?:|$)/is) ||
            content.match(/Description:\s*(.+?)(?=\*\*Steps?:|Steps?:|$)/is) ||
            content.match(/\*\*\s*\*\*Description:\*\*\s*(.+?)(?=\*\*Steps?:|Steps?:|$)/is);
        if (descMatch) {
            description = descMatch[1].replace(/\*\*/g, '').trim();
        }

        // Try to extract Steps
        let steps = [];
        const stepsMatch = content.match(/\*\*Steps?:\*\*\s*([\s\S]+?)(?=\*\*Expected|Expected|$)/i) ||
            content.match(/Steps?:\s*([\s\S]+?)(?=\*\*Expected|Expected|$)/i) ||
            content.match(/\*\*\s*\*\*Steps?:\*\*\s*([\s\S]+?)(?=\*\*Expected|Expected|$)/i);
        if (stepsMatch) {
            steps = stepsMatch[1]
                .split('\n')
                .map(s => s.trim())
                .filter(s => s && /^\d+\./.test(s))
                .map(s => s.replace(/^\d+\.\s*/, '').replace(/\*\*/g, '').trim());
        }

        // Try to extract Expected Result
        let expected = '';
        const expectedMatch = content.match(/\*\*Expected\s*(?:Result)?:\*\*\s*(.+?)(?=\n\n|\*\*Test Case|$)/is) ||
            content.match(/Expected\s*(?:Result)?:\s*(.+?)(?=\n\n|\*\*Test Case|$)/is) ||
            content.match(/\*\*\s*\*\*Expected\s*(?:Result)?:\*\*\s*(.+?)(?=\n\n|\*\*Test Case|$)/is);
        if (expectedMatch) {
            expected = expectedMatch[1].replace(/\*\*/g, '').trim();
        }

        // Only add if we found at least an ID or title
        if (id || title) {
            testCases.push({
                id: id || 'N/A',
                title: title || 'Untitled Test Case',
                description: description,
                steps: steps,
                expected: expected
            });
        }
    });

    return testCases;
}

function displayResults(text) {
    const testCases = parseTestCases(text);

    if (testCases.length === 0) {
        // Fallback to plain text if parsing fails
        resultsContainer.innerHTML = `<pre style="white-space: pre-wrap; word-wrap: break-word; color: #c9d1d9; font-size: 0.95rem; line-height: 1.5; padding: 0.5rem;">${text}</pre>`;
        return;
    }

    let html = '<div class="test-cases-container">';

    testCases.forEach((tc, index) => {
        html += `
            <div class="test-case-card" data-index="${index}">
                <div class="test-case-header">
                    <span class="test-case-id">${tc.id}</span>
                    <h3 class="test-case-title">${tc.title}</h3>
                </div>
                ${tc.description ? `<div class="test-case-section">
                    <div class="section-label">Description</div>
                    <div class="section-content">${tc.description}</div>
                </div>` : ''}
                ${tc.steps.length > 0 ? `<div class="test-case-section">
                    <div class="section-label">Steps</div>
                    <ol class="steps-list">
                        ${tc.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>` : ''}
                ${tc.expected ? `<div class="test-case-section">
                    <div class="section-label">Expected Result</div>
                    <div class="section-content expected-result">${tc.expected}</div>
                </div>` : ''}
            </div>
        `;
    });

    html += '</div>';
    resultsContainer.innerHTML = html;

    // Store parsed data for export
    window.currentTestCases = testCases;
}

// Copy to Clipboard
document.getElementById('copy-btn').addEventListener('click', () => {
    const content = resultsContainer.innerText;
    if (content && content !== "Results will appear here...") {
        navigator.clipboard.writeText(content);
        const originalText = document.getElementById('copy-btn').innerText;
        document.getElementById('copy-btn').innerText = "✅ Copied!";
        setTimeout(() => {
            document.getElementById('copy-btn').innerText = originalText;
        }, 2000);
    }
});

// Export to CSV
document.getElementById('export-csv-btn').addEventListener('click', () => {
    if (!window.currentTestCases || window.currentTestCases.length === 0) {
        alert("No test cases to export. Please generate test cases first.");
        return;
    }

    let csv = "ID,Title,Description,Steps,Expected Result\n";
    window.currentTestCases.forEach(tc => {
        const steps = tc.steps.join('; ');
        const row = [
            tc.id,
            tc.title,
            tc.description,
            steps,
            tc.expected
        ].map(field => `"${field.replace(/"/g, '""')}"`).join(',');
        csv += row + '\n';
    });

    downloadFile(csv, 'test-cases.csv', 'text/csv');
    showExportSuccess('export-csv-btn', '✅ Exported!');
});

// Export to JSON
document.getElementById('export-json-btn').addEventListener('click', () => {
    if (!window.currentTestCases || window.currentTestCases.length === 0) {
        alert("No test cases to export. Please generate test cases first.");
        return;
    }

    const json = JSON.stringify(window.currentTestCases, null, 2);
    downloadFile(json, 'test-cases.json', 'application/json');
    showExportSuccess('export-json-btn', '✅ Exported!');
});

// Helper function to download files
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Helper function to show export success
function showExportSuccess(buttonId, message) {
    const btn = document.getElementById(buttonId);
    const originalText = btn.innerText;
    btn.innerText = message;
    setTimeout(() => {
        btn.innerText = originalText;
    }, 2000);
}
