export const LIMITS = Object.freeze({ cards: 100, title: 120, side: 2000, unit: 60 });

export function parseNotes(text) {
  return text.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return [];
    const split = line.indexOf(':');
    const front = (split < 0 ? line : line.slice(0, split)).trim();
    const back = split < 0 ? '' : line.slice(split + 1).trim();
    return [{ front, back, sourceLine: index + 1 }];
  });
}

export function cardError(card) {
  if (!card.front.trim() || !card.back.trim()) return 'Add both a term and a definition.';
  if (card.front.trim().length > LIMITS.side || card.back.trim().length > LIMITS.side) return 'Keep each side to 2,000 characters or fewer.';
  return '';
}

export function validateDeck(deck) {
  if (!deck.title.trim()) return 'Give your deck a title.';
  if (deck.title.trim().length > LIMITS.title) return 'Keep your title to 120 characters or fewer.';
  if (deck.unit.trim().length > LIMITS.unit) return 'Keep the unit label to 60 characters or fewer.';
  if (!deck.cards.length || deck.cards.length > LIMITS.cards) return 'Include between 1 and 100 cards.';
  if (deck.cards.some(cardError)) return 'Fix the highlighted cards before continuing.';
  return '';
}

export function shuffleCards(cards, random = Math.random) {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
