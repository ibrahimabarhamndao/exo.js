const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez la base X et la puissance Y séparées par un espace : ", (saisie) => {
    let valeurs = saisie.split(" ");
    
    let X = Number(valeurs[0]);
    let Y = Number(valeurs[1]);
    let resultat = 1;

    for (let i = 1; i <= Y; i++) {
        resultat = resultat * X;
    }

    console.log(`\nResultat : ${X} à la puissance ${Y} = ${resultat}`);

    rl.close();
});