# Premium Chess AI

A simple, modern, and beautiful Chess application built with React, letting you play against a powerful AI.

![Chess AI Screenshot](https://raw.githubusercontent.com/wiki/ragulakash/Chess/chess-shot.png) 
*(Note: Replace with actual screenshot path if hosted)*

## 🚀 Features

- **Play vs AI**: Challenge a computer opponent powered by [chess-api.com](https://chess-api.com/).
- **Hard Mode Enforced**: The AI is locked to **Depth 18** (Very Strong) for maximum challenge.
- **Modern UI**:
  - Glassmorphism-inspired design.
  - Fully responsive and perfectly square board.
  - High-quality Wikimedia chess pieces.
- **Game Engine**: Built using `chess.js` for robust move validation and game state management.

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: JavaScript (ES6+)
- **Styling**: Vanilla CSS (CSS Grid & Flexbox)
- **Chess Logic**: [chess.js](https://github.com/jhlywa/chess.js)
- **AI Engine**: [chess-api.com](https://chess-api.com/) (Free Stockfish API)

## 📦 Installation & Running

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <your-repo-url>
    cd Chess
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Visit `http://localhost:5173` to play!

## 🎮 How to Play

1.  **You are White**: You always move first.
2.  **Select a Piece**: Click on any of your pieces to see valid moves (highlighted with dots).
3.  **Move**: Click a destination square to move.
4.  **Wait for AI**: The status will show "Computer is thinking...". The AI will respond automatically.
5.  **Status**: The game detects Check, Checkmate, and Draws automatically.

## 🔮 Future Improvements

- [ ] Drag and Drop support.
- [ ] Move history sidebar.
- [ ] Sound effects.
- [ ] Multiplayer support.

---

Built with ❤️ by Ragul & Antigravity.
