class Pessoa {
    nome;
    peso;
    altura;

    constructor(nome, peso, altura) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }
/*criando metodos*/
    calcularImc() {
        return this.peso / (this.altura * this.altura);
    }
    /*criando metodos*/
    classificarImc() {
        const imc = this.calcularImc();
        if (imc < 18.5) {
            return ('esta abixo do peso');
        } else if (imc >= 18.5 && imc < 25) {
            return ('esta peso normal')
        } else if (imc >= 25 && imc < 30) {
            return ('esta acima do peso');
        } else if (imc >= 30 && imc < 40) {
            return ('esta obeso ')
        } else {
            ('obesidade morbida');
        }
    }
}

const jose = new Pessoa('josé', 70, 1.75);
console.log(jose.classificarImc());
const carlos = new Pessoa('carlos',80,1.75);
console.log(carlos.classificarImc());