// Abrir modal com som
function abrirModal(modalId, audioId, titulo, imagemSrc) {
    var modal = document.getElementById(modalId);
    var audio = document.getElementById(audioId);
    var modalTitulo = document.getElementById('modalTitulo');
    var modalImagem = document.getElementById('modalImagem');

    modalTitulo.innerText = titulo;
    modalImagem.src = imagemSrc;

    modal.style.display = 'block';
    audio.play();
}

// Fechar modal
function fecharModal(modalId) {
    var modal = document.getElementById(modalId);
    modal.style.display = 'none';

    // Pausar o som quando fechar o modal
    var audios = document.getElementsByTagName('audio');
    for (var i = 0; i < audios.length; i++) {
        audios[i].pause();
        audios[i].currentTime = 0;
    }
}

// Fechar modal inicial ao carregar a página
window.onload = function() {
    var modalInicial = document.getElementById('modalInicial');
    modalInicial.style.display = 'block';
}


