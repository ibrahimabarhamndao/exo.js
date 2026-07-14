const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Veuillez entrer le premier nombre : ", (n) => {

const d = Number(n)
    console.log(`\nTable de multiplication de ${d} :`);

    for (let i = 1; i <= 10; i++) {
        let resultat = i * d;
        console.log(`${i} x ${d} = ${resultat}`);
    }

    rl.close();
});