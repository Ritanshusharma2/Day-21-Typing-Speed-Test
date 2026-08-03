const quoteElement = document.getElementById('quote');
const inputElement = document.getElementById('input');
const timeElement = document.getElementById('time');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');
const mistakesElement = document.getElementById('mistakes');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const quotes = [
  'Practice makes progress and perfect practice makes perfect.',
  'Typing fast is not the goal; typing accurately and consistently is.',
  'Small steps every day create great results over time.',
  'The best way to improve is to keep showing up and practicing.',
  'Consistency beats intensity when you want lasting progress.'
];

let currentQuote = '';
let timer = null;
let startTime = null;
let elapsedSeconds = 0;
let completed = false;
let mistakes = 0;

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

function renderQuote() {
  const chars = currentQuote.split('');
  quoteElement.innerHTML = chars
    .map((char) => `<span>${char}</span>`)
    .join('');
}

function updateStats() {
  const typedValue = inputElement.value;
  const typedChars = typedValue.split('');
  let correctChars = 0;
  let currentMistakes = 0;

  typedChars.forEach((char, index) => {
    if (char === currentQuote[index]) {
      correctChars += 1;
    } else {
      currentMistakes += 1;
    }
  });

  mistakes = currentMistakes;
  const elapsed = elapsedSeconds || 1;
  const wpm = Math.round((correctChars / 5) / (elapsed / 60));
  const accuracy = typedValue.length
    ? Math.round((correctChars / typedValue.length) * 100)
    : 100;

  timeElement.textContent = `${elapsed}s`;
  wpmElement.textContent = `${wpm}`;
  accuracyElement.textContent = `${accuracy}%`;
  mistakesElement.textContent = `${mistakes}`;

  const quoteChars = quoteElement.querySelectorAll('span');
  quoteChars.forEach((span, index) => {
    const char = typedValue[index];
    span.className = '';

    if (char === undefined) {
      return;
    }

    if (char === currentQuote[index]) {
      span.classList.add('correct');
    } else {
      span.classList.add('incorrect');
    }
  });
}

function startTimer() {
  if (timer) return;

  startTime = Date.now();
  timer = setInterval(() => {
    elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
    updateStats();

    if (elapsedSeconds >= 60) {
      finishTest();
    }
  }, 1000);
}

function finishTest() {
  clearInterval(timer);
  timer = null;
  completed = true;
  inputElement.disabled = true;
  startBtn.textContent = 'Completed';
}

function resetTest() {
  clearInterval(timer);
  timer = null;
  startTime = null;
  elapsedSeconds = 0;
  completed = false;
  mistakes = 0;
  inputElement.value = '';
  inputElement.disabled = false;
  inputElement.focus();
  currentQuote = getRandomQuote();
  renderQuote();
  startBtn.textContent = 'Start Test';
  updateStats();
}

startBtn.addEventListener('click', () => {
  if (completed) return;
  if (!timer) {
    startTimer();
    inputElement.disabled = false;
    inputElement.focus();
  }
});

restartBtn.addEventListener('click', resetTest);

inputElement.addEventListener('input', () => {
  if (!timer) {
    startTimer();
  }

  updateStats();

  if (inputElement.value === currentQuote) {
    finishTest();
  }
});

resetTest();
