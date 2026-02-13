// parameters for the game
"use strict";

let header = document.getElementById("game-header");
let game = document.getElementById("game-screen");
let score = document.getElementById("game-score");

// Read settings from localStorage
let box_size = parseInt(localStorage.getItem("box_size")) || 5;
let numofplayers = parseInt(localStorage.getItem("num_players")) || 2;

let horizontalLines;
let verticalLines;
let gamehead = "";
let move = 0;
let playermove = 0;
let players = [];
let colors = ["red", "yellow", "green", "blue", "black"];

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
  score.innerHTML = "";
  score.style.display = "flex";
  score.style.justifyContent = "space-between";
  score.style.width = "100%";
  score.style.flexWrap = "wrap";

  for (let p of players) {
    score.innerHTML += `<h2 style="color:${p.color}; margin:5px 10px;">${p.name}: ${p.score}</h2>`;
  }
}

function gameheadUpdater() {
    // update the game heading
    if (move === box_size * (box_size - 1) * 2) {
    let max = 0;
    let winners = [];
    for (let p of players) {
        if (p.score > max) max = p.score;
    }
    winners = players.filter(p => p.score === max);

    if (winners.length > 1) {
        gamehead = "Draw!";
    } else {
        gamehead = `${winners[0].name} Wins!`;
    }

    header.innerHTML = `<h1>${gamehead}</h1>`;

    // Save scores to localStorage for result.html
    localStorage.setItem("player_scores", JSON.stringify(players));

    // Redirect to result page after 2 seconds
    setTimeout(() => {
        window.location.href = "result.html";
    }, 2000);

    return;
   } else {
    gamehead = `<span style="color:${players[playermove].color};">${players[playermove].name}</span>'s Turn`;
    header.innerHTML = `<h1>${gamehead}</h1>`;
   }

}

// TODO add the end screen for win
// TODO add your name
// TODO choice color
// TODO music mute and not
// TODO easy med hard random

function setupPlayers() {
  // Load saved players from localStorage
  const savedPlayers = JSON.parse(localStorage.getItem("players_info"));
  players = [];

  if (savedPlayers && savedPlayers.length > 0) {
    // Use the data from start.js
    players = savedPlayers.map((p, i) => ({
      id: i + 1,
      name: p.name || `Player ${i + 1}`,
      score: 0,
      color: p.color || colors[i],
    }));
  } else {
    // Fallback if no data found
    for (let i = 0; i < numofplayers; i++) {
      players.push({
        id: i + 1,
        name: `Player ${i + 1}`,
        score: 0,
        color: colors[i],
      });
    }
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
