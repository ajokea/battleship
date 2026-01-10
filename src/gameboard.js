import Fleet from "./fleet"

export default class Gameboard {
    constructor() {
        this.GRID_DIMENSIONS = [10,10]
        this.grid = []
        // build grid
        for (let row = 0; row < this.GRID_DIMENSIONS[0]; row++) {
            this.grid.push([]);
            for (let col = 0; col < this.GRID_DIMENSIONS[1]; col++) {
                this.grid[row].push({
                    ship: null,
                    attacked: false
                })
            }
        }

        this.fleet = new Fleet();
    }

    validateShipPlacement(ship, x, y, direction) {
        // horizontal
        if (direction === "x") {
            let col = y;
            if (y + ship.length >= this.GRID_DIMENSIONS[1]) {
                col = y - ((y + ship.length) - this.GRID_DIMENSIONS[1]);
            }
            for (let c = col; c < col + ship.length; c++) {
                if (this.grid[x][c].ship !== null)   return false
            }
            return [x, col];
        }
        // vertical
        else {
            let row = x;
            if (x + ship.length >= this.GRID_DIMENSIONS[0]) {
                row = x - ((x + ship.length) - this.GRID_DIMENSIONS[0]);
            }
            for (let r = row; r < row + ship.length; r++) {
                if (this.grid[r][y].ship !== null)   return false
            }
            return [row, y]
        }
    }

    placeShip(ship, coordinates, direction) {
        let [x, y] = coordinates;

        if (this.grid[x][y].ship !== null || !this.validateShipPlacement(ship, x, y, direction)) {
            return false;
        }
        else {
            let [r, c] = this.validateShipPlacement(ship, x, y, direction);
            // horizontal
            if (direction === "x") {
                for (let col = c; col < c + ship.length; col++) {
                    this.grid[r][col].ship = ship;
                }
            // vertical
            } else {
                for (let row = r; row < r + ship.length; row++) {
                    this.grid[row][c].ship = ship;
                }
            }
            this.fleet.ships[ship.name].coords = [r, c, direction]

            return true;
        }
    }

    placeShipsRandom() {
        for (let shipName in this.fleet.ships) {
            let ship = this.fleet.ships[shipName].ship
            let x, y, direction, zeroOrOne;
            do {
                [x, y] = this.getRandomCoordinates()
                zeroOrOne = Math.round(Math.random())
                direction = zeroOrOne === 0 ? "x" : "y"
            } while (!this.placeShip(ship, [x, y], direction))
        }
    }

    receiveAttack(coordinates) {
        let [x, y] = coordinates;
        if (!this.grid[x][y].attacked) {
            if (this.grid[x][y].ship !== null) {
                this.grid[x][y].ship.hit()
            }
            this.grid[x][y].attacked = true;
            return true;
        } return false;
    }

    getRandomCoordinates() {
        let x = Math.floor(Math.random() * this.GRID_DIMENSIONS[0]);
        let y = Math.floor(Math.random() * this.GRID_DIMENSIONS[1]);
        return [x,y]
    }

    clearBoard() {
        for (let row = 0; row < this.GRID_DIMENSIONS[0]; row++) {
            for (let col = 0; col < this.GRID_DIMENSIONS[1]; col++) {
                this.grid[row][col].ship = null;
                this.grid[row][col].attacked = false;
            }
        }
        
        this.fleet.resetFleet();
    }
}