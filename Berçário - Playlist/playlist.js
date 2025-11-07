// JavaScript para controle de reprodução da música
const players = document.querySelectorAll('.track-player');
const stops = document.querySelectorAll('.track-stop');
let currentAudio = null;

players.forEach(player => {
    player.addEventListener('click', () => {
        const audioId = player.getAttribute('data-audio');
        const audio = document.getElementById(audioId);
        
        if (currentAudio && currentAudio !== audio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        
        if (audio.paused) {
            audio.play();
            currentAudio = audio;
        } else {
            audio.pause();
        }
    });
});

stops.forEach(stop => {
    stop.addEventListener('click', () => {
        const audioId = stop.getAttribute('data-audio');
        const audio = document.getElementById(audioId);
        audio.pause();
        audio.currentTime = 0;
    });
});

