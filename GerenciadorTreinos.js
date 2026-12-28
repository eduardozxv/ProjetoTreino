import Treino from './Treino.js';

class GerenciadorTreinos{
    #treinos;

    constructor(){
        this.#treinos = [];
    }
    getTreinos() {
    return [...this.#treinos];
}
    adicionarTreino(treino){
        if(!(treino instanceof Treino)){
            throw new Error("O parâmetro deve ser uma instância da classe Treino");
        } 
        this.#treinos.push(treino);  
    }
    removerTreino(treino){
        const index = this.#treinos.indexOf(treino);
        if(treino instanceof Treino && index !== -1){
            this.#treinos.splice(index, 1);   
         } else {
            throw new Error("Treino não encontrado");
         }
         }
     buscarTreino(nome){
    for(let i = 0; i < this.#treinos.length; i++){
        if(this.#treinos[i].getNome() === nome){
            return this.#treinos[i];
        }
    }
    return null;
}
    listarTreinos(){
        for(let i = 0; i < this.#treinos.length; i++){
            this.#treinos[i].listarTreino();
        }
    }
}
module.exports = GerenciadorTreinos;