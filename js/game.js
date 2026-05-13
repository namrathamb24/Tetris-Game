import { drawBoard, BLOCK_SIZE, board } from "./board.js";
import { getRandomPiece, drawPiece } from "./tetromino.js";
import { checkCollision } from "./collision.js";

let currentPiece;
let gameInterval;

export function startGame(ctx, canvas) {
    currentPiece = getRandomPiece();

    gameInterval = setInterval(() => {
        update(ctx, canvas);
    }, 500);
}

function update(ctx, canvas) {
    currentPiece.y++;

    if (checkCollision(currentPiece)) {
        currentPiece.y--;
        mergePiece();
        currentPiece = getRandomPiece();
    }

    drawBoard(ctx, canvas);
    drawPiece(ctx, currentPiece, BLOCK_SIZE);
}

function mergePiece() {
    currentPiece.shape.forEach((row, r) => {
        row.forEach((value, c) => {
            if (value) {
                board[currentPiece.y + r][currentPiece.x + c] =
                    currentPiece.color;
            }
        });
    });
}

export function movePiece(direction) {
    currentPiece.x += direction;

    if (checkCollision(currentPiece)) {
        currentPiece.x -= direction;
    }
}