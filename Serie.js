class Serie {
    #carga;
    #repeticoes;

    constructor(carga, repeticoes) {
        this.#carga = carga;
        this.#repeticoes = repeticoes;
    }
     getCarga() {
        return this.#carga;
    }
    getRepeticoes() {
        return this.#repeticoes;
    }
    setCarga(carga){
        if(carga < 0){
            throw new Error("Carga não pode ser negativa");
        } 
        this.#carga = carga;
    }
    setRepeticoes(repeticoes){
        if(repeticoes < 0){
            throw new Error("Repetições não podem ser negativas");  
        }
        this.#repeticoes = repeticoes;
    }
}
 module.exports = Serie;