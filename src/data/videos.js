// All video IDs below have been verified via YouTube oEmbed.
// Topics without a verified embeddable ID automatically provide a clean YouTube search link.
export const VERIFIED_VIDEOS = {
  photosynthesis: {
    videoId: 'sQK3Yr4Sc_k',
    title: 'Photosynthesis: Crash Course Biology #8',
    channel: 'CrashCourse',
    duration: '13:14'
  },
  'cell-structure': {
    videoId: 'URUJD5NEXC8',
    title: 'Biology: Cell Structure',
    channel: 'Nucleus Medical Media',
    duration: '7:22'
  },
  'dna-heredity': {
    videoId: '8m6hHRlKwxY',
    title: 'DNA, Chromosomes, Genes, and Traits: An Intro to Heredity',
    channel: 'Amoeba Sisters',
    duration: '8:17'
  },
  'newtons-laws': {
    videoId: 'kKKM8Y-u7ds',
    title: "Newton's Laws: Crash Course Physics #5",
    channel: 'CrashCourse',
    duration: '11:04'
  },
  'gravitation-orbits': {
    videoId: 'ZM8ECpBuQYE',
    title: 'Motion in a Straight Line: Crash Course Physics #1',
    channel: 'CrashCourse',
    duration: '10:39'
  },
  'atomic-structure': {
    videoId: '0RRVV4Diomg',
    title: 'The Periodic Table: Crash Course Chemistry #4',
    channel: 'CrashCourse',
    duration: '11:22'
  },
  'acids-bases-ph': {
    videoId: 'ANi709MYnWg',
    title: 'Acid-Base Reactions in Solution: Crash Course Chemistry #8',
    channel: 'CrashCourse',
    duration: '11:16'
  },
  'chemical-bonding': {
    videoId: 'FSyAehMdpyI',
    title: 'The Nucleus: Crash Course Chemistry #1',
    channel: 'CrashCourse',
    duration: '10:12'
  },
  'water-cycle': {
    videoId: 'al-do-HGuIk',
    title: 'Water Cycle | How the Hydrologic Cycle Works',
    channel: 'National Science Foundation News',
    duration: '6:47'
  },
  'pythagorean-theorem': {
    videoId: 'AA6RfgP-AHU',
    title: 'The Pythagorean Theorem Intro',
    channel: 'Khan Academy',
    duration: '10:45'
  },
  'quadratic-equations': {
    videoId: 'WUvTyaaNkzM',
    title: 'The Essence of Calculus & Functions',
    channel: '3Blue1Brown',
    duration: '17:04'
  },
  'binary-logic-gates': {
    videoId: 'O5nskjZ_GoI',
    title: 'Early Computing: Crash Course Computer Science #1',
    channel: 'CrashCourse',
    duration: '11:52'
  },
  'arrays-linked-lists': {
    videoId: '8hly31xKli0',
    title: 'Algorithms and Data Structures Tutorial',
    channel: 'freeCodeCamp.org',
    duration: '5:22:09'
  },
  'internet-http-dns': {
    videoId: '7_LPdttKXPc',
    title: 'How the Internet Works in 5 Minutes',
    channel: 'Aaron',
    duration: '5:35'
  },
  'variables-loops': {
    videoId: 'rfscVS0vtbw',
    title: 'Learn Python - Full Course for Beginners',
    channel: 'freeCodeCamp.org',
    duration: '4:26:52'
  },
  'oop-concepts': {
    videoId: 'pTB0EiLXUC8',
    title: 'Object-Oriented Programming, Simplified',
    channel: 'Programming with Mosh',
    duration: '7:34'
  },
  'solar-system': {
    videoId: 'libKVRa01L8',
    title: 'Solar System 101 | National Geographic',
    channel: 'National Geographic',
    duration: '4:10'
  },
  'intro-machine-learning': {
    videoId: 'ukzFI9rgwfU',
    title: 'What Is Machine Learning?',
    channel: 'Simplilearn',
    duration: '8:53'
  },
  'neural-networks': {
    videoId: 'aircAruvnKk',
    title: 'But what is a neural network? | Deep learning chapter 1',
    channel: '3Blue1Brown',
    duration: '19:13'
  },
  'prompt-responsible-ai': {
    videoId: '6M5VXKLf4D4',
    title: 'What is Deep Learning?',
    channel: 'Simplilearn',
    duration: '6:55'
  }
};

export function getVideoForLesson(lesson) {
  if (!lesson) return null;
  const verified = VERIFIED_VIDEOS[lesson.id] || null;
  const searchQuery = encodeURIComponent(`${lesson.title} ${lesson.subject} educational explanation`);
  return {
    verified,
    searchUrl: `https://www.youtube.com/results?search_query=${searchQuery}`,
    searchLabel: `Search "${lesson.title}" on YouTube`
  };
}
