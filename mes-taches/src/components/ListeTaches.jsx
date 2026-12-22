import Tache from './Tache.jsx'

function ListeTaches({ taches, onBasculer, onSupprimer }) {
  if (taches.length === 0) {
    return <p className="vide">Aucune tâche à afficher.</p>
  }

  return (
    <ul className="liste-taches">
      {taches.map((tache) => (
        <Tache
          key={tache.id}
          titre={tache.titre}
          terminee={tache.terminee}
          id={tache.id}
          onBasculer={onBasculer}
          onSupprimer={onSupprimer}
        />
      ))}
    </ul>
  )
}

export default ListeTaches
