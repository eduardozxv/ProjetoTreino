import Exercicio from './Exercicio.js';
class Treino {
    #nome;
    #grupoMuscular;
    #exercicios;

    constructor(nome, grupoMuscular){
        this.#nome = nome;
        this.#grupoMuscular = grupoMuscular;
        this.#exercicios = [];
    }
    getNome(){
        return this.#nome;
    }
    getGrupoMuscular(){
        return this.#grupoMuscular;
    }
    getExercicios(){
        return this.#exercicios;
    }
    adicionarExercicio(exercicios){
        if(!(exercicios instanceof Exercicio)){
        throw new Error("O parâmetro deve ser uma instância da classe Exercicio");        }
        this.#exercicios.push(exercicios);
    }
    removerExercicio(exercicios){
        const index = this.#exercicios.indexOf(exercicios); // vai remover o exercicio que estiver na posição do index
        if(exercicios instanceof Exercicio && index !== -1){
            this.#exercicios.splice(index, 1);
        } else {
            throw new Error("Exercício não encontrado");
        }
    }
    listarExercicios(){
        for(let i = 0; i < this.#exercicios.length; i++){
            console.log(`Exercício ${i + 1}`);
            console.log(`Nome: ${this.#exercicios[i].getNome()}`);
            console.log(`Séries:`);
            this.#exercicios[i].listarSeries();
            console.log("--------------------");
        }
    }
    listarTreino(){
    console.log(`Treino: ${this.#nome}`);
    console.log(`Grupo muscular: ${this.#grupoMuscular}`);
    console.log("====================");

    this.listarExercicios();
    }
}
    module.exports = Treino;