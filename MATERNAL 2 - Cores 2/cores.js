// Mostrar o modal ao carregar a página
window.onload = function() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    // alert("Bem-vindo ao jogo de contagem! Você verá uma imagem e deve escolher quantos itens estão presentes. Boa sorte!"); // Alerta de boas-vindas
}

// Fechar o modal quando o usuário clicar no botão X
document.getElementById('fecharModal').onclick = function() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// Fechar o modal quando o usuário clicar fora do conteúdo
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Lista de imagens com as cores corretas
const imagens = [
    { src: 'imagensC/fogueira.webp', variavel: 'fogo', resposta: 'Laranja' },
    { src: 'imagensC/uva.webp', variavel: 'uva', resposta: 'Roxo' },
    { src: 'imagensC/maçã.png', variavel: 'maçã', resposta: 'Vermelho' },
    { src: 'imagensC/tigre.webp', variavel: 'tigre', resposta: 'Laranja' },
    { src: 'imagensC/lago.webp', variavel: 'lago', resposta: 'Azul' },
    { src: 'imagensC/bolo rosa.webp', variavel: 'bolo', resposta: 'Rosa' },
    { src: 'imagensC/banana.webp', variavel: 'banana', resposta: 'Amarelo' },
    { src: 'imagensC/flor roxa.webp', variavel: 'flor', resposta: 'Roxo' }
];

let indiceAtual = 0;

function carregarImagem() {
    const imagemElement = document.getElementById('imagem');
    const variavelElement = document.getElementById('variavel');
    const opcoesContainer = document.querySelector('.opcoes');
    
    const imagemAtual = imagens[indiceAtual];
    imagemElement.src = imagemAtual.src;
    
    // Atualiza a frase com o artigo correto
    variavelElement.textContent = `Qual a cor do(a) ${imagemAtual.variavel}?`;

    // Limpar opções anteriores
    opcoesContainer.innerHTML = '';

    // Gerar 3 opções de resposta
    const opcoes = gerarOpcoes(imagemAtual.resposta); // Gera opções randomizadas
    opcoes.forEach(resposta => {
        const button = document.createElement('button');
        button.classList.add('opcao');
        button.dataset.resposta = resposta;
        button.textContent = resposta < 0 ? 0 : resposta; // Garante que não seja negativo
        opcoesContainer.appendChild(button);

        button.addEventListener('click', () => verificarResposta(resposta));
    });
}

// Função para gerar opções de resposta
function gerarOpcoes(respostaCorreta) {
    const respostasErradas = ['Rosa', 'Vermelho', 'Laranja', 'Azul', 'Verde', 'Amarelo', 'Roxo', 'Marrom']; // Exemplos de respostas erradas
    const opcoes = [respostaCorreta];

    // Adicione duas respostas erradas aleatórias
    while (opcoes.length < 3) {
        const respostaErrada = respostasErradas[Math.floor(Math.random() * respostasErradas.length)];
        if (!opcoes.includes(respostaErrada)) {
            opcoes.push(respostaErrada);
        }
    }

    // Embaralhar as opções
    return opcoes.sort(() => Math.random() - 0.5);
}

function verificarResposta(resposta) {
    const resultadoElement = document.getElementById('resultado');
    const proximaButton = document.getElementById('proxima');

    if (resposta == imagens[indiceAtual].resposta) {
        resultadoElement.textContent = "Parabéns, está certo!";
        resultadoElement.classList.remove('errado');
        resultadoElement.classList.add('certo');
        proximaButton.style.display = 'block';
    } else {
        resultadoElement.textContent = "Quase, tente novamente";
        resultadoElement.classList.remove('certo');
        resultadoElement.classList.add('errado');
    }
}

document.getElementById('proxima').addEventListener('click', () => {
    if (indiceAtual < imagens.length - 1) {
        indiceAtual++;
        carregarImagem();
        document.getElementById('resultado').textContent = '';
        document.getElementById('proxima').style.display = 'none';
    } else {
        mostrarAlertFinal(); // Chama função para mostrar o alert final
        indiceAtual = 0; // Reinicia o índice
        carregarImagem();
    }
});

// Função para mostrar o alert final
function mostrarAlertFinal() {
    const alertFinal = document.getElementById('alertFinal');
    alertFinal.style.display = 'block';

    // Ocultar o alert final após 5 segundos
    setTimeout(() => {
        alertFinal.style.display = 'none';
    }, 5000); // 5000 milissegundos = 5 segundos
}

// Carrega a primeira imagem ao iniciar
carregarImagem();




