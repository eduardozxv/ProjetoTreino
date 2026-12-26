    const Serie = require('./Serie');

class Exercicio {
    #nome;
    #series;
    
    constructor (nome){
        this.#nome = nome;
        this.#series = [];
    }
    getNome(){
        return this.#nome;
    }
    getSeries(){
        return this.#series;
    }
    setNome(nome){
        this.#nome = nome;
    }
    adicionarSerie(serie){
        if(!(serie instanceof Serie)){
            throw new Error("O parâmetro deve ser uma instância da classe Serie");
        }
        this.#series.push(serie);
    }
    removerSerie(serie){
        const index = this.#series.indexOf(serie);
        if(serie instanceof Serie &&index !== -1){
            this.#series.splice(index, 1);
        } else {
            throw new Error("Série não encontrada");
        }    
    }
     listarSeries(){
    for(let i = 0; i < this.#series.length; i++){
        console.log(`Série ${i + 1}`);
        console.log(`Carga: ${this.#series[i].getCarga()} kg`);
        console.log(`Repetições: ${this.#series[i].getRepeticoes()}`);
        console.log("--------------------");
    }
}
}
    module.exports = Exercicio;
