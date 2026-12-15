import { estNonVide } from "./validation.js";

export function envoiFormulaire() {
    const formulaire = document.querySelector("#formulaireContact")
    if (formulaire === null) {
        return ;
    } 
    formulaire.addEventListener("submit", verificationErreur)
}

function verificationErreur(evenementSoumission){
    /* Empeche l'envoi automatique du formulaire */
    evenementSoumission.preventDefault();
    /* On va chercher les valeurs du questionnaires dans l'objet envoyé evenementSoumission */
    const formulaire = evenementSoumission.currentTarget ;
    const champNom = formulaire.querySelector("#nom");
    const valeurNom = champNom.value;
    console.log("Soumission du formulaire détectée");
    /* On vérifie si le champ Nom est vide */
    const nomNonVide = estNonVide(valeurNom);
    console.log(nomNonVide);
    /* On vérifie si le champ email est vide */
    const champEmail = formulaire.querySelector("#email");
    const valeurEmail = champEmail.value;
    const emailNonVide = estNonVide(valeurEmail);
    console.log(emailNonVide);

}
