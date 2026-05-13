export const SHAPES = [
    {
        shape: [[1, 1, 1, 1]],
        color: "cyan"
    },
    {
        shape: [
            [1, 1],
            [1, 1]
        ],
        color: "yellow"
    },
    {
        shape: [
            [0, 1, 0],
            [1, 1, 1]
        ],
        color: "purple"
    }
];

export function getRandomPiece() {
    const piece = SHAPES[Math.floor(Math.random() * SHAPES.length)];

    return {
        shape: piece.shape,
        color: piece.color,
        x: 3,
        y: 0
    };
}

export function drawPiece(ctx, piece, blockSize) {
    piece.shape.forEach((row, r) => {
        row.forEach((value, c) => {
            if (value) {
                ctx.fillStyle = piece.color;
                ctx.fillRect(
                    (piece.x + c) * blockSize,
                    (piece.y + r) * blockSize,
                    blockSize,
                    blockSize
                );
            }
        });
    });
}