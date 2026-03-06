export default function SudokuGrid({ board, colors }) {

  return (
    <div className="grid">

      {board.map((row, r) =>
        row.map((value, c) => {

          const boxRight = (c + 1) % 3 === 0 && c !== 8;
          const boxBottom = (r + 1) % 3 === 0 && r !== 8;

          return (
            <div
              key={`${r}-${c}`}
              className={`cell 
                ${boxRight ? "box-right" : ""} 
                ${boxBottom ? "box-bottom" : ""}`}
            >   
                <div
                    className="cell-content"
                    style={{ backgroundColor: colors[r][c] }}
                >         
                    {value !== 0 ? value : ""}
                </div>
            </div>
          );

        })
      )}

    </div>
  );
}