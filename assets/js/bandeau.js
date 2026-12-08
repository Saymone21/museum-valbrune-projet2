/* F1 · Bandeau d'information mémorisé (Accueil)
Le bandeau se ferme avec un bouton. Une fois fermé, il ne réapparaît plus pendant la session de
navigation.
• Bouton de fermeture avec un nom accessible ("Fermer le bandeau").
• Fermé, il reste fermé après un rechargement ou un changement de page.
• Il réapparaît dans une nouvelle session (nouvel onglet après fermeture du navigateur).
• Sans JavaScript, le bandeau reste lisible. */



export function initBandeau() {
    let bandeau = document.querySelector("#bandeauInfo");
    let boutonFermeture = document.querySelector("#boutonFermeture");
    if (!bandeau) {
        return ;
    } else {

    }
}