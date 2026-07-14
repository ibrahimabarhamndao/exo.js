const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});


rl.question("Veuillez entrer un nombre pour calculer son factoriel : ", (n) => {
    
    const nombre = Number(n);

    if ( nombre < 0) {

        console.log("Veuillez entrer un nombre entier positif valide.");

    } else {

        let factoriel = 1;

        for (let i = 1; i <= nombre; i++) {
            factoriel *= i;
        }

        console.log(`Le factoriel de ${nombre} (${nombre}!) est : ${factoriel}`);
    }

    rl.close();
});