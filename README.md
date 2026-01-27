# LingoHeritage - Preserve Languages, Play the Past

A gamified oral history application that helps preserve traditional languages and cultures. Users record elders telling stories, which are transcribed and translated by AI, then transformed into interactive quest-lines for younger generations to engage with.

## Problem Statement

Traditional languages and oral histories are dying out because younger generations lack interactive ways to engage with them.

## Solution

LingoHeritage combines:
- **Recording & Archiving**: Capture oral histories from elders in their native languages
- **AI Processing**: Automatic transcription and translation of stories
- **Gamification**: Transform stories into interactive quest-lines with language learning tasks
- **Cultural Preservation**: Build a digital archive accessible to future generations

## Features

### 1. Record Stories
- Upload audio recordings of elders telling traditional stories
- Capture metadata (title, language, elder's name)
- AI-powered transcription and translation (mock implementation)

### 2. Story Archive
- Browse all recorded oral histories
- View transcriptions and translations
- Track processing status
- Generate quests from processed stories

### 3. Interactive Quest-lines
- Play through gamified language learning experiences
- Complete steps: listen & repeat, match words, translate phrases
- Earn points and level up
- Track progress across multiple quests

### 4. User Progress
- Level system with points
- Achievement badges
- Quest completion tracking
- Leaderboard-ready statistics

## Technical Stack

- **Backend**: Node.js + Express
- **Frontend**: HTML + TailwindCSS + Vanilla JavaScript
- **File Upload**: Multer (for audio recordings)
- **Data Storage**: In-memory (prototype - would use database in production)

## API Endpoints

### Statistics
- `GET /api/stats` - Dashboard statistics and user progress

### Stories
- `GET /api/stories` - Get all stories
- `GET /api/stories/:id` - Get specific story
- `POST /api/stories/upload` - Upload new story with audio

### Quests
- `GET /api/quests` - Get all quests
- `GET /api/quests/:id` - Get specific quest
- `POST /api/quests/generate` - Generate quest from story
- `POST /api/quests/:id/progress` - Update quest progress

### User
- `GET /api/user/progress` - Get user progress and achievements

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will be available at: http://localhost:3000

## Usage

### Recording a Story

1. Navigate to the "Record Story" tab
2. Fill in:
   - Story title
   - Language (e.g., Nahuatl, Lakota, Cherokee)
   - Elder's name
   - Audio file (optional for demo)
3. Click "Upload & Process with AI"
4. AI will simulate transcription and translation

### Viewing the Archive

1. Click the "Archive" tab
2. Browse all recorded stories
3. View transcriptions and translations
4. Generate quests from processed stories

### Playing Quests

1. Navigate to "Play Quests" tab
2. Click on a quest to start
3. Complete steps in order:
   - Learn vocabulary
   - Listen and repeat phrases
   - Match words
   - Translate sentences
   - Complete the story
4. Earn points for each completed step
5. Track your level and achievements

## Sample Data

The prototype includes two sample stories:

1. **The Legend of the First Harvest** (Nahuatl)
   - 5-step quest for beginners
   - Learn agricultural vocabulary and creation myths

2. **How Coyote Brought Fire** (Lakota)
   - 6-step intermediate quest
   - Practice storytelling phrases and cultural concepts

## Future Enhancements

- Real AI integration (Whisper for transcription, GPT for translation)
- Persistent database (PostgreSQL/MongoDB)
- User authentication and profiles
- Social features (sharing, comments, ratings)
- Mobile app (React Native)
- Audio playback controls
- Speech recognition for pronunciation practice
- Community contributions and moderation
- Multi-language UI support
- Offline mode for remote communities
- Export to educational platforms

## Cultural Sensitivity

This prototype is designed to support language preservation efforts led by indigenous communities and cultural organizations. Production use should:

- Involve community elders and language experts in content curation
- Respect cultural protocols around sacred knowledge
- Implement permission systems for sensitive content
- Support community ownership of data
- Provide attribution to storytellers
- Follow indigenous data sovereignty principles

## License

ISC

## Contributing

This is a prototype for demonstration purposes. For production deployment, please engage with indigenous language preservation organizations and cultural heritage experts.
