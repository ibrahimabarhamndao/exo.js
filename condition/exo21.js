const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez un nombre : ", (reponse) => {
    let n = Number(reponse);
    let compteur = 0;

    // Tant que le reste de la division par 2 est 0 et que n n'est pas nul
    while (n % 2 === 0 && n > 0) {
        compteur = compteur + 1;
        n = n / 2;
    }

    console.log(`Le nombre est divisible ${compteur} fois par 2.`);
    rl.close();
});
