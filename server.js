const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');

app.use(cors());
app.use(express.json());

// --- DATABASE MOCK ---
let stories = [
    {
        id: 1,
        title: "The Legend of the Mountain Spirit",
        elder: "Grandmother Chen",
        language: "Mandarin",
        originalLanguage: "Mandarin",
        audioUrl: "/audio/story1.mp3",
        duration: "5:23",
        transcription: "很久以前，在这座山上住着一位善良的山神。每当村民遇到困难，山神都会化作老人出现，给予他们智慧和帮助...",
        translation: "Long ago, a kind mountain spirit lived on this mountain. Whenever villagers faced difficulties, the spirit would appear as an old person, offering wisdom and help...",
        culturalContext: "This story teaches respect for nature and the importance of community wisdom passed down through generations.",
        tags: ["folklore", "nature", "wisdom"],
        createdAt: "2026-01-15T10:30:00Z",
        questGenerated: true
    },
    {
        id: 2,
        title: "The First Harvest Festival",
        elder: "Elder Kofi",
        language: "Akan",
        originalLanguage: "Akan",
        audioUrl: "/audio/story2.mp3",
        duration: "7:45",
        transcription: "Ɛberɛ a yɛn nananom dii kan yɛɛ otwa afahyɛ no, na wɔde ayɛyie ne aseda ba...",
        translation: "When our ancestors first celebrated the harvest festival, they came with joy and thanksgiving...",
        culturalContext: "This story explains the origins of the harvest festival and the values of gratitude and sharing in Akan culture.",
        tags: ["festival", "tradition", "gratitude"],
        createdAt: "2026-01-20T14:15:00Z",
        questGenerated: true
    },
    {
        id: 3,
        title: "The Weaver's Secret",
        elder: "Abuela Maria",
        language: "Quechua",
        originalLanguage: "Quechua",
        audioUrl: "/audio/story3.mp3",
        duration: "6:12",
        transcription: "Ñawpaq pachakunapi, huk sumaq away yachaq warmi tiyakurqan...",
        translation: "In ancient times, there lived a skilled weaver woman...",
        culturalContext: "This story preserves traditional weaving knowledge and the spiritual significance of textile patterns.",
        tags: ["crafts", "tradition", "spirituality"],
        createdAt: "2026-01-22T09:00:00Z",
        questGenerated: false
    }
];

let quests = [
    {
        id: 1,
        storyId: 1,
        title: "Journey to the Mountain Spirit",
        description: "Follow the path of ancient wisdom and learn the language of the mountain",
        difficulty: "beginner",
        estimatedTime: "15 min",
        languagePoints: ["Greetings in Mandarin", "Nature vocabulary", "Respect phrases"],
        culturalPoints: ["Mountain worship traditions", "Elder respect customs", "Community values"],
        stages: [
            {
                id: 1,
                type: "listen",
                title: "Listen to the Elder",
                content: "Listen to Grandmother Chen tell the beginning of the story",
                audioSegment: "0:00-1:30",
                transcription: "很久以前，在这座山上住着一位善良的山神...",
                translation: "Long ago, a kind mountain spirit lived on this mountain...",
                completed: false
            },
            {
                id: 2,
                type: "vocabulary",
                title: "Learn Key Words",
                content: "Master these important words from the story",
                words: [
                    { original: "山神", pinyin: "shān shén", translation: "mountain spirit", audio: "/audio/word1.mp3" },
                    { original: "村民", pinyin: "cūn mín", translation: "villagers", audio: "/audio/word2.mp3" },
                    { original: "智慧", pinyin: "zhì huì", translation: "wisdom", audio: "/audio/word3.mp3" }
                ],
                completed: false
            },
            {
                id: 3,
                type: "choice",
                title: "The Villager's Dilemma",
                content: "A villager's crops are failing. What should they do according to the story?",
                question: "What would the mountain spirit advise?",
                choices: [
                    { id: "a", text: "Ask the mountain spirit for help with respect", correct: true, feedback: "Correct! The story teaches us to approach nature and spirits with respect." },
                    { id: "b", text: "Demand immediate help", correct: false, feedback: "Remember, the story emphasizes respect and patience." },
                    { id: "c", text: "Give up on the crops", correct: false, feedback: "The mountain spirit teaches perseverance and seeking wisdom." }
                ],
                completed: false
            },
            {
                id: 4,
                type: "cultural",
                title: "Cultural Wisdom",
                content: "Reflect on the cultural meaning",
                question: "What does this story teach about the relationship between people and nature?",
                insight: "This story teaches that nature is not just a resource, but a living presence deserving of respect. The mountain spirit represents the wisdom that comes from living in harmony with the natural world.",
                completed: false
            },
            {
                id: 5,
                type: "repeat",
                title: "Practice Speaking",
                content: "Practice saying this phrase in Mandarin",
                phrase: "请山神帮助我们",
                pinyin: "qǐng shān shén bāng zhù wǒ men",
                translation: "Please, mountain spirit, help us",
                audioExample: "/audio/phrase1.mp3",
                completed: false
            }
        ],
        rewards: {
            points: 100,
            badge: "Mountain Wisdom Seeker",
            unlockedContent: "Behind the scenes: Grandmother Chen's personal connection to this story"
        }
    },
    {
        id: 2,
        storyId: 2,
        title: "Harvest Festival Journey",
        description: "Experience the traditions of the first harvest celebration",
        difficulty: "intermediate",
        estimatedTime: "20 min",
        languagePoints: ["Akan greetings", "Festival vocabulary", "Gratitude expressions"],
        culturalPoints: ["Harvest traditions", "Community celebration", "Ancestral respect"],
        stages: [
            {
                id: 1,
                type: "listen",
                title: "The Festival Begins",
                content: "Listen to Elder Kofi describe the festival preparations",
                audioSegment: "0:00-2:00",
                transcription: "Ɛberɛ a yɛn nananom dii kan yɛɛ otwa afahyɛ no...",
                translation: "When our ancestors first celebrated the harvest festival...",
                completed: false
            },
            {
                id: 2,
                type: "vocabulary",
                title: "Festival Words",
                content: "Learn the language of celebration",
                words: [
                    { original: "afahyɛ", translation: "festival", audio: "/audio/akan1.mp3" },
                    { original: "ayɛyie", translation: "joy/celebration", audio: "/audio/akan2.mp3" },
                    { original: "aseda", translation: "thanksgiving", audio: "/audio/akan3.mp3" }
                ],
                completed: false
            },
            {
                id: 3,
                type: "choice",
                title: "Sharing the Harvest",
                content: "The harvest is abundant. What does tradition say to do?",
                question: "How should the community share the harvest?",
                choices: [
                    { id: "a", text: "Share with elders and those in need first", correct: true, feedback: "Yes! Akan tradition emphasizes caring for elders and community members." },
                    { id: "b", text: "Keep it all for your family", correct: false, feedback: "The story teaches community sharing and gratitude." },
                    { id: "c", text: "Sell it all for profit", correct: false, feedback: "The festival celebrates gratitude and community, not just commerce." }
                ],
                completed: false
            }
        ],
        rewards: {
            points: 150,
            badge: "Harvest Keeper",
            unlockedContent: "Traditional Akan harvest songs and their meanings"
        }
    }
];

