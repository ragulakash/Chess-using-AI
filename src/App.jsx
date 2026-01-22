import React, { useEffect, useState } from 'react';
import Board from './components/Board';
import { useChessGame } from './hooks/useChessGame';
import { getBestMove } from './engine/ai';

const HARD_DEPTH = 18;

function App() {
  const { game, makeMove, turn, isGameOver, result, resetGame } = useChessGame();
  const [isAiThinking, setIsAiThinking] = useState(false);

  // AI Turn Effect
  useEffect(() => {
    // If game is over or it's White's turn (User), do nothing
    if (isGameOver || turn === 'w') return;

    let isMounted = true;

    const playAiMove = async () => {
      setIsAiThinking(true);
      // Small delay for realism even before fetching
      await new Promise(r => setTimeout(r, 500));

      // Always play at Hard depth
      const move = await getBestMove(game.fen(), HARD_DEPTH);

      if (isMounted && move) {
        makeMove(move);
      }
      if (isMounted) setIsAiThinking(false);
    };

    playAiMove();

    return () => {
      isMounted = false;
    };
  }, [turn, isGameOver, game, makeMove]);

  return (
    <div className="app-container">
      <h1>Chess AI</h1>

      <div className="controls-bar">
        <button onClick={resetGame} className="reset-btn">
          New Game
        </button>
      </div>

      <div className="game-status">
        {isGameOver ? (
          <span className="status-text error">Game Over: {result}</span>
        ) : (
          <span className="status-text">
            {turn === 'w' ? "Your Turn" : (isAiThinking ? "Computer is thinking..." : "Computer's Turn")}
          </span>
        )}
      </div>

      <Board
        game={game}
        onMove={makeMove}
        boardState={game.board()}
      />
    </div>
  );
}

export default App;
