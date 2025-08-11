class Cars {
    marca;
    cor;
    gastoMedioKm;

    constructor(marca, cor, gastoMedioKm) {
        this.cor = cor;
        this.marca = marca;
        this.gastoMedioKm = gastoMedioKm;
    }

    calcularGasto(distancia, precocombustivel) {
        return distancia * this.gastoMedioKm * precocombustivel
    }
}

const uno = new Cars('fiat', 'vermelho', 1 / 11);


console.log(uno.calcularGasto(70,6.50) + ' reais');
