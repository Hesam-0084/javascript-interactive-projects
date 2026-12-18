'use strict';

let playing = true;
let secretNumber = Math.trunc(Math.random() * 20 + 1);
let score = 20;
let highscore = 0;

const messageEl = document.querySelector('.message');
const scoreEl = document.querySelector('.score');
const numberEl = document.querySelector('.number');
const guessEl = document.querySelector('.guess');
const highscoreEl = document.querySelector('.highscore');

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(guessEl.value);

  if (!playing) return;

  if (!guess) {
    messageEl.textContent = 'No number ❌';
  } else if (guess === secretNumber) {
    messageEl.textContent = '🎉 GOOD JOB 🎉';
    numberEl.style.width = '30rem';
    numberEl.textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';

    if (highscore < score) {
      highscore = score;
      highscoreEl.textContent = highscore;
    }
    playing = false;
  } else {
    if (score > 1) {
      messageEl.textContent = guess > secretNumber ? '📈 Too High' : '📉 Too Low';
      score--;
      scoreEl.textContent = score;
    } else {
      messageEl.textContent = 'GAME OVER ＞﹏＜';
      scoreEl.textContent = 0;
      document.querySelector('body').style.backgroundColor = '#ff1a1a';
      playing = false;
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20 + 1);
  score = 20;
  scoreEl.textContent = score;
  guessEl.value = '';
  messageEl.textContent = 'Start guessing...';
  numberEl.textContent = '?';
  document.querySelector('body').style.backgroundColor = '#222222';
  numberEl.style.width = '15rem';
  playing = true;
});
