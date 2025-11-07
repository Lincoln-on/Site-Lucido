// Mostrar o modal ao carregar a página
window.onload = function() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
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

const imagens = [
    { src: 'imagensSA/cavalo.jpg', variavel: 'Cavalo', resposta: 'Cavalo' },
    { src: 'imagensSA/elefante.jpg', variavel: 'Elefante', resposta: 'Elefante' },
    { src: 'imagensSA/galinha.jpg', variavel: 'Galinha', resposta: 'Galinha' },
    { src: 'imagensSA/leão escuro.jpg', variavel: 'Leão', resposta: 'Leão' },
    { src: 'imagensSA/ovelha.jpg', variavel: 'Ovelha', resposta: 'Ovelha' },
    { src: 'imagensSA/macaco.jpg', variavel: 'Macaco', resposta: 'Macaco' },
    { src: 'imagensSA/vaca.jpg', variavel: 'Vaca', resposta: 'Vaca' },
    { src: 'imagensSA/tigre.jpg', variavel: 'Tigre', resposta: 'Tigre' },
    { src: 'imagensSA/porco.jpg', variavel: 'Porco', resposta: 'Porco' },
    { src: 'imagensSA/girafa.jpg', variavel: 'Girafa', resposta: 'Girafa' }
];

let indiceAtual = 0;

function carregarImagem() {
    const imagemElement = document.getElementById('imagem');
    const variavelElement = document.getElementById('variavel');
    const respostaUsuarioElement = document.getElementById('respostaUsuario');
    const resultadoElement = document.getElementById('resultado');
    const proximaButton = document.getElementById('proxima');

    const imagemAtual = imagens[indiceAtual];
    imagemElement.src = imagemAtual.src;
    variavelElement.textContent = imagemAtual.variavel;

    // Limpar resposta anterior
    respostaUsuarioElement.value = '';
    resultadoElement.textContent = '';
    proximaButton.style.display = 'none';
}

// Verificar resposta do usuário
function verificarResposta() {
    const respostaUsuario = document.getElementById('respostaUsuario').value.trim().toLowerCase();
    const resultadoElement = document.getElementById('resultado');
    const proximaButton = document.getElementById('proxima');
    const respostaCorreta = imagens[indiceAtual].resposta.toLowerCase();

    if (respostaUsuario === respostaCorreta) {
        resultadoElement.textContent = "Parabéns, você acertou!";
        resultadoElement.classList.remove('errado');
        resultadoElement.classList.add('certo');
        proximaButton.style.display = 'block';
    } else {
        resultadoElement.textContent = "Tente novamente";
        resultadoElement.classList.remove('certo');
        resultadoElement.classList.add('errado');
    }
}

// Avançar para a próxima pergunta
function proximaPergunta() {
    if (indiceAtual < imagens.length - 1) {
        indiceAtual++;
        carregarImagem();
    } else {
        mostrarAlertFinal(); // Chama função para mostrar o alert final
        indiceAtual = 0; // Reinicia o índice
        carregarImagem();
    }
}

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

