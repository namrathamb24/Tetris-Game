import { createBoard, drawBoard } from "./js/board.js";
import { startGame } from "./js/game.js";
import { setupControls } from "./js/controls.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function init() {
    createBoard();
    drawBoard(ctx, canvas);
    setupControls();
}

document.getElementById("start-btn").addEventListener("click", () => {
    startGame(ctx, canvas);
});

init();