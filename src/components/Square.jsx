import React from 'react';
import Piece from './Piece';

const Square = ({ square, piece, isLight, isSelected, isLastMove, isPossibleMove, onSquareClick }) => {
    const baseClass = isLight ? 'square-light' : 'square-dark';
    const selectedClass = isSelected ? 'square-selected' : '';
    const lastMoveClass = (isLastMove && !isSelected) ? 'square-last-move' : '';

    return (
        <div
            className={`square ${baseClass} ${selectedClass} ${lastMoveClass}`}
            onClick={() => onSquareClick(square)}
        >
            {isPossibleMove && !piece && (
                <div className="move-indicator" />
            )}
            {isPossibleMove && piece && (
                <div className="capture-indicator" />
            )}

            {piece && <div className="piece-container"><Piece type={piece.type} color={piece.color} /></div>}
        </div>
    );
};

export default Square;
