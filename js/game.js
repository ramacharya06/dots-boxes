header = document.getElementById("game-header");
game = document.getElementById("game-screen");
score = document.getElementById("game-score");

players = [
    {
        name: "Player 1",
        score: 0
    },
    {
        name: "Player 2",
        score: 0
    }
]

function designGame() {
    header.innerHTML = "<h1>Start the Game</h1>";
    for (let row = 0;row < 5;row++){
    for (let col =0;col < 5;col++){
            game.innerHTML += `<div class="dot"></div>`;        
    }
}
    score.innerHTML = "";
    score.style.display = "flex";
    score.style.justifyContent = "space-between";
    score.style.width = "250px";
    for (let i of players){
        score.innerHTML += `<h2>${i.name} : ${i.score}</h2>`;
    }
}


designGame();