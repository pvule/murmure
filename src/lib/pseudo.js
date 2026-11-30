const NOUNS = [
  ['Lune', 'f'], ['Pluie', 'f'], ['Brume', 'f'], ['Étoile', 'f'], ['Plume', 'f'],
  ['Vague', 'f'], ['Aube', 'f'], ['Rivière', 'f'], ['Feuille', 'f'], ['Bougie', 'f'],
  ['Ciel', 'm'], ['Nuage', 'm'], ['Vent', 'm'], ['Océan', 'm'], ['Silence', 'm'],
  ['Écho', 'm'], ['Galet', 'm'], ['Saule', 'm'], ['Phare', 'm'], ['Colibri', 'm'],
]

const ADJECTIVES = [
  ['silencieux', 'silencieuse'], ['paisible', 'paisible'], ['doux', 'douce'],
  ['lointain', 'lointaine'], ['tranquille', 'tranquille'], ['léger', 'légère'],
  ['secret', 'secrète'], ['pâle', 'pâle'], ['calme', 'calme'],
  ['discret', 'discrète'], ['rêveur', 'rêveuse'], ['endormi', 'endormie'],
]

const COMPLEMENTS = [
  "d'octobre", "d'automne", 'du soir', 'de minuit', "d'hiver",
  'du matin', 'de mars', 'de décembre', "d'été", "de l'aube",
]

const pick = (list) => list[Math.floor(Math.random() * list.length)]

// Exemples : « Lune silencieuse », « Pluie d'octobre », « Galet tranquille »
export function generatePseudo() {
  const [noun, gender] = pick(NOUNS)
  if (noun === 'Aube' || Math.random() < 0.55) {
    const [masc, fem] = pick(ADJECTIVES)
    return `${noun} ${gender === 'f' ? fem : masc}`
  }
  return `${noun} ${pick(COMPLEMENTS)}`
}