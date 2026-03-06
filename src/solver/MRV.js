// Minimum Remaining Values
// Choose the cell with the fewest valid numbers left
export function solveSudokuMRV(board) {
    const steps = [];

    // Find out if the suggested number is valid (doesn't exist in column, row, box)
    function isValid(num, row, col) {
        for (let i = 0; i < 9; i++) {
            if (board[row][i] === num) return false;
            if (board[i][col] === num) return false;
        }

        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;

        for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
                if (board[r][c] === num) return false;
            }
        }

        return true;
    }

    // Find possible values for a cell
    function getCandidates(board, row, col) {
        const candidates = [];

        for (let num = 1; num <= 9; num++) {
            if (isValid(num, row, col)) {
                candidates.push(num);
            }
        }

        return candidates;
    }

    // Pick the cell with the smallest candidates left
    function findBestCell() {
        let bestCell = null;
        let bestCandidates = null;

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {

            if (board[r][c] === 0) {

                const candidates = getCandidates(board, r, c);

                if (bestCandidates === null || candidates.length < bestCandidates.length) {
                bestCell = [r, c];
                bestCandidates = candidates;

                if (candidates.length === 1) {
                    return { cell: bestCell, candidates: bestCandidates };
                }
                }
            }

            }
        }

        if (!bestCell) return null;

        return { cell: bestCell, candidates: bestCandidates };
    }

    function backtrackMRV() {
        const result = findBestCell();

        if (!result) return true; // Complete

        const [row, col] = result.cell;
        const candidates = result.candidates;

        for (const num of candidates) {

            steps.push({ row, col, value: num, type: "try" });

            board[row][col] = num;

            steps.push({ row, col, value: num, type: "place" });

            if (backtrackMRV()) return true;

            board[row][col] = 0;

            steps.push({ row, col, value: 0, type: "backtrack" });

        }

        return false;
    }

    backtrackMRV();

    return steps;
}