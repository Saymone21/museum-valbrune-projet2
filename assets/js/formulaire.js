/* F3 · Validation du formulaire de contact (Contact)
Le formulaire est validé en JavaScript avant l'envoi (simulé) : champs obligatoires, format de l'e-mail,
longueur du message, consentement.
• Attribut novalidate sur le formulaire : c'est votre JavaScript qui valide.
• Un message d'erreur sous chaque champ fautif, relié au champ (aria-describedby), et ariainvalid="true".
• À l'envoi, le focus va sur le premier champ en erreur.
• Formulaire valide : il est vidé et le message de remerciement s'affiche dans une région de statut.
• Messages d'erreur conformes à la remarque R10. */


export function envoiFormulaire() {
let bouton = document.querySelector("#boutonEnvoyer");
bouton.addEventListener("click", verificationErreur());
}