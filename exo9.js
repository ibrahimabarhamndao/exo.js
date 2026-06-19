const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Veuillez entrer un nombre : ", (reponse) => {
    let nombre = Number(reponse);
    
    let nombreDeDiviseurs = 0;
    let sommeDeDiviseurs = 0;
    let listeDiviseurs = "";

    for (let i = 1; i <= nombre; i++) {
        if (nombre % i === 0) {
            listeDiviseurs = listeDiviseurs + i + " ";
            nombreDeDiviseurs = nombreDeDiviseurs + 1;
            sommeDeDiviseurs = sommeDeDiviseurs + i;
        }
    }

    console.log(`\nLes diviseurs de ${nombre} sont : ${listeDiviseurs}`);
    console.log(`Le nombre de ses diviseurs est : ${nombreDeDiviseurs}`);
    console.log(`La somme de ses diviseurs est : ${sommeDeDiviseurs}`);

    rl.close();
});