const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');

app.use(cors());
app.use(express.json());

// --- DATABASE MOCK ---
let parkingData = {
    stats: {
        totalLots: 42,
        avgOccupancy: 78,
        violationsToday: 14,
        revenueToday: "1,24,567"
    },
    lots: [
        { id: 12, name: "Connaught Place", lotNumber: "12", capacity: 200, occupied: 150, status: "Violation", lastEntry: "10:42 AM", revenue: "12,450" },
        { id: 7, name: "Karol Bagh", lotNumber: "7", capacity: 100, occupied: 95, status: "Warning", lastEntry: "09:15 AM", revenue: "8,720" },
        { id: 3, name: "Rajouri Garden", lotNumber: "3", capacity: 120, occupied: 60, status: "Normal", lastEntry: "08:30 AM", revenue: "6,150" }
    ]
};

// --- API ENDPOINTS ---

// Get all dashboard data
app.get('/api/data', (req, res) => {
    res.json(parkingData);
});

// Simulate a car entry (Sensor Trigger)
app.post('/api/entry', (req, res) => {
    const { lotId } = req.body;
    const lot = parkingData.lots.find(l => l.id === lotId);
    if (lot) {
        lot.occupied++;
        // If it goes over capacity, change status to Violation
        if (lot.occupied > lot.capacity) lot.status = "Violation";
        res.json({ success: true, newCount: lot.occupied });
    } else {
        res.status(404).json({ error: "Lot not found" });
    }
});

// --- FRONTEND SERVING ---
// This serves the HTML page when you visit http://localhost:3000
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MCD Smart Parking Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">
</head>
<body class="bg-gray-50 min-h-screen">
    <div class="flex">
        <div class="w-64 bg-white shadow-md h-screen sticky top-0">
            <div class="p-4 border-b">
                <h1 class="text-xl font-bold text-blue-700">MCD Parking</h1>
                <p class="text-sm text-gray-500">Admin Panel</p>
            </div>
            <nav class="mt-4">
                <a href="#" class="flex items-center px-4 py-3 text-blue-700 bg-blue-50 border-l-4 border-blue-700">
                    <i class="fas fa-tachometer-alt mr-3"></i> Dashboard
                </a>
            </nav>
        </div>

        <div class="flex-1 p-8">
            <header class="flex justify-between items-center mb-8">
                <h2 class="text-2xl font-bold text-gray-800">Live Enforcement Monitor</h2>
                <button onclick="refreshData()" class="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
                    <i class="fas fa-sync-alt mr-2"></i> Refresh Data
                </button>
            </header>

            <div id="stats-container" class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                </div>

            <h3 class="font-bold text-lg mb-4 text-gray-700">Current Lot Status</h3>
            <div id="lots-container" class="grid grid-cols-1 md:grid-cols-3 gap-4">
                </div>
        </div>
    </div>

    <script>
        async function refreshData() {
            const response = await fetch('/api/data');
            const data = await response.json();
            
            // 1. Update Stats
            const statsHtml = \`
                <div class="bg-white p-6 rounded-lg shadow">
                    <p class="text-gray-500">Total Lots</p>
                    <h3 class="text-2xl font-bold">\${data.stats.totalLots}</h3>
                </div>
                <div class="bg-white p-6 rounded-lg shadow text-green-600">
                    <p class="text-gray-500">Avg Occupancy</p>
                    <h3 class="text-2xl font-bold">\${data.stats.avgOccupancy}%</h3>
                </div>
                <div class="bg-white p-6 rounded-lg shadow text-red-600">
                    <p class="text-gray-500">Violations Today</p>
                    <h3 class="text-2xl font-bold">\${data.stats.violationsToday}</h3>
                </div>
                <div class="bg-white p-6 rounded-lg shadow text-blue-800">
                    <p class="text-gray-500">Revenue (INR)</p>
                    <h3 class="text-2xl font-bold">₹\${data.stats.revenueToday}</h3>
                </div>
            \`;
            document.getElementById('stats-container').innerHTML = statsHtml;

            // 2. Update Parking Cards
            const lotsHtml = data.lots.map(lot => {
                const percent = (lot.occupied / lot.capacity) * 100;
                const color = percent > 100 ? 'red' : (percent > 90 ? 'yellow' : 'green');
                
                return \`
                <div class="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                    <div class="flex justify-between items-start">
                        <div>
                            <h4 class="font-bold">\${lot.name}</h4>
                            <p class="text-xs text-gray-500">ID: \${lot.lotNumber}</p>
                        </div>
                        <span class="px-2 py-1 bg-\${color}-100 text-\${color}-800 text-xs rounded-full font-bold">
                            \${lot.status}
                        </span>
                    </div>
                    <div class="mt-4">
                        <div class="flex justify-between text-sm mb-1">
                            <span>\${lot.occupied} / \${lot.capacity} Cars</span>
                            <span>\${Math.round(percent)}%</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="bg-\${color}-500 h-2 rounded-full" style="width: \${Math.min(percent, 100)}%"></div>
                        </div>
                    </div>
                    <div class="mt-4 flex justify-between text-xs text-gray-400">
                         <span>Last Entry: \${lot.lastEntry}</span>
                         <span class="text-gray-700 font-bold">₹\${lot.revenue}</span>
                    </div>
                </div>
                \`;
            }).join('');
            document.getElementById('lots-container').innerHTML = lotsHtml;
        }

        // Auto-refresh every 5 seconds
        setInterval(refreshData, 5000);
        window.onload = refreshData;
    </script>
</body>
</html>
    `);
});

const PORT = 3000;

console.log('Attempting to start server on port', PORT);
const server = app.listen(PORT, () => {
    console.log(`✅ Server started: http://localhost:${PORT}`);
});

server.on('error', (err) => {
    console.error('Server failed to start:', err && err.message ? err.message : err);
});