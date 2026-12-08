
/* NAVIGATION MENU */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


/* CLOSE MENU AFTER CLICKING */

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


/* QUIZ QUESTIONS */

const questions = [

    {
        question: "What is the scientific name of onion?",
        choices: ["Allium cepa", "Zea mays", "Oryza sativa", "Solanum tuberosum"],
        answer: "Allium cepa"
    },

    {
        question: "Which plant family does onion belong to?",
        choices: ["Rosaceae", "Amaryllidaceae", "Fabaceae", "Poaceae"],
        answer: "Amaryllidaceae"
    },

    {
        question: "What is the outermost layer of an onion cell?",
        choices: ["Nucleus", "Cytoplasm", "Cell wall", "Vacuole"],
        answer: "Cell wall"
    },

    {
        question: "What is the function of the nucleus?",
        choices: [
            "Stores water",
            "Controls cell activities",
            "Protects the cell wall",
            "Produces sunlight"
        ],
        answer: "Controls cell activities"
    },

    {
        question: "What is the thin outer layer of a plant organ called?",
        choices: ["Epidermis", "Mantle", "Chloroplast", "Root hair"],
        answer: "Epidermis"
    }

];


/* QUIZ VARIABLES */

let currentQuestion = 0;
let score = 0;
let answered = false;


/* HTML ELEMENTS */

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const choicesContainer = document.getElementById("choices");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");


/* DISPLAY QUESTION */

function showQuestion() {

    answered = false;

    let current = questions[currentQuestion];

    questionNumber.textContent =
        "QUESTION " + (currentQuestion + 1) + " OF " + questions.length;

    questionText.textContent = current.question;

    scoreText.textContent = "SCORE: " + score;

    result.textContent = "";

    choicesContainer.innerHTML = "";

    nextBtn.disabled = true;

    nextBtn.textContent = "Next Question";

    current.choices.forEach(choice => {

        const button = document.createElement("button");

        button.className = "choice-btn";

        button.textContent = choice;

        button.addEventListener("click", function() {

            checkAnswer(choice, button);

        });

        choicesContainer.appendChild(button);

    });

}


/* CHECK ANSWER */

function checkAnswer(selectedAnswer, selectedButton) {

    if (answered) {
        return;
    }

    answered = true;

    let correctAnswer = questions[currentQuestion].answer;

    const allChoices = document.querySelectorAll(".choice-btn");

    if (selectedAnswer === correctAnswer) {

        result.textContent = "Correct! Well done!";

        result.style.color = "green";

        score++;

    } else {

        result.textContent =
            "Incorrect! The correct answer is " + correctAnswer + ".";

        result.style.color = "red";

    }

    allChoices.forEach(button => {

        button.disabled = true;

        if (button.textContent === correctAnswer) {

            button.classList.add("correct");

        }

    });

    if (selectedAnswer !== correctAnswer) {

        selectedButton.classList.add("wrong");

    }

    scoreText.textContent = "SCORE: " + score;

    nextBtn.disabled = false;

}


/* NEXT QUESTION */

nextBtn.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


/* SHOW FINAL RESULT */

function showResult() {

    questionNumber.textContent = "QUIZ COMPLETED";

    questionText.textContent = "You have completed the Onion Biology Quiz!";

    choicesContainer.innerHTML = "";

    result.textContent =
        "Your final score is " + score + " out of " + questions.length + ".";

    result.style.color = "#714783";

    nextBtn.textContent = "Try Again";

    nextBtn.disabled = false;

    nextBtn.onclick = function() {

        currentQuestion = 0;
        score = 0;

        nextBtn.onclick = null;

        showQuestion();

    };

}


/* START QUIZ */

showQuestion();
