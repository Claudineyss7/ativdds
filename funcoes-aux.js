const entradas = [10,  5, 7, 8, 19, 24, 26, 37, 98, 99, 38];
let i = 0;

function gets() {
    const valores = (entradas[i])
    i++;
    return valores;
}

function print(texto) {
    console.log(texto);
}

module.exports = { gets, print }