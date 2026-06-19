const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez le jour  : ", (j) => {
    rl.question("Entrez le mois  : ", (m) => {
        rl.question("Entrez l'année  : ", (a) => {
            const jour = Number(j);
            const mois = Number(m);
            const annee = Number(a);

            const estBissextile = (annee % 4 === 0 && annee % 100 !== 0) || (annee % 400 === 0);

            let joursMax = 31;
            if (mois === 4 || mois === 6 || mois === 9 || mois === 11) {
                joursMax = 30;
            } else if (mois === 2) {
                joursMax = estBissextile ? 29 : 28;
            }

            if (mois >= 1 && mois <= 12 && jour >= 1 && jour <= joursMax && annee > 0) {
                console.log(`\nLa date est valide : ${jour}/${mois}/${annee}`);
            } else {
                console.log("\nLa date saisie est invalide.");
            }

            rl.close();
        });
    });
});
