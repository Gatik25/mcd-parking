# LingoHeritage - Gamified Oral History App

A full-stack web application that preserves traditional languages and oral histories by transforming elder stories into interactive quest-lines for younger generations.

## 🌍 Problem Statement

Traditional languages and oral histories are dying out because younger generations lack interactive ways to engage with them.

## 💡 Solution

LingoHeritage allows elders to record their cultural stories, which are then transcribed, translated, and transformed into interactive "Quest-lines" - gamified learning experiences that teach language, culture, and values while preserving heritage in a digital archive.

## ✨ Features

### For Elders (Story Recorders)
- **Easy Story Recording**: Simple interface to record oral histories
- **Cultural Context**: Add metadata about cultural significance and traditions
- **Language Preservation**: Record in native languages with automatic transcription
- **Legacy Building**: Create lasting educational content for future generations

### For Youth (Quest Players)
- **Interactive Quest-Lines**: Engage with stories through gamified learning paths
- **Multi-Stage Learning**: 
  - 🎧 Listen to authentic elder voices
  - 📚 Learn vocabulary in context
  - 🤔 Make cultural decisions
  - 🏛️ Reflect on cultural wisdom
  - 🗣️ Practice speaking the language
- **Progress Tracking**: Monitor learning journey with points and levels
- **Achievement System**: Earn badges for cultural milestones
- **Story Archive**: Browse and explore preserved cultural stories

### Core Functionality
- **Story Management**: Create, view, and manage oral history recordings
- **AI-Powered Processing**: Mock transcription and translation services
- **Quest Generation**: Transform stories into interactive learning experiences
- **Gamification**: Points, levels, badges, and progress tracking
- **Cultural Preservation**: Digital archive of languages and traditions
- **Multi-Language Support**: Preserve stories in Mandarin, Akan, Quechua, and more

## 🚀 Getting Started

### Prerequisites
- Node.js 22+ installed
- npm package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
lingoheritage/
├── server.js           # Express server with embedded frontend
├── package.json        # Project dependencies and metadata
├── README.md          # This file
└── .gitignore         # Git exclusions
```

## 🔌 API Endpoints

### Stories
- `GET /api/stories` - Get all stories
- `GET /api/stories/:id` - Get single story
- `POST /api/stories` - Create new story
- `POST /api/stories/:id/transcribe` - Transcribe story audio
- `POST /api/stories/:id/translate` - Translate story
- `POST /api/stories/:id/generate-quest` - Generate quest from story

### Quests
- `GET /api/quests` - Get all quests
- `GET /api/quests/:id` - Get single quest
- `POST /api/quests/:questId/progress` - Update quest progress

### Users
- `GET /api/users/:id` - Get user profile and progress
- `POST /api/users/:userId/achievements` - Award achievement

### Stats & Achievements
- `GET /api/stats` - Get dashboard statistics
- `GET /api/achievements` - Get all available achievements

## 🎮 How to Use

### Recording a Story (Elder Interface)

1. Navigate to the **"Record Story"** tab
2. Fill in story details:
   - Story title
   - Your name (elder)
   - Language
   - Cultural context
   - Tags
3. Click **"Start Recording"** to record your story
4. Click **"Stop Recording"** when finished
5. Submit the story

### Playing a Quest (Youth Interface)

1. Navigate to the **"Explore Quests"** tab
2. Click on any quest card to open it
3. Progress through stages:
   - Listen to elder stories
   - Learn vocabulary
   - Make cultural choices
   - Reflect on wisdom
   - Practice speaking
4. Earn points and complete quests
5. Track progress in the **"My Progress"** tab

### Browsing the Archive

1. Navigate to the **"Story Archive"** tab
2. Browse all preserved stories
3. View story details, languages, and cultural context
4. See which stories have quest-lines available

## 🎯 Quest Stage Types

1. **Listen** 🎧 - Listen to authentic elder voices telling stories
2. **Vocabulary** 📚 - Learn key words and phrases in context
3. **Choice** 🤔 - Make decisions based on cultural values
4. **Cultural** 🏛️ - Reflect on cultural wisdom and meanings
5. **Repeat** 🗣️ - Practice speaking the language

## 🏆 Gamification System

### Points
- Complete quest stages: +20 points each
- Complete full quests: +100-150 points
- Earn achievements: +10-100 points

### Achievements
- 🎯 **First Steps** - Started your first quest (10 pts)
- ⭐ **Quest Completed** - Completed your first quest (50 pts)
- 📚 **Language Learner** - Learned 10 new words (25 pts)
- 🏛️ **Culture Keeper** - Completed 3 cultural reflections (30 pts)
- 👴 **Elder's Honor** - Listened to 5 different elders (40 pts)
- 🎤 **Story Recorder** - Recorded your first story (100 pts)

### Levels
Progress through levels based on total points earned

## 📊 Sample Data

The prototype includes sample stories in:
- **Mandarin** - "The Legend of the Mountain Spirit"
- **Akan** - "The First Harvest Festival"
- **Quechua** - "The Weaver's Secret"

And interactive quests:
- **Journey to the Mountain Spirit** (Beginner, 15 min)
- **Harvest Festival Journey** (Intermediate, 20 min)

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Data Storage**: In-memory (prototype)
- **Audio**: Web Audio API (browser-based recording)

## 🔮 Future Enhancements

- Real AI transcription and translation (OpenAI Whisper, GPT)
- Actual audio recording and storage
- Database integration (MongoDB/PostgreSQL)
- User authentication and authorization
- Social features (sharing, comments)
- Mobile app (React Native/Flutter)
- Advanced analytics and insights
- Community features and elder-youth connections
- Export stories to PDF/audio files
- Multi-language UI support

## 🌟 Impact

LingoHeritage bridges the generational gap by:
- Making cultural learning engaging and interactive
- Preserving endangered languages digitally
- Honoring elders as knowledge keepers
- Creating lasting educational resources
- Building cultural pride in younger generations
- Documenting oral histories before they're lost

## 📝 Testing

All API endpoints have been tested and verified:
- ✅ Server starts successfully on port 3000
- ✅ Stats endpoint returns dashboard data
- ✅ Stories CRUD operations work correctly
- ✅ Quests are properly structured and accessible
- ✅ Progress tracking updates user data
- ✅ Achievements system functions properly
- ✅ Frontend serves correctly with all tabs

## 🤝 Contributing

This is a prototype demonstrating the core concept. Future contributions could include:
- Real audio recording implementation
- AI integration for transcription/translation
- Database schema design
- Mobile responsiveness improvements
- Accessibility enhancements
- Internationalization (i18n)

## 📄 License

ISC License

## 👥 Author

Created as a prototype for preserving cultural heritage through technology.

---

**Start preserving your cultural heritage today!** 🌍📖🎮
