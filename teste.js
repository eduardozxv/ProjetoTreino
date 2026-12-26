const Serie = require('./Serie');
const Exercicio = require('./Exercicio');

// Criando um exercício
const supino = new Exercicio("Supino reto");

// Criando três séries
const serie1 = new Serie(30, 12);
const serie2 = new Serie(35, 10);
const serie3 = new Serie(40, 8);

// Testando a adição
console.log("=== ADICIONANDO SÉRIES ===");

supino.adicionarSerie(serie1);
supino.adicionarSerie(serie2);
supino.adicionarSerie(serie3);

supino.listarSeries();

// Testando a remoção
console.log("\n=== REMOVENDO SÉRIE 2 ===");

supino.removerSerie(serie2);

supino.listarSeries();

// Testando a validação
console.log("\n=== TESTANDO VALIDAÇÃO ===");

try {
    supino.adicionarSerie("Teste");
} catch (erro) {
    console.log("Erro capturado:", erro.message);
}