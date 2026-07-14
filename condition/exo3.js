const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let somme = 0;
let compteur = 0;

function demanderNombre() {
    rl.question("Entrez un nombre (0 pour terminer) : ", (saisie) => {
        const n = Number(saisie);

        if (isNaN(n)) {
            console.log("Ce n'est pas un nombre valide. Réessayez.");
            demanderNombre();
        } else if (n !== 0) {
            somme += n;
            compteur++;
            demanderNombre(); 
        } else {

            console.log(`\nFin des saisies.`);
            console.log(`Somme totale : ${somme}`);
            
            const moyenne = compteur > 0 ? somme / compteur : 0;
            console.log(`Moyenne : ${moyenne}`);
            
            rl.close();
        }
    });
}

// Lancement du programme
demanderNombre();