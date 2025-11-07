const palavras = [
    { palavra: 'GATO', imagem: 'imagensF/gato.png' },
    { palavra: 'BRINQUEDOS', imagem: 'imagensF/brinquedos.png' },
    { palavra: 'CARRO', imagem: 'imagensF/carro.png' },
    { palavra: 'CASA', imagem: 'imagensF/casa.png' },
    { palavra: 'NUVEM', imagem: 'imagensF/nuvem.png' },
    { palavra: 'LUA', imagem: 'imagensF/lua.png' },
    { palavra: 'SOL', imagem: 'imagensF/sol.png' },
    { palavra: 'SAPO', imagem: 'imagensF/sapo.png' }
];

let indiceAtual = 0;
let tentativas = 0;
let palavraCorreta;
let letraFaltando;

// Função para gerar a palavra com uma letra fixa faltando
function gerarPalavraComLetraFixaFaltando() {
    palavraCorreta = palavras[indiceAtual].palavra;
    const vogais = ['A', 'E', 'I', 'O', 'U']; // Lista de vogais que podem ser removidas
    letraFaltando = vogais.find(v => palavraCorreta.includes(v)); // Encontra a primeira vogal na palavra

    // Substituir a vogal escolhida pela letra sublinhada '_'
    let palavraExibida = palavraCorreta.replace(letraFaltando, '_');
    document.getElementById('palavra').innerText = palavraExibida;
    document.getElementById('imagem').src = palavras[indiceAtual].imagem; // Atualiza a imagem
}

// Função para verificar a letra escolhida
function verificarLetra(letra) {
    const resultado = document.getElementById('resultado');
    
    if (letraFaltando === letra) {
        resultado.innerText = 'Correto!';
        resultado.style.color = 'green'; // Exibe o texto em verde
        resultado.style.fontSize = '24px'; // Aumenta o tamanho do texto

        // Atualiza a palavra com a letra correta
        document.getElementById('palavra').innerText = palavraCorreta;

        // Próxima palavra
        indiceAtual++;
        if (indiceAtual < palavras.length) {
            setTimeout(() => {
                gerarPalavraComLetraFixaFaltando();
                resultado.innerText = ''; // Limpa o resultado
            }, 2000); // Espera 2 segundos antes de carregar a próxima palavra
        } else {
            exibirCustomAlert(); // Exibe o alert customizado quando o jogo termina
        }
    } else {
        tentativas++;
        resultado.innerText = 'Errado!';
        resultado.style.color = 'red'; // Exibe o texto em vermelho
        resultado.style.fontSize = '24px'; // Aumenta o tamanho do texto
    }
}

// Função para exibir o alert customizado
function exibirCustomAlert() {
    const alertBox = document.getElementById('customAlert');
    alertBox.style.display = 'block'; // Mostra o modal

    // Remove o modal após 5 segundos
    setTimeout(() => {
        alertBox.style.display = 'none';
    }, 5000);
}

// Inicializa o jogo
gerarPalavraComLetraFixaFaltando();

