
let secretNumber;
let attempts = 0;
const maxAttempts = 7;
let gameOver = false;

function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameOver = false;

    document.getElementById("message").textContent =
        "I have selected a number. Start guessing!";

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("remaining").textContent = maxAttempts;

    document.getElementById("guess").disabled = false;
    document.getElementById("submit").disabled = false;
    document.getElementById("guess").value = "";
}

function checkGuess() {
    if (gameOver) return;

    const input = document.getElementById("guess");
    const guess = Number(input.value);
    const message = document.getElementById("message");

    if (input.value.trim() === "" || !Number.isInteger(guess)) {
        message.textContent = "Please enter a valid number!";
        return;
    }

    if (guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 100!";
        return;
    }

    attempts++;

    const remaining = maxAttempts - attempts;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("remaining").textContent = remaining;

    if (guess === secretNumber) {
        message.textContent =
            `Congratulations! You guessed it in ${attempts} attempts!`;

        endGame();

    } else if (remaining === 0) {
        message.textContent =
            `Out of attempts! The number was ${secretNumber}.`;

        endGame();

    } else if (guess > secretNumber) {
        message.textContent =
            `Too high! Attempts remaining: ${remaining}`;

    } else {
        message.textContent =
            `Too low! Attempts remaining: ${remaining}`;
    }

    input.value = "";
}

function endGame() {
    gameOver = true;
    document.getElementById("guess").disabled = true;
    document.getElementById("submit").disabled = true;
}

startGame();
