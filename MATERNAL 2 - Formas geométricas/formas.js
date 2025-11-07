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

// Variáveis globais
const imagens = [
    { src: 'imagensFG/pizza.webp', resposta: 'Círculo' },
    { src: 'imagensFG/cubo.webp', resposta: 'Quadrado' },
    { src: 'imagensFG/cone.png', resposta: 'Triângulo' },
    { src: 'imagensFG/melancia.png', resposta: 'Triângulo' },
    { src: 'imagensFG/roda.webp', resposta: 'Círculo' },
    { src: 'imagensFG/presente.webp', resposta: 'Quadrado' },
    { src: 'imagensFG/almofada.png', resposta: 'Quadrado' },
    { src: 'imagensFG/arvre.png', resposta: 'Triângulo' },
    { src: 'imagensFG/relógio.webp', resposta: 'Círculo' }
];

let indiceAtual = 0;

// Carregar a primeira imagem
function carregarImagem() {
    if (indiceAtual < imagens.length) {
        const imgElement = document.getElementById('imagem-forma');
        imgElement.src = imagens[indiceAtual].src;
        document.getElementById('resultado').innerHTML = ''; // Limpa a mensagem de resultado
    } else {
        mostrarAlertFinal();
    }
}

// Verificar a resposta quando uma opção for clicada
document.querySelectorAll('.opcao').forEach((opcao) => {
    opcao.onclick = function() {
        const respostaUsuario = opcao.getAttribute('data-resposta');
        verificarResposta(respostaUsuario);
    };
});

// Função para verificar a resposta
function verificarResposta(respostaUsuario) {
    const respostaCorreta = imagens[indiceAtual].resposta;
    const resultadoElement = document.getElementById('resultado');
    
    if (respostaUsuario === respostaCorreta) {
        resultadoElement.innerHTML = 'Isso mesmo, você acertou!';
        resultadoElement.className = 'resultado certo';
        indiceAtual++; // Avança para a próxima imagem
        setTimeout(carregarImagem, 2000); // Carrega a próxima imagem após 2 segundos
    } else {
        resultadoElement.innerHTML = 'Quase! Tente novamente';
        resultadoElement.className = 'resultado errado';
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



