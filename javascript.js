
    let computerScore = 0;
    let humanScore = 0;    
    const cards = document.querySelector(".cards");
    
    const player = document.createElement("p");
    const computer = document.createElement("p")
    player.textContent = humanScore;
    computer.textContent = computerScore;

    document.querySelector(".Player").appendChild(player);
    document.querySelector(".Computer").appendChild(computer);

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
    function getHumanChoice(e){   
        let choice;    
        const target = e.target.closest('.cards > div')

        switch(target.className){
            case "card rock":
                choice = "rock";
            break;
            case "card paper":
                choice = "paper";
            break;
            case "card scissors":
                choice = "scissors";
        }
        return choice;
    }
    function playround(humanChoice, computerChoice){
        let win;
        if(humanChoice === computerChoice){
            alert("It's tie in this round");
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
            alert("You win this round!")
            humanScore++;
        }else{
            alert(`You lose! ${computerChoice} beats ${humanChoice}.`)
            computerScore++;
        }
    }   



// play the game for 5 rounds



    
    function playgame(e){
        let computerSelection = getComputerChoice()
        let humanSelection = getHumanChoice(e);
        playround(humanSelection, computerSelection);        
        player.textContent = humanScore;
        computer.textContent = computerScore;
        if(humanScore >= 5 || computerScore >= 5){
            let message = (humanScore > computerScore) ? "Congratulations. You won!!" :
            "You Lost. Better luck next time."
            alert(message);
            humanScore = 0;
            computerScore = 0;
        }

         
    }

    cards.addEventListener('click', playgame);
    

    



  



    







