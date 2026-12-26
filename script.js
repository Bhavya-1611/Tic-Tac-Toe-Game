
let gamegrid = document.getElementById("game-grid");
let currentPlayer = "X";
let data = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

let statusText = document.querySelector(".status h2");
let reset = document.getElementById("reset-btn");

let xscorelment = document.getElementById("x-score");
let yscorelement = document.getElementById("y-score");
let drawelement = document.getElementById("draw");

let gameMode = "two-player";

// NEW: Game mode buttons
let twoPlayerBtn = document.getElementById("two-player");
let computerBtn = document.getElementById("comp");

// Scores
let xscore = 0;
let yscore = 0;
let draw = 0;

// Winning combinations
let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Check Winner
function CheckWinner() {

    for (let combinations of winningCombinations) {

        let a = combinations[0];
        let b = combinations[1];
        let c = combinations[2];

        if (
            data[a] !== "" &&
            data[a] === data[b] &&
            data[b] === data[c]
        ) {
            return combinations;
        }
    }

    return null;
}


// Create 9 cells
for (let i = 0; i < 9; i++) {

    let cell = document.createElement("button");

    cell.classList.add("cell");
    cell.id = `cell-${i}`;

    // CHANGED: Handle click through a separate function
    cell.addEventListener("click", () => {
        handleMove(i);
    });

    gamegrid.appendChild(cell);
}


// NEW: Make Move Function
function makeMove(index, player) {

    data[index] = player;

    let cell = document.getElementById(`cell-${index}`);

    cell.textContent = player;
    cell.classList.add(player.toLowerCase());

    // Check Winner
    let winningCombination = CheckWinner();

    if (winningCombination) {

        gameOver = true;

        // Highlight winning cells
        winningCombination.forEach(index => {

            document.getElementById(`cell-${index}`)
                .classList.add("winner");

        });

        statusText.textContent = "Game Over!";

        if (player === "X") {

            xscore++;
            xscorelment.textContent = xscore;

            document.getElementById("result-message")
                .textContent = "Player X Wins!";

        } else {

            yscore++;
            yscorelement.textContent = yscore;

            document.getElementById("result-message")
                .textContent =
                gameMode === "computer"
                    ? "Computer Wins!"
                    : "Player O Wins!";
        }

        return;
    }


    // Check Draw
    if (!data.includes("")) {

        gameOver = true;

        draw++;
        drawelement.textContent = draw;

        statusText.textContent = "Game Over!";

        document.getElementById("result-message")
            .textContent = "Match Draw!";

    }
}


// NEW: Switch Player
function switchPlayer() {

    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    if (gameMode === "computer" && currentPlayer === "O") {

        statusText.textContent = "Computer's Turn";

    } else {

        statusText.textContent = `Player ${currentPlayer}'s Turn`;

    }
}


// NEW: Handle Human Move
function handleMove(index) {

    if (data[index] !== "" || gameOver) {
        return;
    }

    // In computer mode, human can only play X
    if (gameMode === "computer" && currentPlayer !== "X") {
        return;
    }

    makeMove(index, currentPlayer);

    if (gameOver) {
        return;
    }

    switchPlayer();


    // Computer automatically plays O
    if (gameMode === "computer" && currentPlayer === "O") {

        statusText.textContent = "Computer's Turn";

        setTimeout(() => {

            computerMove();

        }, 500);

    }

}


// NEW: Computer Move
function computerMove() {

    if (
        gameOver ||
        gameMode !== "computer" ||
        currentPlayer !== "O"
    ) {
        return;
    }

    // Find all empty cells
    let emptyCells = data
        .map((value, index) => value === "" ? index : -1)
        .filter(index => index !== -1);

    if (emptyCells.length === 0) {
        return;
    }

    // Select a random empty cell
    let randomIndex = Math.floor(
        Math.random() * emptyCells.length
    );

    let chosenCell = emptyCells[randomIndex];

    // Computer places O
    makeMove(chosenCell, "O");

    // Switch back to human
    if (!gameOver) {
        switchPlayer();
    }

}


