import { board, ROWS, COLS } from "./board.js";

export function checkCollision(piece) {
    for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {

            if (!piece.shape[r][c]) continue;

            let newX = piece.x + c;
            let newY = piece.y + r;

            if (
                newX < 0 ||
                newX >= COLS ||
                newY >= ROWS ||
                (newY >= 0 && board[newY][newX] !== 0)
            ) {
                return true;
            }
        }
    }
    return false;
}