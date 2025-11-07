
function playSound(animalSoundId) {
    var audio = document.getElementById(animalSoundId);
    audio.currentTime = 0; 
    audio.play(); 
}


// Mostrar o modal ao carregar a página
window.onload = function() {
    document.getElementById('soundWarningModal').style.display = 'block';
}

// Função para fechar o modal
function closeModal() {
    document.getElementById('soundWarningModal').style.display = 'none';
}