// NEW: Restart Game
function restartGame() {

    data = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameOver = false;

    document.querySelectorAll(".cell").forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x", "o", "winner");

        cell.disabled = false;

    });

    document.getElementById("result-message")
        .textContent = "";

    statusText.textContent = "Player X's Turn";

}


// Reset Scores
function resetScore() {

    xscore = 0;
    yscore = 0;
    draw = 0;

    xscorelment.textContent = xscore;
    yscorelement.textContent = yscore;
    drawelement.textContent = draw;

    restartGame();

}


// NEW: Set Game Mode
function setGameMode(mode) {

    gameMode = mode;

    twoPlayerBtn.classList.toggle(
        "active",
        mode === "two-player"
    );

    computerBtn.classList.toggle(
        "active",
        mode === "computer"
    );

    document.getElementById("head_para").textContent =
        mode === "computer"
            ? "Play against the computer!"
            : "Play with a friend!";

    restartGame();

}


// Game Mode Buttons
twoPlayerBtn.addEventListener("click", () => {

    setGameMode("two-player");

});

computerBtn.addEventListener("click", () => {

    setGameMode("computer");

});


// Restart Button
document.getElementById("restart-btn")
    .addEventListener("click", restartGame);


// Reset Button
reset.addEventListener("click", resetScore);


// Initial Setup
setGameMode("two-player");




// let gamegrid = document.getElementById("game-grid");
// let currentPlayer = "X";
// let data = ["","","","","","","","",""];
// let gameOver = false;
// let statusText = document.querySelector(".status h2");
// let reset = document.getElementById("reset-btn");

// let xscorelment = document.getElementById("x-score");
// let yscorelement = document.getElementById("y-score");
// let drawelement = document.getElementById("draw");
// let gameMode = "two-player";



//         let xscore = 0;
//         let yscore = 0;
//         let draw =0;
// let winningCombinations = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6]
// ];

// function CheckWinner(){
//     for(let combinations of winningCombinations){
//         let a = combinations[0];
//         let b = combinations[1];
//         let c = combinations[2];

//         if(data[a] !== "" && data[a]===data[b] && data[b] === data[c]){
//             // console.log(data[a] + "wins!");
//             // return data[a];
//             return combinations
//         }
//     }
//     return null;
// }



// for (let i = 0; i < 9; i++) {
    
//     let cell = document.createElement("button");


//     cell.classList.add("cell");
//     cell.id = `cell-${i}`;

//     cell.addEventListener("click", () => {

//         if(data[i] !== "" || gameOver){
//             return;
//         }

//         // Check whose turn it is
//         // if (currentPlayer === "X") {
//         //     cell.textContent = "X";
//         // } else {
//         //     cell.textContent = "O";
//         // }

//         cell.textContent = currentPlayer;
//         cell.classList.add(currentPlayer.toLowerCase());
        
//         data[i] = currentPlayer;
//             //score update

//         // let winner = CheckWinner();
//         // if(winner === 'X'){
//         //     gameOver=true;
//         //     statusText.textContent = "Game Over!";
//         //     xscore++;
//         //     xscorelment.textContent = xscore;
//         //     document.getElementById("result-message").textContent = "Player X Wins!";
//         //     return;
//         // }

//         // if(winner === 'O'){
//         //     gameOver=true;
//         //     statusText.textContent = "Game Over!";
//         //     yscore++;
//         //     yscorelement.textContent = yscore;
//         //     document.getElementById("result-message").textContent = "Player O Wins!";
//         //     return;
//         // }
//         let winningCombination = CheckWinner();

//         if (winningCombination) {
//             gameOver = true;

//     // Winning cells ko highlight karo
//             winningCombination.forEach(index => {
//             document.getElementById(`cell-${index}`)
//             .classList.add("winner");
//             });

//         statusText.textContent = "Game Over!";

//         if (currentPlayer === "X") {
//             xscore++;
//             xscorelment.textContent = xscore;
//             document.getElementById("result-message").textContent =
//                 "Player X Wins!";
//         } else {
//             yscore++;
//             yscorelement.textContent = yscore;
//             document.getElementById("result-message").textContent =
//                 "Player O Wins!";
//         }

