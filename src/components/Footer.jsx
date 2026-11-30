import HelpLines from './HelpLines'

export default function Footer() {
  return (
    <footer id="aide">
      <div className="in">
        <h3>Si ça ne va vraiment pas</h3>
        <p>
          Murmure est un endroit pour écrire, pas un service d'urgence. Si tu es en danger, appelle
          les secours de ton pays. Pour parler à quelqu'un :
        </p>
        <HelpLines withEmergency />
        <p className="hint">
          Les commentaires blessants sont bloqués. Tu peux signaler un murmure, et son auteur·ice
          peut fermer ses commentaires.
        </p>
      </div>
    </footer>
  )
}