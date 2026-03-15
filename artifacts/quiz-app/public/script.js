const questionBank = [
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
  },
  {
    question: "What is the speed of light (approximately)?",
    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "100,000 km/s"]
  },
  {
    question: "Which country is home to the kangaroo?",
    options: ["New Zealand", "South Africa", "Brazil", "Australia"]
  },
  {
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "186"]
  },
  {
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Oxygen", "Hydrogen", "Carbon"]
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"]
  },
  {
    question: "What is the capital city of Japan?",
    options: ["Beijing", "Seoul", "Bangkok", "Tokyo"]
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"]
  }
];

function pickRandom(arr, count) {
  const shuffled = arr.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

let questions = [];
let currentIndex = 0;

const startScreen    = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const endScreen      = document.getElementById('end-screen');
const startBtn       = document.getElementById('start-btn');
const restartBtn     = document.getElementById('restart-btn');
const progressLabel  = document.getElementById('progress-label');
const progressFrac   = document.getElementById('progress-fraction');
const progressBar    = document.getElementById('progress-bar');
const questionText   = document.getElementById('question-text');
const optionsGrid    = document.getElementById('options-grid');

function showScreen(screen) {
  [startScreen, questionScreen, endScreen].forEach(function (s) {
    s.style.display = 'none';
  });
  screen.style.display = 'block';
}

function renderQuestion(index) {
  const q     = questions[index];
  const total = questions.length;
  const num   = index + 1;

  progressLabel.textContent = 'Question ' + num + ' of ' + total;
  progressFrac.textContent  = num + ' / ' + total;
  progressBar.style.width   = ((num / total) * 100) + '%';

  questionText.textContent = q.question;

  optionsGrid.innerHTML = '';
  q.options.forEach(function (option) {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', function () {
      handleAnswer(btn);
    });
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(selectedBtn) {
  optionsGrid.querySelectorAll('.option-btn').forEach(function (btn) {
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
  questions     = pickRandom(questionBank, 5);
  currentIndex  = 0;
  showScreen(questionScreen);
  renderQuestion(currentIndex);
});

restartBtn.addEventListener('click', function () {
  showScreen(startScreen);
});
