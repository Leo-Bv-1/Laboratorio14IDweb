function numeroAleatorio (min,max) {
    return Math.floor(Math.random()*(max-min+1)+min);
}
let dado1 = numeroAleatorio(1,6);
let dado2 = numeroAleatorio(1,6);
console.log("La suma de sus dados es " + (dado1+dado2));