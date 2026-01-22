import React, { useState } from 'react';
import Square from './Square';
import { useChessGame } from '../hooks/useChessGame';

const Board = ({ game, onMove, boardState }) => {
    const [selectedSquare, setSelectedSquare] = useState(null);
    const [possibleMoves, setPossibleMoves] = useState([]);

    // boardState is an array of arrays (8x8) from chess.js .board()

    // Helper to get moves for a square
    const getMoves = (square) => {
        const moves = game.moves({ square, verbose: true });
        return moves.map(m => m.to);
    };

    const handleSquareClick = (square) => {
        // If selecting a piece
        const piece = game.get(square);

        // If we already selected a source, try to move
        if (selectedSquare) {
            if (square === selectedSquare) {
                // Deselect
                setSelectedSquare(null);
                setPossibleMoves([]);
                return;
            }

            // Check if it's a valid move
            // We pass {from, to, promotion: 'q'} (always promote to queen for simplicity for now)
            const moveResult = onMove({ from: selectedSquare, to: square, promotion: 'q' });

            if (moveResult) {
                // Move successful
                setSelectedSquare(null);
                setPossibleMoves([]);
                return;
            }

            // If move failed, maybe we are selecting a new piece of our own color
            if (piece && piece.color === game.turn()) {
                setSelectedSquare(square);
                setPossibleMoves(getMoves(square));
                return;
            }

            // Invalid move and not selecting our own piece -> Deselect
            setSelectedSquare(null);
            setPossibleMoves([]);
        } else {
            // First click
            if (piece && piece.color === game.turn()) {
                setSelectedSquare(square);
                setPossibleMoves(getMoves(square));
            }
        }
    };

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    return (
        <div className="chess-board">
            {ranks.map((rank, rIndex) => (
                files.map((file, fIndex) => {
                    const square = `${file}${rank}`;
                    const isLight = (rIndex + fIndex) % 2 === 0;
                    const piece = boardState[rIndex][fIndex];
                    const isSelected = square === selectedSquare;
                    const isPossibleMove = possibleMoves.includes(square);

                    return (
                        <Square
                            key={square}
                            square={square}
                            piece={piece}
                            isLight={isLight}
                            isSelected={isSelected}
                            isPossibleMove={isPossibleMove}
                            onSquareClick={handleSquareClick}
                        />
                    );
                })
            ))}
        </div>
    );
};

export default Board;
