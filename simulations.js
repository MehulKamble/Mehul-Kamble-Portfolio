/* -------------------------------------------------------------
   Mehul Kamble | Data Analyst Portfolio Simulations (SQL & K-Means)
   ------------------------------------------------------------- */

// Global state for simulations
document.addEventListener('DOMContentLoaded', () => {
    initSqlSimulator();
    initKMeansSimulator();
});

/* ==========================================================================
   SQL Fraud Detection Simulator
   ========================================================================== */

const TRANSACTION_DATABASE = [
    { id: "TXN-7402", customer: "CUST-104", amount: 1250, location: "Domestic", time: "14:22:10", risk_score: 12 },
    { id: "TXN-8901", customer: "CUST-582", amount: 89000, location: "Foreign", time: "03:12:45", risk_score: 92 },
    { id: "TXN-3211", customer: "CUST-219", amount: 420, location: "Domestic", time: "09:45:00", risk_score: 5 },
    { id: "TXN-9504", customer: "CUST-582", amount: 95000, location: "Foreign", time: "03:15:12", risk_score: 95 },
    { id: "TXN-1566", customer: "CUST-804", amount: 1500, location: "Domestic", time: "18:04:30", risk_score: 18 },
    { id: "TXN-6207", customer: "CUST-390", amount: 62000, location: "Domestic", time: "11:50:22", risk_score: 45 },
    { id: "TXN-1108", customer: "CUST-772", amount: 110000, location: "Foreign", time: "23:55:01", risk_score: 99 },
    { id: "TXN-0352", customer: "CUST-121", amount: 350, location: "Domestic", time: "08:12:00", risk_score: 8 },
    { id: "TXN-1490", customer: "CUST-491", amount: 1400, location: "Domestic", time: "16:40:15", risk_score: 10 },
    { id: "TXN-7512", customer: "CUST-650", amount: 75000, location: "Foreign", time: "04:02:18", risk_score: 78 }
];

