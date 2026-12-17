import { estNonVide, emailEstValide, estLongueurValide } from "./validation.js";
const longueurMaxMessage = 800;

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
    /* On vérifie qu'il possède une écriture valide */
    const emailFormatValide = emailEstValide(valeurEmail);
    console.log(emailFormatValide);
    /* On vérifie si le champ message est vide */
    const champMessage = formulaire.querySelector("#message");
    const valeurMessage = champMessage.value;
    const messageNonVide = estNonVide(valeurMessage);
    console.log(messageNonVide);
    /* On vérifie si le champ message dépasse la limite de caratère ou non */
    const messageLongueurValide = estLongueurValide(valeurMessage,longueurMaxMessage);
    console.log(messageLongueurValide);
    /* On vérifie si la case de consentement est cochée*/
    const caseConsentement = formulaire.querySelector("#caseAccepter");
    const consentementValide = caseConsentement.checked;
    console.log(consentementValide);
    /* Création du paragraphe d'erreur en cas de champ vide */
    const paragrapheErreur = document.createElement("p");
    paragrapheErreur.textContent = "Ce champ est obligatoire." ;
    paragrapheErreur.classList.add("message-erreur");

    if (!nomNonVide) {
       afficherErreur(champNom,"Ce champ est obligatoire.")
    }

    if (!emailNonVide) {
        champEmail.after(paragrapheErreur);
    } else if (!emailFormatValide) {
        paragrapheErreur.textContent = "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr"
        champEmail.after(paragrapheErreur);
    }

    if (!messageNonVide){
        champMessage.after(paragrapheErreur);
    } else if (!messageLongueurValide) {
        paragrapheErreur.textContent = "Votre message dépasse la longueur autorisée.";
        champMessage.after(paragrapheErreur);
    }

    if (!consentementValide) {
        paragrapheErreur.textContent = "Merci d'accepter l'utilisation de vos données pour envoyer le formulaire.";
        caseConsentement.after(paragrapheErreur);
    }
}

function afficherErreur(champErreur, messageErreur) {
    const paragrapheErreur = document.createElement("p");
    paragrapheErreur.textContent = messageErreur ;
    paragrapheErreur.classList.add("message-erreur");
    champErreur.after(messageErreur);
}
