header = document.getElementById("game-header");
game = document.getElementById("game-screen");
score = document.getElementById("game-score");

box_size = 3;
let horizontalLines;
let verticalLines;

// Creates the data matrices based on the global box_size.
function initializeMatrices() {
    // Create the horizontal lines matrix: (box_size + 1) rows, box_size columns
    horizontalLines = [];
    for (let r = 0; r < box_size + 1; r++) {
        horizontalLines.push(Array(box_size).fill(false));
    }

    // Create the vertical lines matrix: box_size rows, (box_size + 1) columns
    verticalLines = [];
    for (let r = 0; r < box_size; r++) {
        verticalLines.push(Array(box_size + 1).fill(false));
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

function gridcreator(){
    // creating the grid of the game
    currentop = ""
    for (let row = 0; row < 2 * box_size - 1; row++) {
        // creation of rows
        if (row % 2 == 0) {
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 == 0) {
                    currentop = `<div class="dot"></div>`;
                } else {
                    currentop = `<div class="line-h" data-row = "${row/2}" data-col = "${(col-1)/2}"></div>`;
                }

                
                game.innerHTML += currentop;
                
            }
        } else {
            // creation of columns
            for (let col = 0; col < 2 * box_size - 1; col++) {
                if (col % 2 == 0) {
                    currentop = `<div class="line-v" data-row = "${(row-1)/2}" data-col = "${(col)/2}"></div>`;
                } else {
                    currentop = `<div></div>`;
                }
                game.innerHTML += currentop;
            }
        }
    }
}

function gridcolorer() {
    // color the grid on current state 
}

function designGame() {
    // design of the game

    // heading of the game
    header.innerHTML = `<h1>${gamehead}</h1>`;
    let stylegamedesign = "";
    for (let i = 0; i < box_size * 2 - 1; i++) {
        if (i % 2 == 0) {
            stylegamedesign += "2px ";
        } else {
            stylegamedesign += "50px ";
        }
    }
    game.style.gridTemplateColumns = stylegamedesign;
    game.style.width = `${box_size * 50}px`;
    game.style.height = `${box_size * 50}px`;

    // Create grid
    gridcreator()
    gridcolorer()
    // Creating the score board
    score.innerHTML = "";
    score.style.display = "flex";
    score.style.justifyContent = "space-between";
    score.style.width = "250px";
    for (let i of players) {
        score.innerHTML += `<h2>${i.name} : ${i.score}</h2>`;
    }
}

// Add a single click listener to the entire game board
game.addEventListener('click', function(event) {
    // 'event.target' is the specific element that was clicked inside 'game'
    const clickedElement = event.target;

    // Check if the clicked element is a line we care about
    const isHorizontalLine = clickedElement.classList.contains('line-h');
    const isVerticalLine = clickedElement.classList.contains('line-v');

    if (isHorizontalLine || isVerticalLine) {
        // This is a line! Now you can get its data attributes
        const row = clickedElement.dataset.row;
        const col = clickedElement.dataset.col;

        console.log(`A line was clicked at [${row}, ${col}]`);

       
    }
});


designGame();
