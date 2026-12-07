// Dictionnaire de référence : toutes les autres langues ont les mêmes clés.
// {nom} est remplacé par une valeur ; les fonctions gèrent le pluriel.
export default {
  // En-tête
  youAre: 'Tu es {pseudo}',
  otherPseudo: 'Autre pseudo',
  myAccount: 'Mon compte',
  language: 'Langue',
  heroTitle: 'Écris ce que tu as sur le cœur.',
  heroText:
    "Ici, personne ne sait qui tu es. Pas de likes, pas d'abonnés. Juste des mots, et des gens qui les lisent avec douceur.",

  // Messages rapides
  pseudoFailed: "Le pseudo n'a pas pu changer.",
  pseudoNew: 'Nouveau pseudo choisi ✨',
  published: 'Ton murmure est en ligne.',
  deleteFailed: "La suppression n'a pas marché.",
  deleted: 'Murmure supprimé.',
  changeFailed: "Le changement n'a pas marché.",
  commentsClosed: 'Commentaires fermés.',
  commentsReopened: 'Commentaires rouverts.',
  reactionFailed: "Ta réaction n'a pas pu être enregistrée.",
  reportFailed: "Le signalement n'a pas marché.",
  reportDone: "Merci. C'est signalé.",
  connectionError: 'Connexion impossible : {error}',
  feedError: "Le carnet ne s'ouvre pas : {error}",

  // Écrire un murmure
  composeLabel: "Qu'est-ce que tu as sur le cœur ce soir ?",
  composePlaceholder: "Écris librement, dans ta langue. Personne ne saura que c'est toi.",
  moodAria: 'Ton humeur',
  chooseMood: 'Choisis une humeur pour ton murmure.',
  helpIntroBold: 'Ce que tu ressens compte.',
  helpIntro: "Si tu penses à te faire du mal, parle à quelqu'un maintenant, de vive voix :",
  publishing: 'Publication…',
  publish: 'Publier',
  hurtful: 'Ce message semble blessant. Ici, on se parle avec douceur.',
  postFailed: "Ton murmure n'a pas pu être publié : {error}",

  // Humeurs
  mood_triste: 'Triste',
  mood_colere: 'En colère',
  mood_fatigue: 'Fatigué·e',
  mood_espoir: 'Espoir',
  mood_reflexion: 'Réflexion',
  mood_gratitude: 'Gratitude',

  // Réactions
  react_comprends: 'Je te comprends',
  react_courage: 'Courage',
  react_touche: "Ça m'a touché",
  reactPrivate_comprends: ({ n }) => (n > 1 ? `${n} personnes te comprennent` : '1 personne te comprend'),
  reactPrivate_courage: ({ n }) =>
    n > 1 ? `${n} personnes t'envoient du courage` : "1 personne t'envoie du courage",
  reactPrivate_touche: ({ n }) => (n > 1 ? `${n} personnes ont été touchées` : '1 personne a été touchée'),

  // Fil
  feedTitle: 'Ce que les autres murmurent',
  filterAria: 'Filtrer',
  filterAll: 'Tous',
  filterMine: 'Mes murmures',
  loading: 'Ouverture du carnet…',
  emptyMineTitle: "Tu n'as encore rien écrit",
  emptyMineText: "Ton premier murmure t'attend juste au-dessus.",
  emptyMoodTitle: 'Rien dans cette humeur',
  emptyMoodText: 'Essaie une autre humeur, ou écris le premier.',
  emptyTitle: 'Le carnet est encore vide',
  emptyText: 'Sois la première voix. Écris quelque chose au-dessus.',

  // Un murmure
  anonymous: 'Anonyme',
  you: 'toi',
  careOther: 'Ce murmure porte une grande douleur. Un mot doux peut compter.',
  helpLinesLink: "Lignes d'écoute",
  careMine: "Tu n'es pas seul·e.",
  careMineLink: "Parler à quelqu'un maintenant",
  privateTitle: 'Visible par toi seul·e :',
  privateEmpty: 'Les réactions des autres ne seront visibles que par toi.',
  commentCount: ({ n }) => `${n} commentaire${n > 1 ? 's' : ''}`,
  reply: 'Répondre',
  reopenComments: 'Rouvrir les commentaires',
  closeComments: 'Fermer les commentaires',
  confirmDelete: 'Confirmer la suppression',
  delete: 'Supprimer',
  reported: 'Signalé',
  report: 'Signaler',
  noReplies: "Personne n'a encore répondu.",
  closedByAuthor: "L'auteur·ice a fermé les commentaires.",
  replyPlaceholder: 'Réponds avec douceur…',
  commentAria: 'Ton commentaire',
  sending: 'Envoi…',
  send: 'Envoyer',
  commentFailed: "Ton commentaire n'a pas pu être envoyé : {error}",

  // Pied de page et lignes d'écoute
  footerTitle: 'Si ça ne va vraiment pas',
  footerText:
    "Murmure est un endroit pour écrire, pas un service d'urgence. Si tu es en danger, appelle les secours de ton pays. Pour parler à quelqu'un :",
  footerHint:
    'Les messages blessants sont bloqués. Tu peux signaler un murmure, et son auteur·ice peut fermer ses commentaires.',
  helpGabon: 'numéro vert gratuit du Centre national de santé mentale',
  emergency: 'Urgences',
  police: 'Police',
  firefighters: 'Pompiers',
  free247: 'gratuit, 24 h/24',
  elsewhere: 'Ailleurs :',
  findHelpline: "trouve une ligne d'écoute dans ton pays",

  // Mon compte
  accountTitle: 'Mon compte',
  close: 'Fermer',
  savedWith: 'Ton compte est sauvegardé avec {email}.',
  savedHint:
    "Personne d'autre ne voit cette adresse : sur Murmure, tu restes seulement ton pseudo. Tu peux te reconnecter sur n'importe quel appareil avec « Se connecter ».",
  confirmSignOut: 'Confirmer la déconnexion',
  signOut: 'Se déconnecter',
  anonIntro:
    "Tu es en {mode}. Ton compte vit seulement dans ce navigateur : si tu vides ton historique ou changes d'appareil, tu perdras l'accès à tes murmures.",
  anonMode: 'mode anonyme',
  keepTitle: 'Garder mon compte',
  keepText:
    'Ajoute ton e-mail : tu gardes ton pseudo et tes murmures, et tu pourras les retrouver partout. Ton adresse reste privée, personne ne la voit.',
  pending: "En attente de confirmation : ouvre l'e-mail envoyé à {email} et clique sur le lien.",
  save: 'Sauvegarder',
  confirmSent: 'Lien de confirmation envoyé à {email}. Pense à regarder dans les spams.',
  haveAccountTitle: 'Tu as déjà un compte sauvegardé ?',
  haveAccountText:
    'Reçois un lien de connexion par e-mail, sans mot de passe. Attention : le compte anonyme de ce navigateur sera remplacé par le tien.',
  signIn: 'Se connecter',
  loginSent: 'Lien de connexion envoyé à {email}. Pense à regarder dans les spams.',
  emailPlaceholder: 'ton-adresse@exemple.com',
  emailAria: 'Adresse e-mail',
  err_invalidEmail: "Cette adresse e-mail n'est pas valide.",
  err_alreadyRegistered: 'Cette adresse est déjà liée à un autre compte. Utilise plutôt « Se connecter ».',
  err_noAccount: "Aucun compte sauvegardé n'existe avec cette adresse.",
  err_rateLimit: 'Trop de demandes. Attends quelques minutes avant de réessayer.',
}
