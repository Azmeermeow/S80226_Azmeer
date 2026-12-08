let gameStarted = false;   
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];        

function startGame() {
    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game started: " + new Date();
    gameStarted = true;
}

function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;
    let colour;

    // Decide the winner
    if (playerChoice === computerChoice) {
        result = "Draw";
        colour = "grey";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        result = "Win";
        colour = "green";
        wins++;
    } else {
        result = "Lose";
        colour = "red";
        losses++;
    }

    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    let message = document.getElementById("result");
    message.innerHTML = "Result: " + result;
    message.style.color = colour;

    updateScore();
    results.push(result);

    document.getElementById("history").innerHTML +=
        "<tr><td>" + results.length + "</td><td>" + playerChoice +
        "</td><td>" + computerChoice + "</td><td>" + result + "</td></tr>";
}

function updateScore() {
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;
}

function showSummary() {
    let summary = document.getElementById("summary");

    if (results.length === 0) {
        summary.innerHTML = "You have not played any rounds yet.";
        return;
    }

    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let percentage = Math.round((winCount / results.length) * 100);
    summary.innerHTML = "You played " + results.length +
        " rounds and won " + percentage + "%";
}

function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];
    updateScore();

    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}
