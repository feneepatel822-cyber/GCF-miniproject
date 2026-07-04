function playGame(userChoice){

    let choices = ["Rock","Paper","Scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomIndex];

    let result;

    if(userChoice == computerChoice){

        result = "Match Draw!";

    }

    else if(
        (userChoice == "Rock" && computerChoice == "Scissors") ||
        (userChoice == "Paper" && computerChoice == "Rock") ||
        (userChoice == "Scissors" && computerChoice == "Paper")
    ){

        result = "🎉 You Win!";

    }

    else{

        result = "😢 Computer Wins!";

    }

    document.getElementById("result").innerHTML =
    "Your Choice: " + userChoice +
    "<br>Computer Choice: " + computerChoice +
    "<br><br>" + result;

    console.log("User:", userChoice);
    console.log("Computer:", computerChoice);
    console.log(result);
}