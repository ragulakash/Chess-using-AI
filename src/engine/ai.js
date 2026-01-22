
/**
 * Fetches the best move from chess-api.com
 * @param {string} fen - The current board state in FEN.
 * @param {number} depth - The search depth (difficulty).
 * @returns {Promise<string|null>} The best move in SAN format, or null on error.
 */
export const getBestMove = async (fen, depth = 12) => {
    try {
        const response = await fetch("https://chess-api.com/v1", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fen: fen,
                depth: depth
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        // Return SAN (Standard Algebraic Notation) which chess.js understands perfectly
        return data.san || data.move;
    } catch (error) {
        console.error("AI Move Fetch Error:", error);
        // Fallback or just return null to do nothing
        return null;
    }
};
