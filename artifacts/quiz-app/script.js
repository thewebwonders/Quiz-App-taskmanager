var questionBank = [
  { question: "Which planet is known as the Red Planet?",        options: ["Venus", "Mars", "Jupiter", "Saturn"],                             correct: "Mars" },
  { question: "What is the chemical symbol for gold?",           options: ["Go", "Gd", "Au", "Ag"],                                           correct: "Au" },
  { question: "How many sides does a hexagon have?",             options: ["Five", "Six", "Seven", "Eight"],                                   correct: "Six" },
  { question: "Who painted the Mona Lisa?",                      options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Caravaggio"],      correct: "Leonardo da Vinci" },
  { question: "What is the largest ocean on Earth?",             options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: "Pacific Ocean" },
  { question: "What is the speed of light (approximately)?",     options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "100,000 km/s"],   correct: "300,000 km/s" },
  { question: "Which country is home to the kangaroo?",          options: ["New Zealand", "South Africa", "Brazil", "Australia"],              correct: "Australia" },
  { question: "How many bones are in the adult human body?",     options: ["196", "206", "216", "186"],                                        correct: "206" },
  { question: "Which element has the atomic number 1?",          options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],                          correct: "Hydrogen" },
  { question: "Who wrote 'Romeo and Juliet'?",                   options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"], correct: "William Shakespeare" },
  { question: "What is the capital city of Japan?",              options: ["Beijing", "Seoul", "Bangkok", "Tokyo"],                            correct: "Tokyo" },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"],                               correct: "Diamond" }
];

var questions    = [];
var currentIndex = 0;
var score        = 0;

function showScreen(id) {
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('question-screen').classList.add('hidden');
  document.getElementById('end-screen').classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');
}

function pickRandom(arr, n) {
  var copy = arr.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
  }
  return copy.slice(0, n);
}

function renderQuestion(index) {
  var q     = questions[index];
  var total = questions.length;
  var num   = index + 1;

  document.getElementById('progress-label').textContent    = 'Question ' + num + ' of ' + total;
  document.getElementById('progress-fraction').textContent = num + ' / ' + total;
  document.getElementById('progress-bar').style.width      = ((num / total) * 100) + '%';
  document.getElementById('question-text').textContent     = q.question;

  var grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.options.forEach(function(option) {
    var btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = option;
    btn.onclick     = function() { handleAnswer(btn, option); };
    grid.appendChild(btn);
  });
}

function handleAnswer(selected, answer) {
  var q       = questions[currentIndex];
  var correct = (answer === q.correct);
  if (correct) score++;

  var allBtns = document.getElementById('options-grid').querySelectorAll('.option-btn');
  allBtns.forEach(function(b) {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add('correct');
  });
  if (!correct) selected.classList.add('wrong');

  setTimeout(function() {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion(currentIndex);
    } else {
      showResult();
    }
  }, 750);
}

function showResult() {
  document.getElementById('result-score-number').textContent = score;

  var ring    = document.getElementById('result-ring');
  var badge   = document.getElementById('result-badge');
  var title   = document.getElementById('result-title');
  var message = document.getElementById('result-message');

  ring.className  = 'result-score-ring';
  badge.className = 'result-badge';

  if (score === 5) {
    ring.classList.add('ring-excellent');
    badge.classList.add('badge-excellent');
    badge.textContent   = '🏆 Perfect Score';
    title.textContent   = 'Excellent!';
    message.textContent = 'Outstanding! You got every single question right. You really know your stuff!';
  } else if (score >= 3) {
    ring.classList.add('ring-good');
    badge.classList.add('badge-good');
    badge.textContent   = '👍 Good Job';
    title.textContent   = 'Good Job!';
    message.textContent = 'Well done! You answered ' + score + ' out of 5 correctly. Keep it up!';
  } else {
    ring.classList.add('ring-tryagain');
    badge.classList.add('badge-tryagain');
    badge.textContent   = '💪 Keep Going';
    title.textContent   = 'Try Again!';
    message.textContent = 'You got ' + score + ' out of 5. Give it another shot — you can do better!';
  }

  showScreen('end-screen');
}

function startQuiz() {
  questions    = pickRandom(questionBank, 5);
  currentIndex = 0;
  score        = 0;
  showScreen('question-screen');
  renderQuestion(0);
}

function restartQuiz() {
  showScreen('start-screen');
}