let users = [
    {
        id: 1,
        name: "Young Learner",
        role: "youth",
        progress: [
            { questId: 1, currentStage: 3, completedStages: [1, 2], score: 50, startedAt: "2026-01-25T10:00:00Z" }
        ],
        achievements: [
            { id: "first_quest", name: "First Steps", description: "Started your first quest", earnedAt: "2026-01-25T10:00:00Z" }
        ],
        totalPoints: 50,
        level: 1
    },
    {
        id: 2,
        name: "Grandmother Chen",
        role: "elder",
        storiesRecorded: [1],
        joinedAt: "2026-01-15T10:00:00Z"
    }
];

let achievements = [
    { id: "first_quest", name: "First Steps", description: "Started your first quest", icon: "🎯", points: 10 },
    { id: "first_complete", name: "Quest Completed", description: "Completed your first quest", icon: "⭐", points: 50 },
    { id: "language_learner", name: "Language Learner", description: "Learned 10 new words", icon: "📚", points: 25 },
    { id: "culture_keeper", name: "Culture Keeper", description: "Completed 3 cultural reflection stages", icon: "🏛️", points: 30 },
    { id: "elder_honor", name: "Elder's Honor", description: "Listened to 5 different elders", icon: "👴", points: 40 },
    { id: "story_recorder", name: "Story Recorder", description: "Recorded your first story", icon: "🎤", points: 100 }
];

// --- API ENDPOINTS ---

// Get all stories
app.get('/api/stories', (req, res) => {
    res.json(stories);
});

// Get single story
app.get('/api/stories/:id', (req, res) => {
    const story = stories.find(s => s.id === parseInt(req.params.id));
    if (story) {
        res.json(story);
    } else {
        res.status(404).json({ error: "Story not found" });
    }
});

// Create new story (recording)
app.post('/api/stories', (req, res) => {
    const { title, elder, language, culturalContext, tags } = req.body;
    const newStory = {
        id: stories.length + 1,
        title,
        elder,
        language,
        originalLanguage: language,
        audioUrl: `/audio/story${stories.length + 1}.mp3`,
        duration: "0:00",
        transcription: "[Transcription pending...]",
        translation: "[Translation pending...]",
        culturalContext: culturalContext || "",
        tags: tags || [],
        createdAt: new Date().toISOString(),
        questGenerated: false
    };
    stories.push(newStory);
    res.json({ success: true, story: newStory });
});

// Mock transcription endpoint
app.post('/api/stories/:id/transcribe', (req, res) => {
    const story = stories.find(s => s.id === parseInt(req.params.id));
    if (story) {
        // Mock AI transcription
        story.transcription = "[AI Generated Transcription] This is a mock transcription of the audio content...";
        res.json({ success: true, transcription: story.transcription });
    } else {
        res.status(404).json({ error: "Story not found" });
    }
});

