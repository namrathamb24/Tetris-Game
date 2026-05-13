import { movePiece } from "./game.js";

export function setupControls() {
    document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            movePiece(-1);
        }

        if (event.key === "ArrowRight") {
            movePiece(1);
        }
    });
}