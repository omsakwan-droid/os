let userscore=0;
let compscore=0;

const choices= document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");

const gencompchoice=()=>{
    const options=["rock","paper","scissor"];
    const randomidx= Math.floor(Math.random()*3);
    return options[randomidx];
}

const drawgame=()=>{
    console.log("game was draw");
    msg.innerText="Game Draw";
    msg.style.backgroundColor="gray";
}

const showwinner=(userwin,choiceid,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        console.log("you win");
        msg.innerText=`you won ! ${choiceid} beats ${compchoice}`;
        msg.style.backgroundColor="green";

    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        console.log("you lost");
    msg.innerText=`you lose ! ${compchoice} beats ${choiceid}` ;
         msg.style.backgroundColor="red";
    }
}



const playgame=(choiceid)=>{
    console.log("userid: ",choiceid);
    const compchoice=gencompchoice();
     console.log("compchoice : ",compchoice);
     if(choiceid===compchoice){
        drawgame();
     }
     else{
        let userwin=true;
        if(choiceid==="rock"){
            userwin=compchoice==="paper" ? false : true;
        }
        else if(choiceid==="paper"){
            userwin=compchoice==="scissor" ? false : true;
        }
        else if (choiceid==="scissor"){
            userwin=compchoice==="rock" ?false : true;
        }
        showwinner(userwin,choiceid,compchoice);
     }

}

choices.forEach((choice) => {
    choice.addEventListener( "click",() => {
        const choiceid=choice.getAttribute("id");
       playgame(choiceid);
    });

    
    
});
