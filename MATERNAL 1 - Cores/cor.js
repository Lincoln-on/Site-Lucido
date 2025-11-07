// Função para mostrar os detalhes da cor
function showColorDetails(colorName, audioPath, relatedText, relatedAudioPath, relatedImage) {
    // Mostrar o modal
    var modal = document.getElementById('colorModal');
    modal.style.display = 'block';

    // Exibir nome da cor
    var colorNameElement = document.getElementById('colorName');
    colorNameElement.textContent = colorName;

    // Definir a imagem da cor
    var colorImage = document.getElementById('colorImage');
    // Use crase (`) para interpolação de string
    colorImage.src = `ImagensB/cor_${colorName.toLowerCase()}-removebg-preview.png`;

    // Definir o áudio do nome da cor
    var colorAudio = document.getElementById('colorAudio');
    colorAudio.src = audioPath;

    // Definir o texto e áudio relacionado à cor
    var relatedTextElement = document.getElementById('relatedText');
    relatedTextElement.textContent = relatedText;

    var relatedAudio = document.getElementById('relatedAudio');
    relatedAudio.src = relatedAudioPath;

    // Definir a imagem relacionada
    var relatedImageElement = document.getElementById('relatedImage');
    if (relatedImageElement) {
        relatedImageElement.src = relatedImage;
    }
    
    // Adicionar as imagens relacionadas
    const relatedImagesMap = {
        amarela: "ImagensB/sol.png",
        azul: "ImagensB/baleia.png", // Coloque a imagem correspondente
        verde: "ImagensB/folha.png", // Coloque a imagem correspondente
        roxo: "ImagensB/uva.png", // Coloque a imagem correspondente
        vermelha: "ImagensB/joaninha.png", // Coloque a imagem correspondente
        laranja: "ImagensB/laranja.png", // Coloque a imagem correspondente
        rosa: "ImagensB/flor.png", // Coloque a imagem correspondente
        marrom: "ImagensB/Ursinho Marrom 03.png" // Coloque a imagem correspondente
    };

    relatedImageElement.src = relatedImagesMap[colorName.toLowerCase()];
}

// Função para fechar o modal
function closeModal() {
    document.getElementById('colorModal').style.display = 'none';
}

// Função para tocar o áudio do nome da cor
function playAudio() {
    var audio = document.getElementById('colorAudio');
    audio.play();
}

// Função para mostrar informações relacionadas à cor
function showRelatedInfo() {
    document.getElementById('relatedInfo').style.display = 'block';
}

// Função para tocar o áudio relacionado
function playRelatedAudio() {
    var relatedAudio = document.getElementById('relatedAudio');
    relatedAudio.play();
}





