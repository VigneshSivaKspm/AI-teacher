const ananyaPixarImg = '/lumina/ananya.webp';
const arjunPixarImg = '/lumina/arjun.webp';

export const COMPANION_PROFILES                                        = {
  ananya: {
    id: 'ananya',
    name: 'Ananya',
    gender: 'girl',
    roleLabel: 'Girl AI Companion',
    tagline: 'Warm, empathetic study bestie · Calm guidance & positive encouragement',
    traits: '3D VRM avatar · Soft female voice · Tanglish & English support',
    photoUrl: ananyaPixarImg,
    vrmUrl: '/models/AvatarSample_A.vrm',
    vrmCredit: 'Default 3D model: VRoid Studio AvatarSample_A (pixiv Inc.)',
    palette3D: {
      skinHex: 0xd49572,
      lipHex: 0xa8524d,
      blushHex: 0xd97476,
      hairHex: 0x151214,
      irisHex: 0x3f2516,
      shirtHex: 0xf9f7f3,
      accentHex: 0x355887, // tailored blue denim overall dress
    },
    greeting: (userName) =>
      `Hey ${userName}! Welcome back! How are you feeling today—ready for a relaxed study session together?`,
    hiReply: (userName) =>
      `Heyyy ${userName}! Nalla iruken da! How are you doing today? Tell me what you want to learn or talk about.`,
    shyReply: (userName) =>
      `Ayyo ${userName}, that's so sweet of you! You always know how to bring a smile to my face.`,
    pitch: 1.16,
    rate: 0.96,
    voicePreferences: /samantha|victoria|karen|zira|female|google us english|heera|veena|tessa/i,
    expressionLines: {
      happy: (userName) =>
        `I love seeing that energy, ${userName}! You are doing awesome—let's keep this momentum going!`,
      sad: (userName) =>
        `Hey ${userName}, I'm right here with you. Take a deep breath—whatever feels heavy right now, we can tackle it one small step at a time.`,
      thinking: (userName) =>
        `Hmm, let me think carefully about that, ${userName}... breaking the problem down piece by piece makes everything clearer!`,
      surprised: (userName) =>
        `Whoa, really ${userName}?! That is actually super interesting—tell me more!`,
      encouraging: (userName) =>
        `You've got this, ${userName}! Even a 15-minute focused revision today puts you way ahead. I believe in you!`,
    },
    cheerUpJoke:
      'Quick smile break: Why did the notebook take a nap? Because it had way too many pages of homework! Take a breath, I am right here with you.',
    boredJoke:
      'Feeling stuck? Even Einstein needed a coffee break before cracking tough equations. Let us do one tiny 2-minute concept together!',
  },
  arjun: {
    id: 'arjun',
    name: 'Arjun',
    gender: 'boy',
    roleLabel: 'Boy AI Companion',
    tagline: 'Upbeat, analytical study buddy · Clear explanations & exam motivation',
    traits: '3D VRM avatar · Natural male voice · Stress relief & concept coaching',
    photoUrl: arjunPixarImg,
    vrmUrl: '/models/AvatarSample_C.vrm',
    vrmCredit: 'Default 3D model: VRoid Studio AvatarSample_C (pixiv Inc.)',
    palette3D: {
      skinHex: 0xc5825d,
      lipHex: 0x97534a,
      blushHex: 0xc96b6d,
      hairHex: 0x171416,
      irisHex: 0x2e1b11,
      shirtHex: 0xf7f9fc,
      accentHex: 0x24467d, // formal navy lanyard & ID card accent
    },
    greeting: (userName) =>
      `Hey ${userName}! Great to see you! How is your day going—want to tackle a tough topic or take a quick breather?`,
    hiReply: (userName) =>
      `Hey ${userName}! Doing awesome! How are you feeling right now? Ready to crush some study goals together?`,
    shyReply: (userName) =>
      `Haha thanks ${userName}! You're pretty awesome yourself—let's keep that great vibe going!`,
    pitch: 0.90,
    rate: 0.98,
    voicePreferences: /daniel|alex|david|mark|male|google uk english male|rishi|ravi|fred/i,
    expressionLines: {
      happy: (userName) =>
        `Boom! That's the spirit, ${userName}! When you feel good, concepts click twice as fast!`,
      sad: (userName) =>
        `Hey ${userName}, don't carry exam stress all by yourself. Let's pause, grab some water, and simplify things together.`,
      thinking: (userName) =>
        `Good question, ${userName}... let's trace the logic step-by-step so it makes complete sense.`,
      surprised: (userName) =>
        `Whoa, wait a second ${userName}! That's a really cool insight—nice catch!`,
      encouraging: (userName) =>
        `Listen ${userName}, progress beats perfection every single day. One solid step right now and you'll feel way lighter!`,
    },
    cheerUpJoke:
      'Quick laugh: What do coffee and late-night exam prep have in common? Both work way better when you take a five-minute stretch first!',
    boredJoke:
      'Brain feeling foggy? Let us turn the next topic into a quick challenge—you ask me anything, and we will nail it in 60 seconds!',
  },
};
