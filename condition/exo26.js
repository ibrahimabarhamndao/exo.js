const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez deux nombres séparés par un espace : ", (saisie) => {
    let valeurs = saisie.split(" ");
    let A = Number(valeurs[0]);
    let B = Number(valeurs[1]);
    
    let produit = 0;

    // On ajoute A à lui-même B fois
    for (let i = 1; i <= B; i++) {
        produit = produit + A;
    }

    console.log(`Le produit de ${A} x ${B} (sans utiliser *) est : ${produit}`);
    rl.close();
});