export const ROWS = 20;
export const COLS = 10;
export const BLOCK_SIZE = 30;

export let board = [];

export function createBoard() {
    board = Array.from({ length: ROWS }, () =>
        Array(COLS).fill(0)
    );
}

export function drawBoard(ctx, canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            ctx.strokeStyle = "#1f2937";
            ctx.strokeRect(
                col * BLOCK_SIZE,
                row * BLOCK_SIZE,
                BLOCK_SIZE,
                BLOCK_SIZE
            );

            if (board[row][col] !== 0) {
                ctx.fillStyle = board[row][col];
                ctx.fillRect(
                    col * BLOCK_SIZE,
                    row * BLOCK_SIZE,
                    BLOCK_SIZE,
                    BLOCK_SIZE
                );
            }
        }
    }
}