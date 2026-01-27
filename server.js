const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- IN-MEMORY EXPERIENCE DATA ---
const lingoData = {
  overview: {
    languagesPreserved: 18,
    storiesArchived: 243,
    questLinesLive: 36,
    youthExplorers: 1280,
  },
  languages: [
    {
      id: 'aym',
      name: 'Aymara',
      region: 'Bolivia / Peru',
      families: 'Aymaran',
      vitalityStatus: 'Vulnerable',
      samplePhrase: "Jach'a qamaña",
      translation: 'Live fully',
      color: 'from-amber-500 to-orange-600',
    },
    {
      id: 'din',
      name: 'Diné Bizaad (Navajo)',
      region: 'Southwestern United States',
      families: 'Athabaskan',
      vitalityStatus: 'Shifting',
      samplePhrase: "Yá'át'ééh",
      translation: 'It is good',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      id: 'swa',
      name: 'Swahili (Coastal Dialect)',
      region: 'East Africa',
      families: 'Bantu',
      vitalityStatus: 'Thriving',
      samplePhrase: 'Hadithi hadithi?',
      translation: 'Story, story?',
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: 'mao',
      name: 'Te Reo Māori',
      region: 'Aotearoa New Zealand',
      families: 'Eastern Polynesian',
      vitalityStatus: 'Reviving',
      samplePhrase: 'Kia kaha',
      translation: 'Stay strong',
      color: 'from-sky-500 to-cyan-500',
    },
  ],
  storyArchive: [
    {
      id: 'st-101',
      elderName: 'Mama Kantu',
      languageId: 'aym',
      village: 'Lake Titicaca, Bolivia',
      recordingUrl:
        'https://cdn.pixabay.com/download/audio/2021/09/07/audio_8f01d0d50f.mp3?filename=andes-flute-10964.mp3',
      duration: '04:12',
      transcriptionSnippet:
        'When the moon fell into the lake, the children carried embers on their backs to guide it home…',
      themes: ['Water guardianship', 'Mountain spirits'],
      questHook: 'Unlocks "Guardians of the Lake" Act II',
      recordedAt: '2024-02-11T18:32:00.000Z',
    },
    {
      id: 'st-118',
      elderName: 'Grandfather Yazzie',
      languageId: 'din',
      village: 'Window Rock, AZ',
      recordingUrl:
        'https://cdn.pixabay.com/download/audio/2022/03/05/audio_0de59d4a18.mp3?filename=desert-spirit-20306.mp3',
      duration: '05:47',
      transcriptionSnippet:
        'Coyote traded stories for the sound of thunder, but he forgot the final verse of the protection song…',
      themes: ['Protective songs', 'Constellation lore'],
      questHook: 'Adds a lightning ward challenge to "Sky Messengers"',
      recordedAt: '2024-03-02T04:20:00.000Z',
    },
    {
      id: 'st-133',
      elderName: 'Bibi Nyota',
      languageId: 'swa',
      village: 'Lamu, Kenya',
      recordingUrl:
        'https://cdn.pixabay.com/download/audio/2022/10/30/audio_026e8a5d6b.mp3?filename=mbira-melody-125100.mp3',
      duration: '03:56',
      transcriptionSnippet:
        'The dhow that outran the monsoon carried letters in three languages and one secret prophecy…',
      themes: ['Ocean trade', 'Proverbs'],
      questHook: 'Initiates a cipher puzzle in "Currents of Kinship"',
      recordedAt: '2024-04-19T15:10:00.000Z',
    },
  ],
  quests: [
    {
      id: 'q-andes',
      languageId: 'aym',
      title: 'Guardians of Lake Titicaca',
      summary:
        "Follow Mama Kantu's chants to rebuild the lunar path and learn ceremonial Aymara phrases.",
      actCount: 4,
      xpReward: 220,
      checkpoints: [
        'Decode the reed flute pattern (phoneme hunt)',
        "Match elders' constellations to crops (AI translation quiz)",
        'Record your own blessing in Aymara',
        'Unlock the moonlit map in AR mode',
      ],
    },
    {
      id: 'q-sky',
      languageId: 'din',
      title: 'Sky Messengers',
      summary:
        'Grandfather Yazzie shares a protection song—complete each verse to light the canyon beacons.',
      actCount: 3,
      xpReward: 180,
      checkpoints: [
        "Shadow an elder's cadence (call-and-response)",
        'Trace constellations that match Diné verbs',
        'Share a recorded blessing with your clan circle',
      ],
    },
    {
      id: 'q-tides',
      languageId: 'swa',
      title: 'Currents of Kinship',
      summary:
        'Sail with Bibi Nyota across the Swahili coast to preserve trade proverbs and tongue twisters.',
      actCount: 5,
      xpReward: 260,
      checkpoints: [
        'Reconstruct the proverb chest (drag-and-drop syllables)',
        'Unlock the rhythm drum (tempo mimic game)',
        'Translate tide names via AR compass',
        "Record an elder's laugh to recharge morale",
        'Host a bilingual storytelling circle',
      ],
    },
  ],
};

const buildLanguageIndex = () =>
  lingoData.languages.reduce((acc, lang) => {
    acc[lang.id] = lang;
    return acc;
  }, {});

// --- API ---
app.get('/api/data', (req, res) => {
  res.json(lingoData);
});

app.post('/api/story', (req, res) => {
  const { elderName, languageId, village, title, summary } = req.body || {};

  if (!elderName || !languageId || !title) {
    return res.status(400).json({ error: 'elderName, languageId, and title are required.' });
  }

  const language = buildLanguageIndex()[languageId];
  if (!language) {
    return res.status(404).json({ error: 'Language not found.' });
  }

  const newStory = {
    id: `st-${Date.now()}`,
    elderName,
    languageId,
    village: village || 'Community Field Recording',
    duration: 'Processing…',
    recordingUrl:
      'https://cdn.pixabay.com/download/audio/2021/11/17/audio_b81695c734.mp3?filename=soft-spirit-ambient-126566.mp3',
    transcriptionSnippet: summary || 'AI is transcribing this new oral history…',
    themes: ['New submission'],
    questHook: `Questline seed: ${title}`,
    recordedAt: new Date().toISOString(),
  };

  lingoData.storyArchive.unshift(newStory);
  lingoData.overview.storiesArchived = lingoData.storyArchive.length;

  const newQuest = {
    id: `q-${Date.now()}`,
    languageId,
    title: title || 'New Questline',
    summary: summary || 'Awaiting youth transcription to unlock quest details.',
    actCount: 3,
    xpReward: 150,
    checkpoints: [
      'Tag the emotional beats of the story',
      'Translate your favorite line with AI guidance',
      'Record your response phrase for the elder',
    ],
  };

  lingoData.quests.unshift(newQuest);
  lingoData.overview.questLinesLive = lingoData.quests.length;

  res.json({ success: true, story: newStory, quest: newQuest, overview: lingoData.overview });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;

console.log('Attempting to start server on port', PORT);
const server = app.listen(PORT, () => {
  console.log(`✅ LingoHeritage prototype ready at http://localhost:${PORT}`);
});

server.on('error', (err) => {
  console.error('Server failed to start:', err?.message || err);
});
