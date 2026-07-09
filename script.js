let boxes = document.querySelectorAll(".box");
let msg = document.querySelector("#winnerAnnounce");
let resetbtn = document.querySelector("#reset");
let positions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const checkWinner=()=>{
    for(let position of positions){
        let val1 = boxes[position[0]].innerText;
        let val2 = boxes[position[1]].innerText;
        let val3 = boxes[position[2]].innerText;

        if(val1 != "" && val2 != "" && val3 != ""){
            if(val1 === val2 && val2 === val3){
                showwinner(val1);
                return true;
            }
        }
    }
}

const showwinner = (winner) => {
    msg.innerText = `Congratulations winner is ${winner}`;
    msg.classList.remove("hide");
    disablebuttons();
};


const resetgame =()=>{
    turnO = true;
    count = 0;
    enablebuttons();
    msg.classList.add("hide");
}



const disablebuttons = () =>{
    boxes.forEach((box) =>{
        box.disabled = true;
    })
}

const enablebuttons = () =>{
    turnO = true;
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerText = "";
    })
}

const gamedraw =()=>{
    msg.innerText = `Game Draw!`
    msg.classList.remove("hide");
    disablebuttons();
}



let turnO = true;
let count = 0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO === true){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;
        let winner = checkWinner();

        if(count === 9 && !winner){
            gamedraw();
        }
    })
})

resetbtn.addEventListener("click",resetgame);

