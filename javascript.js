



function playGame(){
    let computerScore = 0;
    let humanScore = 0;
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
            console.log("You win this round!")
            humanScore++;
        }else{
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`)
            computerScore++;
        }
    }   

    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        playround(humanSelection, computerSelection);
        console.log(`You: ${humanScore}\nComputer: ${computerScore}`)
    }
    
    if (humanScore === computerScore){
        console.log("It's a tie.")
        return;
    } 

    let message = (humanScore > computerScore) ? "Congratulations. You won!!" :
    "You Lost. Better luck next time."
    console.log(message);
    return;
    

}

playGame()