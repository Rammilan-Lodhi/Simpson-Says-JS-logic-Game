let gameSeq = [];
let userSeq = [];
let highScore = 0;
let level = 0;
let started = false;

let color = ['red', 'green', 'yellow', 'blue'];
let h2 = document.querySelector('h2');
document.addEventListener('keypress', function () {
  if (started == false) {
    console.log('game is started');
    started = true;
    levelUp();
  }
});
function levelUp() {
  level++;
  if (level > highScore) {
    highScore = level;
  }

  userSeq = [];
  h2.innerText = `Level ${level}`;
  let randomIdx = Math.floor(Math.random() * 4);
  let ranColor = color[randomIdx];
  let randBtn = document.querySelector(`.${ranColor}`);
  gameSeq.push(ranColor);
  console.log(gameSeq);

  gameFlash(randBtn);
}
function gameFlash(btn) {
  btn.classList.add('flash');
  setTimeout(function () {
    btn.classList.remove('flash');
  }, 500);
}
let allBtns = document.querySelectorAll('.box');
for (btn of allBtns) {
  btn.addEventListener('click', btnPress);
}
function btnPress() {
  let btn = this;
  let userColor = btn.getAttribute('id');
  userSeq.push(userColor);
  userFlash(btn);
  checkAns(userSeq.length - 1);
}
function userFlash(btn) {
  btn.classList.add('userFlash');
  setTimeout(function () {
    btn.classList.remove('userFlash');
  }, 500);
}
function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    document.querySelector('body').style.backgroundColor = 'red';
    setTimeout(() => {
      document.querySelector('body').style.backgroundColor = 'white';
    }, 250);
    h2.innerHTML = `Game over your score was <b>${level}</b> and High_Score was ${highScore}<br>Press any key to start`;
    reset();
  }
}

function reset() {
  started = false;
  level = 0;
  userSeq = [];
  gameSeq = [];
}
