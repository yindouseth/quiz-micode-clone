import './style.css'
import { Questions } from './questions';

const app = document.querySelector("#app");
const startButton = document.querySelector("#start");
const TIMEOUT = 4000;

// const colors = ["red", "blue", "yellow"];

//const firstChild = app.firstElementChild;

//console.log(firstChild)

/*let i = 0;
setInterval(() => {
  app.style.background = colors[i];
  i++;
  if (i > colors.length - 1) {
    i = 0;
  }
}, 1000); */

/*console.log({
  parent: app.parentElement,
  prevSiter: app.previousElementSibling,
  nextSiter: app.nextElementSibling,
  firstChild: app.firstElementChild,
  lastChild: app.lastElementChild,
  Children: app.children
})*/

// déconseillé!!
/*document.getElementById
document.getElementsByClassName
document.getElementsByTagName*/

// conseillé!! 
/*document.querySelector*/

//déconseullé
/*
app.innerHTML = "<div>Salut</div>"

//conseillé 
const div = document.createElement("div")
const title = document.createElement("h1");
app.appendChild(div);
title.innerText = "SETH"
title.className = "big_title";  // ou encore, tite.classList.add("big_title", "d'autres class...")
title.id = "super-title";
title.style.background = "blue";
div.appendChild(title);
const input = document.createElement("input");
div.appendChild(input);
*/
/*setInterval(() => {
  input.value += "M"
}, 1000)*/
/*
const startButton = document.querySelector("#start");
let i = 0;

startButton.addEventListener("click", () => {
  const question = 
    document.querySelector("#question") ?? document.createElement("p")
  question.id = "question"
  question.innerText = Questions[i].question;
  app.insertBefore(question, startButton);

  i++;
  if (i > Questions.length - 1) {
    question.remove();
    i = 0;
  }
});
*/

//event -- preventDefault
startButton.addEventListener("click", startQuiz)

// app.addEventListener("click", (e) => {
//   console.log("App");
// })


function startQuiz(event) {
  event.stopPropagation();  //arrête la propagation du click vers les parents
  let currentQuestion = 0;
  let score = 0;

  displayQuestion(currentQuestion)

  function clean() {
    while (app.firstElementChild) {
      console.log(app.firstElementChild); //optionnel juste pour voir les elements supprimés
      app.firstElementChild.remove();
    }

    const progress = getProgressBar(Questions.length, currentQuestion)
    app.appendChild(progress);
  }


  function displayQuestion(index) {
    clean();
    const question = Questions[index];

    if (!question) {
      // finish quiz
      displayFinishMessage()
    }

    const title = getTitleElement(question.question);
    app.appendChild(title);
    const answersDiv = createAnswers(question.answers);
    app.appendChild(answersDiv);

    const submitButton = getSubmitButton();
    app.appendChild(submitButton);

    submitButton.addEventListener("click", submit);
  }

  function displayFinishMessage() {
    const h1 = document.createElement("h1");
    h1.innerText = "Bravo !! Tu as terminé le quiz";
    const p = document.createElement("p");
    p.innerText = `Tu as eu ${score} sur ${Questions.length} point !! `
    app.appendChild(h1)
    app.appendChild(p)
  }

  function submit() {
    const selectedAnswer = app.querySelector('input[name="answer"]:checked');

    disableAllAnswer();

    const value = selectedAnswer.value;

    const question = Questions[currentQuestion];

    const isCorrect = question.correct === value;
    if (isCorrect) {
      score++;
    }

    showFeedback(isCorrect, question.correct, value)
    displayNextQuestionButton(() => {
      currentQuestion++;
      displayQuestion(currentQuestion);
    });

    const feedback = getFeedbackMessage(isCorrect, question.correct);
    app.appendChild(feedback);
    
  }


  function createAnswers(answers) {
    const answersDiv = document.createElement("div")

    answersDiv.classList.add("answers")

    for(const answer of answers) {
      const label = getAnswerElement(answer);
      answersDiv.appendChild(label);
    }
    return answersDiv;
  }
}

function getTitleElement(text) {
  const title = document.createElement("h3");
  title.innerText = text;
  return title;
}

function formatId(text) {
  return text.replaceAll(" ", "-").replaceAll('"', "'").toLowerCase();
}

function getAnswerElement(text) {
  const label = document.createElement("label");
  label.innerText = text;
  const input = document.createElement("input");
  const id = formatId(text);
  input.id = id;
  label.htmlFor = id;
  input.setAttribute("type", "radio");
  input.setAttribute("name", "answer");
  input.setAttribute("value", text);
  label.appendChild(input);
  return label;
}

function getSubmitButton() {
  const submitButton = document.createElement("button");
  submitButton.innerText = "Submit";
  return submitButton;
}

function showFeedback(isCorrect, correct, answer) {
  const correctAnswerId = formatId(correct);
  const correctElement = document.querySelector(
    `label[for="${correctAnswerId}"]`
  )

  const selectedAnswerId = formatId(answer);
  const selectedElement = document.querySelector(
    `label[for="${selectedAnswerId}"]`
  )

  if (isCorrect) {
    selectedElement.classList.add("correct");
  } else {
    selectedElement.classList.add("incorrect");
    correctElement.classList.add("correct");
  }

  //ou encore:
  // correctElement.classList.add("correct");
  //seclectedElement.classList.add(isCorrect ? "correct" : "incorrect");

} 

function getFeedbackMessage (isCorrect, correct) {
  const paragraph = document.createElement("p");
  paragraph.innerText = isCorrect
    ? "Bravo !! tu as choisi la bonne réponse"
    : `Désolé... mais la bonne réponse était ${correct}`
   
  return paragraph;
}

function getProgressBar(max, value) {
  const progress = document.createElement("progress");
  progress.setAttribute("max", max);
  progress.setAttribute("value", value);
  return progress;
}

function displayNextQuestionButton(callback) {
  let remainingTimeout = TIMEOUT;

  app.querySelector("button").remove();

  const getButtonText = () => `Next (${remainingTimeout / 1000}s)`;
    
  const nextButton = document.createElement("button");
  nextButton.innerText = getButtonText();
  app.appendChild(nextButton);

  const interval = setInterval(() => {
    remainingTimeout -= 1000;
    nextButton.innerText = getButtonText();
  }, 1000);

  const timeout = setTimeout(() => {
    handleNextQuestion();
  }, TIMEOUT);

  const handleNextQuestion = () => {
    clearInterval(interval);
    clearInterval(timeout);
    callback();
  }

  nextButton.addEventListener("click", () => {
    handleNextQuestion();
  })
}

function disableAllAnswer() {
  const radioInputs = document.querySelectorAll('input[type="radio"]');

  for (const radio of radioInputs) {
    radio.disabled = true;
  }
}