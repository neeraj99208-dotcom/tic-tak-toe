let boxes=document.querySelectorAll(".box");
let turnO=true;
let mess=document.querySelector("p");
let resetBtn=document.querySelector(".reset");
let pattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
//for rest
resetBtn.addEventListener("click", () => {
    boxes.forEach(box => {
      box.textContent = "";  // clears all box contents
      box.disabled = false;  // makes them clickable again (if disabled)
      
    });
    mess.innerText = "";            // Clear the winner message
    turnO = true; 
  });
boxes.forEach((box)=>{
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText="O";
            turnO=false;//after O then O will not display 
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true//use so that when we click again on box then it will not change the value
        checkWinner();
    })
    }
)
let checkWinner = () => {
    for (let win_pattern of pattern) {
        let pos1 = boxes[win_pattern[0]].innerText;
        let pos2 = boxes[win_pattern[1]].innerText;
        let pos3 = boxes[win_pattern[2]].innerText;

        if (pos1 !== "" && pos1 !== "" && pos2 !== "") {
            if(pos1===pos2 && pos2===pos3){
                mess.innerText=`winner is ${pos1}`;
                boxes.disabled=true;
            }
            
        }
        
    }
};
