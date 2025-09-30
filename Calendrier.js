import Match, { Plateforme } from "./class/class.js";

const calendrierMatchs = [
  {
    id: 'LFL_KC_SLY',
    jeu: 'League of Legends',
    competition: 'LFL',
    equipeA: 'Karmine Corp',
    equipeB: 'Solary',
    probabiliteA: 0.65,
    statut: 'À venir'
  },
  {
    id: 'VCT_VIT_M8',
    jeu: 'Valorant',
    competition: 'VCT EMEA',
    equipeA: 'Team Vitality',
    equipeB: 'Mandatory',
    probabiliteA: 0.55,
    statut: 'À venir'
  },
  {
    id: 'LFL_GO_BDS',
    jeu: 'League of Legends',
    competition: 'LFL',
    equipeA: 'Gentle Mates',
    equipeB: 'BDS Academy',
    probabiliteA: 0.48,
    statut: 'À venir'
  },
  {
    id: 'LFL_KC_M8',
    jeu: 'Valorant',
    competition: 'VCT EMEA',
    equipeA: 'Karmine Corp',
    equipeB: 'Mandatory',
    probabiliteA: 0.52,
    statut: 'À venir'
  }
];

const esportVision = new Plateforme("EsportVision", []);
esportVision.chargerMatchs(calendrierMatchs);

console.log("CALENDRIER");
esportVision.afficherCalendrier();

console.log("\n MATCHS LEAGUE OF LEGENDS ");
console.log(esportVision.getMatchsParJeu("League of Legends"));

console.log("\n MATCHS RISQUÉS ");
console.log(esportVision.getMatchsRisques());

console.log("\n MATCH PAR ID ");
console.log(esportVision.getMatchById('LFL_KC_SLY'));

console.log(" SIMULATION DE RÉSULTATS ");
esportVision.simulerResultat('LFL_KC_SLY');


console.log(" CALENDRIER APRÈS SIMULATIONS ");
console.log(" STATISTIQUES DES ÉQUIPES ");
console.log("Stats Karmine Corp:", esportVision.getStatsEquipe('Karmine Corp'));
console.log("Stats Team Vitality:", esportVision.getStatsEquipe('Team Vitality'));
