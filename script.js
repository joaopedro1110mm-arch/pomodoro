const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');
const modeButtons = document.querySelectorAll('.mode-selector button');
const alarmSound = document.getElementById('alarm-sound');

const MODES = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
};

let currentMode = 'pomodoro';
let timeLeft = MODES[currentMode];
let timerId = null;
let isRunning = false;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    minutesDisplay.textContent = minutes.toString().padStart(2, '0');
    secondsDisplay.textContent = seconds.toString().padStart(2, '0');
    
    // Atualiza o título da aba do navegador para manter o usuário informado
    const modeName = currentMode === 'pomodoro' ? 'Foco' : (currentMode === 'shortBreak' ? 'Pausa' : 'Pausa Longa');
    document.title = `${minutesDisplay.textContent}:${secondsDisplay.textContent} - ${modeName}`;
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    btnStart.classList.add('hidden');
    btnPause.classList.remove('hidden');

    timerId = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerId);
            isRunning = false;
            btnPause.classList.add('hidden');
            btnStart.classList.remove('hidden');
            
            // Toca um alarme suave quando termina
            alarmSound.play().catch(e => console.log('Áudio bloqueado pelo navegador', e));
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerId);
    isRunning = false;
    btnPause.classList.add('hidden');
    btnStart.classList.remove('hidden');
}

function resetTimer() {
    pauseTimer();
    timeLeft = MODES[currentMode];
    updateDisplay();
}

function setMode(mode) {
    currentMode = mode;
    
    // Atualiza botão ativo
    modeButtons.forEach(btn => btn.classList.remove('active'));
    
    if(mode === 'pomodoro') document.getElementById('mode-pomodoro').classList.add('active');
    if(mode === 'shortBreak') document.getElementById('mode-short-break').classList.add('active');
    if(mode === 'longBreak') document.getElementById('mode-long-break').classList.add('active');
    
    // Altera sutilmente o fundo baseado no modo para fornecer feedback visual
    if(mode === 'pomodoro') {
        document.body.style.background = 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)';
    } else if (mode === 'shortBreak') {
        document.body.style.background = 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)';
    } else {
        document.body.style.background = 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)';
    }

    resetTimer();
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);

document.getElementById('mode-pomodoro').addEventListener('click', () => setMode('pomodoro'));
document.getElementById('mode-short-break').addEventListener('click', () => setMode('shortBreak'));
document.getElementById('mode-long-break').addEventListener('click', () => setMode('longBreak'));

// Inicialização
updateDisplay();
