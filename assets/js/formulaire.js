import { estNonVide, emailEstValide, estLongueurValide } from "./validation.js";
const longueurMaxMessage = 800;

export function envoiFormulaire() {
    const formulaire = document.querySelector("#formulaireContact")
    if (formulaire === null) {
        return ;
    } 
    formulaire.addEventListener("submit", verificationErreur);
}

function supprimerErreurs(formulaire){
    const messagesErreur = formulaire.querySelectorAll(".message-erreur");
    messagesErreur.forEach(function suppression(messageErreur){
        messageErreur.remove();
    })
    const champsInvalides = formulaire.querySelectorAll('[aria-invalid="true"]');
    champsInvalides.forEach(function supressionAriaInvalid(champInvalide) {
        champInvalide.removeAttribute('aria-invalid');
    }) 
}

function verificationErreur(evenementSoumission){
    /* Empeche l'envoi automatique du formulaire */
    evenementSoumission.preventDefault();
    /* On va chercher les valeurs du questionnaires dans l'objet envoyé evenementSoumission */
    const formulaire = evenementSoumission.currentTarget ;
    const champNom = formulaire.querySelector("#nom");
    const valeurNom = champNom.value;
    console.log("Soumission du formulaire détectée");
    /* On supprime les anciens messages d'erreur */
    supprimerErreurs(formulaire);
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
    /* On vérifie le champ Nom */
    if (!nomNonVide) {
       afficherErreur(champNom,"Ce champ est obligatoire.");
    }
    /* On vérifie le champ Email */
    if (!emailNonVide) {
        afficherErreur(champEmail, "Ce champ est obligatoire.");
    } else if (!emailFormatValide) {
        afficherErreur(champEmail, "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr");
    }
    /* On vérifie le champ Message */
    if (!messageNonVide){
       afficherErreur(champMessage,"Ce champ est obligatoire.");
    } else if (!messageLongueurValide) {
        afficherErreur(champMessage,"Votre message dépasse la longueur autorisée.");
    }
    /* On vérifie le champ consentement */
    if (!consentementValide) {
        afficherErreur(caseConsentement,"Merci d'accepter l'utilisation de vos données pour envoyer le formulaire.");
    }
}

/* Fonction pour la création du paragraphe d'erreur */
function afficherErreur(champErreur, messageErreur) {
    const paragrapheErreur = document.createElement("p");
    paragrapheErreur.textContent = messageErreur ;
    paragrapheErreur.classList.add("message-erreur");
    champErreur.after(paragrapheErreur);
    champErreur.setAttribute("aria-invalid","true");
    const champErreurId = champErreur.id;
    const identifiantErreur = "erreur-" + champErreurId;
    paragrapheErreur.id = identifiantErreur;
    const descriptionExistante = champErreur.getAttribute("aria-describedby");
    if (descriptionExistante === null || descriptionExistante.trim().length === 0) {
        champErreur.setAttribute("aria-describedby", identifiantErreur);
    } else {champErreur.setAttribute("aria-describedby", descriptionExistante + " " + identifiantErreur);}
}
