export function fullBoard(board) {

  function isValid(board, row, col, num) {

    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false;
      if (board[i][col] === num) return false;
    }

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[boxRow + r][boxCol + c] === num) return false;
      }
    }

    return true;
  }

  function backtrack() {

    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {

        if (board[row][col] === 0) {
            const numbers = [1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-0.5);
          for (let num of numbers) {

            if (isValid(board,row,col,num)) {

              board[row][col] = num;

              if (backtrack()) return true;

              board[row][col] = 0;

            }

          }

          return false;
        }

      }
    }

    return true;
  }

  backtrack();
  return board;
}