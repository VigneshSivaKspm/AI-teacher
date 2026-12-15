/** Picks the avatar's facial expression and body gesture from what the companion is about to say. */
export function inferExpressionFromText(text) {
  const lower = String(text || '').toLowerCase();
  if (/(sorry|stress|heavy|sad|worry|worried|breathe|breath|calm|kastam|kavalai|tension)/.test(lower)) {
    return { expr: 'sad', gest: 'comforting' };
  }
  if (/(wow|really|amazing|whoa|nijama|superb|fantastic|great news|!{2,})/.test(lower)) {
    return { expr: 'surprised', gest: 'celebrating' };
  }
  if (/(think|let me check|step by step|step-by-step|algorithm|concept|because|explain|paakalam)/.test(lower)) {
    return { expr: 'thinking', gest: 'thinking' };
  }
  if (/(haha|yay|awesome|nalla|happy|smile|welcome|vanakkam|hey|heyy|proud|great)/.test(lower)) {
    return { expr: 'happy', gest: 'celebrating' };
  }
  return { expr: 'encouraging', gest: 'speaking' };
}

/** A rough mouth-shape sequence (closed, a, o, ee) for lip-sync while speech plays. */
export function buildVisemeSequence(text) {
  const tokens = String(text || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const seq = [];
  for (const word of tokens) {
    let i = 0;
    while (i < word.length) {
      const pair = word.slice(i, i + 2);
      const ch = word[i];
      if (pair === 'ee' || pair === 'ey' || pair === 'ea' || ch === 'i' || ch === 'y') {
        seq.push('ee');
        i += pair === 'ee' || pair === 'ey' || pair === 'ea' ? 2 : 1;
      } else if (pair === 'oo' || pair === 'ou' || ch === 'o' || ch === 'u') {
        seq.push('o');
        i += pair === 'oo' || pair === 'ou' ? 2 : 1;
      } else if (ch === 'a' || ch === 'e') {
        seq.push('a');
        i += 1;
      } else {
        i += 1;
      }
    }
    seq.push('closed');
  }
  return seq.length > 0 ? seq : ['a', 'o', 'ee', 'closed'];
}
