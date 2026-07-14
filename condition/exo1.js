const { parse } = require("path"); 
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Veuillez entrer les nombres (séparés par un espace) : ", (Toumany) => {

    const num = Toumany.split(' ').map(Number);
    
    let min = num[0];
    let max = num[0];
    
    for (let i = 1; i < num.length; i++) {
        if (num[i] < min) {
            min = num[i];
        }
        if (num[i] > max) {
            max = num[i];
        }
    }
    
    console.log(`Le minimum est : ${min}`);
    console.log(`Le maximum est : ${max}`);
    
    rl.close();
});