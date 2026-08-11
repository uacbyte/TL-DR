/**
 * TL;DR Core Engine - Open Source Barebones Framework V1.0.0
 * Fully client-side memory optimized architecture
 */

// --- 1. MEMORY OPTIMIZED TAB STATE SWITCHER ---
const tabController = {
    init() {
        const buttons = document.querySelectorAll('#coreTabSystem button');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                this.switchView(targetTab);
            });
        });
        console.log("► TL;DR Tab Router: Online");
    },
    switchView(tabId) {
        // Toggle view containers dynamically
        document.querySelectorAll('.tab-view').forEach(view => {
            view.classList.remove('view-visible');
        });
        const activeView = document.getElementById(`view-${tabId}`);
        if (activeView) activeView.classList.add('view-visible');
    }
};

// --- 2. THE DRY TEXT DENSITY ENGINE ---
const densityEngine = {
    analyze(textData) {
        const words = textData.trim().split(/\s+/).filter(w => w.length > 0);
        const count = words.length;
        
        let indexScore = 0;
        let requiresAiSummary = false;
        let calculatedStatus = "Normal Content Weight";

        if (count >= 100 && count < 500) {
            indexScore = 5.0;
        } else if (count >= 500) {
            indexScore = 8.4;
            requiresAiSummary = true;
            calculatedStatus = "Density Index: Severe (Novel Written)";
        }

        return { count, indexScore, requiresAiSummary, calculatedStatus };
    }
};

// --- 3. CLIENT-SIDE LOCAL PRESENCE CONSOLE ---
const clientPresenceEngine = {
    // Stores presence variables locally inside the browser instance memory layer
    localUserCache: ['u/ArbitrageKing', 'u/TechKid', 'u/DevCretin'],
    
    renderList() {
        const listElement = document.getElementById('clientPresenceList');
        if (!listElement) return;
        
        // Wipe old DOM elements to clean local garbage collection/memory pipelines
        listElement.innerHTML = ''; 
        
        this.localUserCache.forEach(user => {
            const li = document.createElement('li');
            li.textContent = `${user} (Cached Client-Side)`;
            listElement.appendChild(li);
        });
        console.log("► Memory Engine: Handled client-side user array array safely inside DOM.");
    }
};

// --- START ENGINES ON LOAD ---
document.addEventListener('DOMContentLoaded', () => {
    tabController.init();
    clientPresenceEngine.renderList();

    // Run a sandbox diagnostic payload to verify the baseline processes operate smoothly
    const sandboxEssayPayload = "This is a dummy test text representing an intellectual essay structure. " + "word ".repeat(550); // Simulate a 550+ word essay
    const report = densityEngine.analyze(sandboxEssayPayload);

    // Bind analytical details directly back to the active page layer
    document.getElementById('densityOutput').textContent = report.calculatedStatus;
    document.getElementById('contentOutput').textContent = sandboxEssayPayload.substring(0, 120) + "...";
    
    if (report.requiresAiSummary) {
        document.getElementById('aiSummarySlot').innerHTML = `
            <div class="tldr-badge">🤖 [AUTOMATED DATA MINIMIZATION ENTRY]:</div>
            <p>User provided a wall of text. Core analysis indicates extreme density footprint.</p>
        `;
    }

    // Connect raw live chat button actions
    document.getElementById('sendRawChatBtn').addEventListener('click', () => {
        const input = document.getElementById('rawChatInput');
        if(input.value.trim() !== "") {
            const msgRow = document.createElement('div');
            msgRow.innerHTML = `<strong>u/LocalClient:</strong> ${input.value}`;
            document.getElementById('rawChatBox').appendChild(msgRow);
            input.value = '';
        }
    });
});
