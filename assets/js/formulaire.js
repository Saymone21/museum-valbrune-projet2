import { estNonVide, emailEstValide, estLongueurValide } from "./validation.js";
const longueurMaxMessage = 800;

export function envoiFormulaire() {
    const formulaire = document.querySelector("#formulaireContact");
    if (formulaire === null) {
        return ;
    } 
    formulaire.addEventListener("submit", verificationErreur);
    /* Pour effacer les messages d'erreur à la correction par l'utilisateur: */
    const champNom = formulaire.querySelector("#nom"); 
    champNom.addEventListener("input", verificationCorrection);
    const champEmail = formulaire.querySelector("#email");
    champEmail.addEventListener("input", verificationCorrection);
    const champMessage = formulaire.querySelector("#message");
    champMessage.maxLength = longueurMaxMessage;
    const paragrapheCompteur = formulaire.querySelector("#limite-message");
    champMessage.addEventListener("input", verificationCorrection);
    /* Initialisation du compteur de caratères dans le champ Message */
    const paragrapheAccessibiliteMessage = formulaire.querySelector("#limite-message-accessibilite")
    compteurCaractere(champMessage, paragrapheCompteur, paragrapheAccessibiliteMessage);
    /* Comptage du nb de caratères à la saisie dans le champ Message */
    champMessage.addEventListener("input", () => compteurCaractere(champMessage, paragrapheCompteur, paragrapheAccessibiliteMessage));
    const champConsentement = formulaire.querySelector("#caseAccepter");
    champConsentement.addEventListener("change", verificationCorrection);
}

function compteurCaractere (champMessage, paragrapheCompteur, paragrapheAccessibiliteMessage){
    const message = champMessage.value;
    const caracteresMessage = message.length;
    paragrapheCompteur.textContent = `${caracteresMessage} / ${longueurMaxMessage} caractères` ;
    const caracteresRestants = longueurMaxMessage - caracteresMessage;
    const limiteDejaFranchie = paragrapheCompteur.classList.contains("avertissement-message");
    const limiteFranchie = caracteresRestants < 50 ;
    paragrapheCompteur.classList.toggle("avertissement-message", limiteFranchie);
    if (!limiteDejaFranchie && limiteFranchie) {
        paragrapheAccessibiliteMessage.textContent = "Il vous reste moins de 50 caractères disponibles.";
    } else if (limiteDejaFranchie && !limiteFranchie) {
        paragrapheAccessibiliteMessage.textContent = "";
    }
}

function verificationCorrection (evenementCorrection){
    const champ = evenementCorrection.currentTarget ;
    const valeurChamp = champ.value;
    console.log(valeurChamp);
    /* On vérifie pour chaque type de champ si l'utilisateur a appliqué la correction */
    let champValide = false;
    if (champ.getAttribute("aria-invalid") === "true") {
        if (champ.id === "nom" && estNonVide(valeurChamp)){
            champValide = true;
        } else if (champ.id === "email" && estNonVide(valeurChamp) && emailEstValide(valeurChamp)){
            champValide = true;
        } else if (champ.id === "message" && estNonVide(valeurChamp) && estLongueurValide(valeurChamp,longueurMaxMessage)) {
            champValide = true;
        } else if (champ.id === "caseAccepter" && champ.checked){
            champValide = true;
        }
    }
    if (champValide === true) {
        supprimerErreur(champ);
    }
}

function supprimerErreurs(formulaire){
    /* On supprime tous les champs précédemment en erreur grace à la fonction supprimerErreur*/
    const champsInvalides = formulaire.querySelectorAll('[aria-invalid="true"]');
    champsInvalides.forEach(function surpressionErreur(champInvalide){
        supprimerErreur(champInvalide);
    });
}

