
import Serie from './Serie.js';
import Exercicio from './Exercicio.js';
import Treino from './Treino.js';
import GerenciadorTreinos from './GerenciadorTreinos.js';

const gerenciador = new GerenciadorTreinos();

// =================================
// CRIANDO OS TREINOS
// =================================

const treinoA = new Treino("Treino A", "Peito e tríceps");
const treinoB = new Treino("Treino B", "Costas e bíceps");

// =================================
// CRIANDO OS EXERCÍCIOS
// =================================

const supino = new Exercicio("Supino reto");
const crucifixo = new Exercicio("Crucifixo");
const puxada = new Exercicio("Puxada frontal");

// =================================
// CRIANDO AS SÉRIES
// =================================

supino.adicionarSerie(new Serie(30, 12));
supino.adicionarSerie(new Serie(35, 10));

crucifixo.adicionarSerie(new Serie(10, 12));
crucifixo.adicionarSerie(new Serie(12, 10));

puxada.adicionarSerie(new Serie(40, 12));
puxada.adicionarSerie(new Serie(45, 10));

// =================================
// ADICIONANDO EXERCÍCIOS AOS TREINOS
// =================================

treinoA.adicionarExercicio(supino);
treinoA.adicionarExercicio(crucifixo);

treinoB.adicionarExercicio(puxada);

// =================================
// ADICIONANDO TREINOS AO GERENCIADOR
// =================================

gerenciador.adicionarTreino(treinoA);
gerenciador.adicionarTreino(treinoB);

// =================================
// TESTE 1 - LISTAR TREINOS
// =================================

console.log("\n========== TODOS OS TREINOS ==========");
gerenciador.listarTreinos();

// =================================
// TESTE 2 - BUSCAR TREINO
// =================================

console.log("\n========== BUSCANDO TREINO A ==========");

const resultado = gerenciador.buscarTreino("Treino A");

if (resultado !== null) {
    resultado.listarTreino();
} else {
    console.log("Treino não encontrado");
}

// =================================
// TESTE 3 - REMOVER TREINO
// =================================

console.log("\n========== REMOVENDO TREINO B ==========");

gerenciador.removerTreino(treinoB);

gerenciador.listarTreinos();

// =================================
// TESTE 4 - BUSCAR TREINO INEXISTENTE
// =================================

console.log("\n========== BUSCANDO TREINO C ==========");

const inexistente = gerenciador.buscarTreino("Treino C");

if (inexistente === null) {
    console.log("Treino não encontrado. Teste aprovado!");
}
