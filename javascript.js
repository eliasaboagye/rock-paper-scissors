function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3)

switch(choice){
    case 0:
        return "rock"
    case 1:
        return "paper"
    case 2:
        return "scissors"
}

}
function getHumanChoice(){
    let choice = prompt("rock, paper or scissors?")
    return choice.toLowerCase();
}
let computerScore = 0;
let humanScore = 0;

function playround(humanChoice, computerChoice){
    let win;
    if(humanChoice === computerChoice){
        console.log("It's tie in this round");
        return;
    }
    else if(humanChoice === "rock"){
        win = (computerChoice === "scissors") ? true : false
    }else if(humanChoice === "paper"){
        win = (computerChoice === "rock") ? true : false
    }else if(humanChoice === "scissors") {
        win = (computerChoice === "paper") ? true : false
    }
  
    if (win){
        console.log("You win!!!")
        humanScore++;
    }else{
        console.log(`You lose! ${computerChoice} beats ${humanChoice}.`)
        computerScore++;
    }
}

playround(getHumanChoice(), getComputerChoice());