const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById("score-points"),
    },
    cardSprites: {
        avatar: document.getElementById("card-image"),
        name: document.getElementById("card-name"),
        type: document.getElementById("card-type"),
    },
    fieldCards: {
        player: document.getElementById("player-field-card"),
        computer: document.getElementById("computer-field-card"),
    },
    playerSides: {
        player1: "player-cards",
        player1BOX: document.querySelector("#player-cards"),
        computer: "computer-cards",
        computerBOX: document.querySelector("#computer-cards"),
    },
    actions: {
        button: document.getElementById("next-duel"),
    },
};

const pathImages = "./src/assets/icons";

const cardData = [
    {
        id: 0,
        name: "Blue Eyes White Dragon",
        type: "Paper",
        img: `${pathImages}/dragon.png`,
        WinOf: [1],
        loseOf: [2],
    },
    {
        id: 1,
        name: "Dark Magician",
        type: "Rock",
        img: `${pathImages}/magician.png`,
        WinOf: [2],
        loseOf: [0],
    },
    {
        id: 2,
        name: "Exodia",
        type: "Scissors",
        img: `${pathImages}/exodia.png`,
        WinOf: [0],
        loseOf: [1],
    },
];

// ================= CORE =================

function getRandomCardId() {
    return Math.floor(Math.random() * cardData.length);
}

function createCardImage(idCard, fieldSide) {
    const cardImage = document.createElement("img");
    cardImage.height = 100;
    cardImage.src = "./src/assets/icons/card-back.png";
    cardImage.dataset.id = idCard;
    cardImage.classList.add("card");

    if (fieldSide === state.playerSides.player1) {
        cardImage.addEventListener("mouseover", () => {
            drawSelectCard(idCard);
        });

        cardImage.addEventListener("click", () => {
            setCardsField(idCard);
        });
    }

    return cardImage;
}

// ================= GAME FLOW =================

function setCardsField(cardId) {
    removeAllCardsImages();

    const computerCardId = getRandomCardId();

    state.fieldCards.player.style.display = "block";
    state.fieldCards.computer.style.display = "block";

    state.cardSprites.avatar.src = "";
    state.cardSprites.name.innerText = "";
    state.cardSprites.type.innerText = "";

    state.fieldCards.player.src = cardData[cardId].img;
    state.fieldCards.computer.src = cardData[computerCardId].img;

    const result = checkDuelResults(cardId, computerCardId);

    updateScore();
    drawButton(result);
}

function checkDuelResults(playerCardId, computerCardId) {
    let result = "DRAW";
    const playerCard = cardData[playerCardId];

    if (playerCard.WinOf.includes(computerCardId)) {
        result = "WIN";
        
        state.score.playerScore++;}
    

    else if (playerCard.loseOf.includes(computerCardId)) {
        result = "LOSE";
        
        state.score.computerScore++;
    } 

    return result;
}

// ================= UI =================

function drawButton(text) {
    state.actions.button.innerText = text;
    state.actions.button.style.display = "block";
}

function updateScore() {
    state.score.scoreBox.innerText =
        `Win: ${state.score.playerScore} | Lose: ${state.score.computerScore}`;
}

function drawSelectCard(index) {
    state.cardSprites.avatar.src = cardData[index].img;
    state.cardSprites.name.innerText = cardData[index].name;
    state.cardSprites.type.innerText = "Attribute: " + cardData[index].type;
}

// ================= CARDS =================

function drawCards(cardNumbers, fieldSide) {
    for (let i = 0; i < cardNumbers; i++) {
        const randomId = getRandomCardId();
        const card = createCardImage(randomId, fieldSide);
        document.getElementById(fieldSide).appendChild(card);
    }
}

function removeAllCardsImages() {
    const playerCards = state.playerSides.player1BOX.querySelectorAll("img");
    const computerCards = state.playerSides.computerBOX.querySelectorAll("img");

    playerCards.forEach(img => img.remove());
    computerCards.forEach(img => img.remove());
}

// ================= RESET =================

function resetDuel() {
    // limpa cartas
    removeAllCardsImages();

    // reset score
    state.score.playerScore = 0;
    state.score.computerScore = 0;
    updateScore();

    // limpa UI
    state.cardSprites.avatar.src = "";
    state.cardSprites.name.innerText = "";
    state.cardSprites.type.innerText = "";

    state.actions.button.style.display = "none";

    state.fieldCards.player.style.display = "none";
    state.fieldCards.computer.style.display = "none";

    // recria jogo
    init();
}

// ================= INIT =================

function init() {

    state.fieldCards.player.style.display = "none";
    state.fieldCards.computer.style.display = "none";

    drawCards(5, state.playerSides.player1);
    drawCards(5, state.playerSides.computer);

    const bgm = document.getElementById("bgm");
    bgm.play();
}

async function playAudio(status) {
    const audio = new Audio(`./src/assets/audios/${status}.wav`);

    try {
        audio.play();
    } catch {

    }
}

// botão de próximo duelo
state.actions.button.addEventListener("click", resetDuel);

// start
init();