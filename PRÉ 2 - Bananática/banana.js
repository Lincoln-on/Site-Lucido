// Lista de operações de adição
const operacoes = [
    { num1: 1, num2: 1, resultado: 2 },
    { num1: 2, num2: 3, resultado: 5 },
    { num1: 2, num2: 4, resultado: 6 },
    { num1: 4, num2: 3, resultado: 7 },
    { num1: 2, num2: 2, resultado: 4 },
    { num1: 3, num2: 3, resultado: 6 },
    { num1: 1, num2: 3, resultado: 4 },
    { num1: 1, num2: 2, resultado: 3 }
];

let indiceAtual = 0; // Índice da operação atual

// Carregar a operação atual
function carregarOperacao() {
    if (indiceAtual < operacoes.length) {
        const operacao = operacoes[indiceAtual];

        // Atualizar imagens de bananas e sinais
        document.getElementById('bananaEsquerda').src = `PRÉ2MAT/${operacao.num1}nana.png`;
        document.getElementById('bananaDireita').src = `PRÉ2MAT/${operacao.num2}nana.png`;

        // Limpar feedback anterior
        const feedbackDiv = document.getElementById('feedback');
        feedbackDiv.textContent = '';
        feedbackDiv.className = ''; // Limpa a classe anterior

        // Gerar opções de resposta
        gerarOpcoes(operacao.resultado);
    } else {
        // Exibir mensagem final ou reiniciar o jogo
        abrirModalFinal(); // Abre o modal final apenas quando todas as operações forem concluídas
    }
}

// Gerar opções de resposta
function gerarOpcoes(respostaCorreta) {
    const opcoesContainer = document.getElementById('opcoesRespostas');
    opcoesContainer.innerHTML = ''; // Limpar opções anteriores

    const opcoes = [respostaCorreta];

    // Adicionar opções erradas
    while (opcoes.length < 3) {
        const opcaoErrada = Math.floor(Math.random() * 7) + 1; // Gera uma opção errada entre 1 e 7
        if (opcaoErrada !== respostaCorreta && !opcoes.includes(opcaoErrada)) {
            opcoes.push(opcaoErrada);
        }
    }

    // Embaralhar opções
    opcoes.sort(() => Math.random() - 0.5);

    // Criar elementos de imagem para as opções
    opcoes.forEach(opcao => {
        const img = document.createElement('img');
        img.src = `PRÉ2MAT/${opcao}nana.png`; // Ajuste para o nome correto da imagem
        img.alt = `${opcao} Bananas`;
        img.classList.add('banana-img', 'opcao');
        img.onclick = () => verificarResposta(opcao, respostaCorreta); // Verifica resposta ao clicar
        opcoesContainer.appendChild(img);
    });
}

// Verificar resposta do usuário
function verificarResposta(respostaUsuario, respostaCorreta) {
    const feedbackDiv = document.getElementById('feedback');

    if (respostaUsuario === respostaCorreta) {
        feedbackDiv.textContent = "Parabéns, você acertou!";
        feedbackDiv.className = 'feedback correto'; // Adiciona classe de acerto
        indiceAtual++;
        setTimeout(carregarOperacao, 1500); // Carrega a próxima operação após 1.5 segundos
    } else {
        feedbackDiv.textContent = "Errado, tente novamente";
        feedbackDiv.className = 'feedback errado'; // Adiciona classe de erro
    }

    console.log(`Resposta do usuário: ${respostaUsuario}, Resposta correta: ${respostaCorreta}`);
}

// Função para abrir o modal de início
function abrirModalInicio() {
    document.getElementById('modalInicio').style.display = 'block';
}

// Função para abrir o modal final
function abrirModalFinal() {
    document.getElementById('modalFinal').style.display = 'block';
}

// Função para fechar o modal
function fecharModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Carregar a primeira operação ao iniciar
window.onload = function() {
    abrirModalInicio(); // Abre o modal de início ao carregar a página
};

// Carregar a primeira operação
carregarOperacao();










