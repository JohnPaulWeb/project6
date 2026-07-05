'use client';

import { useState } from 'react';

type Player = 'X' | 'O';
type Cell = Player | null;

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinner(board: Cell[]): { player: Player; line: number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a] as Player, line };
    }
  }
  return null;
}

export default function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = getWinner(board);
  const winner = result?.player ?? null;
  const winLine = result?.line ?? [];
  const isDraw = !winner && board.every((c) => c !== null);
  const current: Player = xIsNext ? 'X' : 'O';

  function handleClick(i: number) {
    if (board[i] || winner) return;
    const next = board.slice();
    next[i] = current;
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  let status: string;
  if (winner) status = `${winner} wins`;
  else if (isDraw) status = 'Draw';
  else status = `${current}'s turn`;

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Tic-Tac-Toe</h1>
        <p style={styles.status}>{status}</p>

        <div style={styles.board}>
          {board.map((cell, i) => {
            const isWinCell = winLine.includes(i);
            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                style={{
                  ...styles.cell,
                  color: cell === 'X' ? '#3b6b5e' : '#b5563c',
                  backgroundColor: isWinCell ? '#f0e9dd' : '#fffdf9',
                  cursor: cell || winner ? 'default' : 'pointer',
                }}
                aria-label={`Cell ${i + 1}${cell ? `, ${cell}` : ', empty'}`}
              >
                {cell}
              </button>
            );
          })}
        </div>

        <button onClick={reset} style={styles.resetButton}>
          New game
        </button>
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f1ea',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2.5rem 3rem',
    borderRadius: '16px',
    backgroundColor: '#fffdf9',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
  },
  title: {
    margin: 0,
    fontSize: '1.75rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: '#2b2b28',
  },
  status: {
    margin: '0.5rem 0 1.5rem',
    fontSize: '1rem',
    color: '#6b675f',
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 84px)',
    gridTemplateRows: 'repeat(3, 84px)',
    gap: '8px',
    backgroundColor: '#e4ddcd',
    padding: '8px',
    borderRadius: '12px',
  },
  cell: {
    width: '84px',
    height: '84px',
    fontSize: '2.25rem',
    fontWeight: 700,
    border: 'none',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    marginTop: '1.75rem',
    padding: '0.6rem 1.4rem',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#fffdf9',
    backgroundColor: '#2b2b28',
    border: 'none',
    borderRadius: '999px',
    cursor: 'pointer',
  },
};