import React, { useState, useEffect } from 'react';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import { aiOpenRouter } from './utils/aiOpenRouter';

// Function to check winner or draw
const calculateWinner = (board) => {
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

  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // 'X' or 'O'
    }
  }

  return board.every(square => square !== null) ? 'Draw' : null;
};

function minimax(board, currentPlayer, aiPlayer, huPlayer) {
  const winner = calculateWinner(board);
  if (winner === huPlayer) return { score: -10 };
  if (winner === aiPlayer) return { score: 10 };
  if (board.every(cell => cell !== null)) return { score: 0 };

  const emptyIndices = board
    .map((cell, idx) => (cell === null ? idx : null))
    .filter(idx => idx !== null);

  const moves = [];

  for (let idx of emptyIndices) {
    const newBoard = [...board];
    newBoard[idx] = currentPlayer;

    const result = minimax(
      newBoard,
      currentPlayer === aiPlayer ? huPlayer : aiPlayer,
      aiPlayer,
      huPlayer
    );

    moves.push({
      index: idx,
      score: result.score
    });
  }

  if (currentPlayer === aiPlayer) {
    // Maximize AI score
    let best = moves.reduce((a, b) => (a.score > b.score ? a : b));
    return best;
  } else {
    // Minimize human score
    let best = moves.reduce((a, b) => (a.score < b.score ? a : b));
    return best;
  }
}

function getBestMove(board, aiPlayer = "O", huPlayer = "X") {
  return minimax(board, aiPlayer, aiPlayer, huPlayer).index;
}



const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ X: 0, O: 0, Draw: 0 });

  // Update score
  const updateScore = (result) => {
    setScore(prev => ({
      ...prev,
      [result]: prev[result] + 1
    }));
  };

  // Handle player click
  const handleClick = (index) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);

    const result = calculateWinner(newBoard);
    if (result) {
      setWinner(result);
      updateScore(result);
    } else {
      setPlayerTurn(false);
    }
  };

  // AI Move effect
useEffect(() => {
  if (!isPlayerTurn && !winner) {
    const AIturn = () => {
      const move = getBestMove(board, "O", "X");
      if (move !== null && board[move] === null) {
        const newBoard = [...board];
        newBoard[move] = "O";
        setBoard(newBoard);

        const result = calculateWinner(newBoard);
        if (result) {
          setWinner(result);
          updateScore(result);
        } else {
          setPlayerTurn(true);
        }
      }
    };

    const timeout = setTimeout(AIturn, 600);
    return () => clearTimeout(timeout);
  }
}, [isPlayerTurn, winner]); // ✅ Removed `board` to prevent double trigger


  // Reset board
  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setPlayerTurn(true);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl font-bold underline mb-4">TIC TAC TOE!</h1>
      <ScoreBoard score={score} />
      <GameBoard
        board={board}
        handleClick={handleClick}
        isPlayerTurn={isPlayerTurn}
      />
      {winner && (
        <div className="mt-4">
          <p className="text-lg font-bold">{winner === 'Draw' ? "It's a Draw!" : `${winner} Wins!`}</p>
          <button
            onClick={resetBoard}
            className="mt-2 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
