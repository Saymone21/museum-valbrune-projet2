/* ^	Début de la chaîne
$	Fin de la chaîne
.	Presque n'importe quel caractère
\.	Un véritable point
+	Une ou plusieurs occurrences
*	Zéro ou plusieurs occurrences
[a-z]	Une lettre minuscule de a à z
[0-9]	Un chiffre de 0 à 9
\d	Un chiffre
\s	Un caractère blanc
\S	Un caractère qui n'est pas blanc
[^...]	Un caractère qui n'appartient pas à cet ensemble */



export function estNonVide(valeurChamp) {
 return valeurChamp.trim().length !== 0;
} 

export function emailEstValide(valeurChamp) {
    const condition = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return condition.test(valeurChamp);
}

export function estLongueurValide(valeurChamp, longueurMax) {
    return valeurChamp.length <= longueurMax;
}