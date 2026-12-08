
// NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


// CLOSE MENU AFTER CLICKING A LINK

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


// QUIZ QUESTIONS

const questions = [

    {
        question: "What is the third planet from the Sun?",
        choices: ["Mars", "Earth", "Venus", "Jupiter"],
        answer: "Earth"
    },

    {
        question: "Approximately how much of Earth's surface is covered by water?",
        choices: ["40%", "50%", "71%", "90%"],
        answer: "71%"
    },

    {
        question: "How many natural moons does Earth have?",
        choices: ["One", "Two", "Three", "Four"],
        answer: "One"
    },

    {
        question: "What is the largest component of Earth's atmosphere?",
        choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Nitrogen"
    },

    {
        question: "How many main layers does Earth have?",
        choices: ["Two", "Three", "Four", "Five"],
        answer: "Four"
    }

];


// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let answered = false;


// GET HTML ELEMENTS

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const choicesContainer = document.getElementById("choices");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");


// DISPLAY QUESTION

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


// CHECK ANSWER

function checkAnswer(selectedAnswer, selectedButton) {

    if (answered) {
        return;
    }

    answered = true;

    let correctAnswer = questions[currentQuestion].answer;

    const allChoices = document.querySelectorAll(".choice-btn");

    if (selectedAnswer === correctAnswer) {

        result.textContent = "Correct! Great job!";

        result.style.color = "green";

        score++;

    } else {

        result.textContent =
            "Incorrect! The correct answer is " + correctAnswer + ".";

        result.style.color = "red";

    }

    // SHOW THE CORRECT ANSWER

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


// NEXT QUESTION

nextBtn.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// FINAL RESULT

function showResult() {

    questionNumber.textContent = "QUIZ COMPLETED";

    questionText.textContent = "You have completed the Earth Trivia Quiz!";

    choicesContainer.innerHTML = "";

    result.textContent =
        "Your final score is " + score + " out of " + questions.length + ".";

    result.style.color = "#1769aa";

    nextBtn.textContent = "Try Again";

    nextBtn.disabled = false;

    nextBtn.onclick = function() {

        currentQuestion = 0;
        score = 0;

        nextBtn.onclick = null;

        showQuestion();

    };

}


// START QUIZ

showQuestion();
