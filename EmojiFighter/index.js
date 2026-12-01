let fighters = [
  "🐉",
  "🐥",
  "🐊",
  "💩",
  "🦍",
  "🐢",
  "🐩",
  "🦭",
  "🦀",
  "🐝",
  "🤖",
  "🐘",
  "🐸",
  "🕷",
  "🐆",
  "🦕",
  "🦁",
];

let stageEl = document.getElementById("stage");
let fightButton = document.getElementById("fightButton");

fightButton.addEventListener("click", function () {
  // Challenge:
  // When the user clicks on the "Pick Fighters" button, pick two random
  // emoji fighters and display them as i.e. "🦀 vs 🐢" in the "stage" <div>.

  let randomChoiceA = Math.floor(Math.random() * fighters.length);
  console.log(randomChoiceA);
  let randomChoiceB = Math.floor(Math.random() * fighters.length);
  console.log(randomChoiceB);

  stageEl.textContent =
    fighters[randomChoiceB] + " vs " + fighters[randomChoiceA];
});
