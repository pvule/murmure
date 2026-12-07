// Listes de mots, par langue. Tous les murmures sont vérifiés avec TOUTES les langues,
// puisque chacun écrit dans la langue qu'il veut.
//
// « whole » : le mot doit être entier (« con » ne bloque pas « contre »).
// « part »  : le mot est cherché n'importe où dans le texte. C'est utile pour les
//             langues écrites sans espaces (chinois, japonais) ou à mots collés.
//
// Pas besoin d'accents ni de majuscules : le texte est simplifié avant la comparaison.
// Pour ajouter un mot, il suffit de l'écrire dans la bonne liste.

// Gros mots et phrases blessantes
export const HURTFUL = {
  fr: {
    whole: [
      'connard', 'connasse', 'salope', 'salaud', 'pute', 'fils de pute', 'fdp', 'encule', 'enfoire',
      'nique ta mere', 'ntm', 'ta gueule', 'ferme ta gueule', 'debile', 'abruti', 'va crever', 'va mourir',
      'tue toi', 'suicide toi', 'batard', 'grosse vache', 'gros porc', "t'es moche", "personne ne t'aime",
      'bangala',
    ],
  },
  en: {
    whole: [
      'fuck', 'fucking', 'fuck you', 'fuck off', 'motherfucker', 'shit', 'bitch', 'asshole', 'bastard',
      'dickhead', 'cunt', 'slut', 'whore', 'wanker', 'twat', 'retarded', 'faggot', 'nigger', 'nigga',
      'kill yourself', 'kill urself', 'kys', 'go die', 'nobody loves you',
    ],
  },
  es: {
    whole: [
      'puta', 'puto', 'hijo de puta', 'hijueputa', 'cabron', 'cabrona', 'pendejo', 'pendeja', 'gilipollas',
      'mierda', 'joder', 'maricon', 'malparido', 'chinga tu madre', 'culero', 'muerete', 'matate',
    ],
  },
  pt: {
    whole: [
      'porra', 'caralho', 'merda', 'foda-se', 'vai se foder', 'filho da puta', 'arrombado', 'cuzao',
      'otario', 'vadia', 'buceta', 'desgracado', 'viado', 'se mata',
    ],
  },
  it: {
    whole: [
      'cazzo', 'vaffanculo', 'stronzo', 'stronza', 'troia', 'puttana', 'figlio di puttana', 'coglione',
      'bastardo', 'ammazzati',
    ],
  },
  de: {
    whole: [
      'arschloch', 'hurensohn', 'fick dich', 'wichser', 'fotze', 'schlampe', 'missgeburt', 'scheisse',
      'scheiße', 'bring dich um',
    ],
  },
  tr: {
    whole: ['orospu', 'orospu cocugu', 'siktir', 'sikeyim', 'amina koyayim', 'yavsak', 'kahpe', 'gerizekali'],
  },
  id: {
    whole: [
      'bangsat', 'bajingan', 'kontol', 'memek', 'ngentot', 'goblok', 'tolol', 'jancok', 'jancuk', 'lonte',
      'mati aja lo', 'mati saja kau',
    ],
  },
  sw: {
    whole: ['malaya', 'msenge', 'kuma', 'kumamako', 'mkundu', 'nyoko', 'mbwa wewe', 'jiue'],
  },
  // Lingala : à compléter par une personne qui parle lingala
  ln: {
    whole: ['zoba', 'ndumba'],
  },
  ru: {
    whole: ['сука', 'мудак', 'пидор', 'пидорас', 'гандон', 'долбоеб', 'уебок', 'нахуй', 'сдохни', 'убей себя'],
    part: ['хуй', 'хуе', 'пизд', 'ебан', 'ебат', 'заеб', 'бляд', 'блят'],
  },
  ar: {
    whole: ['زب', 'طيز', 'عرص', 'منيوك', 'خول'],
    part: ['كس امك', 'كسمك', 'شرموطة', 'قحبة', 'ابن الكلب', 'ابن الحرام', 'يلعن ابوك', 'يلعن امك'],
  },
  hi: {
    whole: ['chutiya', 'bhenchod', 'behenchod', 'madarchod', 'bhosdike', 'randi', 'harami', 'gandu', 'kamina'],
    part: ['चूतिया', 'चुतिया', 'भेनचोद', 'बहनचोद', 'मादरचोद', 'भोसड', 'रंडी', 'हरामी', 'गांडू', 'कमीना'],
  },
  zh: {
    part: ['操你妈', '肏你妈', '傻逼', '傻屄', '他妈的', '你去死', '你怎么不去死', '滚蛋', '贱人', '婊子', '王八蛋', '狗娘养的'],
  },
  ja: {
    part: ['死ねよ', '死ねや', '氏ね', 'しねよ', '殺すぞ', 'ころすぞ', 'くたばれ', 'クソ野郎', 'くそやろう', 'バカ野郎', 'ばかやろう', 'キモい', 'きもい', 'ブス', '消えろ'],
  },
  ko: {
    part: ['씨발', '씨빨', '병신', '개새끼', '좆', '니애미', '지랄', '미친놈', '미친년', '엿먹어', '창녀', '죽어버려'],
  },
}

