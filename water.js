// SCROLL ANIMATION

const fadeItems = document.querySelectorAll(
    ".journey-box, .cosmic-text, .science-text, .discovery-text, .fact"
);

// HIDE THE ITEMS ONLY AFTER THE SCRIPT LOADS

fadeItems.forEach(item => {

    item.classList.add("fade");

});


// SHOW THE ITEMS WHEN THEY ENTER THE SCREEN

function showOnScroll() {

    fadeItems.forEach(item => {

        const position = item.getBoundingClientRect().top;

        if (position < window.innerHeight - 60) {

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", showOnScroll);

window.addEventListener("load", showOnScroll);

showOnScroll();


// QUIZ QUESTIONS

const questions = [

    {
        question: "What is the chemical formula of water?",
        choices: ["CO2", "H2O", "O2", "NaCl"],
        answer: "H2O"
    },

    {
        question: "How many hydrogen atoms are in one water molecule?",
        choices: ["One", "Two", "Three", "Four"],
        answer: "Two"
    },

    {
        question: "What is the boiling point of water at standard atmospheric pressure?",
        choices: ["50°C", "75°C", "100°C", "150°C"],
        answer: "100°C"
    },

    {
        question: "What is the solid form of water?",
        choices: ["Steam", "Vapor", "Ice", "Mist"],
        answer: "Ice"
    },

    {
        question: "What does the title 'The Water Older Than Earth' refer to?",
        choices: [
            "All Earth's oceans existed before the planet",
            "Some water molecules may have originated before the Sun and Earth formed",
            "Water was created by modern plants",
            "Earth produces all water from sunlight"
        ],
        answer: "Some water molecules may have originated before the Sun and Earth formed"
    }

];


// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let answered = false;
let finished = false;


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
    finished = false;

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


// NEXT QUESTION OR TRY AGAIN

nextBtn.addEventListener("click", function() {

    // AFTER THE QUIZ, THIS BUTTON BECOMES "TRY AGAIN"

    if (finished) {

        currentQuestion = 0;
        score = 0;

        showQuestion();

        return;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// FINAL RESULT

function showResult() {

    finished = true;

    questionNumber.textContent = "QUIZ COMPLETED";

    questionText.textContent = "You have completed the Water Trivia Quiz!";

    choicesContainer.innerHTML = "";

    result.textContent =
        "Your final score is " + score + " out of " + questions.length + ".";

    result.style.color = "#3d775d";

    nextBtn.textContent = "Try Again";

    nextBtn.disabled = false;

}


// START QUIZ

showQuestion();