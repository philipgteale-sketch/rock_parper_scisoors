function getUserChoice (userInput) {
    userInput = userInput.toLowerCase();

    if (userInput === "rock" || userInput === "paper" || userInput === "scissors") {
        return userInput
    } else {
        console.log("Error - please choose rock, paper or scissors.");
    }
};

function getComputerChoice () {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else if (randomNumber === 2) {
        return "scissors";
    }
};

function determineWinner (userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return "The game is a tie!";
    }
    
    if (userChoice === "rock") {
        if (computerChoice === "paper") {
     return "The computer has won!";
    } else {
        return "You have won!";
        }
    }

    if (userChoice === "paper") {
        if (computerChoice === "scissors") {
            return "The computer won!";
        } else {
            return "You have won!"
        }
    }

    if (userChoice === "scissors") {
        if (computerChoice === "rock") {
            return "The computer won!";
        } else {
            return "You have won!"
        }
    }
}

function playGame() {
    var userChoice = getUserChoice("rock");
    var computerChoice = getComputerChoice();

    console.log('User choice: ' + userChoice);
    console.log('Computer choice: ' + computerChoice);

    console.log(determineWinner(userChoice, computerChoice));
};

playGame();
