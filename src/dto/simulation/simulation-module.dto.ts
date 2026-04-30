/**
 * Contrat d'un SimulationModule — composant web qui implémente un TP interactif.
 *
 * Une implémentation de SimulationModule :
 *   1. reçoit les props ci-dessous (contexte d'exécution fourni par /tp/[slug])
 *   2. propose à l'élève un flow pédagogique (hypothèse → expérience → analyse)
 *   3. appelle `onComplete(dataJson, score)` quand l'élève valide son TP
 *   4. peut appeler `onProgress(dataJson)` pour persister l'état en cours
 *      (le parent décide s'il PATCH l'attempt ou garde en mémoire)
 *
 * Le `dataJson` est libre côté module — c'est le blob opaque stocké dans
 * `attempts.dataJson`. Convention recommandée :
 *   - `shell`: slug du module (ex: "loi-dohm-3eme") pour dispatch futur
 *   - `version`: "1.0" (tag sémantique du module)
 *   - `steps`: objet dont les clés sont les étapes pédagogiques
 *     (ex: `{ hypothesis: "L'intensité augmente", measurements: [...], computedR: 10 }`)
 *
 * Le `score` est un entier [0,100]. Au-delà de 100 = clampé côté serveur.
 */
export interface SimulationModuleProps {
  /** Contexte pédagogique (titre/matière/niveau) — fourni par /tp/[slug] */
  title: string;
  subject: string;
  targetGrade: string;

  /** Appelé quand l'élève valide son TP. Le parent s'occupe du POST /complete. */
  onComplete: (dataJson: Record<string, unknown>, score: number) => void | Promise<void>;

  /** Optionnel : appelé à chaque étape intermédiaire pour persister l'état. */
  onProgress?: (dataJson: Record<string, unknown>) => void | Promise<void>;

  /** Pour afficher un état busy / désactiver les boutons pendant la soumission. */
  busy?: boolean;
}
