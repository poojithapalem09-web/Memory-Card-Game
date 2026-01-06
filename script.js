const board = document.getElementById("gameBoard");
const movesText = document.getElementById("moves");
const timerText = document.getElementById("timer");
const restartBtn = document.getElementById("restart");
const message = document.getElementById("message");
const flowerContainer = document.getElementById("flower-container");

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const startBtn = document.getElementById("startBtn");

const matchSound = document.getElementById("matchSound");
const winSound = document.getElementById("winSound");

/* AUDIO UNLOCK */
let audioUnlocked = false;
function unlockAudio() {
  if (!audioUnlocked) {
    matchSound.play().then(() => {
      matchSound.pause();
      matchSound.currentTime = 0;
      audioUnlocked = true;
    }).catch(()=>{});
  }
}

let cards = ["🍎","🍌","🍇","🍓","🍎","🍌","🍇","🍓"];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let time = 0;
let timerInterval;

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  shuffle(cards);

  cards.forEach(symbol => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${symbol}</div>
      </div>`;
    card.onclick = () => flipCard(card, symbol);
    board.appendChild(card);
  });
}

function startTimer() {
  timerInterval = setInterval(() => {
    time++;
    timerText.textContent = time;
  }, 1000);
}

function flipCard(card, symbol) {
  unlockAudio();

  if (flippedCards.length === 2 || card.classList.contains("flip")) return;
  if (moves === 0 && flippedCards.length === 0) startTimer();

  card.classList.add("flip");
  flippedCards.push({card, symbol});

  if (flippedCards.length === 2) {
    moves++;
    movesText.textContent = moves;
    setTimeout(checkMatch, 800);
  }
}

function flowerShower(count=20) {
  for (let i=0;i<count;i++) {
    const f = document.createElement("span");
    f.className = "flower";
    f.textContent = "🌸";
    f.style.left = Math.random()*100+"vw";
    flowerContainer.appendChild(f);
    setTimeout(()=>f.remove(),3000);
  }
}

function checkMatch() {
  const [a,b] = flippedCards;

  if (a.symbol === b.symbol) {
    matchedCount += 2;
    message.textContent = "🌸 Perfect Match!";
    matchSound.play();
    flowerShower();

    if (matchedCount === cards.length) gameComplete();
  } else {
    message.textContent = "💥 Try Again!";
    a.card.classList.add("blast");
    b.card.classList.add("blast");

    setTimeout(() => {
      a.card.classList.remove("flip","blast");
      b.card.classList.remove("flip","blast");
    }, 500);
  }

  flippedCards = [];
}

function gameComplete() {
  clearInterval(timerInterval);
  winSound.play();
  message.textContent = "💥 YOU WON 💥";
  gameScreen.classList.add("win-blast");

  setTimeout(() => {
    gameScreen.classList.remove("win-blast");
  }, 2000);
}

startBtn.onclick = () => {
  startScreen.style.display = "none";
  gameScreen.style.display = "block";
  createBoard();
};

restartBtn.onclick = () => location.reload();
