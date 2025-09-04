"use client";

import { useMemo, useState } from "react";

type Player = "X" | "O";
type SquareValue = Player | null;

function calculateWinner(squares: SquareValue[]): {
  winner: Player | null;
  line: number[] | null;
} {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] } as const;
    }
  }
  return { winner: null, line: null } as const;
}

export default function Home() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [score, setScore] = useState<{ X: number; O: number }>({ X: 0, O: 0 });

  const { winner, line } = useMemo(() => calculateWinner(squares), [squares]);
  const isDraw = useMemo(
    () => squares.every((sq) => sq !== null) && !winner,
    [squares, winner]
  );

  function handleSquareClick(index: number) {
    if (squares[index] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
    const result = calculateWinner(nextSquares);
    if (result.winner) {
      setScore((prev) => ({ ...prev, [result.winner as Player]: prev[result.winner as Player] + 1 }));
    }
  }

  function resetBoard(nextStarter?: Player) {
    setSquares(Array(9).fill(null));
    if (nextStarter) {
      setXIsNext(nextStarter === "X");
    } else {
      setXIsNext((prev) => !prev);
    }
  }

  function resetScores() {
    setScore({ X: 0, O: 0 });
    resetBoard("X");
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="w-full max-w-md mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-semibold text-center">Tic-Tac-Toe</h1>

        <div className="flex items-center justify-between rounded-lg border p-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm">
              <span className="font-medium">X</span>
              <span className="rounded bg-secondary px-2 py-0.5 text-xs">{score.X}</span>
            </span>
            <span className="text-muted-foreground">vs</span>
            <span className="inline-flex items-center gap-2 text-sm">
              <span className="font-medium">O</span>
              <span className="rounded bg-secondary px-2 py-0.5 text-xs">{score.O}</span>
            </span>
          </div>
          <div className="text-sm">
            {winner ? (
              <span className="font-medium">Winner: {winner}</span>
            ) : isDraw ? (
              <span className="font-medium">Draw</span>
            ) : (
              <span>
                Next: <span className="font-medium">{xIsNext ? "X" : "O"}</span>
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {squares.map((value, idx) => {
            const isWinning = line?.includes(idx) ?? false;
            return (
              <button
                key={idx}
                onClick={() => handleSquareClick(idx)}
                className={
                  "aspect-square w-full rounded-lg border text-3xl font-bold flex items-center justify-center transition-colors " +
                  (isWinning
                    ? "bg-chart-4/30 border-chart-4"
                    : value
                    ? "bg-secondary"
                    : "hover:bg-muted")
                }
                aria-label={`Square ${idx + 1}`}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => resetBoard()}
            className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
          >
            Next Round
          </button>
          <button
            onClick={() => resetScores()}
            className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
          >
            Reset Scores
          </button>
        </div>
      </div>
    </div>
  );
}
