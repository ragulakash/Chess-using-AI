import { useState, useCallback } from 'react';
import { Chess } from 'chess.js';

export function useChessGame() {
    const [game, setGame] = useState(new Chess());
    const [fen, setFen] = useState(game.fen());
    const [turn, setTurn] = useState(game.turn());
    const [isGameOver, setIsGameOver] = useState(false);
    const [result, setResult] = useState(null); // 'checkmate', 'draw', etc.

    const safeGameMutate = (modify) => {
        setGame((g) => {
            const update = { ...g };
            modify(g);
            return g;
        });
        setFen(game.fen());
        setTurn(game.turn());

        if (game.isGameOver()) {
            setIsGameOver(true);
            if (game.isCheckmate()) setResult('Checkmate');
            else if (game.isDraw()) setResult('Draw');
            else if (game.isStalemate()) setResult('Stalemate');
            else if (game.isThreefoldRepetition()) setResult('Threefold Repetition');
            else if (game.isInsufficientMaterial()) setResult('Insufficient Material');
        } else {
            setIsGameOver(false);
            setResult(null);
        }
    };

    /* 
     * Main game state is the Chess instance. 
     * We create a new instance on every move to ensure React detects changes 
     * and avoids mutation side-effects.
     */
    const makeMove = useCallback((move) => {
        // Create a copy to attempt the move
        const gameCopy = new Chess(game.fen());

        try {
            const result = gameCopy.move(move);

            if (result) {
                // Move was valid, update state with the new game instance
                setGame(gameCopy);
                setFen(gameCopy.fen());
                setTurn(gameCopy.turn());

                if (gameCopy.isGameOver()) {
                    setIsGameOver(true);
                    if (gameCopy.isCheckmate()) setResult('Checkmate');
                    else if (gameCopy.isDraw()) setResult('Draw');
                    else if (gameCopy.isStalemate()) setResult('Stalemate');
                    else if (gameCopy.isThreefoldRepetition()) setResult('Threefold Repetition');
                    else if (gameCopy.isInsufficientMaterial()) setResult('Insufficient Material');
                } else {
                    setIsGameOver(false);
                    setResult(null);
                }
                return result;
            }
        } catch (e) {
            console.warn('Invalid move:', move, e);
            return null;
        }
        return null;
    }, [game]);

    const resetGame = useCallback(() => {
        const newGame = new Chess();
        setGame(newGame);
        setFen(newGame.fen());
        setTurn(newGame.turn());
        setIsGameOver(false);
        setResult(null);
    }, []);

    return {
        game,
        fen,
        turn,
        isGameOver,
        result,
        makeMove,
        resetGame
    };
}