// Mock translation endpoint
app.post('/api/stories/:id/translate', (req, res) => {
    const { targetLanguage } = req.body;
    const story = stories.find(s => s.id === parseInt(req.params.id));
    if (story) {
        // Mock AI translation
        story.translation = `[AI Generated Translation to ${targetLanguage}] This is a mock translation of the story...`;
        res.json({ success: true, translation: story.translation });
    } else {
        res.status(404).json({ error: "Story not found" });
    }
});

// Generate quest from story
app.post('/api/stories/:id/generate-quest', (req, res) => {
    const story = stories.find(s => s.id === parseInt(req.params.id));
    if (story) {
        story.questGenerated = true;
        // In a real app, AI would generate quest stages here
        res.json({ success: true, message: "Quest generation started", storyId: story.id });
    } else {
        res.status(404).json({ error: "Story not found" });
    }
});

// Get all quests
app.get('/api/quests', (req, res) => {
    res.json(quests);
});

// Get single quest
app.get('/api/quests/:id', (req, res) => {
    const quest = quests.find(q => q.id === parseInt(req.params.id));
    if (quest) {
        res.json(quest);
    } else {
        res.status(404).json({ error: "Quest not found" });
    }
});

// Update quest progress
app.post('/api/quests/:questId/progress', (req, res) => {
    const { userId, stageId, completed } = req.body;
    const quest = quests.find(q => q.id === parseInt(req.params.questId));
    const user = users.find(u => u.id === userId);
    
    if (quest && user) {
        const stage = quest.stages.find(s => s.id === stageId);
        if (stage) {
            stage.completed = completed;
            
            // Update user progress
            let userProgress = user.progress.find(p => p.questId === quest.id);
            if (!userProgress) {
                userProgress = {
                    questId: quest.id,
                    currentStage: stageId,
                    completedStages: [],
                    score: 0,
                    startedAt: new Date().toISOString()
                };
                user.progress.push(userProgress);
            }
            
            if (completed && !userProgress.completedStages.includes(stageId)) {
                userProgress.completedStages.push(stageId);
                userProgress.score += 20;
                user.totalPoints += 20;
            }
            
            userProgress.currentStage = stageId + 1;
            
            res.json({ success: true, progress: userProgress, user });
        } else {
            res.status(404).json({ error: "Stage not found" });
        }
    } else {
        res.status(404).json({ error: "Quest or user not found" });
    }
});

// Get user profile and progress
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: "User not found" });
    }
});

// Get all achievements
app.get('/api/achievements', (req, res) => {
    res.json(achievements);
});

// Award achievement to user
app.post('/api/users/:userId/achievements', (req, res) => {
    const { achievementId } = req.body;
    const user = users.find(u => u.id === parseInt(req.params.userId));
    const achievement = achievements.find(a => a.id === achievementId);
    
    if (user && achievement) {
        const alreadyEarned = user.achievements.find(a => a.id === achievementId);
        if (!alreadyEarned) {
            user.achievements.push({
                ...achievement,
                earnedAt: new Date().toISOString()
            });
            user.totalPoints += achievement.points;
            res.json({ success: true, achievement, user });
        } else {
            res.json({ success: false, message: "Achievement already earned" });
        }
    } else {
        res.status(404).json({ error: "User or achievement not found" });
    }
});

// Get dashboard stats
app.get('/api/stats', (req, res) => {
    const stats = {
        totalStories: stories.length,
        totalQuests: quests.length,
        languagesPreserved: [...new Set(stories.map(s => s.language))].length,
        activeUsers: users.filter(u => u.role === 'youth').length,
        eldersContributing: users.filter(u => u.role === 'elder').length,
        totalCulturalPoints: quests.reduce((sum, q) => sum + (q.culturalPoints?.length || 0), 0)
    };
    res.json(stats);
});

