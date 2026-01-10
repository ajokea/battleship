import Player from './player';
import UI from './ui';

export default class Game {
    constructor() {
        this.player1 = new Player();
        this.player2 = new Player("computer");
        this.currentPlayer = this.player1;
        this.ui = new UI(this);
    }

    isGameOver() {
        return this.player1.board.fleet.allShipsSunk() || this.player2.board.fleet.allShipsSunk()
    }

    startGame() {
        this.player2.board.placeShipsRandom();
        this.ui.chooseShipPlacement()
    }

    playerTurn() {
        this.ui.renderGameBoards();
        this.ui.toggleEnemyGridEventListener(true);
    }

    computerTurn() {
        if (!this.isGameOver()) {
            this.ui.toggleEnemyGridEventListener(false);

            let coords;
            do {
                coords = this.player1.board.getRandomCoordinates();
            } while (!this.player1.board.receiveAttack(coords));
            this.ui.renderGameBoards();
            this.playerTurn()
        } else {
            this.endGame()
        }
    }

    endGame() {
        this.ui.toggleEnemyGridEventListener(false);
        this.ui.displayEndGameScreen();
    }

    restartGame() {
        this.player1.board.clearBoard();
        this.player2.board.clearBoard();
        this.ui.removeEnemyBoard();
        this.startGame();
    }
}