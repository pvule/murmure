export default function HelpLines({ withEmergency = false }) {
  return (
    <ul>
      <li>
        <b>Gabon : 1324</b>, numéro vert gratuit du Centre national de santé mentale
        {withEmergency && '. Urgences : SAMU 1488 · Police 177 · Pompiers 18'}
      </li>
      <li>Côte d'Ivoire : 143 (gratuit, 24 h/24)</li>
      <li>
        Nigeria : 0800 078 7746 · Ghana : 0800 678 678 · Afrique du Sud : 0800 567 567 · Kenya :
        +254 722 178 177
      </li>
      <li>France : 3114 · Belgique : 0800 32 123 · Suisse : 143 · Canada : 988</li>
      <li>
        Ailleurs :{' '}
        <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
          findahelpline.com
        </a>{' '}
        trouve une ligne d'écoute dans ton pays
      </li>
    </ul>
  )
}