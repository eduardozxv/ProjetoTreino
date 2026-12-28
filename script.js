
import Treino from './Treino.js';
import GerenciadorTreinos from './GerenciadorTreinos.js';
console.log("Script.js carregado!");
// Instância principal do gerenciador
const gerenciador = new GerenciadorTreinos();

// Elementos do HTML
const formTreino = document.getElementById('formTreino');
const nomeTreino = document.getElementById('nomeTreino');
const grupoMuscular = document.getElementById('grupoMuscular');

const listaTreinos = document.getElementById('listaTreinos');
const totalTreinos = document.getElementById('totalTreinos');
const totalExercicios = document.getElementById('totalExercicios');

const btnNovoTreino = document.getElementById('btnNovoTreino');

// Cadastrar treino
formTreino.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = nomeTreino.value.trim();
    const grupo = grupoMuscular.value.trim();

    if (nome === '' || grupo === '') {
        alert('Preencha todos os campos!');
        return;
    }

    const novoTreino = new Treino(nome, grupo);

    gerenciador.adicionarTreino(novoTreino);

    formTreino.reset();

    atualizarInterface();
});

// Atualizar os cards e indicadores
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

        const card = document.createElement('div');
        card.classList.add('workout-card');

        const titulo = document.createElement('h3');
        titulo.textContent = treino.getNome();

        const grupo = document.createElement('p');
        grupo.textContent = treino.getGrupoMuscular();

        const quantidade = document.createElement('p');
        quantidade.textContent =
            `${treino.getExercicios().length} exercício(s)`;

        card.appendChild(titulo);
        card.appendChild(grupo);
        card.appendChild(quantidade);

        listaTreinos.appendChild(card);
    }

    totalTreinos.textContent = treinos.length;
    totalExercicios.textContent = quantidadeExercicios;
}

// Botão para acessar o formulário
btnNovoTreino.addEventListener('click', () => {
    formTreino.addEventListener('submit', (event) => {
    console.log("Evento de cadastro acionado!");

    event.preventDefault();

    document.getElementById('novo-treino').scrollIntoView({
        behavior: 'smooth'
    });
    

    nomeTreino.focus();
});
});
    

// Inicializar interface
atualizarInterface();