function supprimerErreur(champ) {
    /* On supprime le paragraphe d'erreur généré par le champ avec son id */
    const identifiantErreur = "erreur-" + champ.id;
    const paragrapheErreur = document.getElementById(identifiantErreur);
    if (paragrapheErreur !== null) {
        paragrapheErreur.remove();
    }
    /* On supprime ensuite l'attribut "aria-invalid = true" du champ précédemment en erreur */
    champ.removeAttribute('aria-invalid');
    /* On retire l'identifiant du message d'erreur de aria-describedby tout en conservant les autres descriptions associées au champ.*/
    const descriptionChamp = champ.getAttribute("aria-describedby");
    if (descriptionChamp !== null) {
            const tableauDescription = descriptionChamp.split(" ");
            const tableauDescriptionFiltre = tableauDescription.filter(
            function filtrer(description){
                return description !== identifiantErreur && description.trim().length !== 0 ;
            }
            )
            if (tableauDescriptionFiltre.length !== 0) {
                const descriptionFiltree = tableauDescriptionFiltre.join(" ");
                champ.setAttribute("aria-describedby", descriptionFiltree);
            } else {champ.removeAttribute("aria-describedby");}
        }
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
    const paragrapheFormulaireValide = document.getElementById("formulaire-valide");
    paragrapheFormulaireValide.textContent = "";
    /* On vérifie si le champ Nom est vide */
    const nomNonVide = estNonVide(valeurNom);
    /* On vérifie si le champ email est vide */
    const champEmail = formulaire.querySelector("#email");
    const valeurEmail = champEmail.value;
    const emailNonVide = estNonVide(valeurEmail);
    /* On vérifie qu'il possède une écriture valide */
    const emailFormatValide = emailEstValide(valeurEmail);
    /* On vérifie si le champ message est vide */
    const champMessage = formulaire.querySelector("#message");
    const valeurMessage = champMessage.value;
    const messageNonVide = estNonVide(valeurMessage);
    /* On vérifie si le champ message dépasse la limite de caratère ou non */
    const messageLongueurValide = estLongueurValide(valeurMessage,longueurMaxMessage);
    /* On vérifie si la case de consentement est cochée*/
    const caseConsentement = formulaire.querySelector("#caseAccepter");
    const consentementValide = caseConsentement.checked;
    /* On affiche une erreur si les fonctions de vérification retournent "false" pour les differents champ */
    if (!nomNonVide) {
       afficherErreur(champNom,"Ce champ est obligatoire.");
    }
    if (!emailNonVide) {
        afficherErreur(champEmail, "Ce champ est obligatoire.");
    } else if (!emailFormatValide) {
        afficherErreur(champEmail, "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr");
    }
    if (!messageNonVide){
       afficherErreur(champMessage,"Ce champ est obligatoire.");
    } else if (!messageLongueurValide) {
        afficherErreur(champMessage,"Votre message dépasse la longueur autorisée.");
    }
    if (!consentementValide) {
        afficherErreur(caseConsentement,"Merci d'accepter l'utilisation de vos données pour envoyer le formulaire.");
    }
    /* On déplace le focus sur le 1er champ en erreur */
    const premierChampInvalide = formulaire.querySelector('[aria-invalid="true"]');
    if (premierChampInvalide !== null){
        premierChampInvalide.focus();
    } else {
        formulaire.reset();
        const paragrapheCompteur = formulaire.querySelector("#limite-message");
        const paragrapheAccessibiliteMessage = formulaire.querySelector("#limite-message-accessibilite");
        compteurCaractere(champMessage,paragrapheCompteur, paragrapheAccessibiliteMessage);
        paragrapheFormulaireValide.textContent = "Merci, votre message a bien été préparé. Ce site d'exercice ne l'envoie à personne." ;
        paragrapheFormulaireValide.scrollIntoView(); 
    }
}

/* Fonction pour la création du paragraphe d'erreur */
function afficherErreur(champErreur, messageErreur) {
    const paragrapheErreur = document.createElement("p");
    paragrapheErreur.textContent = messageErreur ;
    paragrapheErreur.classList.add("message-erreur");
    if (champErreur.id === "caseAccepter") {
        const conteneurCaseConsentement = champErreur.parentElement;
        conteneurCaseConsentement.after(paragrapheErreur);
    } else {
            champErreur.after(paragrapheErreur);

    }
    /* On lui donne l'attribut aria-invalide = true */
    champErreur.setAttribute("aria-invalid","true");
    /* On lui donne un id d'erreur pour le lier à une description correspondante */
    const champErreurId = champErreur.id;
    const identifiantErreur = "erreur-" + champErreurId;
    paragrapheErreur.id = identifiantErreur;
    /* On vérifie qu'il n'ait pas déjà une description d'erreur reliée */
    const descriptionExistante = champErreur.getAttribute("aria-describedby");
    if (descriptionExistante === null || descriptionExistante.trim().length === 0) {
        champErreur.setAttribute("aria-describedby", identifiantErreur);
    } else {champErreur.setAttribute("aria-describedby", descriptionExistante + " " + identifiantErreur);}
}
