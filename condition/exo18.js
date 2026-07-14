const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez un entier positif : ", (reponse) => {
    let n = Number(reponse);
    let nbDiviseurs = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            nbDiviseurs = nbDiviseurs + 1;
        }
    }

    if (nbDiviseurs === 2) {
        console.log(`${n} est un nombre premier.`);
    } else {
        console.log(`${n} n'est pas un nombre premier.`);
    }

    rl.close();
});