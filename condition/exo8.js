const saisir = require("readline");
const rl = saisir.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("Nombres entre 10 et 30 :");

for (let i = 10; i <= 30; i++) {
    console.log(i);
}

rl.close();