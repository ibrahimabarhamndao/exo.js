const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez le nombre et son diviseur séparés par un espace : ", (saisie) => {
    let valeurs = saisie.split(" ");
    
    let nombre = Number(valeurs[0]);
    let diviseur = Number(valeurs[1]);
    
    let quotient = 0;
    let reste = nombre;

    while (reste >= diviseur) {
        reste = reste - diviseur;
        quotient = quotient + 1;
    }

    console.log(`\nQuotient = ${quotient}`);
    console.log(`Reste = ${reste}`);

    rl.close();
});