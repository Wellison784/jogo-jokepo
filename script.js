let userScore = 0;
let comScore = 0;
let round = 0;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

function play(userChoice) {
    const choices = ['pedra', 'papel', 'tesoura'];
    const comChoice = choices[Math.floor(Math.random() * 3)];
    const icons = { pedra: '✊', papel: '✋', tesoura: '✌️' };
    
    round++;
    document.getElementById('user-pick').textContent = icons[userChoice];
    document.getElementById('com-pick').textContent = icons[comChoice];

    const res = document.getElementById('result-text');
    if (userChoice === comChoice) {
        res.textContent = "Empate!";
        res.style.color = "white";
    } else if (
        (userChoice === 'pedra' && comChoice === 'tesoura') ||
        (userChoice === 'papel' && comChoice === 'pedra') ||
        (userChoice === 'tesoura' && comChoice === 'papel')
    ) {
        userScore++;
        res.textContent = "Você venceu!";
        res.style.color = "#00ff6a";
        playTone(880);
    } else {
        comScore++;
        res.textContent = "Máquina venceu!";
        res.style.color = "#ff4d4d";
        playTone(220);
    }

    document.getElementById('user-score').textContent = userScore;
    document.getElementById('com-score').textContent = comScore;
    document.getElementById('round').textContent = round;
}

document.getElementById('reset-btn').onclick = () => location.reload();