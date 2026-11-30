
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempt = 0;

function guessNumber() {
  let userGuess = Number(document.getElementById("userGuess").value);
  attempt++;

  let result = "";
  if (userGuess < randomNumber) {
    result = "Higher";
  } else if (userGuess > randomNumber) {
    result = "Lower";
  } else {
    result = "You are correct!";
  }

  let resultText = document.getElementById("result");
  resultText.textContent = result;

  let attemptText = document.querySelector(".attemptsNum");
  attemptText.textContent = "Attempt : " + attempt;
}
