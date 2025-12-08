
    let computerScore = 0;
    let humanScore = 0;    
    const cards = document.querySelector(".cards");
    const roundText = document.querySelector(".rndText");
    const roundCard = document.querySelector(".round");
    const roundOk = document.querySelector("#rndOk");
    const finalOutcome = document.querySelector(".outcome");
    const outcomeText = document.querySelector(".outcomeText");
    const playAgain = document.querySelector("#playAgain"); 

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
                return "👊"
            case 1:
                return "🖐️"
            case 2:
                return "✌️"
        }
    }
    function getHumanChoice(e){   
        let choice;    
        const target = e.target.closest('.cards > div')

        switch(target.className){
            case "card rock":
                choice = "👊";
            break;
            case "card paper":
                choice = "🖐️";
            break;
            case "card scissors":
                choice = "✌️";
        }
        return choice;
    }
    function playround(humanChoice, computerChoice){
        let win;
        if(humanChoice === computerChoice){
            roundText.textContent = "It's tie in this round";

            cards.setAttribute("style", "display: none");
            roundCard.setAttribute("style", "display: flex");
            return;
        }
        else if(humanChoice === "👊"){
            win = (computerChoice === "✌️") ? true : false
        }else if(humanChoice === "🖐️"){
            win = (computerChoice === "👊") ? true : false
        }else if(humanChoice === "✌️") {
            win = (computerChoice === "🖐️") ? true : false
        }
    
        if (win){
            roundText.textContent = `You won this round! ${humanChoice} beats ${computerChoice}.`;
            humanScore++;
        }else{
            roundText.textContent = `You lost this round! ${computerChoice} beats ${humanChoice}.`;
            computerScore++;
        }
        //display player's round win status
        cards.setAttribute("style", "display: none");
        roundCard.setAttribute("style", "display: flex");
    }   


    
    function playgame(e){
        let computerSelection = getComputerChoice()
        let humanSelection = getHumanChoice(e);
        playround(humanSelection, computerSelection);

        player.textContent = humanScore;
        computer.textContent = computerScore;            

    }

    cards.addEventListener('click', playgame);

    //move to next round on clicking ok
    roundOk.addEventListener('click', () =>{            
        roundCard.setAttribute("style", "display: none");
    
        if(humanScore >= 5 || computerScore >= 5){
            outcomeText.textContent  = (humanScore > computerScore) ? "Congratulations. You won!!🎉" :
            "You Lost. Better luck next time.😥" 
            
            //final results display and player's win status
            finalOutcome.setAttribute("style", "display: flex");
            
            humanScore = 0;
            computerScore = 0;
        }else{

            cards.setAttribute("style", "display: flex");
        }
    })
    

    //restarts game
    playAgain.addEventListener('click', () =>{
        finalOutcome.setAttribute("style", "display: none");
        cards.setAttribute("style", "display: flex");
        player.textContent = 0;
        computer.textContent = 0;
    });

  



    







