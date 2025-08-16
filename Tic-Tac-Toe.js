let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-game-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; // playerX , playerO

const winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const resetgame = () =>{
    turn0=true;
    enabledbox();
    msgContainer.classList.add("hide");

    
};


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }

        // prevent clicking again
        box.style.pointerEvents = "none";  

        checkwinner();
    });
});

const disabledbox = () => {
    for (let box of boxes) {
        box.style.pointerEvents = "none";  // disable clicks
    }
};

const enabledbox = () => {
    for (let box of boxes) {
        box.style.pointerEvents = "auto";  // re-enable clicks
        box.innerText = "";                 // clear board
    }
};



const showwinner = (winner) => {
    msg.innerText = `🎉 Congratulations, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledbox();
};

// check for winner
const checkwinner = () => {
    for (let pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner:", pos1val);
                showwinner(pos1val);
            }
        }
    }
};

newGamebtn.addEventListener("click", resetgame);
reset.addEventListener("click", resetgame);
