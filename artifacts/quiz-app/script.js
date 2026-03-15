var questionBank = [
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"] },
  { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"] },
  { question: "How many sides does a hexagon have?", options: ["Five", "Six", "Seven", "Eight"] },
  { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Caravaggio"] },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"] },
  { question: "What is the speed of light (approximately)?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "100,000 km/s"] },
  { question: "Which country is home to the kangaroo?", options: ["New Zealand", "South Africa", "Brazil", "Australia"] },
  { question: "How many bones are in the adult human body?", options: ["196", "206", "216", "186"] },
  { question: "Which element has the atomic number 1?", options: ["Helium", "Oxygen", "Hydrogen", "Carbon"] },
  { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"] },
  { question: "What is the capital city of Japan?", options: ["Beijing", "Seoul", "Bangkok", "Tokyo"] },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"] }
];

var questions = [];
var currentIndex = 0;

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
  var q = questions[index];
  var total = questions.length;
  var num = index + 1;

  document.getElementById('progress-label').textContent = 'Question ' + num + ' of ' + total;
  document.getElementById('progress-fraction').textContent = num + ' / ' + total;
  document.getElementById('progress-bar').style.width = ((num / total) * 100) + '%';
  document.getElementById('question-text').textContent = q.question;

  var grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.options.forEach(function(option) {
    var btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.onclick = function() { handleAnswer(btn); };
    grid.appendChild(btn);
  });
}

function handleAnswer(selected) {
  var allBtns = document.getElementById('options-grid').querySelectorAll('.option-btn');
  allBtns.forEach(function(b) { b.disabled = true; });
  selected.classList.add('selected');
  setTimeout(function() {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion(currentIndex);
    } else {
      showScreen('end-screen');
    }
  }, 380);
}

function startQuiz() {
  questions = pickRandom(questionBank, 5);
  currentIndex = 0;
  showScreen('question-screen');
  renderQuestion(0);
}

function restartQuiz() {
  showScreen('start-screen');
}
