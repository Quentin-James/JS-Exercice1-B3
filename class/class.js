class Match {
    constructor(id, jeu, competition, equipeA, equipeB, probabiliteA, statut) {
        this.id = id;
        this.jeu = jeu;
        this.competition = competition;
        this.equipeA = equipeA;
        this.equipeB = equipeB;
        this.probabiliteA = probabiliteA;
        this.statut = statut;
    }

    getFavori() {
        if (this.probabiliteA > 0.5) {
            return this.equipeA;
        } else {
            return this.equipeB;
        }
    }
}

class Plateforme {
    constructor(nom, matchs) {
        this.nom = nom;
        this.matchs = matchs || [];
    }

    chargerMatchs(matchsACcharger) {
        matchsACcharger.forEach(element => {
            const nouveauMatch = new Match(
                element.id,
                element.jeu,
                element.competition,
                element.equipeA,
                element.equipeB,
                element.probabiliteA,
                element.statut
            );
            this.matchs.push(nouveauMatch);
        });
    }

    afficherCalendrier() {
        this.matchs.forEach(match => {
            console.log(`[${match.competition}] ${match.equipeA} vs. ${match.equipeB} - Jeu: ${match.jeu}`);
        });
    }

    getMatchsParJeu(jeu) {
        return this.matchs.filter(match => match.jeu === jeu);
    }

    getMatchsRisques() {
        return this.matchs.filter(match => 
            match.probabiliteA > 0.55 || match.probabiliteA < 0.45
        );
    }

    getMatchById(id) {
        return this.matchs.find(match => match.id === id);
    }

    simulerResultat(idMatch) {
        const match = this.getMatchById(idMatch);
        if (match && match.statut === 'À venir') {
            const random = Math.random();
            if (random < match.probabiliteA) {
                match.resultat = match.equipeA;
            } else {
                match.resultat = match.equipeB;
            }
            match.statut = 'Terminé';
            console.log(`🎯 Gagnant: ${match.resultat}`);
        }
        return match;
    }

    getStatsEquipe(nomEquipe) {
        const matchsEquipe = this.matchs.filter(match =>
            match.equipeA === nomEquipe || match.equipeB === nomEquipe
        );
        const matchsJoues = matchsEquipe.filter(match => match.statut === 'Terminé');
        const victoires = matchsJoues.filter(match => match.resultat === nomEquipe);
        
        return {
            matchsJoues: matchsJoues.length,
            victoires: victoires.length,
            tauxVictoire: matchsJoues.length > 0 ? 
                (victoires.length / matchsJoues.length * 100).toFixed(1) + '%' : '0%'
        };
    }
}

export default Match;
export { Plateforme };