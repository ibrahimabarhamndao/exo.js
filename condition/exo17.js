const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez vos 10 nombres séparés par des espaces : ", (saisie) => {
    let valeurs = saisie.split(" ");
    
    let sommePos = 0, nbPos = 0;
    let sommeNeg = 0, nbNeg = 0;

    for (let i = 0; i < 10; i++) {
        let num = Number(valeurs[i]);

        if (num > 0) {
            sommePos = sommePos + num;
            nbPos = nbPos + 1;
        } else if (num < 0) {
            sommeNeg = sommeNeg + num;
            nbNeg = nbNeg + 1;
        }
    }

    let moyPos = nbPos > 0 ? sommePos / nbPos : 0;
    let moyNeg = nbNeg > 0 ? sommeNeg / nbNeg : 0;

    console.log(`\nMoyenne des positifs : ${moyPos}`);
    console.log(`Moyenne des négatifs : ${moyNeg}`);

    rl.close();
});