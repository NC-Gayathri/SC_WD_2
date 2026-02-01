let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById('display');
const indicator = document.getElementById('statusIndicator');
const lapsList = document.getElementById('lapsList');
const body = document.body;
const themeBtn = document.getElementById('themeToggle');

const btns = {
    start: document.getElementById('startBtn'),
    pause: document.getElementById('pauseBtn'),
    reset: document.getElementById('resetBtn'),
    lap: document.getElementById('lapBtn')
};

function format(time) {
    let hh = Math.floor(time / 3600000);
    let mm = Math.floor((time % 3600000) / 60000);
    let ss = Math.floor((time % 60000) / 1000);
    let cc = Math.floor((time % 1000) / 10);
    return (
        hh.toString().padStart(2, "0") + ":" +
        mm.toString().padStart(2, "0") + ":" +
        ss.toString().padStart(2, "0") + ":" +
        cc.toString().padStart(2, "0")
    );
}

btns.start.onclick = () => {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        display.innerText = format(elapsedTime);
    }, 10);
    indicator.classList.add('active');
    toggleUI(true);
};

btns.pause.onclick = () => {
    clearInterval(timerInterval);
    indicator.classList.remove('active');
    btns.start.disabled = false;
    btns.pause.disabled = true;
};

btns.reset.onclick = () => {
    clearInterval(timerInterval);
    elapsedTime = 0;
    display.innerText = "00:00:00:00";
    lapsList.innerHTML = "";
    indicator.classList.remove('active');
    toggleUI(false);
};

btns.lap.onclick = () => {
    const li = document.createElement('li');
    li.className = 'lap-item';
    li.innerHTML = `<span>LAP ${lapsList.children.length + 1}</span> <span>${format(elapsedTime)}</span>`;
    lapsList.prepend(li);
};

themeBtn.onclick = () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    themeBtn.querySelector('.mode-text').innerText = isLight ? "Dark Mode" : "Light Mode";
};

function toggleUI(running) {
    btns.start.disabled = running;
    btns.pause.disabled = !running;
    btns.lap.disabled = !running;
}