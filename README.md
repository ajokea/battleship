# Battleship

A browser-based Battleship game where a player competes against a computer opponent. Built with JavaScript using an object-oriented design, modular architecture, and test-driven development.

**[Live Demo](https://ajokea.github.io/battleship/)**

## Features

- **Player vs. Computer:** Play Battleship against a computer opponent.
- **Ship placement:** Ships are placed on the gameboard with randomized placement.
- **Attack mechanics:** Select cells on the opponent's board to launch attacks.
- **Hit and miss tracking:** Attacks are recorded and visually distinguished on the board.
- **Win detection:** The game detects when all ships belonging to a player have been sunk.
- **Replay:** Start a new game after a match ends.

## Technologies

- JavaScript
- HTML
- CSS
- Jest
- Babel
- Webpack

## Object-Oriented Design

The game is organized into separate classes, each responsible for a particular part of the application:

- **Ship:** Tracks ship length, received hits, and whether the ship has sunk.
- **Fleet:** Manages the collection of ships belonging to a player.
- **Gameboard:** Handles ship placement, attack processing, and tracking of missed attacks.
- **Player:** Represents a player and manages their gameboard.
- **Game:** Coordinates game flow, turns, and win conditions.
- **UI:** Handles rendering and user interaction.

Game logic is separated from DOM manipulation, allowing the core game behavior to be tested independently of the interface.

## Testing

Jest is used to test core game logic, including ship behavior and gameboard functionality.

Run the test suite:

```bash
npm test
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ajokea/battleship.git
   ```

2. Navigate to the project directory:

   ```bash
   cd battleship
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

### Production Build

```bash
npm run build
```

## Project Structure

```text
src/
├── fleet.js       # Fleet management
├── game.js        # Game flow and turn management
├── gameboard.js   # Board state, ship placement, and attacks
├── index.js       # Application entry point
├── player.js      # Player representation
├── ship.js        # Ship behavior and hit tracking
├── ui.js          # DOM rendering and user interactions
├── style.css      # Application styling
└── template.html  # HTML template

tests/
├── gameboard.test.js
└── ship.test.js
```

## What I Practiced

- Object-oriented programming and class design
- Encapsulation and separation of responsibilities
- Modular JavaScript development
- Test-driven development with Jest
- Separating application logic from the user interface
- Managing application state and user interactions