//         return;
//         }


//         if(!data.includes("")){
//             gameOver=true;
//             statusText.textContent = "Game Over!";
//             draw++;
//             drawelement.textContent = draw;
//             document.getElementById("result-message").textContent = "Match Draw!";
//             return;
//         }

//         // Switch player
//         if (currentPlayer === "X") {
//             currentPlayer = "O";
//         } else {
//             currentPlayer = "X";
//         }
//         statusText.textContent = `Player ${currentPlayer}'s Turn`;
//     });



//     gamegrid.appendChild(cell);
// }

// reset.addEventListener('click',()=>{
// // Reset scores
//     xscore = 0;
//     yscore = 0;
//     draw = 0;

//     // Update HTML scorecard
//     xscorelment.textContent = xscore;
//     yscorelement.textContent = yscore;
//     drawelement.textContent = draw;

//     // Reset game board
//     data = ["", "", "", "", "", "", "", "", ""];
//     currentPlayer = "X";
//     gameOver = false;

//     document.querySelectorAll(".cell").forEach(cell => {
//         cell.textContent = "";
//         cell.classList.remove("x", "o", "winner");
//             });

//     // Clear result and update turn
//     document.getElementById("result-message").textContent = "";
//     document.querySelector(".status h2").textContent = "Player X's Turn";
//     });

// /// restart button

//     document.getElementById("restart-btn").addEventListener("click", () => {
//     // 1. Saare cells empty karo
//      data = ["", "", "", "", "", "", "", "", ""];

//         document.querySelectorAll(".cell").forEach(cell => {
//         cell.textContent = "";
//         cell.classList.remove("x", "o", "winner");
//         });

//     // 2. Player X ki turn se start karo
//         currentPlayer = "X";

//     // 3. Game ko dobara active karo
//         gameOver = false;

//     // 4. Purana result clear karo
//         document.getElementById("result-message").textContent = "";

//     // 5. Status update karo
//      statusText.textContent = "Player X's Turn";
//         });

















// // const gamegrid = document.getElementById("game-grid");
// // const statusText = document.querySelector(".status h2");
// // const resultMessage = document.getElementById("result-message");

// // const xScoreText = document.getElementById("x-score");
// // const oScoreText = document.getElementById("y-score");
// // const drawScoreText = document.getElementById("draw");

// // const twoPlayerBtn = document.getElementById("two-player");
// // const computerBtn = document.getElementById("comp");
// // const restartBtn = document.getElementById("restart-btn");
// // const resetBtn = document.getElementById("reset-btn");

// // let currentPlayer = "X";
// // let data = ["", "", "", "", "", "", "", "", ""];
// // let gameOver = false;
// // let gameMode = "two-player";

// // let scores = {
// //     X: 0,
// //     O: 0,
// //     draw: 0
// // };

// // const winningCombinations = [
// //     [0, 1, 2],
// //     [3, 4, 5],
// //     [6, 7, 8],
// //     [0, 3, 6],
// //     [1, 4, 7],
// //     [2, 5, 8],
// //     [0, 4, 8],
// //     [2, 4, 6]
// // ];

// // // Create the 9 cells
// // for (let i = 0; i < 9; i++) {
// //     const cell = document.createElement("button");

// //     cell.classList.add("cell");
// //     cell.id = `cell-${i}`;

// //     cell.addEventListener("click", () => {
// //         handleMove(i);
// //     });

// //     gamegrid.appendChild(cell);
// // }

// // // Handle player moves
// // function handleMove(index) {
// //     if (gameOver || data[index] !== "") {
// //         return;
// //     }

// //     // Only the human clicks in computer mode
// //     if (gameMode === "computer" && currentPlayer !== "X") {
// //         return;
// //     }

// //     makeMove(index, currentPlayer);

// //     if (gameOver) {
// //         return;
// //     }

// //     // Switch turn after the human/player move
// //     switchPlayer();

// //     // Computer automatically makes its move
// //     if (gameMode === "computer" && currentPlayer === "O") {
// //         statusText.textContent = "Computer's Turn";

// //         setTimeout(() => {
// //             computerMove();
// //         }, 400);
// //     }
// // }

