const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Combien de nombres voulez-vous saisir au total ? ", (reponse) => {
    let totalNombres = Number(reponse);
    
    rl.question(`Entrez vos ${totalNombres} nombres séparés par des espaces : `, (saisie) => {
        let valeurs = saisie.split(" "); 
        
        let somme = 0;
        let compteur = 0;

        for (let i = 0; i < totalNombres; i++) {
            let num = Number(valeurs[i]);

            if (num === -1) {
                break; 
            }

            somme = somme + num;
            compteur = compteur + 1;
        }

        let moyenne = 0;
        if (compteur > 0) {
            moyenne = somme / compteur;
        }

        console.log(`\nSomme = ${somme}`);
        console.log(`Moyenne = ${moyenne}`);

        rl.close();
    });
});