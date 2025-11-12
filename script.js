let randomNumber = Math.floor(Math.random() * 100) + 1;

const submit = document.getElementById('submit');
const restart = document.getElementById('restart');
const userNumber = document.getElementById('number');
const guessesRemain = document.getElementById('guessremaining');
const lastGuess = document.getElementById('lastGuess');
const hint = document.getElementById('hint');

let previousGuess = [];
let numberOfGuesses = 0;
let playGame = true;

function displayMessege(message) {
  hint.textContent = message;
}

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userNumber.value);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert('Please enter a valid number');
  } else if (guess < 1) {
    alert('Please enter a number greater than 1');
  } else if (guess > 100) {
    alert('Please enter a number less than 100');
  } else {
    previousGuess.push(guess);
    numberOfGuesses++;

    if (numberOfGuesses === 10) {
      displayGuesses(guess);
      displayMessege(`Game Over! The number was ${randomNumber}`);
      endGame();
    } else {
      displayGuesses(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessege('🎉 You guessed it correctly!');
    endGame();
  } else if (guess > randomNumber) {
    displayMessege('Too high! Try a smaller number.');
  } else {
    displayMessege('Too low! Try a higher number.');
  }
}

function displayGuesses(guess) {
  userNumber.value = '';
  lastGuess.textContent += `${guess} `;
  guessesRemain.textContent = `${10 - numberOfGuesses}`;
}

function endGame() {
  userNumber.value = '';
  userNumber.setAttribute('disabled', '');
  hint.innerHTML += `<h3>Click Restart to play again!</h3>`;
  playGame = false;
  restart.style.display = 'inline';
}

restart.addEventListener('click', function () {
  newGame();
});

function newGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  previousGuess = [];
  numberOfGuesses = 0;
  hint.textContent = '';
  playGame = true;
  lastGuess.textContent = '';
  guessesRemain.textContent = '10';
  userNumber.removeAttribute('disabled');
  restart.style.display = 'none';
}
