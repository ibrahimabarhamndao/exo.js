const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Entrez le premier nombre positif (N) : ", (nSaisi) => {
    rl.question("Entrez le deuxième nombre positif (M) : ", (mSaisi) => {
        const N = Number(nSaisi);
        const M = Number(mSaisi);

        if ( N < 0 || M < 0) {
            console.log("Veuillez saisir deux nombres positifs valides.");
        } else {
            console.log(`\nNombres compris entre ${N} et ${M} :`);
            
            const debut = Math.min(N, M);
            const fin = Math.max(N, M);
            
            let resultat = "";
            for (let i = debut; i <= fin; i++) {
                resultat += i + " ";
            }
            console.log(resultat.trim());
        }

        rl.close();
    });
});