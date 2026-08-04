# Memory Game Web App

A React + Vite memory matching game built with Tailwind CSS. Players flip cards to find matching pairs while the app tracks elapsed time and flips.

- Live: https://memory-game-smoky-iota.vercel.app/

## Features

- Dynamic grid selection (2x2, 3x2, 4x3, 5x2)
- Random card shuffle for each new game
- Flip count and timer tracking
- Win modal when all pairs are matched
- Responsive card grid

## Getting Started

1. Open a terminal in the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the provided local URL in your browser.

## Testing

Run component tests with:

```bash
npm run test
```

## Project Structure

- `src/main.jsx` - application entry point
- `src/components/App/App.jsx` - root app wrapper
- `src/components/Game/Game.jsx` - main game logic and state
- `src/components/Grid/Grid.jsx` - board rendering
- `src/components/Card/Card.jsx` - individual card UI
- `src/components/Timer/Timer.jsx` - timer component
- `src/components/Flips/Flips.jsx` - flips counter
- `src/components/GridSelector/GridSelector.jsx` - grid size selection
- `src/components/Modal/Modal.jsx` - win modal

## License

This project is provided as-is for learning and development purposes.
