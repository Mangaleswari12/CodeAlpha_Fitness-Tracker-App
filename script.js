let flashcards = [
{
    question:"What is HTML?",
    answer:"Hyper Text Markup Language"
},
{
    question:"What is CSS?",
    answer:"Cascading Style Sheets"
},
{
    question:"What is JavaScript?",
    answer:"Programming Language"
}
];

let current = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");

function showCard(){
    question.innerText = flashcards[current].question;
    answer.innerText = "";
}

showCard();

document.getElementById("showBtn").onclick = function(){
    answer.innerText = flashcards[current].answer;
};

document.getElementById("nextBtn").onclick = function(){
    current++;

    if(current >= flashcards.length){
        current = 0;
    }

    showCard();
};

document.getElementById("prevBtn").onclick = function(){
    current--;

    if(current < 0){
        current = flashcards.length - 1;
    }

    showCard();
};

document.getElementById("addBtn").onclick = function(){

    let q = document.getElementById("newQuestion").value;
    let a = document.getElementById("newAnswer").value;

    if(q !== "" && a !== ""){

        flashcards.push({
            question:q,
            answer:a
        });

        document.getElementById("newQuestion").value = "";
        document.getElementById("newAnswer").value = "";

        alert("Flashcard Added");
    }
document.getElementById("deleteBtn").onclick = function(){

    flashcards.splice(current,1);

    if(current >= flashcards.length){
        current = 0;
    }

    showCard();
};
};