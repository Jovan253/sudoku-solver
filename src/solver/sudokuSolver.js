// This is a DFS solution to the problem
export function solveSudoku(board) {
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

  // Find an empty cell
  function findEmpty() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) return [r, c];
      }
    }
    return null;
  }

  function backtrack() {
    // Find first empty cell
    const empty = findEmpty();

    if (!empty) return true; // Board is solved!

    // Assign co-ords of that empty cell
    const [row, col] = empty;

    for (let num = 1; num <= 9; num++) {
        // Try the numbers 1-9
        steps.push({ row, col, value: num, type: "try" });        
        if (isValid(num, row, col)) {            
            board[row][col] = num;
            // if valid place it
            steps.push({ row, col, value: num, type: "place" });

            // Assuming correct, solve the rest of the board - calls itself again (go to next empty cell)
            if (backtrack()) return true;
            
            // When no number valid - undo the move
            board[row][col] = 0;
            steps.push({ row, col, value: 0, type: "backtrack" });
        }
    }

    return false;
  }

  backtrack();
  return steps;
}