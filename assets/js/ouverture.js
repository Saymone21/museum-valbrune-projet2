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


async function obtenirHoraires() {
    let horaires = await fetch('../data/horaires.json');
    console.log(horaires);

}


export function initOuverture() {
let texteOuverture = document.querySelector("#texteOuverture");
let imageOuverture = document.querySelector("#imageOuverture");

}

function etatOuverture(date, horaires) {

}