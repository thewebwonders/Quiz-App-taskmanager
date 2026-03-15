const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"]
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"]
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["Five", "Six", "Seven", "Eight"]
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Caravaggio"]
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"]
  }
];

let currentIndex = 0;

const startScreen    = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const endScreen      = document.getElementById('end-screen');
const startBtn       = document.getElementById('start-btn');
const restartBtn     = document.getElementById('restart-btn');
const progressLabel  = document.getElementById('progress-label');
const progressBar    = document.getElementById('progress-bar');
const questionText   = document.getElementById('question-text');
const optionsGrid    = document.getElementById('options-grid');

function showScreen(screen) {
  startScreen.classList.add('hidden');
  questionScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  screen.classList.remove('hidden');
}

function renderQuestion(index) {
  const q = questions[index];
  const total = questions.length;
  const num = index + 1;

  progressLabel.textContent = 'Question ' + num + ' of ' + total;
  document.getElementById('progress-fraction').textContent = num + ' / ' + total;
  progressBar.style.width = ((num / total) * 100) + '%';

  questionText.textContent = q.question;

  optionsGrid.innerHTML = '';
  q.options.forEach(function (option) {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', function () {
      handleAnswer(btn);
    });
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(selectedBtn) {
  const allBtns = optionsGrid.querySelectorAll('.option-btn');
  allBtns.forEach(function (btn) {
    btn.disabled = true;
  });
  selectedBtn.classList.add('selected');

  setTimeout(function () {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion(currentIndex);
    } else {
      showScreen(endScreen);
    }
  }, 380);
}

startBtn.addEventListener('click', function () {
  currentIndex = 0;
  showScreen(questionScreen);
  renderQuestion(currentIndex);
});

restartBtn.addEventListener('click', function () {
  showScreen(startScreen);
});
