const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const app = express();

app.use(cors());
app.use(express.json());

// --- CONFIGURE FILE UPLOAD ---
const storage = multer.memoryStorage();
const upload = multer({ storage: storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB limit

// --- DATABASE MOCK ---
// Stores recorded oral histories
let stories = [
    {
        id: '1',
        title: 'The Legend of the First Harvest',
        language: 'Nahuatl',
        elderName: 'María González',
        recordedDate: '2026-01-15',
        duration: '3:42',
        transcription: 'In illo tempore, quando primae gentes terram colebant...',
        translation: 'In ancient times, when the first people cultivated the land...',
        audioData: null, // In real app, would store file path or blob
        status: 'processed',
        questCreated: true
    },
    {
        id: '2',
        title: 'How Coyote Brought Fire',
        language: 'Lakota',
        elderName: 'Joseph Running Bear',
        recordedDate: '2026-01-20',
        duration: '5:18',
        transcription: 'Šuŋgmánitu tȟáŋka waŋží pȟéta kʼu...',
        translation: 'Long ago, Coyote brought fire to the people...',
        audioData: null,
        status: 'processed',
        questCreated: true
    }
];

// Stores quest-lines generated from stories
let quests = [
    {
        id: 'q1',
        storyId: '1',
        title: 'Journey of the First Harvest',
        language: 'Nahuatl',
        difficulty: 'Beginner',
        totalSteps: 5,
        completedBy: 12,
        steps: [
            {
                step: 1,
                phrase: 'In illo tempore',
                translation: 'In ancient times',
                task: 'Listen and repeat',
                completed: false
            },
            {
                step: 2,
                phrase: 'quando primae gentes',
                translation: 'when the first people',
                task: 'Match words to images',
                completed: false
            },
            {
                step: 3,
                phrase: 'terram colebant',
                translation: 'cultivated the land',
                task: 'Fill in the blank',
                completed: false
            },
            {
                step: 4,
                phrase: 'maiz autem sacrum erat',
                translation: 'corn was sacred',
                task: 'Translate the phrase',
                completed: false
            },
            {
                step: 5,
                phrase: 'et omnes gentes nutriebat',
                translation: 'and nourished all people',
                task: 'Complete the story',
                completed: false
            }
        ]
    },
    {
        id: 'q2',
        storyId: '2',
        title: 'The Fire Bringer',
        language: 'Lakota',
        difficulty: 'Intermediate',
        totalSteps: 6,
        completedBy: 8,
        steps: [
            {
                step: 1,
                phrase: 'Šuŋgmánitu tȟáŋka',
                translation: 'Coyote',
                task: 'Learn the word',
                completed: false
            },
            {
                step: 2,
                phrase: 'pȟéta kʼu',
                translation: 'brought fire',
                task: 'Listen and repeat',
                completed: false
            },
            {
                step: 3,
                phrase: 'oyáte kiŋ',
                translation: 'to the people',
                task: 'Match words',
                completed: false
            },
            {
                step: 4,
                phrase: 'waŋží ehanna',
                translation: 'long ago',
                task: 'Speak the phrase',
                completed: false
            },
            {
                step: 5,
                phrase: 'wičhóni yuha ahi',
                translation: 'brought life',
                task: 'Translate',
                completed: false
            },
            {
                step: 6,
                phrase: 'hečhel oyáte ni',
                translation: 'thus the people lived',
                task: 'Complete the quest',
                completed: false
            }
        ]
    }
];

// User progress tracking
let userProgress = {
    userId: 'user123',
    completedQuests: [],
    currentQuest: 'q1',
    currentStep: 1,
    totalPoints: 150,
    level: 3,
    achievements: [
        { name: 'First Recording', icon: '🎤', earnedDate: '2026-01-16' },
        { name: 'Language Explorer', icon: '🌍', earnedDate: '2026-01-22' }
    ]
};

// --- API ENDPOINTS ---

// Get dashboard statistics
app.get('/api/stats', (req, res) => {
    res.json({
        totalStories: stories.length,
        totalQuests: quests.length,
        languagesPreserved: [...new Set(stories.map(s => s.language))].length,
        totalUsers: 47,
        userProgress: userProgress
    });
});

// Get all stories (archive)
app.get('/api/stories', (req, res) => {
    res.json(stories);
});

// Get a specific story
app.get('/api/stories/:id', (req, res) => {
    const story = stories.find(s => s.id === req.params.id);
    if (story) {
        res.json(story);
    } else {
        res.status(404).json({ error: 'Story not found' });
    }
});

// Upload a new recording
app.post('/api/stories/upload', upload.single('audio'), (req, res) => {
    const { title, language, elderName } = req.body;

    if (!title || !language || !elderName) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Mock AI processing - in real app would call transcription/translation API
    const newStory = {
        id: uuidv4(),
        title,
        language,
        elderName,
        recordedDate: new Date().toISOString().split('T')[0],
        duration: '0:00', // Would be calculated from audio
        transcription: 'Processing...',
        translation: 'Processing...',
        audioData: req.file ? req.file.buffer : null,
        status: 'processing',
        questCreated: false
    };

    stories.push(newStory);

    // Simulate AI processing with timeout
    setTimeout(() => {
        const story = stories.find(s => s.id === newStory.id);
        if (story) {
            story.status = 'processed';
            story.transcription = `[Transcribed text in ${language}]`;
            story.translation = `[Translated text in English]`;
            story.duration = '2:34';
        }
    }, 3000);

    res.json({
        success: true,
        storyId: newStory.id,
        message: 'Story uploaded successfully. AI processing started.'
    });
});

// Get all quests
app.get('/api/quests', (req, res) => {
    res.json(quests);
});

// Get a specific quest
app.get('/api/quests/:id', (req, res) => {
    const quest = quests.find(q => q.id === req.params.id);
    if (quest) {
        res.json(quest);
    } else {
        res.status(404).json({ error: 'Quest not found' });
    }
});

// Create quest from story (mock AI quest generation)
app.post('/api/quests/generate', (req, res) => {
    const { storyId } = req.body;
    const story = stories.find(s => s.id === storyId);

    if (!story) {
        return res.status(404).json({ error: 'Story not found' });
    }

    if (story.status !== 'processed') {
        return res.status(400).json({ error: 'Story is still processing' });
    }

    // Generate mock quest
    const newQuest = {
        id: uuidv4(),
        storyId: storyId,
        title: `Quest: ${story.title}`,
        language: story.language,
        difficulty: 'Beginner',
        totalSteps: 4,
        completedBy: 0,
        steps: [
            {
                step: 1,
                phrase: '[Key phrase 1]',
                translation: '[Translation 1]',
                task: 'Listen and repeat',
                completed: false
            },
            {
                step: 2,
                phrase: '[Key phrase 2]',
                translation: '[Translation 2]',
                task: 'Match words',
                completed: false
            },
            {
                step: 3,
                phrase: '[Key phrase 3]',
                translation: '[Translation 3]',
                task: 'Translate',
                completed: false
            },
            {
                step: 4,
                phrase: '[Key phrase 4]',
                translation: '[Translation 4]',
                task: 'Complete the quest',
                completed: false
            }
        ]
    };

    quests.push(newQuest);
    story.questCreated = true;

    res.json({
        success: true,
        questId: newQuest.id,
        message: 'Quest generated successfully!'
    });
});

// Update quest progress
app.post('/api/quests/:id/progress', (req, res) => {
    const { step, completed } = req.body;
    const quest = quests.find(q => q.id === req.params.id);

    if (!quest) {
        return res.status(404).json({ error: 'Quest not found' });
    }

    const questStep = quest.steps.find(s => s.step === step);
    if (questStep) {
        questStep.completed = completed;

        // Update user progress
        if (completed) {
            userProgress.totalPoints += 10;
            userProgress.currentStep = step + 1;
        }

        res.json({
            success: true,
            points: userProgress.totalPoints,
            nextStep: step + 1 <= quest.totalSteps ? step + 1 : null
        });
    } else {
        res.status(404).json({ error: 'Step not found' });
    }
});

// Get user progress
app.get('/api/user/progress', (req, res) => {
    res.json(userProgress);
});

// --- FRONTEND ---
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LingoHeritage - Preserve & Play</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        .tab-content { display: none; }
        .tab-content.active { display: block; }
        .quest-step { transition: all 0.3s ease; }
        .quest-step.completed { opacity: 0.6; background-color: #d1fae5; }
    </style>
</head>
<body class="bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen">
    <div class="container mx-auto px-4 py-6">
        <!-- Header -->
        <header class="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="text-3xl font-bold text-purple-700 flex items-center">
                        <i class="fas fa-book-open mr-3"></i>
                        LingoHeritage
                    </h1>
                    <p class="text-gray-600 mt-1">Preserve Languages, Play the Past</p>
                </div>
                <div class="text-right">
                    <div class="bg-purple-100 rounded-lg px-4 py-2">
                        <p class="text-sm text-gray-600">Your Level</p>
                        <p class="text-2xl font-bold text-purple-700" id="userLevel">3</p>
                    </div>
                    <p class="text-sm mt-2 text-purple-600 font-semibold">
                        <i class="fas fa-star"></i> <span id="userPoints">150</span> Points
                    </p>
                </div>
            </div>
        </header>

        <!-- Stats Dashboard -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div class="bg-white rounded-lg shadow p-4">
                <i class="fas fa-microphone text-3xl text-blue-500 mb-2"></i>
                <p class="text-gray-600 text-sm">Stories Recorded</p>
                <p class="text-2xl font-bold" id="totalStories">0</p>
            </div>
            <div class="bg-white rounded-lg shadow p-4">
                <i class="fas fa-gamepad text-3xl text-green-500 mb-2"></i>
                <p class="text-gray-600 text-sm">Active Quests</p>
                <p class="text-2xl font-bold" id="totalQuests">0</p>
            </div>
            <div class="bg-white rounded-lg shadow p-4">
                <i class="fas fa-globe text-3xl text-purple-500 mb-2"></i>
                <p class="text-gray-600 text-sm">Languages</p>
                <p class="text-2xl font-bold" id="languagesCount">0</p>
            </div>
            <div class="bg-white rounded-lg shadow p-4">
                <i class="fas fa-users text-3xl text-orange-500 mb-2"></i>
                <p class="text-gray-600 text-sm">Community Users</p>
                <p class="text-2xl font-bold" id="totalUsers">0</p>
            </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="bg-white rounded-lg shadow mb-6">
            <div class="flex border-b">
                <button onclick="switchTab('record')" class="tab-btn px-6 py-4 font-semibold text-purple-700 border-b-2 border-purple-700">
                    <i class="fas fa-microphone mr-2"></i>Record Story
                </button>
                <button onclick="switchTab('archive')" class="tab-btn px-6 py-4 font-semibold text-gray-600 hover:text-purple-700">
                    <i class="fas fa-archive mr-2"></i>Archive
                </button>
                <button onclick="switchTab('quests')" class="tab-btn px-6 py-4 font-semibold text-gray-600 hover:text-purple-700">
                    <i class="fas fa-gamepad mr-2"></i>Play Quests
                </button>
            </div>

            <!-- Record Tab -->
            <div id="record" class="tab-content active p-6">
                <h2 class="text-xl font-bold mb-4 text-gray-800">
                    <i class="fas fa-circle text-red-500 mr-2"></i>Record an Oral History
                </h2>
                <p class="text-gray-600 mb-6">Record elders telling traditional stories to preserve language and culture for future generations.</p>

                <form id="uploadForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-semibold mb-2">Story Title</label>
                        <input type="text" id="storyTitle" class="w-full border rounded-lg px-4 py-2" placeholder="e.g., The Legend of the Moon">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold mb-2">Language</label>
                        <input type="text" id="storyLanguage" class="w-full border rounded-lg px-4 py-2" placeholder="e.g., Nahuatl, Lakota, Cherokee">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold mb-2">Elder's Name</label>
                        <input type="text" id="elderName" class="w-full border rounded-lg px-4 py-2" placeholder="e.g., María González">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold mb-2">Audio Recording (optional for demo)</label>
                        <input type="file" id="audioFile" accept="audio/*" class="w-full border rounded-lg px-4 py-2">
                    </div>
                    <button type="submit" class="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 w-full">
                        <i class="fas fa-upload mr-2"></i>Upload & Process with AI
                    </button>
                </form>
                <div id="uploadStatus" class="mt-4"></div>
            </div>

            <!-- Archive Tab -->
            <div id="archive" class="tab-content p-6">
                <h2 class="text-xl font-bold mb-4 text-gray-800">
                    <i class="fas fa-archive mr-2"></i>Story Archive
                </h2>
                <div id="storiesContainer" class="space-y-4">
                    <!-- Stories will be loaded here -->
                </div>
            </div>

            <!-- Quests Tab -->
            <div id="quests" class="tab-content p-6">
                <h2 class="text-xl font-bold mb-4 text-gray-800">
                    <i class="fas fa-gamepad mr-2"></i>Interactive Quest-lines
                </h2>
                <div id="questsContainer" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <!-- Quests will be loaded here -->
                </div>
            </div>
        </div>
    </div>

    <script>
        let currentTab = 'record';

        function switchTab(tabName) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });

            // Reset all tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('text-purple-700', 'border-b-2', 'border-purple-700');
                btn.classList.add('text-gray-600');
            });

            // Show selected tab
            document.getElementById(tabName).classList.add('active');

            // Highlight selected button
            event.target.closest('.tab-btn').classList.add('text-purple-700', 'border-b-2', 'border-purple-700');
            event.target.closest('.tab-btn').classList.remove('text-gray-600');

            currentTab = tabName;

            if (tabName === 'archive') loadStories();
            if (tabName === 'quests') loadQuests();
        }

        async function loadStats() {
            const response = await fetch('/api/stats');
            const data = await response.json();

            document.getElementById('totalStories').textContent = data.totalStories;
            document.getElementById('totalQuests').textContent = data.totalQuests;
            document.getElementById('languagesCount').textContent = data.languagesPreserved;
            document.getElementById('totalUsers').textContent = data.totalUsers;
            document.getElementById('userLevel').textContent = data.userProgress.level;
            document.getElementById('userPoints').textContent = data.userProgress.totalPoints;
        }

        async function loadStories() {
            const response = await fetch('/api/stories');
            const stories = await response.json();

            const container = document.getElementById('storiesContainer');
            container.innerHTML = stories.map(story => \`
                <div class="bg-gradient-to-r from-blue-50 to-purple-50 border border-purple-200 rounded-lg p-4 hover:shadow-lg transition">
                    <div class="flex justify-between items-start">
                        <div class="flex-1">
                            <h3 class="font-bold text-lg text-purple-800">\${story.title}</h3>
                            <p class="text-sm text-gray-600">by \${story.elderName}</p>
                            <div class="flex gap-4 mt-2 text-xs text-gray-500">
                                <span><i class="fas fa-language mr-1"></i>\${story.language}</span>
                                <span><i class="fas fa-clock mr-1"></i>\${story.duration}</span>
                                <span><i class="fas fa-calendar mr-1"></i>\${story.recordedDate}</span>
                            </div>
                        </div>
                        <span class="px-3 py-1 rounded-full text-xs font-semibold \${story.status === 'processed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}">
                            \${story.status === 'processed' ? '✓ Processed' : '⏳ Processing'}
                        </span>
                    </div>
                    <div class="mt-4 p-3 bg-white rounded border-l-4 border-purple-500">
                        <p class="text-sm text-gray-700 italic">"\${story.translation}"</p>
                    </div>
                    \${story.questCreated ?
                        '<div class="mt-3 text-sm text-green-600 font-semibold"><i class="fas fa-check-circle mr-1"></i>Quest Available</div>' :
                        story.status === 'processed' ?
                            \`<button onclick="generateQuest('\${story.id}')" class="mt-3 bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700"><i class="fas fa-magic mr-2"></i>Generate Quest</button>\` :
                            ''
                    }
                </div>
            \`).join('');
        }

        async function loadQuests() {
            const response = await fetch('/api/quests');
            const quests = await response.json();

            const container = document.getElementById('questsContainer');
            container.innerHTML = quests.map(quest => \`
                <div class="bg-white border-2 border-purple-300 rounded-lg p-4 hover:shadow-xl transition cursor-pointer" onclick="playQuest('\${quest.id}')">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-bold text-lg text-purple-800">\${quest.title}</h3>
                        <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">\${quest.difficulty}</span>
                    </div>
                    <p class="text-sm text-gray-600 mb-3">
                        <i class="fas fa-language mr-1"></i>\${quest.language}
                    </p>
                    <div class="flex justify-between text-sm mb-3">
                        <span class="text-gray-600"><i class="fas fa-tasks mr-1"></i>\${quest.totalSteps} Steps</span>
                        <span class="text-purple-600 font-semibold"><i class="fas fa-users mr-1"></i>\${quest.completedBy} completed</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-purple-600 h-2 rounded-full" style="width: 0%"></div>
                    </div>
                    <button class="mt-4 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700">
                        <i class="fas fa-play mr-2"></i>Start Quest
                    </button>
                </div>
            \`).join('');
        }

        function playQuest(questId) {
            fetch(\`/api/quests/\${questId}\`)
                .then(res => res.json())
                .then(quest => {
                    const modal = \`
                        <div id="questModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                                <div class="flex justify-between items-start mb-4">
                                    <h2 class="text-2xl font-bold text-purple-800">\${quest.title}</h2>
                                    <button onclick="closeQuestModal()" class="text-gray-500 hover:text-gray-700">
                                        <i class="fas fa-times text-2xl"></i>
                                    </button>
                                </div>
                                <div class="mb-6">
                                    <div class="flex justify-between text-sm mb-2">
                                        <span class="text-gray-600">Progress</span>
                                        <span class="text-purple-600 font-semibold">Step 1/\${quest.totalSteps}</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-3">
                                        <div class="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full" style="width: \${(1/quest.totalSteps)*100}%"></div>
                                    </div>
                                </div>
                                <div class="space-y-4">
                                    \${quest.steps.map((step, idx) => \`
                                        <div class="quest-step \${step.completed ? 'completed' : ''} border-2 \${step.step === 1 ? 'border-purple-500 bg-purple-50' : 'border-gray-200'} rounded-lg p-4">
                                            <div class="flex justify-between items-start mb-2">
                                                <h4 class="font-bold text-purple-700">Step \${step.step}: \${step.task}</h4>
                                                \${step.completed ? '<i class="fas fa-check-circle text-green-500 text-xl"></i>' : ''}
                                            </div>
                                            <div class="bg-white rounded p-3 mb-2 border-l-4 border-purple-400">
                                                <p class="font-semibold text-lg mb-1">\${step.phrase}</p>
                                                <p class="text-gray-600 italic">\${step.translation}</p>
                                            </div>
                                            \${step.step === 1 ? \`
                                                <button onclick="completeStep('\${quest.id}', \${step.step})" class="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 mt-2">
                                                    <i class="fas fa-check mr-2"></i>Complete Step
                                                </button>
                                            \` : ''}
                                        </div>
                                    \`).join('')}
                                </div>
                            </div>
                        </div>
                    \`;
                    document.body.insertAdjacentHTML('beforeend', modal);
                });
        }

        function closeQuestModal() {
            const modal = document.getElementById('questModal');
            if (modal) modal.remove();
        }

        async function completeStep(questId, step) {
            const response = await fetch(\`/api/quests/\${questId}/progress\`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ step, completed: true })
            });
            const data = await response.json();

            if (data.success) {
                alert(\`Great job! +10 points! Total: \${data.points} points\`);
                closeQuestModal();
                playQuest(questId);
                loadStats();
            }
        }

        async function generateQuest(storyId) {
            const response = await fetch('/api/quests/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ storyId })
            });
            const data = await response.json();

            if (data.success) {
                alert('Quest generated successfully! Check the Quests tab.');
                loadStories();
                loadStats();
            }
        }

        // Upload form handler
        document.getElementById('uploadForm').addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData();
            formData.append('title', document.getElementById('storyTitle').value);
            formData.append('language', document.getElementById('storyLanguage').value);
            formData.append('elderName', document.getElementById('elderName').value);

            const audioFile = document.getElementById('audioFile').files[0];
            if (audioFile) {
                formData.append('audio', audioFile);
            }

            const statusDiv = document.getElementById('uploadStatus');
            statusDiv.innerHTML = '<p class="text-blue-600"><i class="fas fa-spinner fa-spin mr-2"></i>Uploading and processing...</p>';

            const response = await fetch('/api/stories/upload', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (data.success) {
                statusDiv.innerHTML = '<p class="text-green-600 font-semibold"><i class="fas fa-check-circle mr-2"></i>Story uploaded! AI is transcribing and translating...</p>';
                document.getElementById('uploadForm').reset();

                setTimeout(() => {
                    statusDiv.innerHTML = '';
                    loadStats();
                }, 3000);
            } else {
                statusDiv.innerHTML = \`<p class="text-red-600"><i class="fas fa-exclamation-circle mr-2"></i>\${data.error}</p>\`;
            }
        });

        // Initialize
        window.onload = () => {
            loadStats();
            loadStories();
        };

        // Auto-refresh stats
        setInterval(loadStats, 10000);
    </script>
</body>
</html>
    `);
});

const PORT = 3000;

console.log('Starting LingoHeritage server...');
const server = app.listen(PORT, () => {
    console.log(`✅ LingoHeritage server running: http://localhost:${PORT}`);
    console.log('📚 Preserving languages and cultures through gamification');
});

server.on('error', (err) => {
    console.error('Server failed to start:', err && err.message ? err.message : err);
});
