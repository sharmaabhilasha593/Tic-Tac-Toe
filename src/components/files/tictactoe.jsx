import {useState} from "react"
import "./tictactoe.css"
import circle from "../assets/oimage1.png"
import cross from "../assets/letter-x.svg"
let data=["", "", "", "", "", "", "", "", ""]
const Tictactoe = () => {
  let [count,setcount]=useState(0);
  let [lock,setlock]=useState(false);
  const toggle=(e,num)=>{
    if(lock){
        return 0;
    }
    if(count%2==0){
        e.target.innerHTML=`<img  class="icon" src="${cross}" />`
        data[num-1]='x';

        setcount(++count);
    }
    else{
        e.target.innerHTML=`<img class="icon" src='${circle}' />`
        data[num-1]='o';
        setcount(++count);

    }
    let winner=checkWin();
    if(winner!=null){
        setlock(true);
        let h=document.querySelector(".result");
        h.innerHTML=`<span class="win" >${winner.toUpperCase()} wins ✨🎊🎉</span>`
    }
  }
  
 function checkWin() {
  let patterns = [
    [0,1,2], [3,4,5], [6,7,8],  // rows
    [0,3,6], [1,4,7], [2,5,8],  // cols
    [0,4,8], [2,4,6]            // diagonals
  ];

  for (let pattern of patterns) {
    let [a,b,c] = pattern;
    if (data[a] !== "" && data[a] === data[b] && data[b] === data[c]) {
      return data[a];  
    }
  }
  
  return null;
}
const reset=()=>{
    data=["", "", "", "", "", "", "", "", ""]
    const boxes=document.querySelectorAll(".boxes")
    for(let i=0;i<boxes.length;i++){
        boxes[i].innerHTML="";
    }
    setlock(false);
    document.querySelector(".result").innerHTML="";
}
  return (
    <div className="container">
     
      <h1 className="title">Tic Tac Toe Game in <span>React</span></h1>
      <h2 className="result" ></h2>
      <div className="board">
        <div className="row1">
            <div className="boxes" onClick={(e)=>{toggle(e,1)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,2)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,3)}} ></div>
        </div>
        <div className="row2">
            <div className="boxes" onClick={(e)=>{toggle(e,4)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,5)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,6)}} ></div>
        </div>
        <div className="row3">
            <div className="boxes" onClick={(e)=>{toggle(e,7)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,8)}} ></div>
            <div className="boxes" onClick={(e)=>{toggle(e,9)}} ></div>
        </div>
      </div>
      <button className="reset" onClick={reset}>Reset</button>
      <div className="footer" >Made by Abhilasha Sharma</div>
    </div>
  )
}

export default Tictactoe
