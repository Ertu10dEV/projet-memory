const cards = [
    'https://picsum.photos/id/237/100/100',
    'https://picsum.photos/id/238/100/100',
    'https://picsum.photos/id/239/100/100',
    'https://picsum.photos/id/240/100/100',
    'https://picsum.photos/id/241/100/100',
    'https://picsum.photos/id/242/100/100',
    'https://picsum.photos/id/243/100/100',
    'https://picsum.photos/id/244/100/100',
];

const gameBoard = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');
const winMessage = document.getElementById('win-message');
const finalTime = document.getElementById('final-time');
const finalAttempts = document.getElementById('final-attempts');
const winRestartBtn = document.getElementById('win-restart-btn');

let selectedCards = [];
let attempts = 0;
let timer = 0;
let timerInterval;
let gameStarted = false;

function startTimer() {
    if (!gameStarted) {
        gameStarted = true;
        timerInterval = setInterval(() => {
            timer++;
            document.getElementById('timer').textContent = timer;
        }, 1000);
    }
}

function stopTimer() {
    clearInterval(timerInterval);
    gameStarted = false;
}

function createCard(CardUrl) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = CardUrl;

    const cardContent = document.createElement('img');
    cardContent.classList.add('card-content');
    cardContent.src = CardUrl;
    card.appendChild(cardContent);

    card.addEventListener('click', onCardClick);
    return card;
}

function duplicateArray(arraySimple) {
    return [...arraySimple, ...arraySimple];
}

function shuffleArray(arrayToshuffle) {
    return arrayToshuffle.sort(() => 0.5 - Math.random());
}

function onCardClick(e) {
    startTimer();

    const card = e.target.closest('.card');
    if (card.classList.contains('flip') || card.classList.contains('matched')) return;

    card.classList.add('flip');
    selectedCards.push(card);

    if (selectedCards.length === 2) {
        attempts++;
        document.getElementById('attempts').textContent = attempts;

        setTimeout(() => {
            if (selectedCards[0].dataset.value === selectedCards[1].dataset.value) {
                selectedCards[0].classList.add("matched");
                selectedCards[1].classList.add("matched");
                selectedCards[0].removeEventListener('click', onCardClick);
                selectedCards[1].removeEventListener('click', onCardClick);

                const allCardsNotMatched = document.querySelectorAll('.card:not(.matched)');
                if (allCardsNotMatched.length === 0) {
                    stopTimer();
                    showWinMessage();
                }
            } else {
                selectedCards[0].classList.remove("flip");
                selectedCards[1].classList.remove("flip");
            }
            selectedCards = [];
        }, 800);
    }
}

function showWinMessage() {
    finalTime.textContent = timer;
    finalAttempts.textContent = attempts;
    winMessage.classList.add('show');
}

function hideWinMessage() {
    winMessage.classList.remove('show');
}


function startGame() {
    gameBoard.innerHTML = "";
    selectedCards = [];
    attempts = 0;
    timer = 0;
    document.getElementById('timer').textContent = timer;
    document.getElementById('attempts').textContent = attempts;
    stopTimer();
    hideWinMessage();

    let allCards = duplicateArray(cards);
    allCards = shuffleArray(allCards);

    allCards.forEach(card => {
        const cardHtml = createCard(card);
        gameBoard.appendChild(cardHtml);
    });
}

// Boutons Rejouer
restartBtn.addEventListener('click', startGame);
winRestartBtn.addEventListener('click', startGame);

// Lancement initial
startGame();
