
export async function initOuverture() {
    const statutOuverture = document.querySelector("#ouverture");
    if (statutOuverture === null) {
    return ;
    } else {
    const horaires = await obtenirHoraires();
    function actualiserDate(){
        let date = new Date();  
        console.log("Actualisation :", date.toLocaleTimeString());
        affichageDate(date, horaires);
        }
    actualiserDate();
    setInterval(actualiserDate,60*1000);
    }
}

async function obtenirHoraires() {
    let reponse = await fetch('assets/data/horaires.json')
    let donnesHoraires = await reponse.json();
    console.log(donnesHoraires);
    return donnesHoraires;
}


function affichageDate(date, horaires) {
    let texteOuverture = document.querySelector("#texteOuverture");
    let imageOuverture = document.querySelector("#imageOuverture");
    /* change le texte en fct du retour de etatOuverture */
    let texte = etatOuverture(date, horaires);
    texteOuverture.textContent = texte;
    /* change la couleur du bouton en fct du retour de etatOuverture */
    if (texte.startsWith("Ouvert jusqu'à")) {
    imageOuverture.src = "assets/icones/ouverture-bouton-vert.webp";
    } else if (texte.startsWith("Dernière entrée passée") || texte.startsWith("Ouvre aujourd'hui à")) {
    imageOuverture.src = "assets/icones/ouverture-bouton-orange.webp"; 
    } else {
    imageOuverture.src = "assets/icones/ouverture-bouton-rouge.webp";}
}


function etatOuverture(date, horaires) {
    /* Date actuelle sous forme "MM-JJ" */
    let mois = String((date.getMonth()+1)).padStart(2, "0");
    let jour = String(date.getDate()).padStart(2, "0");
    let dateActuelle = mois + "-" + jour;
        console.log(dateActuelle);
    /* Lecture des données d'horaire du jour actuel */
    let jourConcerne = horaires.semaine[date.getDay()];
        console.log(jourConcerne)    
    let ouverture = jourConcerne.ouverture;
    let fermeture = jourConcerne.fermeture;
    let estFermetureAnnuelle = horaires.fermeturesAnnuelles.includes(dateActuelle) ;
    /* 1er cas : si aujourd'hui est un jour de fermeture */
    if (ouverture === null || estFermetureAnnuelle) {
        const reouverture = prochaineOuverture(date, horaires);
        return "Fermé aujourd'hui, réouverture "+ reouverture.jourReouverture + " à " + reouverture.heureReouverture +" h";
    } else {
    /* convertie l'heure actuelle en minutes */
    let minutesActuelles = date.getHours()*60 + date.getMinutes();
    /* convertie les données d'ouverture et de fermeture reçues en nombre stockés dans des variables*/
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
    /* 2eme cas : aujourd'hui avant l'ouverture */
    if (minutesActuelles < minutesOuverture) {
        return "Ouvre aujourd'hui à "+ heureOuverture + " h" ;
    } 
    /* 3eme cas : ouvert jusqu'à */
    else if (minutesActuelles < minuteDerniereEntree) {
        return "Ouvert jusqu'à "+ heureFermeture +" h (dernière entrée " + heureLimite + " h " + minuteLimite + ")";
    } 
    /* 4eme cas : encore ouvert mais dernière entrée passée */
    else if (minutesActuelles < minutesFermeture) {
        return "Dernière entrée passée, fermeture à " + heureFermeture + " h";
    } 
    /* 5eme cas : aujourd'hui après l'ouverture */
    else {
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



