
import Treino from './Treino.js';
import Exercicio from './Exercicio.js';
import GerenciadorTreinos from './GerenciadorTreinos.js';

console.log("Script.js carregado!");

// Gerenciador principal
const gerenciador = new GerenciadorTreinos();

// Treino selecionado para receber exercícios
let treinoSelecionado = null;

// Elementos do formulário de treino
const formTreino = document.getElementById('formTreino');
const nomeTreino = document.getElementById('nomeTreino');
const grupoMuscular = document.getElementById('grupoMuscular');

// Elementos do formulário de exercício
const formExercicio = document.getElementById('formExercicio');
const nomeExercicio = document.getElementById('nomeExercicio');

// Elementos da interface
const listaTreinos = document.getElementById('listaTreinos');
const totalTreinos = document.getElementById('totalTreinos');
const totalExercicios = document.getElementById('totalExercicios');

const btnNovoTreino = document.getElementById('btnNovoTreino');

// ==========================================
// CADASTRAR TREINO
// ==========================================

formTreino.addEventListener('submit', (event) => {

    event.preventDefault();

    const nome = nomeTreino.value.trim();
    const grupo = grupoMuscular.value.trim();

    if (!nome || !grupo) {
        return;
    }

    const novoTreino = new Treino(nome, grupo);

    gerenciador.adicionarTreino(novoTreino);

    atualizarInterface();

    formTreino.reset();

});

// ==========================================
// CADASTRAR EXERCÍCIO
// ==========================================

formExercicio.addEventListener('submit', (event) => {

    event.preventDefault();

    if (treinoSelecionado === null) {
        alert('Selecione um treino primeiro!');
        return;
    }

    const nome = nomeExercicio.value.trim();

    if (!nome) {
        return;
    }

    const novoExercicio = new Exercicio(nome);

    treinoSelecionado.adicionarExercicio(novoExercicio);

    atualizarInterface();

    formExercicio.reset();

});

// ==========================================
// ATUALIZAR INTERFACE
// ==========================================

function atualizarInterface() {

    listaTreinos.innerHTML = '';

    const treinos = gerenciador.getTreinos();

    if (treinos.length === 0) {

        const mensagem = document.createElement('p');

        mensagem.classList.add('empty-message');
        mensagem.textContent = 'Nenhum treino cadastrado.';

        listaTreinos.appendChild(mensagem);

    }

    let quantidadeExercicios = 0;

    for (const treino of treinos) {

        quantidadeExercicios += treino.getExercicios().length;

        // Card do treino
        const card = document.createElement('div');
        card.classList.add('workout-card');

        // Nome do treino
        const titulo = document.createElement('h3');
        titulo.textContent = treino.getNome();

        // Grupo muscular
        const grupo = document.createElement('p');
        grupo.textContent = treino.getGrupoMuscular();

        // Quantidade de exercícios
        const quantidade = document.createElement('p');

        quantidade.textContent =
            `${treino.getExercicios().length} exercício(s)`;

        // Botão adicionar exercício
        const btnAdicionar = document.createElement('button');

        btnAdicionar.textContent = 'Adicionar exercício';

        btnAdicionar.addEventListener('click', () => {

            treinoSelecionado = treino;

            document.getElementById('novo-exercicio').scrollIntoView({
                behavior: 'smooth'
            });

            nomeExercicio.focus();

        });

        // Lista de exercícios
        const listaExercicios = document.createElement('ul');

        for (const exercicio of treino.getExercicios()) {

            const item = document.createElement('li');

            item.textContent = exercicio.getNome();

            listaExercicios.appendChild(item);

        }

        // Adicionar elementos ao card
        card.appendChild(titulo);
        card.appendChild(grupo);
        card.appendChild(quantidade);
        card.appendChild(listaExercicios);
        card.appendChild(btnAdicionar);

        listaTreinos.appendChild(card);

    }

    // Atualizar indicadores
    totalTreinos.textContent = treinos.length;

    totalExercicios.textContent = quantidadeExercicios;

}

// ==========================================
// BOTÃO NOVO TREINO
// ==========================================

btnNovoTreino.addEventListener('click', () => {

    document.getElementById('novo-treino').scrollIntoView({
        behavior: 'smooth'
    });

    nomeTreino.focus();

});

// ==========================================
// INICIALIZAR INTERFACE
// ==========================================

atualizarInterface();
