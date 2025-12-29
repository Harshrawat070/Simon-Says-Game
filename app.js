const boxes = document.querySelectorAll(".boxes");
const h2 = document.querySelector("h2");
const container = document.querySelector(".container");
const body = document.querySelector("body");
const maxScore = document.createElement("h2");
let max_score = 0;

h2.insertAdjacentElement("beforebegin",maxScore);
maxScore.innerText = `Max Score = ${max_score}`;

let level = 0;
let count = 1;

let streak = [];
let record = [];

function btnFlash(el){
    el.classList.add("flash");
    setTimeout(function(){
        el.classList.remove("flash");
    },300);
}

function btnAdd(){
    level++;
    h2.innerText = `Level ${level}`;
    let idx = Math.floor(Math.random()*4);
    streak.push(boxes[idx]);
    setTimeout(function(){
        btnFlash(streak.at(-1));
    },800);
}

function btnCompare(){
    for(let i = 0;i<record.length;i++){
        if(record[i] != streak[i]) return false;
    }
    return true;
}

function press(count){
    document.addEventListener("keydown",function(){
        if(count){
            count--;
            btnAdd();
        }
    })
}
press(count);

container.addEventListener("click",function(event){
    if(event.target.classList.contains("boxes")&&record.length<streak.length){
        record.push(event.target);
        btnFlash(record.at(-1));
        if(!btnCompare()){
            body.classList.add("red");
            setTimeout(function(){
                body.classList.remove("red");
            },200);
            h2.innerText = `Game Over! Your score is ${level}\nPress any key to restart`;
            max_score = Math.max(max_score,level);
            maxScore.innerText = `Max Score = ${max_score}`;
            level = 0;
            record = [];
            streak = [];
            press(1)
        }else if(record.length == streak.length){
            record = [];
            btnAdd();
        }
    }
})
