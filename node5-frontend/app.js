// --- CONFIGURATION (Native Same-Origin Mode) ---
/** * Node 5 Responsibility: Unified visual interface for Hindsight memory[cite: 398].
 * Because we are moving these files to the .openclaw/canvas folder, 
 * we use an empty API_BASE to bypass all CORS security blocks.
 */
const API_BASE = ''; 
const AUTH_TOKEN = 'hackathon2026'; 

// Corrected Session ID for your active Slack channel
const SESSION_ID = 'agent:main:slack:channel:C0AMT55MWD0'; 

// --- INITIALIZE CHARTS ---
const ctx = document.getElementById('memoryChart').getContext('2d');
const memoryChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Mental Models', 'Observations', 'World Facts', 'Experience'],
        datasets: [{
            data: [0, 0, 0, 0], // Updated via Hindsight recall() [cite: 349-353]
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444'],
            borderWidth: 0
        }]
    },
    options: { cutout: '70%', plugins: { legend: { display: false } } }
});

// --- CORE FUNCTIONS ---

// 1. Fetch live memory state from Hindsight (Recall Operation) [cite: 352-353]
async function syncHindsightMemory() {
    try {
        // Calling the API relatively since we are on the same port
        const response = await fetch(`/api/sessions/${SESSION_ID}/history`, {
            headers: { 
                'Authorization': AUTH_TOKEN,
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) return;
        
        const data = await response.json();
        const memories = Array.isArray(data) ? data : (data.memories || []);
        
        updateDashboard(memories);
        updateMemoryChart(memories);
    } catch (error) {
        console.error("Native Hindsight Sync Failed:", error);
    }
}

// 2. Update UI with categorized memories (Biomimetic Networks) [cite: 346-348]
function updateDashboard(memories) {
    const stream = document.getElementById('live-task-stream');
    stream.innerHTML = ''; 

    memories.forEach(mem => {
        const div = document.createElement('div');
        div.className = 'task-item';
        div.innerHTML = `<strong>[${(mem.type || 'Fact').toUpperCase()}]</strong> ${mem.text || mem.content}`;
        stream.appendChild(div);
    });

    // Update Memory Integrity (Proving persistent learning) [cite: 4, 337]
    const health = Math.min(memories.length * 5, 100); 
    document.getElementById('memory-health-bar').style.width = health + '%';
    document.getElementById('memory-percentage').innerText = health + '%';
}

// 3. Update Chart slices based on Hindsight memory types [cite: 347-348]
function updateMemoryChart(memories) {
    let mental = 0, obs = 0, facts = 0, exp = 0;
    memories.forEach(m => {
        const type = (m.type || '').toLowerCase();
        if (type.includes('model')) mental++;
        else if (type.includes('observation')) obs++;
        else if (type.includes('fact')) facts++;
        else exp++;
    });
    memoryChart.data.datasets[0].data = [mental, obs, facts, exp];
    memoryChart.update();
}

// 4. User Intervention Console: Manual retain() operation [cite: 349-350]
async function submitUserFact() {
    const input = document.getElementById('user-fact-input');
    const factText = input.value.trim();
    if (!factText) return;

    try {
        await fetch(`/api/memory/fact`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': AUTH_TOKEN 
            },
            body: JSON.stringify({ 
                session_id: SESSION_ID, 
                fact: factText 
            })
        });

        const log = document.createElement('div');
        log.innerText = `> [RETAIN] User intervention: "${factText}"`;
        document.getElementById('impact-logs').prepend(log);
        
        input.value = '';
        syncHindsightMemory(); 
    } catch (error) {
        console.error("Intervention Failed:", error);
    }
}

// --- EVENT LISTENERS ---
document.getElementById('submit-fact-btn').addEventListener('click', submitUserFact);

// Live Polling: Auto-sync dashboard with Slack project activity [cite: 432]
setInterval(syncHindsightMemory, 5000); 
syncHindsightMemory();