// Mots de détresse : on ne bloque rien, on affiche les lignes d'écoute
export const DISTRESS = {
  fr: {
    part: [
      'suicid', 'me tuer', 'en finir', 'plus envie de vivre', 'envie de mourir', 'veux mourir',
      'mettre fin a mes jours', 'me faire du mal', 'me blesser', 'scarif', 'me couper les',
      'plus la force de vivre', 'disparaitre pour toujours', 'je veux disparaitre',
    ],
  },
  en: {
    part: [
      'kill myself', 'end my life', 'end it all', 'want to die', 'wanna die', "don't want to live",
      'dont want to live', 'no reason to live', 'hurt myself', 'self harm', 'self-harm', 'cut myself',
      'better off dead', "don't want to be here anymore",
    ],
  },
  es: {
    part: ['matarme', 'quitarme la vida', 'quiero morir', 'no quiero vivir', 'acabar con todo', 'hacerme dano', 'cortarme'],
  },
  pt: {
    part: ['me matar', 'quero morrer', 'nao quero viver', 'tirar minha vida', 'acabar com tudo', 'me machucar', 'me cortar'],
  },
  it: {
    part: ['uccidermi', 'ammazzarmi', 'voglio morire', 'non voglio vivere', 'farla finita', 'farmi del male', 'tagliarmi'],
  },
  de: {
    part: ['suizid', 'selbstmord', 'mich umbringen', 'will sterben', 'nicht mehr leben', 'mir das leben nehmen', 'ritzen'],
  },
  tr: {
    part: ['intihar', 'kendimi oldur', 'olmek istiyorum', 'yasamak istemiyorum', 'kendime zarar'],
  },
  id: {
    part: ['bunuh diri', 'ingin mati', 'pengen mati', 'mau mati', 'tidak ingin hidup', 'gak mau hidup', 'nggak mau hidup', 'menyakiti diri', 'melukai diri'],
  },
  sw: {
    part: ['kujiua', 'nataka kufa', 'sitaki kuishi', 'kujidhuru', 'kujikata'],
  },
  ln: {
    part: ['nalingi kokufa', 'komiboma', 'namiboma'],
  },
  ru: {
    part: ['суицид', 'самоубий', 'покончить с собой', 'убить себя', 'хочу умереть', 'не хочу жить', 'порезать себя', 'режу себя'],
  },
  ar: {
    part: ['انتحار', 'انتحر', 'اقتل نفسي', 'اريد ان اموت', 'ابي اموت', 'بدي موت', 'انهي حياتي', 'اوذي نفسي'],
  },
  hi: {
    part: ['आत्महत्या', 'मरना चाहता', 'मरना चाहती', 'जीना नहीं चाहता', 'जीना नहीं चाहती', 'खुद को मार', 'खुद को नुकसान', 'marna chahta', 'marna chahti', 'jeena nahi chahta', 'khud ko maar'],
  },
  zh: {
    part: ['自杀', '自殺', '想死', '想去死', '不想活', '结束生命', '結束生命', '割腕', '伤害自己', '傷害自己', '活不下去'],
  },
  ja: {
    part: ['自殺', '死にたい', 'しにたい', '消えたい', '生きていたくない', '生きたくない', 'リストカット', 'リスカ', '自傷'],
  },
  ko: {
    part: ['자살', '죽고 싶', '죽고싶', '살고 싶지 않', '살기 싫', '자해'],
  },
}
