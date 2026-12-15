
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀ Light Mode";
    }
});

// Cyber Safety Quiz

const questions = [
    {
        question: "What should you do with a suspicious email link?",
        options: [
            "A. Click it immediately",
            "B. Verify the sender and link first",
            "C. Share it with everyone"
        ],
        answer: 1
    },
    {
        question: "Which password is safer?",
        options: [
            "A. 123456",
            "B. password",
            "C. A long unique password"
        ],
        answer: 2
    },
    {
        question: "What does two-factor authentication do?",
        options: [
            "A. Adds another verification step",
            "B. Removes your password",
            "C. Makes your account public"
        ],
        answer: 0
    },
    {
        question: "Why should software be updated?",
        options: [
            "A. To delete your files",
            "B. To fix bugs and security weaknesses",
            "C. To share your passwords"
        ],
        answer: 1
    },
    {
        question: "What should you avoid sharing online?",
        options: [
            "A. Public news",
            "B. General information",
            "C. Passwords and private information"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.querySelector(".quiz-options");
const quizMessage = document.getElementById("quizMessage");
const nextButton = document.getElementById("nextButton");
const quizScore = document.getElementById("quizScore");

function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    quizMessage.textContent = "Choose an answer to continue.";
    nextButton.disabled = true;

    optionsElement.innerHTML = "";

    question.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "quiz-option";
        button.dataset.answer = index;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {
    if (answered) {
        return;
    }

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
        quizMessage.textContent = "Correct! Great job.";
    } else {
        quizMessage.textContent =
            "Incorrect. Review the options and learn the safe practice.";
    }

    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach(function (button) {
        button.disabled = true;

        if (Number(button.dataset.answer) === correctAnswer) {
            button.textContent += " ✓ Correct Answer";
        }
    });

    nextButton.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "See My Result";
    }
}

nextButton.addEventListener("click", function () {
    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        questionElement.textContent = "Quiz Completed!";
        optionsElement.innerHTML = "";

        quizMessage.textContent =
            "You completed the Cyber Safety Quiz.";

        quizScore.textContent =
            "Your Score: " + score + " / " + questions.length;

        nextButton.textContent = "Restart Quiz";
        nextButton.disabled = false;

        nextButton.onclick = function () {
            currentQuestion = 0;
            score = 0;
            nextButton.textContent = "Next Question →";
            nextButton.onclick = null;
            loadQuestion();
        };
    }
});

// Contact Section

const contactButton = document.getElementById("contactButton");
const contactMessage = document.getElementById("contactMessage");

contactButton.addEventListener("click", function () {
    contactMessage.textContent =
        "Stay alert, protect your data and think before you click!";
});

loadQuestion();
