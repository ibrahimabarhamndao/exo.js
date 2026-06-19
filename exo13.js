const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Veuillez entrer un entier positif N : ", (reponse) => {
    let N = Number(reponse);
    let sommeDiviseurs = 0;

    for (let i = 1; i < N; i++) {
        if (N % i === 0) {
            sommeDiviseurs = sommeDiviseurs + i;
        }
    }

    if (sommeDiviseurs === N) {
        console.log(`\n${N} est un nombre parfait !`);
    } else {
        console.log(`\n${N} n'est pas un nombre parfait.`);
    }

    rl.close();
});