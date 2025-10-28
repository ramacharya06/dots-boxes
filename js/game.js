header = document.getElementById("game-header");
game = document.getElementById("game-screen");
score = document.getElementById("game-score");

box_size = 3;
let horizontalLines;
let verticalLines;
let move = 0;
// Creates the data matrices based on the global box_size.
function initializeMatrices() {
    // Create the horizontal lines matrix: (box_size + 1) rows, box_size columns
    horizontalLines = [];
    for (let r = 0; r < box_size; r++) {
        horizontalLines.push(Array(box_size - 1).fill(false));
    }

    // Create the vertical lines matrix: box_size rows, (box_size + 1) columns
    verticalLines = [];
    for (let r = 0; r < box_size - 1; r++) {
        verticalLines.push(Array(box_size).fill(false));
    }
}
gamehead = "Start the Game";

// game variables
// game lines matrix

// game player score
players = [
    {
        name: "Player 1",
        score: 0,
        color: "red",
    },
    {
        name: "Player 2",
        score: 0,
        color: "blue",
    },
];

function gridcreator() {
    // creating the grid of the game
    initializeMatrices();
    currentop = "";
    for (let row = 0; row < 2 * box_size - 1; row++) {
        // creation of rows
        if (row % 2 == 0) {
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 == 0) {
                    currentop = `<div class="dot-wrapper" >
                        <div class="dot"></div>
                    </div>`;
                } else {
                    currentop = `<div class="line-h-wrapper" data-row="${
                        row / 2
                    }" data-col="${(col - 1) / 2}">
               <div class="line-h"></div>
            </div>`;
                }

                game.innerHTML += currentop;
            }
        } else {
            // creation of columns
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 == 0) {
                    currentop = `<div class="line-v-wrapper" data-row="${
                        (row - 1) / 2
                    }" data-col="${col / 2}">
               <div class="line-v"></div>
            </div>`;
                } else {
                    currentop = `<div id="box-space" data-row="${
                        (row - 1) / 2
                    }" data-col="${(col - 1) / 2}"></div>`;
                }
                game.innerHTML += currentop;
            }
        }
    }
}

function isCompleteBox(row, col, layout) {
    row = parseInt(row);
    col = parseInt(col);
    // check if the box is complete
    // if true update player-id div to show his id
    // if false do nothing
    isCompleteBoxcheck = 0;
    currplayercolor = players[move % 2].color;
    if (layout == "horizontal") {
        if (row != box_size - 1) {
            // checking downward completions
            if (
                verticalLines[row][col] == currplayercolor &&
                verticalLines[row][col + 1] == currplayercolor &&
                horizontalLines[row + 1][col] == currplayercolor
            ) {
                isCompleteBoxcheck += 1;
            }
        }
        if (row != 0) {
            // checking upward completions
            if (
                verticalLines[row - 1][col] == currplayercolor &&
                verticalLines[row - 1][col + 1] == currplayercolor &&
                horizontalLines[row - 1][col] == currplayercolor
            ) {
                isCompleteBoxcheck += 1;
            }
        }
    } else if (layout == "vertical") {
        if (col != verticalLines[0].length - 1) {
            // checking rightward completions

            if (
                horizontalLines[row][col] == currplayercolor &&
                horizontalLines[row + 1][col] == currplayercolor &&
                verticalLines[row][col + 1] == currplayercolor
            ) {
                isCompleteBoxcheck += 1;
            }
        }
        if (col != 0) {
            // checking leftward completions

            if (
                horizontalLines[row][col - 1] == currplayercolor &&
                horizontalLines[row + 1][col - 1] == currplayercolor &&
                verticalLines[row][col - 1] == currplayercolor
            ) {
                isCompleteBoxcheck += 1;
            }
        }
    }
    if (isCompleteBoxcheck) {
        players[move % 2].score += isCompleteBoxcheck;
    }
}

function scoreUpdater() {
    // update the score board
    score.innerHTML = "";
    score.style.display = "flex";
    score.style.justifyContent = "space-between";
    score.style.width = "250px";
    for (let i of players) {
        score.innerHTML += `<h2>${i.name} : ${i.score}</h2>`;
    }
    score.innerHTML += `<h2>Move : ${move}</h2>`;
}

function gameheadUpdater() {
    // update the game heading
    if (move == 4 * 3 ** (box_size - 2)) {
        if (players[0].score > players[1].score) {
            gamehead = "Player 1 Wins";
        } else if (players[0].score < players[1].score) {
            gamehead = "Player 2 Wins";
        } else {
            gamehead = "Draw";
        }
    } else if (move % 2 == 0) {
        gamehead = "Player 1 Turn";
    } else if (move % 2 == 1) {
        gamehead = "Player 2 Turn";
    }
    header.innerHTML = `<h1>${gamehead}</h1>`;
}

function designGame() {
    // design of the game

    // heading of the game

    header.innerHTML = `<h1>${gamehead}</h1>`;
    let stylegamedesign = "";
    for (let i = 0; i < box_size * 2 - 1; i++) {
        if (i % 2 == 0) {
            stylegamedesign += "6fr ";
        } else {
            stylegamedesign += "50fr ";
        }
    }
    game.style.gridTemplateColumns = stylegamedesign;
    game.style.width = `${box_size * 50}px`;
    game.style.height = `${box_size * 50}px`;

    // Create grid
    gridcreator();
    // Creating the score board
    score.innerHTML = "";
    score.style.display = "flex";
    score.style.justifyContent = "space-between";
    score.style.width = "250px";
    for (let i of players) {
        score.innerHTML += `<h2>${i.name} : ${i.score}</h2>`;
    }
    score.innerHTML += `<h2>Move : ${move}</h2>`;
}

// Add a single click listener to the entire game board
game.addEventListener("click", function (event) {
    // 'event.target' is the specific element that was clicked inside 'game'
    const clickedElement = event.target;

    // Check if the clicked element is a line we care about
    const isHorizontalLine =
        clickedElement.classList.contains("line-h-wrapper");
    const isVerticalLine = clickedElement.classList.contains("line-v-wrapper");

    if (isHorizontalLine || isVerticalLine) {
        // This is a line! Now you can get its data attributes
        const row = clickedElement.dataset.row;
        const col = clickedElement.dataset.col;

        if (isHorizontalLine) {
            horizontalLines[row][col] = players[move % 2].color;
            clickedElement.style.backgroundColor = players[move % 2].color;
            clickedElement.style.pointerEvents = "none";
            clickedElement.style.cursor = "not-allowed";
            isCompleteBox(row, col, (layout = "horizontal"));
        } else if (isVerticalLine) {
            verticalLines[row][col] = players[move % 2].color;
            clickedElement.style.backgroundColor = players[move % 2].color;
            clickedElement.style.pointerEvents = "none";
            clickedElement.style.cursor = "not-allowed";
            isCompleteBox(row, col, (layout = "vertical"));
        }
        // console.log(row, col);
        move++;
        scoreUpdater();
        gameheadUpdater();
    }
});

designGame();