function initSqlSimulator() {
    const runBtn = document.getElementById('runSqlBtn');
    const resetBtn = document.getElementById('resetSqlBtn');
    const preset1 = document.getElementById('presetAllBtn');
    const preset2 = document.getElementById('presetHighRiskBtn');
    const preset3 = document.getElementById('presetForeignBtn');
    const sqlEditor = document.getElementById('sqlEditor');
    const resultsBody = document.getElementById('sqlResultsBody');

    if (!runBtn) return;

    // Render initial table
    renderSqlTable(TRANSACTION_DATABASE);

    // Event Listeners for presets
    preset1.addEventListener('click', () => {
        sqlEditor.value = "SELECT * FROM banking_transactions;";
        setActivePreset(preset1);
    });

    preset2.addEventListener('click', () => {
        sqlEditor.value = "SELECT * \nFROM banking_transactions \nWHERE risk_score > 75;";
        setActivePreset(preset2);
    });

    preset3.addEventListener('click', () => {
        sqlEditor.value = "SELECT * \nFROM banking_transactions \nWHERE amount > 80000 \n  AND location = 'Foreign';";
        setActivePreset(preset3);
    });

    function setActivePreset(activeBtn) {
        [preset1, preset2, preset3].forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    // Run Query Handler
    runBtn.addEventListener('click', () => {
        // Show processing state
        resultsBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 30px; color: var(--text-secondary);">
                    <div style="display: inline-block; width: 24px; height: 24px; border: 3px solid rgba(139, 92, 246, 0.2); border-top-color: var(--primary-color); border-radius: 50%; animation: spin 0.8s linear infinite; margin-bottom: 10px;"></div>
                    <p>Executing SQL query on index ` + "`banking_transactions`" + `...</p>
                </td>
            </tr>
        `;

        setTimeout(() => {
            const queryText = sqlEditor.value.toLowerCase().replace(/\s+/g, ' ');
            let filteredData = [...TRANSACTION_DATABASE];

            // Simple client-side parsing of the custom presets/queries
            if (queryText.includes("where risk_score > 75") && queryText.includes("amount > 80000") && queryText.includes("location = 'foreign'")) {
                // Fraud Query
                filteredData = TRANSACTION_DATABASE.filter(t => t.risk_score > 75 || (t.amount > 80000 && t.location === 'Foreign'));
            } else if (queryText.includes("where risk_score > 75")) {
                filteredData = TRANSACTION_DATABASE.filter(t => t.risk_score > 75);
            } else if (queryText.includes("amount > 80000") && queryText.includes("location = 'foreign'")) {
                filteredData = TRANSACTION_DATABASE.filter(t => t.amount > 80000 && t.location === 'Foreign');
            } else if (queryText.includes("where location = 'foreign'")) {
                filteredData = TRANSACTION_DATABASE.filter(t => t.location === 'Foreign');
            } else if (queryText.includes("where amount >")) {
                // Grab the amount from query if possible
                const match = queryText.match(/amount\s*>\s*(\d+)/);
                if (match && match[1]) {
                    const amt = parseInt(match[1]);
                    filteredData = TRANSACTION_DATABASE.filter(t => t.amount > amt);
                }
            } else if (queryText.includes("where risk_score >")) {
                const match = queryText.match(/risk_score\s*>\s*(\d+)/);
                if (match && match[1]) {
                    const score = parseInt(match[1]);
                    filteredData = TRANSACTION_DATABASE.filter(t => t.risk_score > score);
                }
            }

            renderSqlTable(filteredData);
        }, 600);
    });

    resetBtn.addEventListener('click', () => {
        sqlEditor.value = "SELECT * \nFROM banking_transactions \nWHERE risk_score > 75 \n   OR (amount > 80000 AND location = 'Foreign');";
        setActivePreset(preset1); // reset preset active status
        renderSqlTable(TRANSACTION_DATABASE);
    });
}

function renderSqlTable(data) {
    const resultsBody = document.getElementById('sqlResultsBody');
    if (!resultsBody) return;

    if (data.length === 0) {
        resultsBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 25px; color: var(--text-muted);">
                    No transaction records matched the query criteria.
                </td>
            </tr>
        `;
        return;
    }

    resultsBody.innerHTML = data.map(t => {
        const isFraud = t.risk_score > 75 || (t.amount > 80000 && t.location === 'Foreign');
        const rowClass = isFraud ? 'class="fraud-row"' : '';
        const badge = isFraud ? '<span class="fraud-badge">Suspicious</span>' : '<span style="color: var(--accent-color); font-weight:600;">Normal</span>';
        
        // Format amount as currency
        const formattedAmount = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(t.amount);

        return `
            <tr ${rowClass}>
                <td style="font-family: monospace; font-weight: 600;">${t.id}</td>
                <td style="font-family: monospace; color: var(--text-secondary);">${t.customer}</td>
                <td style="font-weight: 600;">${formattedAmount}</td>
                <td>${t.location}</td>
                <td style="color: var(--text-muted);">${t.time}</td>
                <td>
                    <div style="display:flex; align-items:center; gap: 8px;">
                        <span>${t.risk_score}%</span>
                        ${badge}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}


/* ==========================================================================
   K-Means Customer Clustering Simulation
   ========================================================================== */

let canvas, ctx;
let points = [];
let centroids = [];
let k = 3;
let colors = [
    { fill: 'rgba(239, 68, 68, 0.75)', stroke: '#ef4444', text: 'Segment A (Low Inc / High Spend)' },
    { fill: 'rgba(59, 130, 246, 0.75)', stroke: '#3b82f6', text: 'Segment B (Mid Inc / Mid Spend)' },
    { fill: 'rgba(16, 185, 129, 0.75)', stroke: '#10b981', text: 'Segment C (High Inc / Low Spend)' }
];
let isClustered = false;
let autoInterval = null;

function initKMeansSimulator() {
    canvas = document.getElementById('kmeansCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    const generateBtn = document.getElementById('generatePointsBtn');
    const stepBtn = document.getElementById('kmeansStepBtn');
    const autoBtn = document.getElementById('kmeansAutoBtn');
    const resetBtn = document.getElementById('kmeansResetBtn');

    // Make canvas sharp on high DPI screens
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Initial load
    generateDataset();
    drawKMeans();

    generateBtn.addEventListener('click', () => {
        clearIntervals();
        generateDataset();
        drawKMeans();
    });

    stepBtn.addEventListener('click', () => {
        clearIntervals();
        runKMeansStep();
    });

    autoBtn.addEventListener('click', () => {
        if (autoInterval) {
            clearIntervals();
            autoBtn.textContent = 'Auto Run';
            autoBtn.classList.remove('active');
        } else {
            autoBtn.textContent = 'Pause';
            autoBtn.classList.add('active');
            autoInterval = setInterval(() => {
                const changed = runKMeansStep();
                if (!changed) {
                    clearIntervals();
                    autoBtn.textContent = 'Auto Run';
                    autoBtn.classList.remove('active');
                }
            }, 800);
        }
    });

    resetBtn.addEventListener('click', () => {
        clearIntervals();
        resetCentroids();
        drawKMeans();
    });
}

function clearIntervals() {
    if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
        const autoBtn = document.getElementById('kmeansAutoBtn');
        if (autoBtn) {
            autoBtn.textContent = 'Auto Run';
            autoBtn.classList.remove('active');
        }
    }
}

// Generates clusters of points to look like real data
function generateDataset() {
    points = [];
    centroids = [];
    isClustered = false;

    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    // Let's create three natural clusters
    // Cluster 1: Low Income (left), High Spending (top)
    createCluster(width * 0.25, height * 0.3, 30, 18);
    // Cluster 2: Mid Income (middle), Mid Spending (middle)
    createCluster(width * 0.5, height * 0.55, 35, 22);
    // Cluster 3: High Income (right), Low Spending (bottom)
    createCluster(width * 0.78, height * 0.75, 30, 20);

    // Add a few outliers
    for (let i = 0; i < 8; i++) {
        points.push({
            x: Math.random() * (width - 40) + 20,
            y: Math.random() * (height - 40) + 20,
            centroid: -1
        });
    }

    // Initialize 3 centroids in random positions
    for (let i = 0; i < k; i++) {
        centroids.push({
            x: Math.random() * (width - 80) + 40,
            y: Math.random() * (height - 80) + 40,
            prevX: 0,
            prevY: 0
        });
    }

    updateDashboardStats();
}

function createCluster(centerX, centerY, spread, count) {
    for (let i = 0; i < count; i++) {
        // Gaussian approximation
        const r = Math.random() * spread;
        const theta = Math.random() * Math.PI * 2;
        points.push({
            x: centerX + r * Math.cos(theta),
            y: centerY + r * Math.sin(theta),
            centroid: -1
        });
    }
}

function resetCentroids() {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    centroids = [];
    isClustered = false;

    // Reset centroids to new random positions
    for (let i = 0; i < k; i++) {
        centroids.push({
            x: Math.random() * (width - 80) + 40,
            y: Math.random() * (height - 80) + 40,
            prevX: 0,
            prevY: 0
        });
    }

    // Reset points cluster assignment
    points.forEach(p => p.centroid = -1);
    updateDashboardStats();
}

function runKMeansStep() {
    let changed = false;

    // Step A: Assign points to closest centroids
    points.forEach(p => {
        let minDist = Infinity;
        let bestCentroid = -1;

        centroids.forEach((c, idx) => {
            const dist = Math.hypot(p.x - c.x, p.y - c.y);
            if (dist < minDist) {
                minDist = dist;
                bestCentroid = idx;
            }
        });

        if (p.centroid !== bestCentroid) {
            p.centroid = bestCentroid;
            changed = true;
        }
    });

    // Step B: Recalculate centroids
    centroids.forEach((c, idx) => {
        c.prevX = c.x;
        c.prevY = c.y;

        const assignedPoints = points.filter(p => p.centroid === idx);
        if (assignedPoints.length > 0) {
            const sumX = assignedPoints.reduce((sum, p) => sum + p.x, 0);
            const sumY = assignedPoints.reduce((sum, p) => sum + p.y, 0);
            
            const newX = sumX / assignedPoints.length;
            const newY = sumY / assignedPoints.length;

            if (Math.abs(c.x - newX) > 0.1 || Math.abs(c.y - newY) > 0.1) {
                c.x = newX;
                c.y = newY;
                changed = true;
            }
        }
    });

    isClustered = true;
    drawKMeans();
    updateDashboardStats();

    return changed;
}

function drawKMeans() {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);

    // Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 40; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 40; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    // Draw Axes names (Income vs Spending)
    ctx.fillStyle = '#8b949e';
    ctx.font = '9px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Annual Income →', width - 15, height - 12);
    ctx.save();
    ctx.translate(15, 15);
    ctx.rotate(-Math.PI/2);
    ctx.textAlign = 'right';
    ctx.fillText('← Spending Score', 0, 0);
    ctx.restore();

    // Draw connection lines from points to centroids (optional / visual)
    if (isClustered) {
        points.forEach(p => {
            if (p.centroid !== -1) {
                ctx.beginPath();
                ctx.strokeStyle = colors[p.centroid].fill;
                ctx.lineWidth = 0.3;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(centroids[p.centroid].x, centroids[p.centroid].y);
                ctx.stroke();
            }
        });
    }

    // Draw Data Points
    points.forEach(p => {
        ctx.beginPath();
        if (p.centroid === -1) {
            ctx.fillStyle = '#8b949e';
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        } else {
            ctx.fillStyle = colors[p.centroid].fill;
            ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.strokeStyle = '#0d1117';
        ctx.lineWidth = 1.2;
        ctx.stroke();
    });

    // Draw Centroids
    centroids.forEach((c, idx) => {
        ctx.beginPath();
        ctx.fillStyle = colors[idx].stroke;
        // Large Cross/Triangle shape for Centroid
        ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Draw inner dot
        ctx.beginPath();
        ctx.fillStyle = '#0d1117';
        ctx.arc(c.x, c.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
}

function updateDashboardStats() {
    const listWrap = document.getElementById('kmeansClustersList');
    if (!listWrap) return;

    if (!isClustered) {
        listWrap.innerHTML = `
            <div style="color: var(--text-muted); text-align: center; padding: 20px 0;">
                Click "Run Step" or "Auto Run" to assign customers to segments.
            </div>
        `;
        return;
    }

    let statsHTML = '';
    centroids.forEach((c, idx) => {
        const count = points.filter(p => p.centroid === idx).length;
        const percentage = Math.round((count / points.length) * 100);
        const name = colors[idx].text;

        statsHTML += `
            <div style="background: rgba(255,255,255,0.02); border-left: 4px solid ${colors[idx].stroke}; padding: 12px 16px; border-radius: 4px; margin-bottom: 12px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                    <span style="font-weight:600; font-size:0.85rem;">${name}</span>
                    <span style="color: var(--primary-color); font-weight:700; font-size:0.85rem;">${count} Customers (${percentage}%)</span>
                </div>
                <div style="display:flex; gap:15px; font-size:0.75rem; color: var(--text-secondary);">
                    <span>Centroid X: ${Math.round(c.x)}</span>
                    <span>Centroid Y: ${Math.round(c.y)}</span>
                </div>
            </div>
        `;
    });

    listWrap.innerHTML = statsHTML;
}

// Handle window resizing for responsive canvas
window.addEventListener('resize', () => {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Cache current relative points
    const widthBefore = canvas.width / dpr;
    const heightBefore = canvas.height / dpr;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const widthAfter = rect.width;
    const heightAfter = rect.height;

    // Rescale points & centroids
    points.forEach(p => {
        p.x = (p.x / widthBefore) * widthAfter;
        p.y = (p.y / heightBefore) * heightAfter;
    });

    centroids.forEach(c => {
        c.x = (c.x / widthBefore) * widthAfter;
        c.y = (c.y / heightBefore) * heightAfter;
    });

    drawKMeans();
});
