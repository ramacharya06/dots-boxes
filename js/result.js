

document.addEventListener("DOMContentLoaded", () => {
  const winnerDiv = document.getElementById("winner");
  const scoreboardDiv = document.getElementById("scoreboard");
  const playAgainBtn = document.getElementById("play-again-btn");

  // Get player scores from localStorage
  const scores = JSON.parse(localStorage.getItem("player_scores"));

  if (!scores || scores.length === 0) {
    winnerDiv.innerHTML = "<p>No game data found </p>";
    scoreboardDiv.innerHTML = "";
    return;
  }

  // Find the highest score
  const maxScore = Math.max(...scores.map(p => p.score));
  const winners = scores.filter(p => p.score === maxScore);

  // Display winner
  if (winners.length === 1) {
    winnerDiv.innerHTML = `<h2> ${winners[0].name} Wins!</h2>`;
  } else {
    winnerDiv.innerHTML = `<h2> It's a Draw! </h2>`;
  }

  // Display scoreboard
  let html = "<h3>Final Scores</h3><ul style='list-style:none; padding:0;'>";
  scores.forEach(p => {
    html += `<li style="color:${p.color}; font-size:18px;">${p.name}: ${p.score}</li>`;
  });
  html += "</ul>";
  scoreboardDiv.innerHTML = html;

  // Play again
  playAgainBtn.addEventListener("click", () => {
    // Optional: clear game data
    localStorage.removeItem("player_scores");
    window.location.href = "./start.html";
  });
});
