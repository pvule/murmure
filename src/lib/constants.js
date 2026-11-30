export const MOODS = [
  { id: 'triste', label: 'Triste', color: '#6d8fc7' },
  { id: 'colere', label: 'En colère', color: '#d6604f' },
  { id: 'fatigue', label: 'Fatigué·e', color: '#9a8fb5' },
  { id: 'espoir', label: 'Espoir', color: '#4f9a6d' },
  { id: 'reflexion', label: 'Réflexion', color: '#c79c3c' },
  { id: 'gratitude', label: 'Gratitude', color: '#d9779a' },
]

export const REACTIONS = [
  {
    id: 'comprends',
    label: 'Je te comprends',
    privateText: (n) => (n > 1 ? `${n} personnes te comprennent` : '1 personne te comprend'),
  },
  {
    id: 'courage',
    label: 'Courage',
    privateText: (n) => (n > 1 ? `${n} personnes t'envoient du courage` : "1 personne t'envoie du courage"),
  },
  {
    id: 'touche',
    label: "Ça m'a touché",
    privateText: (n) => (n > 1 ? `${n} personnes ont été touchées` : '1 personne a été touchée'),
  },
]

export const MAX_POST = 2000
export const MAX_COMMENT = 600