// // // Place a mark on the board
// // function makeMove(index, player) {
// //     data[index] = player;

// //     const cell = document.getElementById(`cell-${index}`);
// //     cell.textContent = player;
// //     cell.classList.add(player.toLowerCase());
// //     cell.disabled = true;

// //     if (checkWinner()) {
// //         gameOver = true;
// //         scores[player]++;
// //         updateScores();

// //         if (gameMode === "computer" && player === "O") {
// //             resultMessage.textContent = "Computer Wins!";
// //         } else {
// //             resultMessage.textContent = `Player ${player} Wins!`;
// //         }

// //         statusText.textContent = "Game Over!";
// //         return;
// //     }

// //     if (data.every(value => value !== "")) {
// //         gameOver = true;
// //         scores.draw++;
// //         updateScores();

// //         resultMessage.textContent = "It's a Draw!";
// //         statusText.textContent = "Game Over!";
// //     }
// // }

// // // Check winning combinations
// // function checkWinner() {
// //     for (const combination of winningCombinations) {
// //         const a = combination[0];
// //         const b = combination[1];
// //         const c = combination[2];

// //         if (
// //             data[a] !== "" &&
// //             data[a] === data[b] &&
// //             data[b] === data[c]
// //         ) {
// //             return true;
// //         }
// //     }

// //     return false;
// // }

// // // Switch turns
// // function switchPlayer() {
// //     currentPlayer = currentPlayer === "X" ? "O" : "X";

// //     if (gameMode === "computer" && currentPlayer === "O") {
// //         statusText.textContent = "Computer's Turn";
// //     } else {
// //         statusText.textContent = `Player ${currentPlayer}'s Turn`;
// //     }
// // }

// // // Computer automatically chooses an empty cell
// // function computerMove() {
// //     if (gameOver || gameMode !== "computer" || currentPlayer !== "O") {
// //         return;
// //     }

// //     const emptyCells = data
// //         .map((value, index) => value === "" ? index : -1)
// //         .filter(index => index !== -1);

// //     if (emptyCells.length === 0) {
// //         return;
// //     }

// //     const randomIndex = Math.floor(Math.random() * emptyCells.length);
// //     const chosenCell = emptyCells[randomIndex];

// //     makeMove(chosenCell, "O");

// //     if (!gameOver) {
// //         switchPlayer();
// //     }
// // }

// // // Update scores
// // function updateScores() {
// //     xScoreText.textContent = scores.X;
// //     oScoreText.textContent = scores.O;
// //     drawScoreText.textContent = scores.draw;
// // }

// // // Restart round without resetting scores
// // function restartGame() {
// //     data = ["", "", "", "", "", "", "", "", ""];
// //     currentPlayer = "X";
// //     gameOver = false;

// //     document.querySelectorAll(".cell").forEach(cell => {
// //         cell.textContent = "";
// //         cell.disabled = false;
// //         cell.classList.remove("x", "o");
// //     });

// //     resultMessage.textContent = "";
// //     statusText.textContent = "Player X's Turn";
// // }

// // // Reset scores and restart
// // function resetScore() {
// //     scores = {
// //         X: 0,
// //         O: 0,
// //         draw: 0
// //     };

// //     updateScores();
// //     restartGame();
// // }

// // // Select game mode
// // function setGameMode(mode) {
// //     gameMode = mode;

// //     twoPlayerBtn.classList.toggle("active", mode === "two-player");
// //     computerBtn.classList.toggle("active", mode === "computer");

// //     document.getElementById("head_para").textContent =
// //         mode === "computer"
// //             ? "Play against the computer!"
// //             : "Play with a friend!";

// //     restartGame();
// // }

// // // Button events
// // twoPlayerBtn.addEventListener("click", () => {
// //     setGameMode("two-player");
// // });

// // computerBtn.addEventListener("click", () => {
// //     setGameMode("computer");
// // });

// // restartBtn.addEventListener("click", restartGame);
// // resetBtn.addEventListener("click", resetScore);

// // // Initial setup
// // setGameMode("two-player");
// // updateScores();