// --- FRONTEND SERVING ---
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LingoHeritage - Preserve Culture Through Stories</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');
        
        body {
            font-family: 'Poppins', sans-serif;
        }
        
        .gradient-bg {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .card-hover {
            transition: all 0.3s ease;
        }
        
        .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
        
        .pulse-animation {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
        
        .recording-indicator {
            width: 12px;
            height: 12px;
            background: #ef4444;
            border-radius: 50%;
            animation: pulse 1.5s ease-in-out infinite;
        }
        
        .progress-bar {
            transition: width 0.5s ease;
        }
        
        .badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 600;
        }
        
        .tab-active {
            border-bottom: 3px solid #667eea;
            color: #667eea;
        }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Navigation -->
    <nav class="gradient-bg text-white shadow-lg">
        <div class="container mx-auto px-4 py-4">
            <div class="flex justify-between items-center">
                <div class="flex items-center space-x-3">
                    <div class="text-3xl">🌍</div>
                    <div>
                        <h1 class="text-2xl font-bold">LingoHeritage</h1>
                        <p class="text-sm opacity-90">Preserving Culture Through Stories</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <div class="text-right">
                        <p class="text-sm opacity-90">Welcome back</p>
                        <p class="font-semibold" id="user-name">Young Learner</p>
                    </div>
                    <div class="bg-white bg-opacity-20 rounded-full px-4 py-2">
                        <span class="font-bold" id="user-points">50</span> pts
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
        <!-- Tabs -->
        <div class="bg-white rounded-lg shadow-md mb-6">
            <div class="flex border-b">
                <button onclick="switchTab('explore')" id="tab-explore" class="px-6 py-4 font-semibold tab-active">
                    🎮 Explore Quests
                </button>
                <button onclick="switchTab('archive')" id="tab-archive" class="px-6 py-4 font-semibold text-gray-600 hover:text-gray-800">
                    📚 Story Archive
                </button>
                <button onclick="switchTab('record')" id="tab-record" class="px-6 py-4 font-semibold text-gray-600 hover:text-gray-800">
                    🎤 Record Story
                </button>
                <button onclick="switchTab('progress')" id="tab-progress" class="px-6 py-4 font-semibold text-gray-600 hover:text-gray-800">
                    📊 My Progress
                </button>
            </div>
        </div>

        <!-- Stats Dashboard -->
        <div id="stats-section" class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <!-- Stats will be loaded here -->
        </div>

        <!-- Explore Quests Tab -->
        <div id="content-explore" class="tab-content">
            <div class="mb-6">
                <h2 class="text-2xl font-bold text-gray-800 mb-2">Available Quest-Lines</h2>
                <p class="text-gray-600">Embark on interactive journeys through cultural stories</p>
            </div>
            <div id="quests-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Quests will be loaded here -->
            </div>
        </div>

        <!-- Story Archive Tab -->
        <div id="content-archive" class="tab-content hidden">
            <div class="mb-6">
                <h2 class="text-2xl font-bold text-gray-800 mb-2">Cultural Story Archive</h2>
                <p class="text-gray-600">Browse preserved oral histories from elders around the world</p>
            </div>
            <div id="stories-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Stories will be loaded here -->
            </div>
        </div>

        <!-- Record Story Tab -->
        <div id="content-record" class="tab-content hidden">
            <div class="max-w-3xl mx-auto">
                <div class="bg-white rounded-lg shadow-md p-8">
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">Record Your Story</h2>
                    <p class="text-gray-600 mb-6">Share your cultural heritage and wisdom with future generations</p>
                    
                    <form id="record-form" class="space-y-6">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Story Title</label>
                            <input type="text" id="story-title" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="e.g., The Legend of the Mountain Spirit" required>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Your Name (Elder)</label>
                            <input type="text" id="story-elder" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="e.g., Grandmother Chen" required>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Language</label>
                            <select id="story-language" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" required>
                                <option value="">Select language...</option>
                                <option value="Mandarin">Mandarin</option>
                                <option value="Akan">Akan</option>
                                <option value="Quechua">Quechua</option>
                                <option value="Navajo">Navajo</option>
                                <option value="Maori">Māori</option>
                                <option value="Yoruba">Yoruba</option>
                                <option value="Hawaiian">Hawaiian</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Cultural Context</label>
                            <textarea id="story-context" rows="3" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="What cultural values or traditions does this story teach?"></textarea>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Tags (comma-separated)</label>
                            <input type="text" id="story-tags" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="e.g., folklore, nature, wisdom">
                        </div>
                        
                        <div class="bg-purple-50 border-2 border-dashed border-purple-300 rounded-lg p-8 text-center">
                            <div class="mb-4">
                                <div class="text-6xl mb-2">🎤</div>
                                <p class="text-gray-700 font-semibold mb-2">Audio Recording</p>
                                <p class="text-sm text-gray-600">Click below to start recording your story</p>
                            </div>
                            <button type="button" id="record-btn" class="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition">
                                <span id="record-btn-text">🔴 Start Recording</span>
                            </button>
                            <div id="recording-status" class="mt-4 hidden">
                                <div class="flex items-center justify-center space-x-2">
                                    <div class="recording-indicator"></div>
                                    <span class="text-red-600 font-semibold">Recording... <span id="recording-time">0:00</span></span>
                                </div>
                            </div>
                        </div>
                        
                        <button type="submit" class="w-full gradient-bg text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition">
                            📤 Submit Story
                        </button>
                    </form>
                    
                    <div id="record-success" class="hidden mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                        <p class="text-green-800 font-semibold">✅ Story recorded successfully!</p>
                        <p class="text-green-700 text-sm mt-1">Your story will be transcribed and transformed into an interactive quest-line.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Progress Tab -->
        <div id="content-progress" class="tab-content hidden">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- User Stats Card -->
                <div class="bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">Your Stats</h3>
                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-600">Level</span>
                                <span class="font-bold text-purple-600" id="user-level">1</span>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-600">Total Points</span>
                                <span class="font-bold text-purple-600" id="user-total-points">50</span>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-600">Quests Started</span>
                                <span class="font-bold" id="quests-started">1</span>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-600">Quests Completed</span>
                                <span class="font-bold" id="quests-completed">0</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Achievements Card -->
                <div class="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
                    <div id="achievements-container" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Achievements will be loaded here -->
                    </div>
                </div>
                
                <!-- Active Quests -->
                <div class="lg:col-span-3 bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">Active Quests</h3>
                    <div id="active-quests-container">
                        <!-- Active quests will be loaded here -->
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Quest Modal -->
    <div id="quest-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="gradient-bg text-white p-6 rounded-t-lg">
                <div class="flex justify-between items-start">
                    <div>
                        <h2 id="modal-quest-title" class="text-2xl font-bold mb-2">Quest Title</h2>
                        <p id="modal-quest-description" class="opacity-90">Quest description</p>
                    </div>
                    <button onclick="closeQuestModal()" class="text-white hover:text-gray-200 text-2xl">&times;</button>
                </div>
                <div class="mt-4 flex items-center space-x-4 text-sm">
                    <span class="badge bg-white bg-opacity-20" id="modal-difficulty">Beginner</span>
                    <span>⏱️ <span id="modal-time">15 min</span></span>
                </div>
            </div>
            
            <div class="p-6">
                <!-- Progress Bar -->
                <div class="mb-6">
                    <div class="flex justify-between text-sm mb-2">
                        <span class="text-gray-600">Progress</span>
                        <span class="font-semibold"><span id="modal-progress-current">0</span> / <span id="modal-progress-total">5</span> stages</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-3">
                        <div id="modal-progress-bar" class="progress-bar bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full" style="width: 0%"></div>
                    </div>
                </div>
                
                <!-- Current Stage -->
                <div id="modal-stage-content" class="mb-6">
                    <!-- Stage content will be loaded here -->
                </div>
                
                <!-- Navigation -->
                <div class="flex justify-between items-center pt-4 border-t">
                    <button onclick="previousStage()" id="prev-btn" class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                        ← Previous
                    </button>
                    <button onclick="nextStage()" id="next-btn" class="gradient-bg text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
                        Next →
                    </button>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Global state
        let currentUser = { id: 1 };
        let currentQuest = null;
        let currentStageIndex = 0;
        let isRecording = false;
        let recordingStartTime = null;
        let recordingInterval = null;

        // Initialize app
        async function init() {
            await loadStats();
            await loadQuests();
            await loadStories();
            await loadUserProgress();
        }

        // Load dashboard stats
        async function loadStats() {
            const response = await fetch('/api/stats');
            const stats = await response.json();
            
            const statsHtml = \`
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">📖</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.totalStories}</div>
                    <div class="text-sm text-gray-600">Stories Preserved</div>
                </div>
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">🎮</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.totalQuests}</div>
                    <div class="text-sm text-gray-600">Quest-Lines</div>
                </div>
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">🌐</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.languagesPreserved}</div>
                    <div class="text-sm text-gray-600">Languages</div>
                </div>
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">👥</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.activeUsers}</div>
                    <div class="text-sm text-gray-600">Active Learners</div>
                </div>
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">👴</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.eldersContributing}</div>
                    <div class="text-sm text-gray-600">Elders</div>
                </div>
                <div class="bg-white rounded-lg shadow-md p-4 text-center card-hover">
                    <div class="text-3xl mb-2">🏛️</div>
                    <div class="text-2xl font-bold text-purple-600">\${stats.totalCulturalPoints}</div>
                    <div class="text-sm text-gray-600">Cultural Insights</div>
                </div>
            \`;
            
            document.getElementById('stats-section').innerHTML = statsHtml;
        }

        // Load quests
        async function loadQuests() {
            const response = await fetch('/api/quests');
            const quests = await response.json();
            
            const questsHtml = quests.map(quest => \`
                <div class="bg-white rounded-lg shadow-md overflow-hidden card-hover cursor-pointer" onclick="openQuest(\${quest.id})">
                    <div class="gradient-bg text-white p-4">
                        <h3 class="font-bold text-lg mb-1">\${quest.title}</h3>
                        <p class="text-sm opacity-90">\${quest.description}</p>
                    </div>
                    <div class="p-4">
                        <div class="flex items-center justify-between mb-3">
                            <span class="badge bg-purple-100 text-purple-800">\${quest.difficulty}</span>
                            <span class="text-sm text-gray-600">⏱️ \${quest.estimatedTime}</span>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div>
                                <span class="font-semibold text-gray-700">Learn:</span>
                                <span class="text-gray-600">\${quest.languagePoints.slice(0, 2).join(', ')}</span>
                            </div>
                            <div>
                                <span class="font-semibold text-gray-700">Discover:</span>
                                <span class="text-gray-600">\${quest.culturalPoints.slice(0, 2).join(', ')}</span>
                            </div>
                        </div>
                        <div class="mt-4 pt-3 border-t flex items-center justify-between">
                            <span class="text-sm text-gray-600">\${quest.stages.length} stages</span>
                            <span class="font-bold text-purple-600">+\${quest.rewards.points} pts</span>
                        </div>
                    </div>
                </div>
            \`).join('');
            
            document.getElementById('quests-container').innerHTML = questsHtml;
        }

        // Load stories
        async function loadStories() {
            const response = await fetch('/api/stories');
            const stories = await response.json();
            
            const storiesHtml = stories.map(story => \`
                <div class="bg-white rounded-lg shadow-md overflow-hidden card-hover">
                    <div class="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4">
                        <h3 class="font-bold text-lg mb-1">\${story.title}</h3>
                        <p class="text-sm opacity-90">by \${story.elder}</p>
                    </div>
                    <div class="p-4">
                        <div class="flex items-center space-x-2 mb-3">
                            <span class="badge bg-blue-100 text-blue-800">\${story.language}</span>
                            <span class="text-sm text-gray-600">🎵 \${story.duration}</span>
                            \${story.questGenerated ? '<span class="badge bg-green-100 text-green-800">✓ Quest Available</span>' : ''}
                        </div>
                        <p class="text-sm text-gray-600 mb-3">\${story.culturalContext.substring(0, 100)}...</p>
                        <div class="flex flex-wrap gap-1 mb-3">
                            \${story.tags.map(tag => \`<span class="badge bg-gray-100 text-gray-700">#\${tag}</span>\`).join('')}
                        </div>
                        <div class="text-xs text-gray-500">
                            Recorded \${new Date(story.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                </div>
            \`).join('');
            
            document.getElementById('stories-container').innerHTML = storiesHtml;
        }

        // Load user progress
        async function loadUserProgress() {
            const response = await fetch(\`/api/users/\${currentUser.id}\`);
            const user = await response.json();
            
            document.getElementById('user-name').textContent = user.name;
            document.getElementById('user-points').textContent = user.totalPoints;
            document.getElementById('user-level').textContent = user.level;
            document.getElementById('user-total-points').textContent = user.totalPoints;
            document.getElementById('quests-started').textContent = user.progress.length;
            document.getElementById('quests-completed').textContent = user.progress.filter(p => p.completedStages.length === 5).length;
            
            // Load achievements
            const achievementsResponse = await fetch('/api/achievements');
            const allAchievements = await achievementsResponse.json();
            
            const achievementsHtml = allAchievements.map(achievement => {
                const earned = user.achievements.find(a => a.id === achievement.id);
                return \`
                    <div class="border rounded-lg p-4 \${earned ? 'bg-yellow-50 border-yellow-300' : 'bg-gray-50 border-gray-200 opacity-60'}">
                        <div class="flex items-start space-x-3">
                            <div class="text-3xl">\${achievement.icon}</div>
                            <div class="flex-1">
                                <h4 class="font-bold text-gray-800">\${achievement.name}</h4>
                                <p class="text-sm text-gray-600">\${achievement.description}</p>
                                <div class="mt-2 flex items-center justify-between">
                                    <span class="text-sm font-semibold text-purple-600">+\${achievement.points} pts</span>
                                    \${earned ? \`<span class="text-xs text-green-600">✓ Earned \${new Date(earned.earnedAt).toLocaleDateString()}</span>\` : '<span class="text-xs text-gray-500">🔒 Locked</span>'}
                                </div>
                            </div>
                        </div>
                    </div>
                \`;
            }).join('');
            
            document.getElementById('achievements-container').innerHTML = achievementsHtml;
            
            // Load active quests
            if (user.progress.length > 0) {
                const activeQuestsHtml = await Promise.all(user.progress.map(async (progress) => {
                    const questResponse = await fetch(\`/api/quests/\${progress.questId}\`);
                    const quest = await questResponse.json();
                    const progressPercent = (progress.completedStages.length / quest.stages.length) * 100;
                    
                    return \`
                        <div class="border rounded-lg p-4 mb-4 hover:shadow-md transition cursor-pointer" onclick="openQuest(\${quest.id})">
                            <div class="flex justify-between items-start mb-3">
                                <div>
                                    <h4 class="font-bold text-gray-800">\${quest.title}</h4>
                                    <p class="text-sm text-gray-600">\${quest.description}</p>
                                </div>
                                <span class="font-bold text-purple-600">\${progress.score} pts</span>
                            </div>
                            <div class="mb-2">
                                <div class="flex justify-between text-sm mb-1">
                                    <span class="text-gray-600">Progress</span>
                                    <span class="font-semibold">\${progress.completedStages.length} / \${quest.stages.length} stages</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div class="progress-bar bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style="width: \${progressPercent}%"></div>
                                </div>
                            </div>
                        </div>
                    \`;
                }));
                
                document.getElementById('active-quests-container').innerHTML = activeQuestsHtml.join('');
            } else {
                document.getElementById('active-quests-container').innerHTML = '<p class="text-gray-500 text-center py-8">No active quests yet. Start your first quest from the Explore tab!</p>';
            }
        }

        // Tab switching
        function switchTab(tabName) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
            document.querySelectorAll('[id^="tab-"]').forEach(tab => {
                tab.classList.remove('tab-active', 'text-purple-600');
                tab.classList.add('text-gray-600');
            });
            
            // Show selected tab
            document.getElementById(\`content-\${tabName}\`).classList.remove('hidden');
            const activeTab = document.getElementById(\`tab-\${tabName}\`);
            activeTab.classList.add('tab-active');
            activeTab.classList.remove('text-gray-600');
        }

        // Open quest modal
        async function openQuest(questId) {
            const response = await fetch(\`/api/quests/\${questId}\`);
            currentQuest = await response.json();
            currentStageIndex = 0;
            
            document.getElementById('modal-quest-title').textContent = currentQuest.title;
            document.getElementById('modal-quest-description').textContent = currentQuest.description;
            document.getElementById('modal-difficulty').textContent = currentQuest.difficulty;
            document.getElementById('modal-time').textContent = currentQuest.estimatedTime;
            document.getElementById('modal-progress-total').textContent = currentQuest.stages.length;
            
            renderStage();
            document.getElementById('quest-modal').classList.remove('hidden');
        }

        // Close quest modal
        function closeQuestModal() {
            document.getElementById('quest-modal').classList.add('hidden');
            currentQuest = null;
        }

        // Render current stage
        function renderStage() {
            if (!currentQuest) return;
            
            const stage = currentQuest.stages[currentStageIndex];
            const completedCount = currentQuest.stages.filter(s => s.completed).length;
            const progressPercent = (completedCount / currentQuest.stages.length) * 100;
            
            document.getElementById('modal-progress-current').textContent = completedCount;
            document.getElementById('modal-progress-bar').style.width = progressPercent + '%';
            
            let stageHtml = '';
            
            if (stage.type === 'listen') {
                stageHtml = \`
                    <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-3">🎧 \${stage.title}</h3>
                        <p class="text-gray-700 mb-4">\${stage.content}</p>
                        <div class="bg-white rounded-lg p-4 mb-4">
                            <div class="flex items-center space-x-3 mb-3">
                                <button class="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-12 h-12 flex items-center justify-center">
                                    ▶️
                                </button>
                                <div class="flex-1">
                                    <div class="text-sm text-gray-600 mb-1">Audio Segment: \${stage.audioSegment}</div>
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="bg-purple-600 h-2 rounded-full" style="width: 0%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white rounded-lg p-4 mb-2">
                            <p class="font-semibold text-gray-700 mb-2">Original Text:</p>
                            <p class="text-gray-800 mb-3">\${stage.transcription}</p>
                            <p class="font-semibold text-gray-700 mb-2">Translation:</p>
                            <p class="text-gray-600">\${stage.translation}</p>
                        </div>
                    </div>
                \`;
            } else if (stage.type === 'vocabulary') {
                stageHtml = \`
                    <div class="bg-green-50 border border-green-200 rounded-lg p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-3">📚 \${stage.title}</h3>
                        <p class="text-gray-700 mb-4">\${stage.content}</p>
                        <div class="space-y-3">
                            \${stage.words.map(word => \`
                                <div class="bg-white rounded-lg p-4 flex items-center justify-between">
                                    <div class="flex-1">
                                        <div class="text-2xl font-bold text-gray-800 mb-1">\${word.original}</div>
                                        \${word.pinyin ? \`<div class="text-sm text-gray-600 mb-1">\${word.pinyin}</div>\` : ''}
                                        <div class="text-gray-700">\${word.translation}</div>
                                    </div>
                                    <button class="bg-purple-600 hover:bg-purple-700 text-white rounded-full w-10 h-10 flex items-center justify-center">
                                        🔊
                                    </button>
                                </div>
                            \`).join('')}
                        </div>
                    </div>
                \`;
            } else if (stage.type === 'choice') {
                stageHtml = \`
                    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-3">🤔 \${stage.title}</h3>
                        <p class="text-gray-700 mb-4">\${stage.content}</p>
                        <p class="font-semibold text-gray-800 mb-4">\${stage.question}</p>
                        <div class="space-y-3" id="choices-container">
                            \${stage.choices.map(choice => \`
                                <button onclick="selectChoice('\${choice.id}', \${choice.correct})" class="w-full text-left bg-white hover:bg-purple-50 border-2 border-gray-300 hover:border-purple-500 rounded-lg p-4 transition">
                                    <span class="font-semibold">\${choice.id.toUpperCase()}.</span> \${choice.text}
                                </button>
                            \`).join('')}
                        </div>
                        <div id="choice-feedback" class="mt-4 hidden"></div>
                    </div>
                \`;
            } else if (stage.type === 'cultural') {
                stageHtml = \`
                    <div class="bg-purple-50 border border-purple-200 rounded-lg p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-3">🏛️ \${stage.title}</h3>
                        <p class="text-gray-700 mb-4">\${stage.content}</p>
                        <p class="font-semibold text-gray-800 mb-3">\${stage.question}</p>
                        <div class="bg-white rounded-lg p-4 border-l-4 border-purple-500">
                            <p class="text-gray-700 italic">\${stage.insight}</p>
                        </div>
                    </div>
                \`;
            } else if (stage.type === 'repeat') {
                stageHtml = \`
                    <div class="bg-pink-50 border border-pink-200 rounded-lg p-6">
                        <h3 class="text-xl font-bold text-gray-800 mb-3">🗣️ \${stage.title}</h3>
                        <p class="text-gray-700 mb-4">\${stage.content}</p>
                        <div class="bg-white rounded-lg p-6 text-center">
                            <div class="text-3xl font-bold text-gray-800 mb-2">\${stage.phrase}</div>
                            <div class="text-lg text-gray-600 mb-2">\${stage.pinyin}</div>
                            <div class="text-gray-700 mb-4">\${stage.translation}</div>
                            <button class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg">
                                🔊 Listen to Example
                            </button>
                            <div class="mt-4">
                                <button class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg">
                                    🎤 Record Your Voice
                                </button>
                            </div>
                        </div>
                    </div>
                \`;
            }
            
            document.getElementById('modal-stage-content').innerHTML = stageHtml;
            
            // Update navigation buttons
            document.getElementById('prev-btn').disabled = currentStageIndex === 0;
            document.getElementById('next-btn').textContent = currentStageIndex === currentQuest.stages.length - 1 ? 'Complete Quest ✓' : 'Next →';
        }

        // Handle choice selection
        function selectChoice(choiceId, isCorrect) {
            const stage = currentQuest.stages[currentStageIndex];
            const choice = stage.choices.find(c => c.id === choiceId);
            
            const feedbackDiv = document.getElementById('choice-feedback');
            feedbackDiv.classList.remove('hidden');
            
            if (isCorrect) {
                feedbackDiv.innerHTML = \`
                    <div class="bg-green-100 border border-green-300 rounded-lg p-4">
                        <p class="text-green-800 font-semibold">✅ Correct!</p>
                        <p class="text-green-700 text-sm mt-1">\${choice.feedback}</p>
                    </div>
                \`;
                stage.completed = true;
                updateProgress();
            } else {
                feedbackDiv.innerHTML = \`
                    <div class="bg-red-100 border border-red-300 rounded-lg p-4">
                        <p class="text-red-800 font-semibold">❌ Not quite right</p>
                        <p class="text-red-700 text-sm mt-1">\${choice.feedback}</p>
                    </div>
                \`;
            }
        }

        // Update progress
        async function updateProgress() {
            const stage = currentQuest.stages[currentStageIndex];
            await fetch(\`/api/quests/\${currentQuest.id}/progress\`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: currentUser.id,
                    stageId: stage.id,
                    completed: true
                })
            });
            
            await loadUserProgress();
            renderStage();
        }

        // Navigation
        function previousStage() {
            if (currentStageIndex > 0) {
                currentStageIndex--;
                renderStage();
            }
        }

        function nextStage() {
            if (currentStageIndex < currentQuest.stages.length - 1) {
                currentStageIndex++;
                renderStage();
            } else {
                // Quest completed
                alert('🎉 Congratulations! You completed the quest and earned ' + currentQuest.rewards.points + ' points!');
                closeQuestModal();
                loadUserProgress();
            }
        }

        // Recording functionality
        document.getElementById('record-btn')?.addEventListener('click', function() {
            if (!isRecording) {
                startRecording();
            } else {
                stopRecording();
            }
        });

        function startRecording() {
            isRecording = true;
            recordingStartTime = Date.now();
            document.getElementById('record-btn-text').textContent = '⏹️ Stop Recording';
            document.getElementById('record-btn').classList.remove('bg-red-500', 'hover:bg-red-600');
            document.getElementById('record-btn').classList.add('bg-gray-700', 'hover:bg-gray-800');
            document.getElementById('recording-status').classList.remove('hidden');
            
            recordingInterval = setInterval(() => {
                const elapsed = Math.floor((Date.now() - recordingStartTime) / 1000);
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                document.getElementById('recording-time').textContent = \`\${minutes}:\${seconds.toString().padStart(2, '0')}\`;
            }, 1000);
        }

        function stopRecording() {
            isRecording = false;
            clearInterval(recordingInterval);
            document.getElementById('record-btn-text').textContent = '🔴 Start Recording';
            document.getElementById('record-btn').classList.add('bg-red-500', 'hover:bg-red-600');
            document.getElementById('record-btn').classList.remove('bg-gray-700', 'hover:bg-gray-800');
            document.getElementById('recording-status').classList.add('hidden');
        }

        // Form submission
        document.getElementById('record-form')?.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = {
                title: document.getElementById('story-title').value,
                elder: document.getElementById('story-elder').value,
                language: document.getElementById('story-language').value,
                culturalContext: document.getElementById('story-context').value,
                tags: document.getElementById('story-tags').value.split(',').map(t => t.trim()).filter(t => t)
            };
            
            const response = await fetch('/api/stories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                document.getElementById('record-form').reset();
                document.getElementById('record-success').classList.remove('hidden');
                await loadStories();
                await loadStats();
                
                setTimeout(() => {
                    document.getElementById('record-success').classList.add('hidden');
                }, 5000);
            }
        });

        // Initialize on load
        window.onload = init;
    </script>
</body>
</html>
    `);
});

const PORT = 3000;

console.log('Attempting to start LingoHeritage server on port', PORT);
const server = app.listen(PORT, () => {
    console.log(`✅ LingoHeritage server started: http://localhost:${PORT}`);
    console.log('🌍 Preserving cultural heritage through interactive storytelling');
});

server.on('error', (err) => {
    console.error('Server failed to start:', err && err.message ? err.message : err);
});
