import { useState, useRef } from "react";
import SudokuGrid from "./components/SudokuGrid";
// import { solveSudoku } from "./solver/sudokuSolver";
import { solveSudokuMRV } from "./solver/MRV";
import { fullBoard } from "./solver/fullBoard";

// TODO: RANDOMIZE BOARD
const initialBoard = [
[5,3,0,0,7,0,0,0,0],
[6,0,0,1,9,5,0,0,0],
[0,9,8,0,0,0,0,6,0],
[8,0,0,0,6,0,0,0,3],
[4,0,0,8,0,3,0,0,1],
[7,0,0,0,2,0,0,0,6],
[0,6,0,0,0,0,2,8,0],
[0,0,0,4,1,9,0,0,5],
[0,0,0,0,8,0,0,7,9],
];

export default function App() {

  const [board, setBoard] = useState(initialBoard);
  const [colors, setColors] = useState(
    Array(9).fill().map(()=>Array(9).fill(""))
  );

  const running = useRef(false);

  function animateSolution() {

    const boardCopy = board.map(row => [...row]);
    const steps = solveSudokuMRV(boardCopy);

    running.current = true;
    let i = 0;

    const interval = setInterval(() => {

      if (!running.current) {
        clearInterval(interval);
        return;
      }

      const step = steps[i];

      setBoard(prev => {
        const newBoard = prev.map(row => [...row]);
        newBoard[step.row][step.col] = step.value;
        return newBoard;
      });

      setColors(prev => {
        const newColors = prev.map(r => [...r]);

        if (step.type === "try") newColors[step.row][step.col] = "rgba(0,120,255,0.7)";
        if (step.type === "place") newColors[step.row][step.col] = "rgba(0,200,0,0.7)";
        if (step.type === "backtrack") newColors[step.row][step.col] = "rgba(145, 10, 145, 0.7)";

        return newColors;
      });

      i++;

      if (i >= steps.length) {
        clearInterval(interval);
      }

    }, 60);

  }

  function stopSolver() {
    running.current = false;
  }

  function generateRandomBoard() {
    const empty = Array(9).fill().map(() => Array(9).fill(0));

    const solvedBoard = fullBoard(empty.map(r => [...r]));

    let board = solvedBoard.map(row => [...row]);

    let cellsToRemove = 50;

    while (cellsToRemove > 0) {

      const r = Math.floor(Math.random() * 9);
      const c = Math.floor(Math.random() * 9);

      if (board[r][c] !== 0) {
        board[r][c] = 0;
        cellsToRemove--;
      }

    }
    setColors(Array(9).fill().map(()=>Array(9).fill("")));
    setBoard(board);
  }

  return (
    <div className="app">

      <h1>JH Sudoku Solver Visualizer</h1>

      <SudokuGrid board={board} colors={colors}/>

      <button onClick={animateSolution}>
        Solve
      </button>
      
      <button onClick={stopSolver}>Stop</button>
      
      <button onClick={generateRandomBoard}>
        Random Puzzle
      </button>

    </div>
  );
}