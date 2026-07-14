const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez vos nombres séparés par des espaces : ", (saisie) => {
    let valeurs = saisie.split(" ");
    let produit = 1;

    for (let i = 0; i < valeurs.length; i++) {
        let num = Number(valeurs[i]);
        produit = produit * num;

        console.log(`Nombre pris en compte : ${num}. Continuer ? (o/n)`);
    }

    console.log(`\nLe produit total est : ${produit}`);
    rl.close();
});