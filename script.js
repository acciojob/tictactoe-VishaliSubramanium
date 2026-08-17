//your JS code here. If required.
const form = document.getElementById("player-form");

const player1Input = document.getElementById("player-1");
const player2Input = document.getElementById("player-2");

const setup = document.getElementById("setup");
const game = document.getElementById("game");
const message = document.querySelector(".message");

const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";

let currentPlayer = 1;

let board = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


form.addEventListener("submit", function (event) {
    event.preventDefault();

    player1 = player1Input.value.trim();
    player2 = player2Input.value.trim();

    if (player1 === "" || player2 === "") {
        return;
    }

    setup.style.display = "none";
    game.style.display = "block";

    currentPlayer = 1;

    board = ["", "", "", "", "", "", "", ""];

    cells.forEach(function (cell) {
        cell.textContent = "";
        cell.className = "cell";
    });

    message.textContent = `${player1}, you're up`;
});


cells.forEach(function (cell) {

    cell.addEventListener("click", function () {

        const index = Number(this.id) - 1;

        if (board[index] !== "") {
            return;
        }

        if (currentPlayer === 1) {
            board[index] = "x";
            this.textContent = "x";
        }

        else {
            board[index] = "o";
            this.textContent = "o";
        }

        if (checkWinner()) {

            const winnerName =
                currentPlayer === 1 ? player1 : player2;

            message.textContent =
                `${winnerName}, congratulations you won!`;

            return;
        }

        if (!board.includes("")) {
            message.textContent = "It's a draw!";
            return;
        }

        if (currentPlayer === 1) {
            currentPlayer = 2;
            message.textContent = `${player2}, you're up`;
        } else {
            currentPlayer = 1;
            message.textContent = `${player1}, you're up`;
        }
    });
});


function checkWinner() {

    for (let combination of winningCombinations) {

        const a = combination[0];
        const b = combination[1];
        const c = combination[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return true;
        }
    }

    return false;
}