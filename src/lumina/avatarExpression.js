/** Maps every user check-in mood to a rich facial expression + posture preset. */
export const MOOD_TO_AVATAR = {
  happy: 'happy',
  excited: 'excited',
  calm: 'calm',
  neutral: 'neutral',
  tired: 'tired',
  stressed: 'stressed',
  sad: 'sad'
};

/** Picks the avatar's facial expression and body gesture from what the companion is about to say. */
export function inferExpressionFromText(text, fallbackMood = 'neutral') {
  const lower = String(text || '').toLowerCase();
  if (/(sorry|heavy|sad|alone|cry|hurt|tough|difficult|gentle with yourself)/.test(lower)) {
    return { expr: 'sad', gest: 'comforting' };
  }
  if (/(stress|overwhelm|anxious|breath|inhale|exhale|calm|pause|water|rest|sleep|tired)/.test(lower)) {
    return { expr: 'stressed', gest: 'comforting' };
  }
  if (/(wow|really|amazing|whoa|nijama|superb|fantastic|excited|contagious|awesome|!{2,})/.test(lower)) {
    return { expr: 'excited', gest: 'celebrating' };
  }
  if (/(think|let me check|step by step|step-by-step|plan|goal|algorithm|concept|because|explain|paakalam)/.test(lower)) {
    return { expr: 'thinking', gest: 'thinking' };
  }
  if (/(haha|yay|wonderful|happy|smile|welcome|vanakkam|hey|heyy|proud|great|love)/.test(lower)) {
    return { expr: 'happy', gest: 'celebrating' };
  }
  return { expr: MOOD_TO_AVATAR[fallbackMood] || 'encouraging', gest: 'speaking' };
}

/**
 * Builds a syllable-timed 5-vowel VRM viseme sequence mapped to character positions so
 * Web Speech `onboundary` events lock lip-sync to the spoken word across both VRM and Portrait rigs.
 * Emits: 'aa' | 'ih' | 'ou' | 'ee' | 'oh' | 'f' | 'closed'
 */
export function buildVisemeTimeline(text, rate = 1.0) {
  const raw = String(text || '');
  const speedScale = 1 / Math.max(0.65, Math.min(1.6, Number(rate) || 1));
  const frames = [];
  let i = 0;

  while (i < raw.length) {
    const ch = raw[i].toLowerCase();
    const pair = raw.slice(i, i + 2).toLowerCase();

    if (/[.!?]/.test(ch)) {
      frames.push({ viseme: 'closed', ms: Math.round(240 * speedScale), charIndex: i });
      i += 1;
      continue;
    }
    if (/[,;:\n]/.test(ch)) {
      frames.push({ viseme: 'closed', ms: Math.round(140 * speedScale), charIndex: i });
      i += 1;
      continue;
    }
    if (/\s/.test(ch)) {
      frames.push({ viseme: 'closed', ms: Math.round(45 * speedScale), charIndex: i });
      i += 1;
      continue;
    }

    if (pair === 'oo' || pair === 'ou' || pair === 'ow' || ch === 'u' || ch === 'w' || ch === 'q') {
      frames.push({ viseme: pair === 'ow' ? 'oh' : 'ou', ms: Math.round(120 * speedScale), charIndex: i });
      i += pair === 'oo' || pair === 'ou' || pair === 'ow' ? 2 : 1;
    } else if (pair === 'ee' || pair === 'ea' || pair === 'ey' || ch === 'e') {
      frames.push({ viseme: 'ee', ms: Math.round(112 * speedScale), charIndex: i });
      i += pair === 'ee' || pair === 'ea' || pair === 'ey' ? 2 : 1;
    } else if (pair === 'ah' || pair === 'ar' || pair === 'ai' || ch === 'a') {
      frames.push({ viseme: 'aa', ms: Math.round(122 * speedScale), charIndex: i });
      i += pair === 'ah' || pair === 'ar' || pair === 'ai' ? 2 : 1;
    } else if (pair === 'oh' || pair === 'oa' || pair === 'aw' || ch === 'o') {
      frames.push({ viseme: 'oh', ms: Math.round(124 * speedScale), charIndex: i });
      i += pair === 'oh' || pair === 'oa' || pair === 'aw' ? 2 : 1;
    } else if (ch === 'i' || ch === 'y') {
      frames.push({ viseme: 'ih', ms: Math.round(105 * speedScale), charIndex: i });
      i += 1;
    } else if (ch === 'f' || ch === 'v') {
      frames.push({ viseme: 'f', ms: Math.round(80 * speedScale), charIndex: i });
      i += 1;
    } else if (ch === 'm' || ch === 'b' || ch === 'p') {
      frames.push({ viseme: 'closed', ms: Math.round(75 * speedScale), charIndex: i });
      i += 1;
    } else {
      // Soft co-articulation transition for consonants between vowels
      if (frames.length === 0 || frames[frames.length - 1].viseme === 'closed') {
        frames.push({ viseme: 'ih', ms: Math.round(52 * speedScale), charIndex: i });
      }
      i += 1;
    }
  }

  return frames.length > 0
    ? frames
    : [
        { viseme: 'aa', ms: 120, charIndex: 0 },
        { viseme: 'oh', ms: 120, charIndex: 0 },
        { viseme: 'ee', ms: 110, charIndex: 0 },
        { viseme: 'ih', ms: 100, charIndex: 0 },
        { viseme: 'ou', ms: 110, charIndex: 0 },
        { viseme: 'closed', ms: 90, charIndex: 0 }
      ];
}

export function buildVisemeSequence(text) {
  return buildVisemeTimeline(text).map((f) => f.viseme);
}
