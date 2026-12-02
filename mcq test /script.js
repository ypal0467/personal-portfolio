const questions = [
    {
        question: "Which language is used to create the structure of a web page?",
        options: ["Python", "HTML", "C++", "Java"],
        answer: 1
    },
    {
        question: "Which language is used to style web pages?",
        options: ["CSS", "C", "Python", "SQL"],
        answer: 0
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Computer Personal Unit",
            "Central Processing Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 1
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Tree", "Queue", "Graph"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!--", "**"],
        answer: 0
    },
    {
        question: "Which of these is not a programming language?",
        options: ["Java", "Python", "HTML", "C++"],
        answer: 2
    },
    {
        question: "What is the full form of RAM?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Module",
            "Read And Memory"
        ],
        answer: 1
    },
    {
        question: "Which loop executes at least once in C?",
        options: ["for", "while", "do-while", "None"],
        answer: 2
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: 2
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const timerElement = document.getElementById("time");
const progressBar = document.getElementById("progress-bar");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = 15;
let timer = null;
let wrongAnswers = 0;

document.getElementById("total-questions").textContent =
    questions.length;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    wrongAnswers = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);

    selectedAnswer = null;
    timeLeft = 15;
    nextBtn.disabled = true;
    nextBtn.textContent = currentQuestion === questions.length - 1
        ? "Finish Test ✓"
        : "Next Question →";

    const questionData = questions[currentQuestion];

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = questionData.question;
    timerElement.textContent = timeLeft;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    questionData.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsElement.appendChild(button);
    });

    startTimer();
}

function selectAnswer(index, button) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((option, optionIndex) => {
        option.disabled = true;

        if (optionIndex === correctAnswer) {
            option.classList.add("correct");
        }

        if (optionIndex === index && index !== correctAnswer) {
            option.classList.add("wrong");
        }
    });

    if (index === correctAnswer) {
        score++;
    } else {
        wrongAnswers++;
    }

    nextBtn.disabled = false;
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeUp();
        }
    }, 1000);
}

function handleTimeUp() {
    if (selectedAnswer !== null) return;

    wrongAnswers++;
    selectedAnswer = -1;

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((option, index) => {
        option.disabled = true;

        if (index === correctAnswer) {
            option.classList.add("correct");
        }
    });

    nextBtn.disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    document.getElementById("score").textContent =
        `${score}/${total}`;

    document.getElementById("correct").textContent = score;
    document.getElementById("wrong").textContent = wrongAnswers;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    let message = "Keep practicing. You can improve!";

    if (percentage === 100) {
        message = "Perfect score! Outstanding performance!";
    } else if (percentage >= 70) {
        message = "Excellent work! Keep it up!";
    } else if (percentage >= 40) {
        message = "Good effort! Practice more to improve.";
    }

    document.getElementById("result-message").textContent = message;
}

function restartQuiz() {
    clearInterval(timer);
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);