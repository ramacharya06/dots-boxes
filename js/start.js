// 🌟 Dots & Boxes - Start Page Script (Player name + color choices)

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const gridInput = document.getElementById("grid-size");
  const playerInput = document.getElementById("num-players");

  // 🎨 Section to insert player name + color choices
  const formBox = document.querySelector(".form-box");
  const playerSetupDiv = document.createElement("div");
  playerSetupDiv.id = "player-setup";
  playerSetupDiv.style.marginTop = "15px";
  formBox.insertBefore(playerSetupDiv, startBtn);

  // Predefined color choices
  const colorChoices = ["red", "yellow", "green", "blue", "black"];

  // 🧩 Generate player inputs dynamically
  function updatePlayerInputs() {
    const numPlayers = parseInt(playerInput.value);
    playerSetupDiv.innerHTML = "";

    for (let i = 0; i < numPlayers; i++) {
      // Create color buttons
      let colorButtons = colorChoices
        .map(
          (color) => `
          <span 
            class="color-option" 
            data-color="${color}" 
            style="background-color:${color};"
          ></span>`
        )
        .join("");

      playerSetupDiv.innerHTML += `
        <div class="player-input">
          <label>Player ${i + 1} Name:</label>
          <input type="text" id="player-name-${i}" placeholder="Player ${i + 1}" />
          <div class="color-picker" id="color-picker-${i}">
            <label>Choose Color:</label><br>
            ${colorButtons}
          </div>
        </div>
      `;
    }

    // Add click handlers for color selection
    document.querySelectorAll(".color-option").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const color = e.target.dataset.color;
        const picker = e.target.parentElement;
        picker.querySelectorAll(".color-option").forEach((c) => c.classList.remove("selected"));
        e.target.classList.add("selected");
        picker.dataset.selectedColor = color;
      });
    });
  }

  // Update inputs when number of players changes
  playerInput.addEventListener("input", updatePlayerInputs);
  updatePlayerInputs();

  // 🎯 Start game
  startBtn.addEventListener("click", () => {
    const size = parseInt(gridInput.value);
    const numPlayers = parseInt(playerInput.value);

    // Validation
    if (isNaN(size) || size < 2 || size > 10) {
      alert("Grid size must be between 2 and 10.");
      return;
    }

    if (isNaN(numPlayers) || numPlayers < 2 || numPlayers > 5) {
      alert("Players must be between 2 and 5.");
      return;
    }

    // Collect player info
    const players = [];
    for (let i = 0; i < numPlayers; i++) {
      const name =
        document.getElementById(`player-name-${i}`).value.trim() ||
        `Player ${i + 1}`;
      const picker = document.getElementById(`color-picker-${i}`);
      const color = picker.dataset.selectedColor || colorChoices[i];
      players.push({ id: i + 1, name, color, score: 0 });
    }

    // Save to localStorage
    localStorage.setItem("box_size", size);
    localStorage.setItem("num_players", numPlayers);
    localStorage.setItem("players_info", JSON.stringify(players));

    window.location.href = "game.html";
  });
});
