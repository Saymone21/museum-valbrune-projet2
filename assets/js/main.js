// Point d'entrée JavaScript du site, chargé sur chaque page avec :
// <script type="module" src="assets/js/main.js"></script>
//
// Importez ici un module par fonctionnalité, puis appelez sa fonction d'initialisation.
// Exemple :
// import { initBandeau } from "./bandeau.js";
// initBandeau();

import {initBandeau} from "./bandeau.js";
initBandeau();
import {initOuverture} from "./ouverture.js";
initOuverture();
import {envoiFormulaire} from "./formulaire.js";
envoiFormulaire();