let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const message = document.getElementById("message");
const attemptsSpan = document.getElementById("attempts");

document.getElementById("guessBtn").addEventListener("click", () => {
  const guess = Number(input.value);

  if (guess < 1 || guess > 100) {
    message.textContent = "Please enter a number between 1 and 100.";
    return;
  }

  attempts++;
  attemptsSpan.textContent = attempts;

  if (guess < secret) {
    message.textContent = "Too low!";
  } else if (guess > secret) {
    message.textContent = "Too high!";
  } else {
    message.textContent = `Correct! You guessed it in ${attempts} attempts.`;
  }

  input.value = "";
  input.focus();
});

document.getElementById("restartBtn").addEventListener("click", () => {
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsSpan.textContent = "0";
  message.textContent = "";
  input.value = "";
  input.focus();
});