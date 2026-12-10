/* F2 · Indicateur d'ouverture (Infos pratiques (au-dessus du tableau des horaires))
Un texte indique en temps réel si le Muséum est ouvert, à partir des horaires (fichier horaires.json ou objet JavaScript équivalent) et des jours de fermeture annuelle.
•
Les neuf cas du tableau de test sont respectés au mot près.
•
Le calcul est fait par une fonction qui reçoit la date en paramètre (testable sans changer l'heure du poste).
• ==> etatOuverture(date, horaires)
Le texte est mis à jour chaque minute.
•
Le changement est annoncé poliment aux lecteurs d'écran (région live). 

mardi 8 décembre 2026, 9 h 00 => Ouvre aujourd'hui à 10 h
mardi 8 décembre 2026, 15 h 00 => Ouvert jusqu'à 18 h (dernière entrée 17 h 15)
mardi 8 décembre 2026, 17 h 30 => Dernière entrée passée, fermeture à 18 h
mardi 8 décembre 2026, 18 h 30 => Fermé, réouverture demain à 10 h
samedi 12 décembre 2026, 18 h 00 => Ouvert jusqu'à 19 h (dernière entrée 18 h 15)
dimanche 13 décembre 2026, 20 h 00 => Fermé, réouverture mardi à 10 h
lundi 14 décembre 2026, 11 h 00 => Fermé aujourd'hui, réouverture demain à 10 h
vendredi 25 décembre 2026, 11 h 00 => Fermé aujourd'hui, réouverture demain à 10 h
jeudi 31 décembre 2026, 20 h 00 => Fermé, réouverture samedi à 10 h*/

let texteOuverture = document.querySelector("#texteOuverture");
let imageOuverture = document.querySelector("#imageOuverture");

export async function initOuverture() {
    const horaires = await obtenirHoraires();
    let date = new Date("2026-12-08T17:30");
    etatOuverture(date, horaires);
    refreshDate();
    setInterval(refreshDate,60*1000);
}


async function obtenirHoraires() {
    let reponse = await fetch('../assets/data/horaires.json')
    let donnesHoraires = await reponse.json();
    console.log(donnesHoraires);
    return donnesHoraires;
}


function etatOuverture(date, horaires) {
    let jourConcerne = horaires.semaine[date.getDay()];
        console.log(jourConcerne)    
    let ouverture = jourConcerne.ouverture;
    let fermeture = jourConcerne.fermeture;
    if (ouverture === null) {
        return "Fermé, réouverture "+ "prochainJourOuverture" + " à " + "prochaineHeureOuverture";
    } else {
    /* convertie l'heure actuelle en minutes */
    let minutesActuelles = date.getHours()*60 + date.getMinutes();
    /* convertie les données d'ouverture et de fermeture reçue en nombre */
    let [heureOuverture, minuteOuverture] = ouverture.split(":").map(Number);
    let [heureFermeture, minuteFermeture] = fermeture.split(":").map(Number);
        console.log(minutesActuelles, heureOuverture, heureFermeture);
    /* convertie l'heure d'ouverture/de fermeture en minutes */
    let minutesOuverture = heureOuverture*60 + minuteOuverture ;
    let minutesFermeture = heureFermeture*60 + minuteFermeture ;
    /* Horaire pour la dernière entrée */
    let minuteDerniereEntree = minutesFermeture - horaires.derniereEntreeMinutes ;
    let heureLimite = Math.floor(minuteDerniereEntree / 60);
    let minuteLimite = minuteDerniereEntree % 60;
    if (minutesActuelles < minutesOuverture) {
        return "Ouvre aujourd'hui à "+ heureOuverture + " h" ;
    } else if (minutesActuelles < minuteDerniereEntree) {
        return "Ouvert jusqu'à "+ heureFermeture +" h (dernière entrée " + heureLimite + " h " + minuteLimite + ")";
    } else if (minutesActuelles < minutesFermeture) {
        return "Dernière entrée passée, fermeture à " + heureFermeture + " h";
    } else if (minutesActuelles >= minutesFermeture) {
        return "Fermé, réouverture " + "jourReouverture" + " à " + "heureReouverture";
    }
}


}

function refreshDate() {
    /* change le texte en fct du retour de etatOuverture */
    let texte = etatOuverture(date, horaires);
    texteOuverture.textContent = texte;
    /* change le bouton en fct du retour de etatOuverture */
    if (texte.startsWith("Ouvert jusqu'à")) {
    imageOuverture.src = "assets/icones/ouverture-bouton-vert.webp";
    } else if (texte.startsWith("Dernière entrée passée") || texte.startsWith("Ouvre aujourd'hui à")) {
    imageOuverture.src = "assets/icones/ouverture-bouton-orange.webp"; 
    } else {
    imageOuverture.src = "assets/icones/ouverture-bouton-rouge.webp";}
}
