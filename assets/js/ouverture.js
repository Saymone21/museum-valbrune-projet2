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



export async function initOuverture() {
    const horaires = await obtenirHoraires();
    function actualiserDate(){
        let date = new Date();  
        console.log("Actualisation :", date.toLocaleTimeString());
        affichageDate(date, horaires);
}
    actualiserDate();
    setInterval(actualiserDate,5*1000);
 }


async function obtenirHoraires() {
    let reponse = await fetch('../assets/data/horaires.json')
    let donnesHoraires = await reponse.json();
    console.log(donnesHoraires);
    return donnesHoraires;
}


function etatOuverture(date, horaires) {
    /* Date actuelle sous forme "MM-JJ" */
    let mois = String((date.getMonth()+1)).padStart(2, "0");
    let jour = String(date.getDate()).padStart(2, "0");
    let dateActuelle = mois + "-" + jour;
        console.log(dateActuelle);
    /* Lecture des données du jour actuel */
    let jourConcerne = horaires.semaine[date.getDay()];
        console.log(jourConcerne)    
    let ouverture = jourConcerne.ouverture;
    let fermeture = jourConcerne.fermeture;
    let estFermetureAnnuelle = horaires.fermeturesAnnuelles.includes(dateActuelle) ;

    if (ouverture === null || estFermetureAnnuelle) {
        const reouverture = prochaineOuverture(date, horaires);
        return "Fermé aujourd'hui, réouverture "+ reouverture.jourReouverture + " à " + reouverture.heureReouverture +" h";
    } else {
    /* convertie l'heure actuelle en minutes */
    let minutesActuelles = date.getHours()*60 + date.getMinutes();
    /* convertie les données d'ouverture et de fermeture reçue en nombre stockés dans des variables*/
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
    } else {
        const reouverture = prochaineOuverture(date, horaires);
        return "Fermé, réouverture " + reouverture.jourReouverture + " à " + reouverture.heureReouverture +" h";
        }
    }
}

function prochaineOuverture (date, horaires) {
    /* On avance au jour d'après */
    let dateProchaine = new Date(date);
    dateProchaine.setDate(dateProchaine.getDate()+1);
    let horairesDateProchaine = horaires.semaine[dateProchaine.getDay()];
    let moisProchain = String((dateProchaine.getMonth()+1)).padStart(2, "0");
    let jourProchain = String(dateProchaine.getDate()).padStart(2, "0");
    /* Date prochaine au format MM-JJ */
    let dateProchaineFormat = moisProchain + "-" + jourProchain
    let estFermetureAnnuelle = horaires.fermeturesAnnuelles.includes(dateProchaineFormat)
        console.log(dateProchaine, dateProchaineFormat, horairesDateProchaine, estFermetureAnnuelle);
    /* Compteur de jour pour l'affichage de "demain" ou non */
    let joursAvantReouverture = 1;

    while (horairesDateProchaine.ouverture === null || estFermetureAnnuelle) {
        dateProchaine.setDate(dateProchaine.getDate()+1);
        horairesDateProchaine = horaires.semaine[dateProchaine.getDay()];
        moisProchain = String((dateProchaine.getMonth()+1)).padStart(2, "0");
        jourProchain = String(dateProchaine.getDate()).padStart(2, "0");
        dateProchaineFormat = moisProchain + "-" + jourProchain;
        estFermetureAnnuelle = horaires.fermeturesAnnuelles.includes(dateProchaineFormat) ;
        joursAvantReouverture++ ;
  } 
  console.log(horairesDateProchaine)
  let jourReouverture = horairesDateProchaine.jour;
  const [heureReouverture, minuteReouverture] = horairesDateProchaine.ouverture.split(":")
  if (joursAvantReouverture === 1) {
    jourReouverture = "demain";
  }
  return {
    jourReouverture,
    heureReouverture,
    minuteReouverture,
  };
}

function affichageDate(date, horaires) {
    let texteOuverture = document.querySelector("#texteOuverture");
    let imageOuverture = document.querySelector("#imageOuverture");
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

