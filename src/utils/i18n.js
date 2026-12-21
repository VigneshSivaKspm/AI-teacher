const DICT = {
  en: {
    navHome: 'Home',
    navTeacher: 'AI Teacher',
    navProgress: 'Progress',
    navCompanion: 'Companion',
    navProfile: 'Profile',
    navLessons: 'Lessons',
    greetingMorning: 'Good morning',
    greetingAfternoon: 'Good afternoon',
    greetingEvening: 'Good evening',
    startLearning: 'Start Learning',
    talkToCompanion: 'Chat with AI',
    aiTeacherTitle: 'AI Teacher',
    aiTeacherSubtitle: 'Step-by-step interactive lessons & Q&A',
    aiCompanionTitle: 'Supportive AI Companion',
    aiCompanionSubtitle: 'Friendly check-ins, study support & motivation',
    continueLearning: 'Continue Learning',
    recentLessons: 'Recent Lessons',
    recommendedTopics: 'Recommended Topics',
    learningStreak: 'Learning Streak',
    avgScore: 'Average Score',
    todayGoal: "Today's Learning Goal",
    localDeviceNotice: 'Your profile, notes and progress are saved on this device. AI chat messages are processed online by Groq.',
    offlineNotice: 'Offline mode active — built-in lessons, notes, tests, and progress work offline.',
    askPlaceholder: 'Ask a study question...',
    takeTest: 'Take Test',
    savedLessons: 'Saved & Notes',
    days: 'days',
    lessons: 'lessons',
    minutes: 'min'
  },
  ta: {
    navHome: 'முகப்பு',
    navTeacher: 'AI ஆசிரியர்',
    navProgress: 'முன்னேற்றம்',
    navCompanion: 'தோழர்',
    navProfile: 'சுயவிவரம்',
    navLessons: 'பாடங்கள்',
    greetingMorning: 'காலை வணக்கம்',
    greetingAfternoon: 'மதிய வணக்கம்',
    greetingEvening: 'மாலை வணக்கம்',
    startLearning: 'கற்கத் தொடங்கு',
    talkToCompanion: 'தோழருடன் பேசு',
    aiTeacherTitle: 'AI ஆசிரியர்',
    aiTeacherSubtitle: 'படிப்படியான பாடங்கள் & கேள்வி பதில்',
    aiCompanionTitle: 'துணை AI தோழர்',
    aiCompanionSubtitle: 'நட்பான உரையாடல் & ஊக்கம்',
    continueLearning: 'தொடர்ந்து கற்கவும்',
    recentLessons: 'சமீபத்திய பாடங்கள்',
    recommendedTopics: 'பரிந்துரைக்கப்பட்ட பாடங்கள்',
    learningStreak: 'தொடர் கற்றல்',
    avgScore: 'சராசரி மதிப்பெண்',
    todayGoal: 'இன்றைய கற்றல் இலக்கு',
    localDeviceNotice: 'உங்கள் சுயவிவரம் மற்றும் குறிப்புகள் இந்த சாதனத்தில் மட்டுமே சேமிக்கப்படும்.',
    offlineNotice: 'ஆஃப்லைன் பயன்முறை — உள்ளமைந்த பாடங்கள், தேர்வுகள் மற்றும் குறிப்புகள் செயல்படும்.',
    askPlaceholder: 'ஏதேனும் பாடக் கேள்வியைக் கேளுங்கள் (எ.கா. Photosynthesis)...',
    takeTest: 'தேர்வு எழுது',
    savedLessons: 'சேமித்தவை',
    days: 'நாட்கள்',
    lessons: 'பாடங்கள்',
    minutes: 'நிமி'
  },
  hi: {
    navHome: 'होम',
    navTeacher: 'AI शिक्षक',
    navProgress: 'प्रगति',
    navCompanion: 'साथी',
    navProfile: 'प्रोफ़ाइल',
    navLessons: 'पाठ',
    greetingMorning: 'सुप्रभात',
    greetingAfternoon: 'नमस्कार',
    greetingEvening: 'शुभ संध्या',
    startLearning: 'सीखना शुरू करें',
    talkToCompanion: 'साथी से बात करें',
    aiTeacherTitle: 'AI शिक्षक',
    aiTeacherSubtitle: 'इंटरैक्टिव पाठ और चरण-दर-चरण व्याख्या',
    aiCompanionTitle: 'सहायक AI साथी',
    aiCompanionSubtitle: 'मित्रवत बातचीत और अध्ययन प्रेरणा',
    continueLearning: 'सीखना जारी रखें',
    recentLessons: 'हाल के पाठ',
    recommendedTopics: 'अनुशंसित विषय',
    learningStreak: 'सीखने की स्ट्रीक',
    avgScore: 'औसत अंक',
    todayGoal: 'आज का सीखने का लक्ष्य',
    localDeviceNotice: 'आपकी प्रोफ़ाइल और अध्ययन डेटा केवल इसी डिवाइस पर स्थानीय रूप से सहेजा गया है।',
    offlineNotice: 'ऑफ़लाइन मोड सक्रिय — बिल्ट-इन पाठ, नोट्स और टेस्ट ऑफ़लाइन काम करते हैं।',
    askPlaceholder: 'कोई भी विषय या प्रश्न पूछें (जैसे Photosynthesis, Newton)...',
    takeTest: 'परीक्षा दें',
    savedLessons: 'सहेजे गए नोट्स',
    days: 'दिन',
    lessons: 'पाठ',
    minutes: 'मिनट'
  }
};

export function t(lang, key) {
  const table = DICT[lang] || DICT.en;
  return table[key] || DICT.en[key] || key;
}

export function getTimeGreeting(lang = 'en') {
  const hour = new Date().getHours();
  if (hour < 12) return t(lang, 'greetingMorning');
  if (hour < 17) return t(lang, 'greetingAfternoon');
  return t(lang, 'greetingEvening');
}

export function getSpeechLangCode(lang = 'en') {
  if (lang === 'ta') return 'ta-IN';
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'ml') return 'ml-IN';
  if (lang === 'te') return 'te-IN';
  return 'en-IN';
}
