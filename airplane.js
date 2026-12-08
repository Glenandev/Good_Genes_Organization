// QUIZ QUESTIONS

const questions = [

    {
        question: "What are the four major forces of flight?",
        choices: [
            "Lift, weight, thrust, and drag",
            "Speed, power, wind, and pressure",
            "Gravity, heat, sound, and energy",
            "Motion, friction, force, and mass"
        ],
        answer: "Lift, weight, thrust, and drag"
    },

    {
        question: "Which force pulls an airplane downward?",
        choices: ["Lift", "Thrust", "Weight", "Drag"],
        answer: "Weight"
    },

    {
        question: "Which force moves an airplane forward?",
        choices: ["Drag", "Thrust", "Weight", "Lift"],
        answer: "Thrust"
    },

    {
        question: "What does drag do to an airplane?",
        choices: [
            "Pushes it upward",
            "Pulls it downward",
            "Moves it forward",
            "Opposes its movement"
        ],
        answer: "Opposes its movement"
    },

    {
        question: "How do airplane wings help produce lift?",
        choices: [
            "By creating pressure differences and changing airflow direction",
            "By removing gravity",
            "By stopping the movement of air",
            "By making the airplane heavier"
        ],
        answer: "By creating pressure differences and changing airflow direction"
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

    questionText.textContent = "You have completed the Airplane Trivia Quiz!";

    choicesContainer.innerHTML = "";

    result.textContent =
        "Your final score is " + score + " out of " + questions.length + ".";

    result.style.color = "#17344b";

    nextBtn.textContent = "Try Again";

    nextBtn.disabled = false;

}


// START QUIZ

showQuestion();