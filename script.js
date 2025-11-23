const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Markup Language",
    ],
    correct: 0,
  },
  {
    question:
      "Which CSS property is used to change the text color of an element?",
    options: ["text-color", "font-color", "color", "text-style"],
    correct: 2,
  },
  {
    question:
      "What is the correct syntax for referring to an external JavaScript file?",
    options: [
      "<script href='app.js'>",
      "<script name='app.js'>",
      "<script src='app.js'>",
      "<script file='app.js'>",
    ],
    correct: 2,
  },
  {
    question:
      "Which method is used to select an element by its ID in JavaScript?",
    options: [
      "getElementByID()",
      "getElementById()",
      "querySelector()",
      "selectById()",
    ],
    correct: 1,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    correct: 1,
  },
  {
    question: "Which HTML tag is used to define an internal stylesheet?",
    options: ["<css>", "<script>", "<style>", "<stylesheet>"],
    correct: 2,
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    options: [
      "var myVariable;",
      "variable myVariable;",
      "v myVariable;",
      "declare myVariable;",
    ],
    correct: 0,
  },
  {
    question: "Which property is used to change the background color in CSS?",
    options: ["bgcolor", "background-color", "color-background", "bg-color"],
    correct: 1,
  },
  {
    question: "What is the purpose of the 'flexbox' layout in CSS?",
    options: [
      "To create flexible forms",
      "To design flexible and responsive layout structures",
      "To add flexibility to text",
      "To create animated boxes",
    ],
    correct: 1,
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    options: ["onmouseclick", "onpress", "onclick", "onchange"],
    correct: 2,
  },
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answers = new Array(quizData.length).fill(null);
let answered = new Array(quizData.length).fill(false);

function initQuestionList() {
  const questionList = document.getElementById("questionList");
  questionList.innerHTML = "";

  quizData.forEach((_, index) => {
    const item = document.createElement("div");
    item.className = "question-item";
    item.id = `q-item-${index}`;
    item.onclick = () => goToQuestion(index);
    item.innerHTML = `<span class="question-icon" id="icon-${index}"></span> Question ${
      index + 1
    }`;
    questionList.appendChild(item);
  });

  updateQuestionList();
}

function updateQuestionList() {
  quizData.forEach((_, index) => {
    const item = document.getElementById(`q-item-${index}`);
    const icon = document.getElementById(`icon-${index}`);

    item.classList.remove("correct", "incorrect", "active");
    icon.className = "question-icon";
    icon.textContent = "";

    if (index === currentQuestion) {
      item.classList.add("active");
    } else if (answered[index]) {
      if (answers[index] === quizData[index].correct) {
        item.classList.add("correct");
        icon.classList.add("check");
        icon.textContent = "✓";
      } else {
        item.classList.add("incorrect");
        icon.classList.add("cross");
        icon.textContent = "✕";
      }
    }
  });
}

function loadQuestion() {
  const question = quizData[currentQuestion];

  document.getElementById("questionNumber").textContent = `Question ${
    currentQuestion + 1
  }/10:`;
  document.getElementById("questionText").textContent = question.question;

  const answeredCount = answered.filter((a) => a).length;
  const progressPercent = (answeredCount / quizData.length) * 100;
  document.getElementById("progressFill").style.width = progressPercent + "%";
  document.getElementById("progressText").textContent =
    Math.round(progressPercent) + "%";

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const optionDiv = document.createElement("div");
    optionDiv.className = "option";
    optionDiv.textContent = option;

    if (answered[currentQuestion]) {
      optionDiv.classList.add("disabled");
      if (index === question.correct) {
        optionDiv.classList.add("correct");
      } else if (index === answers[currentQuestion]) {
        optionDiv.classList.add("incorrect");
      }
    } else {
      if (answers[currentQuestion] === index) {
        optionDiv.classList.add("selected");
      }
      optionDiv.onclick = () => selectOption(index);
    }

    optionsContainer.appendChild(optionDiv);
  });

  selectedAnswer = answers[currentQuestion];
  updateButtons();
  updateQuestionList();
  updateScore();
}

function selectOption(index) {
  if (answered[currentQuestion]) return;

  const options = document.querySelectorAll(".option");
  options.forEach((opt) => opt.classList.remove("selected"));
  options[index].classList.add("selected");
  selectedAnswer = index;
  answers[currentQuestion] = index;
  updateButtons();
}

function updateButtons() {
  const prevBtn = document.getElementById("prevBtn");
  const submitBtn = document.getElementById("submitBtn");

  prevBtn.disabled = currentQuestion === 0;
  prevBtn.style.display = currentQuestion === 0 ? "none" : "block";

  if (answered[currentQuestion]) {
    submitBtn.textContent =
      currentQuestion === quizData.length - 1 ? "See Results" : "Next";
    submitBtn.disabled = false;
  } else {
    submitBtn.textContent = "Submit";
    submitBtn.disabled = selectedAnswer === null;
  }
}

function handleSubmit() {
  if (!answered[currentQuestion] && selectedAnswer !== null) {
    submitAnswer();
  } else if (answered[currentQuestion]) {
    nextQuestion();
  }
}

function submitAnswer() {
  answered[currentQuestion] = true;
  const question = quizData[currentQuestion];

  if (selectedAnswer === question.correct) {
    score++;
  }

  loadQuestion();
  updateScore();
}

function nextQuestion() {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    selectedAnswer = null;
    loadQuestion();
  } else {
    showResults();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    selectedAnswer = null;
    loadQuestion();
  }
}

function goToQuestion(index) {
  currentQuestion = index;
  selectedAnswer = null;
  loadQuestion();
}

function updateScore() {
  const percentage = Math.round((score / quizData.length) * 100);
  document.getElementById("scorePercentage").textContent = percentage + "%";
  document.getElementById("scoreCount").textContent = score;
}

function showResults() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  const percentage = Math.round((score / quizData.length) * 100);
  document.getElementById(
    "resultScore"
  ).textContent = `${score} / ${quizData.length}`;

  let icon, message;
  if (percentage >= 80) {
    icon = "🎉";
    message =
      "Outstanding! You have excellent front-end development knowledge!";
  } else if (percentage >= 60) {
    icon = "👍";
    message = "Good job! You have a solid understanding of front-end basics!";
  } else if (percentage >= 40) {
    icon = "📚";
    message = "Keep learning! Practice more to improve your skills!";
  } else {
    icon = "💪";
    message = "Don't give up! Review the fundamentals and try again!";
  }

  document.getElementById("resultIcon").textContent = icon;
  document.getElementById("resultMessage").textContent = message;

  document.getElementById("progressFill").style.width = "100%";
  document.getElementById("progressText").textContent = "100%";
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;
  answers = new Array(quizData.length).fill(null);
  answered = new Array(quizData.length).fill(false);

  document.getElementById("result").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  initQuestionList();
  loadQuestion();
}

initQuestionList();
loadQuestion();
