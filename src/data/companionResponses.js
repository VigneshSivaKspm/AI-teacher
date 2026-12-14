export const MOOD_OPTIONS = [
  { id: 'happy', label: 'Happy', emoji: '😊', color: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
  { id: 'excited', label: 'Excited', emoji: '🤩', color: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
  { id: 'calm', label: 'Calm', emoji: '😌', color: 'bg-sky-500/15 text-sky-700 dark:text-sky-300' },
  { id: 'neutral', label: 'Neutral', emoji: '🙂', color: 'bg-slate-500/15 text-slate-700 dark:text-slate-300' },
  { id: 'tired', label: 'Tired', emoji: '😴', color: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' },
  { id: 'stressed', label: 'Stressed', emoji: '😮‍💨', color: 'bg-purple-500/15 text-purple-700 dark:text-purple-300' },
  { id: 'sad', label: 'Sad', emoji: '💙', color: 'bg-blue-500/15 text-blue-700 dark:text-blue-300' }
];

export const CAMERA_CHECKIN_PROMPTS = [
  'How are you feeling today?',
  'How was your day?',
  'Would you like to talk about something?',
  'Do you want to study together?'
];

export const COMPANION_TOPICS = [
  { id: 'motivation', label: 'Study Motivation', prompt: 'I need some motivation to focus on studying today.' },
  { id: 'exam', label: 'Exam Prep', prompt: 'How can I stay calm and prepare smartly for my upcoming exam?' },
  { id: 'stress', label: 'Stress Reset', prompt: 'I feel a bit overwhelmed. Can we do a quick reset?' },
  { id: 'goals', label: 'Daily Goals', prompt: 'Help me plan a realistic study goal for today.' },
  { id: 'habits', label: 'Positive Habits', prompt: 'What small positive study habits can I build this week?' },
  { id: 'daily', label: 'Daily Chat', prompt: 'Let us chat about my day and unwind for a minute.' }
];

const MOOD_RESPONSES = {
  happy: [
    'That is wonderful to hear! Riding positive energy is a great time to tackle one tricky topic or celebrate your progress with someone close to you.',
    'Love that upbeat vibe! Let us channel a little bit of that momentum into a short, focused study win today.'
  ],
  excited: [
    'Your enthusiasm is contagious! Pick one exciting goal for the next 20 minutes so that spark turns into real progress.',
    'Awesome energy! What is making you feel excited today? I am all ears, or we can jump into an interactive lesson together.'
  ],
  calm: [
    'Feeling calm and steady is a superpower for deep learning. Would you like to explore a concept gently at your own pace?',
    'A peaceful mindset makes everything clearer. Take your time — even 10 steady minutes of curiosity counts.'
  ],
  neutral: [
    'Steady days are great for building consistent habits. Want to try one quick 5-minute lesson or just chat about your day?',
    'Thanks for checking in! How has your day been going so far — busy, quiet, or somewhere in between?'
  ],
  tired: [
    'It is completely okay to feel tired. Rest is part of learning too — maybe grab a glass of water, stretch, or do just a light 5-minute review before resting.',
    'Listen to your body when energy is low. You do not have to force a marathon session; a short walk, talking with family, or getting good sleep will help tomorrow.'
  ],
  stressed: [
    'Let us pause for one slow breath together: inhale for 4 seconds, hold 4, exhale 6. Break whatever is on your plate into just one tiny next step, and do not hesitate to share how you feel with a friend, parent, or mentor.',
    'Exams and deadlines can feel heavy, but you only have to handle the next 10 minutes right now. Want to pick one small topic to simplify together?'
  ],
  sad: [
    'Thank you for sharing honestly. Remember I am an AI companion, and while I am always glad to cheer you on or help organize your study plan, reaching out to a trusted friend, family member, or teacher can bring real human warmth when things feel heavy.',
    'Some days feel quieter or tougher than others, and that is okay. Be gentle with yourself today — maybe take a short break outdoors or talk with someone who cares about you.'
  ]
};

const TOPIC_RULES = [
  {
    keywords: ['exam', 'test', 'marks', 'grade', 'revision', 'nervous', 'prepare'],
    reply:
      'For exam prep, active recall beats rereading every time! Try studying in 20-minute blocks, summarizing one concept in your own words, and taking a quick 5-question check to spot what needs one more look.'
  },
  {
    keywords: ['stress', 'overwhelmed', 'anxious', 'pressure', 'panic', 'worried'],
    reply:
      'When everything feels loud at once, shrink the scope: pick just ONE task that takes 10 minutes, sip some water, and step away from your screen afterward. Talking things through with a friend or family member also lightens the load.'
  },
  {
    keywords: ['motivat', 'lazy', 'procrastinat', 'focus', 'concentrat', 'bored'],
    reply:
      'Motivation often follows action rather than coming before it! Tell yourself you will do just 5 minutes on the easiest topic. Once you start, momentum usually takes over — and if not, you still kept your streak alive.'
  },
  {
    keywords: ['goal', 'plan', 'schedule', 'routine', 'time'],
    reply:
      'A great daily plan has just 3 anchors: one 15-minute core lesson, one 5-question practice check, and dedicated rest time offline with friends or family. Consistency beats marathon cramming.'
  },
  {
    keywords: ['habit', 'sleep', 'break', 'health', 'water', 'walk'],
    reply:
      'Healthy study habits protect your brain: keep water nearby, rest your eyes every 20 minutes, get sunlight or movement daily, and protect your sleep — memory consolidation literally happens while you sleep!'
  },
  {
    keywords: ['movie', 'music', 'game', 'fun', 'hobby', 'entertain', 'story'],
    reply:
      'Hobbies, music, and downtime are essential! Balance keeps learning enjoyable. After wrapping up today’s small study goal, enjoy your favorite music or spend quality time with friends offline.'
  },
  {
    keywords: ['sad', 'lonely', 'down', 'cry', 'upset'],
    reply:
      'I hear you, and I hope things feel lighter soon. As an AI companion, I am here to encourage your study routine, and I always encourage connecting with a real friend, family member, or counselor whenever you need genuine human support.'
  }
];

const LOCALIZED_PREFIX = {
  ta: 'வணக்கம்! ',
  hi: 'नमस्ते! ',
  en: ''
};

export function getSupportiveFallbackReply({ message, mood = 'neutral', companionName = 'Luna', style = 'supportive', language = 'en' }) {
  const lower = String(message || '').toLowerCase();
  const prefix = LOCALIZED_PREFIX[language] || '';

  for (const rule of TOPIC_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      const styleNote =
        style === 'motivational'
          ? ' You have got this — one steady step at a time!'
          : style === 'calm'
          ? ' Take a calm breath and move at your own pace.'
          : '';
      return `${prefix}${rule.reply}${styleNote}`;
    }
  }

  const moodPool = MOOD_RESPONSES[mood] || MOOD_RESPONSES.neutral;
  const pick = moodPool[Math.floor(Math.random() * moodPool.length)];
  const greeting =
    lower.includes('hi') || lower.includes('hello') || lower.includes('hey')
      ? `Hey there! I am ${companionName}, your supportive AI companion. `
      : '';

  return `${prefix}${greeting}${pick}`;
}
