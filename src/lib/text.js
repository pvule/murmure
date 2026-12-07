// Enlève les accents et met en minuscules pour comparer facilement
const normalize = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const DISTRESS =
  /suicid|me tuer|en finir|plus envie de vivre|envie de mourir|veux mourir|mettre fin a mes jours|me faire du mal|me blesser|scarif|me couper les|plus la force de vivre|disparaitre pour toujours|je veux disparaitre/

// Gros mots et phrases blessantes (sans accents, en minuscules)
const HURTFUL =
  /\b(connard|connasse|salope|salaud|pute|fils de pute|fdp|encule|enfoire|nique ta mere|ntm|ta gueule|ferme ta gueule|debile|abruti|creve|va mourir|tue toi|suicide toi|batard|grosse vache|gros porc|t'es moche|personne ne t'aime|bangala|fuck|fucking|fuck you|motherfucker|shit|bitch|asshole|bastard|dickhead|kill yourself|kys)\b/

export const isDistress = (text) => DISTRESS.test(normalize(text))
export const isHurtful = (text) => HURTFUL.test(normalize(text))

export const HURTFUL_MESSAGE = 'Ce message semble blessant. Ici, on se parle avec douceur.'

export function timeAgo(date) {
  const seconds = (Date.now() - new Date(date).getTime()) / 1000
  if (seconds < 60) return "à l'instant"
  if (seconds < 3600) return `il y a ${Math.floor(seconds / 60)} min`
  if (seconds < 86400) return `il y a ${Math.floor(seconds / 3600)} h`
  if (seconds < 172800) return 'hier'
  if (seconds < 604800) return `il y a ${Math.floor(seconds / 86400)} jours`
  return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
}