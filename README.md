# Memory Game Web App

An interactive memory matching game built with React, Vite, and Tailwind CSS. Players challenge their memory by flipping cards to uncover matching pairs while the game tracks both elapsed time and total moves. Every new game features a randomized board, providing a fresh experience with each play.

:earth_americas: https://memory-game-smoky-iota.vercel.app/

## Features

- :video_game: Dynamic grid selection (2x2, 3x2, 4x3, 5x2)
- :twisted_rightwards_arrows: Randomized card layout for every new game
- :clock10: Real-time timer to measure completion speed
- :1234: Flip counter to track player moves
- :trophy: Victory modal displayed when all pairs are matched
- :iphone: Fully responsive interface for desktop, tablet, and mobile devices
- :zap: Fast development and optimized performance with Vite

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- CSS3

## Installation

Clone the repository and install the required dependencies.

`npm install`

Start the development server.

`npm run dev`

Run the component tests.

`npm run test`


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

## Future Improvements

- Difficulty levels
- Leaderboard with best completion times
- Sound effects and animations
- Card themes and custom decks
- Persistent high scores using local storage
- Accessibility improvements, including keyboard navigation

## License

This project is provided as-is for learning and development purposes.
