export default class UI {
    constructor(game) {
        this.game = game;
        this.body = document.body;
        
        this.boardDiv = document.createElement('div');
        this.boardDiv.id = "boardDiv";
        
        this.playerDiv = document.createElement('div');
        this.playerBoardDiv = document.createElement('div');
        this.playerBoardDiv.className = "board player";
        this.playerDiv.appendChild(this.playerBoardDiv)
        this.enemyBoardDiv = document.createElement('div');
        this.enemyBoardDiv.className = "board enemy";
        this.boardDiv.appendChild(this.playerDiv);
        this.body.appendChild(this.boardDiv)
    }

    renderPlayerBoard() {
        let playerBoard = this.game.player1.board;

        this.playerBoardDiv.innerHTML = "";
        for (let r = 0; r < playerBoard.GRID_DIMENSIONS[0]; r++) {
            for (let c = 0; c < playerBoard.GRID_DIMENSIONS[1]; c++) {
                let cell = document.createElement('div');
                cell.className = "cell";
                if (!playerBoard.grid[r][c].ship) {
                    // miss
                    if (playerBoard.grid[r][c].attacked) {
                        let circle = document.createElement('div');
                        circle.className = "circle"
                        cell.appendChild(circle);
                    }
                } else {
                    if (playerBoard.grid[r][c].attacked) {
                        // hit
                        let fire = document.createElement('div');
                        cell.className += " hit";
                        fire.textContent = "🔥";
                        fire.className = "fire"
                        cell.appendChild(fire);
                    } else {
                        cell.className += " ship";
                    }
                }
                cell.style.gridRow = r + 1;
                cell.style.gridColumn = c + 1;
                this.playerBoardDiv.appendChild(cell);
            }
        }
    }

    renderEnemyBoard() {
        let enemyBoard = this.game.player2.board;

        this.enemyBoardDiv.innerHTML = "";
        for (let r = 0; r < enemyBoard.GRID_DIMENSIONS[0]; r++) {
            for (let c = 0; c < enemyBoard.GRID_DIMENSIONS[1]; c++) {
                let cell = document.createElement('div');
                cell.className = "cell";
                if (!enemyBoard.grid[r][c].ship) {
                    // miss
                    if (enemyBoard.grid[r][c].attacked) {
                        let circle = document.createElement('div');
                        circle.className = "circle"
                        cell.appendChild(circle);
                    }
                } else {
                    if (enemyBoard.grid[r][c].attacked) {
                        // hit
                        let fire = document.createElement('div');
                        fire.textContent = "🔥";
                        cell.className += " hit";
                        fire.className = "fire"
                        cell.appendChild(fire);
                    }
                }
                cell.style.gridRow = r + 1;
                cell.style.gridColumn = c + 1;
                this.enemyBoardDiv.appendChild(cell);
            }
        }
    }

    removeEnemyBoard() {
        this.boardDiv.removeChild(this.enemyBoardDiv);
    }

    renderGameBoards() {
        this.renderPlayerBoard()
        this.renderEnemyBoard()
    }

    toggleEnemyGridEventListener(toggleOn) {
        if (toggleOn) {
            for (let cell of this.enemyBoardDiv.children) {
                cell.addEventListener('click', this.displayAttackOnEnemyGrid)
            }
        } else {
            for (let cell of this.enemyBoardDiv.children) {
                cell.removeEventListener('click', this.displayAttackOnEnemyGrid)
            }
        }
    }

    displayAttackOnEnemyGrid = (event) => {
        let cell = event.target;
        let x = cell.style.gridRow - 1;
        let y = cell.style.gridColumn - 1;
        if (!this.game.player2.board.grid[x][y].attacked) {
            this.game.player2.board.receiveAttack([x, y]);
            cell.className += this.game.player2.board.grid[x][y].ship ? " hit" : " miss";
            this.renderGameBoards();

            if (this.game.isGameOver()) {
                this.game.endGame();
            } else {
                setTimeout(() => this.game.computerTurn(), 1000)
            }
        }
    }

    chooseShipPlacement() {
        this.game.player1.board.placeShipsRandom();
        this.renderPlayerBoard();

        let buttonDiv = document.createElement('div')
        buttonDiv.className = "buttons"
        
        let placementButton = document.createElement('button');
        placementButton.addEventListener('click', () => {
            this.game.player1.board.clearBoard();
            this.game.player1.board.placeShipsRandom();
            this.renderPlayerBoard();
        })
        placementButton.textContent = "Rearrange Ships"
        
        let startButton = document.createElement('button');
        startButton.addEventListener('click', () => {
            this.boardDiv.appendChild(this.enemyBoardDiv);
            this.game.playerTurn();
            this.playerDiv.removeChild(buttonDiv);
        })
        startButton.textContent = "Start Game"
        
        buttonDiv.append(placementButton, startButton);
        this.playerDiv.appendChild(buttonDiv);
    }

    displayPopup(message, buttons) {
        let backdrop = document.createElement('div');
        backdrop.className = "backdrop";

        let popup = document.createElement('div');
        popup.className = "popup";

        let popupText = document.createElement('p');
        popupText.textContent = message;
        
        popup.append(popupText, ...buttons)
        this.body.append(backdrop, popup)
    }

    displayEndGameScreen() {
        let restartButton = document.createElement('button');
        restartButton.textContent = "Play Again?"
        let doneButton = document.createElement('button');
        doneButton.textContent = "Done"

        restartButton.addEventListener('click', () => {
            this.game.restartGame();
            this.body.removeChild(this.body.getElementsByClassName("popup")[0]);
            this.body.removeChild(this.body.getElementsByClassName("backdrop")[0]);
        })
        doneButton.addEventListener('click', () => {
            this.body.removeChild(this.body.getElementsByClassName("popup")[0]);
            this.body.removeChild(this.body.getElementsByClassName("backdrop")[0]);
        })

        this.displayPopup("GAME OVER!", [restartButton, doneButton]);
    }
}