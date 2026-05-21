let startBtn = document.querySelector("#button");
let quizDiv = document.querySelector("#quizDiv");
let questions = document.querySelector("#question");
let optionPanel = document.querySelector("#optionsDiv");
let nextBtn = document.querySelector("#nextBtn");
let result = document.querySelector("#result");

let currentIndex = 0;
let quesCreate = [
    {
        questions: "What is DOM in JavaScript?",
        options: ["Document Object Model", "Document Object Method", "Document Object Memory", "Data Object Memory"],
        answer: "Document Object Model",
    },
    {
        questions: "Full form of CSS?",
        options: ["Cascading Style System", "Cascading Sheet System", "Cascading Style Sheet", "Cascading Sheet Style"],
        answer: "Cascading Style Sheet",
    },
    {
        questions: "What is DOM in JavaScript?",
        options: ["Document Object Model", "Document Object Method", "Document Object Memory", "Data Object Memory"],
        answer: "Document Object Model",
    },
    {
        questions: "What is DOM in JavaScript?",
        options: ["Document Object Model", "Document Object Method", "Document Object Memory", "Data Object Memory"],
        answer: "Document Object Model",
    },
]
function showQuestions(index){
    questions.textContent = quesCreate[index].questions;

    let options = document.querySelectorAll(".option");
    options.forEach(function(option, i){
        option.textContent = quesCreate[index].options[i];
    })
}

startBtn.addEventListener("click", function(){
    startBtn.style.display = "none";
    quizDiv.style.display = "list-item";
    showQuestions(currentIndex);
})

optionPanel.addEventListener("click", function(dets){
    if(dets.target.classList.contains("option")){
        let allOptions = document.querySelectorAll(".option");
        allOptions.forEach(function(option){
            option.style.pointerEvents = "none";
            
        })
        let selectedOption = dets.target.textContent;
        let correct = quesCreate[currentIndex].answer;
        if(selectedOption === correct){
            dets.target.style.backgroundColor = "green";
        }
        else{
            dets.target.style.backgroundColor = "red";
        }
    }
})

nextBtn.addEventListener("click", function(){
    currentIndex++;
    if(currentIndex < quesCreate.length){
        showQuestions(currentIndex);
        let allOptions = document.querySelectorAll(".option");
        allOptions.forEach(function(option){
            option.style.backgroundColor = "";
            option.style.pointerEvents = "auto";
        })
    }
    else{
        questions.style.fontSize = "30px";
        result.style.display = "flex";
        result.style.justifyContent = "center";
        result.style.alignItems = "centre";
        quizDiv.style.display = "none";
        optionPanel.style.display = "none";
        nextBtn.style.display = "none";
    }
})