import { useState, type ChangeEvent } from "react";
import { WORD_BANK } from "./constants";

const Wordle = () => {
  const [word] = useState(
    WORD_BANK[Math.floor(Math.random() * WORD_BANK.length + 1)]
  );
  const [board, setBoard] = useState(
    Array(6)
      .fill(null)
      .map(() => Array(5).fill(undefined))
  );
  const [win, setWin] = useState(false);

  const [guess, setGuess] = useState("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGuess(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuess("");
    const newBoard = [...board];
    for (let i = 0; i < newBoard.length; i++) {
      if (newBoard[i].includes(undefined)) {
        newBoard[i] = [...guess];
        setBoard(newBoard);
        const winner = checkWinner();
        if (winner) {
          setWin(true);
        }
        break;
      }
    }
  };

  const checkWinner = () => {
    return guess === word;
  };

  const getCellStyle = (cell: string, cellIdx: number) => {
    if (cell === word[cellIdx]) {
      return "green";
    } else if (word.includes(cell)) {
      return "yellow";
    } else if (cell) {
      return "grey";
    }
  };

  const outOfGuesses = () => {
    for (let i = 0; i < board.length; i++) {
      if (board[i].includes(undefined)) {
        return false;
      }
    }
    return true;
  };
  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      <h1 style={{ width: "100%", textAlign: "center" }}>Wordle</h1>
      {win ? (
        <div
          style={{ width: "100%", textAlign: "center", marginBottom: "20px" }}
        >
          You are a winner!
        </div>
      ) : outOfGuesses() ? (
        <div
          style={{ width: "100%", textAlign: "center", marginBottom: "20px" }}
        >
          Better luck next time
        </div>
      ) : (
        ""
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 50px)",
        }}
      >
        {board.map((row, rowIdx) => {
          return row.map((cell, cellIdx) => {
            return (
              <div
                key={`${rowIdx} ${cellIdx}`}
                style={{
                  display: "flex",
                  border: "1px solid black",
                  height: "50px",
                  width: "50px",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: getCellStyle(cell, cellIdx),
                }}
              >
                {cell}
              </div>
            );
          });
        })}
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <form onSubmit={(e) => handleSubmit(e)}>
          <input
            maxLength={5}
            value={guess}
            onChange={(e) => handleChange(e)}
          />
          <button type="submit">Submit Word</button>
        </form>
      </div>
    </div>
  );
};

export default Wordle;
