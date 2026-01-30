// parameters for the game
"use strict";
let header = document.getElementById("game-header");
let game = document.getElementById("game-screen");
let score = document.getElementById("game-score");

let box_size = 5;
let horizontalLines;
let verticalLines;
let gamehead = "";
let move = 0;
let playermove = 0;
let numofplayers = 2;
let players = [],  colors = ["red","yellow","green","blue","black"];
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


// game variables
// game lines matrix
// game player score

function gridcreator() {
    // creating the grid of the game
    initializeMatrices();
    let currentop = "";
    for (let row = 0; row < 2 * box_size - 1; row++) {
        // creation of rows
        if (row % 2 === 0) {
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 === 0) {
                    currentop = `<div class="dot-wrapper" >
                        <div class="dot"></div>
                    </div>`;
                } else {
                    currentop = `<div class="line-h-wrapper">
               <div class="line-h" data-row="${
                        row / 2
                    }" data-col="${(col - 1) / 2}"></div>
            </div>`;
                }

                game.innerHTML += currentop;
            }
        } else {
            // creation of columns
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 === 0) {
                    currentop = `<div class="line-v-wrapper">
               <div class="line-v"  data-row="${
                        (row - 1) / 2
                    }" data-col="${col / 2}"></div>
            </div>`;
                } else {
                    currentop = `<div class="box-space" id="box-space${(row - 1) / 2}${
                        (col - 1) / 2
                    }"></div>`;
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
    let isCompleteBoxcheck = 0;
    let currplayercolor = players[playermove].color;
    if (layout === "horizontal") {
        if (row != box_size - 1) {
            // checking downward completions
            if (
                verticalLines[row][col] &&
                verticalLines[row][col + 1] &&
                horizontalLines[row + 1][col]
            ) {
                isCompleteBoxcheck += 1;
                document.getElementById(
                    `box-space${row}${col}`
                ).style.backgroundColor = currplayercolor;
            }
        }
        if (row != 0) {
            // checking upward completions
            if (
                verticalLines[row - 1][col] &&
                verticalLines[row - 1][col + 1] &&
                horizontalLines[row - 1][col]
            ) {
                isCompleteBoxcheck += 1;
                document.getElementById(
                    `box-space${row - 1}${col}`
                ).style.backgroundColor = currplayercolor;
            }
        }
    } else if (layout === "vertical") {
        if (col != verticalLines[0].length - 1) {
            // checking rightward completions

            if (
                horizontalLines[row][col] &&
                horizontalLines[row + 1][col] &&
                verticalLines[row][col + 1]
            ) {
                isCompleteBoxcheck += 1;
                document.getElementById(
                    `box-space${row}${col}`
                ).style.backgroundColor = currplayercolor;
            }
        }
        if (col != 0) {
            // checking leftward completions

            if (
                horizontalLines[row][col - 1] &&
                horizontalLines[row + 1][col - 1] &&
                verticalLines[row][col - 1]
            ) {
                isCompleteBoxcheck += 1;
                document.getElementById(
                    `box-space${row}${col - 1}`
                ).style.backgroundColor = currplayercolor;
            }
        }
    }
    if (isCompleteBoxcheck) {
        players[playermove].score += isCompleteBoxcheck;
    } else {
        if (playermove === numofplayers-1) {
            playermove = 0;
        } else playermove += 1;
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
}

function gameheadUpdater() {
    // update the game heading
    if (move === box_size * (box_size - 1) * 2) {
        let max = 0;
        let id = -1;
        let b = false;

        for(let i = 0; i < numofplayers; i++){
            let player = players[i]
            if (max < player.score) {
                max = player.score;
                id = player.id;
                b = false;
            }
            else if (max == player.score) {
                b = true;
            }
        }

        if (b) {
            gamehead = "Draw";
        } else {
            gamehead = `Player ${id} Wins`;
        }
    } else {
        gamehead = `Player's ${playermove + 1} Turn`;
    }
    header.innerHTML = `<h1>${gamehead}</h1>`;
}

// TODO add the end screen for win
// TODO add your name
// TODO choice color
// TODO music mute and not
// TODO easy med hard random

function setupPlayers(){
    // setting up players settings
    players = [];

    for (let i = 0; i < numofplayers; i++) {
        players.push(
            {
            id: i+1,
            name: `Player ${i+1}`,
            score: 0,
            color: colors[i],
            }
        )
        
    }
}

function designGame() {
    // design of the game

    // setting up the players
    setupPlayers();

    // heading of the game
    gamehead = "Start the Game";
    header.innerHTML = `<h1>${gamehead}</h1>`;
    let stylegamedesign = "";
    for (let i = 0; i < box_size * 2 - 1; i++) {
        if (i % 2 === 0) {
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
}

function moveUpdater() {
    move++;
    scoreUpdater();
    gameheadUpdater();
}

function resetGame() {
    header.innerHTML = ""
    game.innerHTML = ""
    score.innerHTML = ""
    playermove = 0
    move = 0
    designGame()
}

// Add a single click listener to the entire game board
game.addEventListener("click", function (event) {
    // 'event.target' is the specific element that was clicked inside 'game'
    let clickedElement = event.target;

    // Check if the clicked element is a line we care about
    const isHorizontalWrapper =
        clickedElement.classList.contains("line-h-wrapper");
    const isVerticalWrapper = clickedElement.classList.contains("line-v-wrapper");
    
    if (isHorizontalWrapper || isVerticalWrapper) {
        if (isHorizontalWrapper) {
            clickedElement = clickedElement.querySelector(".line-h");
        }
        if (isVerticalWrapper) {
            clickedElement = clickedElement.querySelector(".line-v");
        }
    }
    
    const isHorizontalLine =
        clickedElement.classList.contains("line-h");
    const isVerticalLine = clickedElement.classList.contains("line-v");

    if (isHorizontalLine || isVerticalLine) {
        // This is a line! Now you can get its data attributes
        const row = clickedElement.dataset.row;
        const col = clickedElement.dataset.col;

        if (isHorizontalLine) {
            if (!horizontalLines[row][col]) {
                horizontalLines[row][col] = players[playermove].id;
                clickedElement.style.backgroundColor = players[playermove].color;
                isCompleteBox(row, col, "horizontal");
                moveUpdater();
            }
        } else if (isVerticalLine) {
            if (!verticalLines[row][col]) {
                verticalLines[row][col] = players[playermove].id;
                clickedElement.style.backgroundColor = players[playermove].color;
                isCompleteBox(row, col, "vertical");
                moveUpdater();
            }
        }
    }
});



designGame();
