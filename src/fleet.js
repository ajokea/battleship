import Ship from './ship';

export default class Fleet {
    constructor() {
        this.NUM_OF_SHIPS = 5;
        this.ships = {
            "Carrier": {
                ship: new Ship("Carrier", 5),
                coords: null
            },
            "Battleship": {
                ship: new Ship("Battleship", 4),
                coords: null
            },
            "Destroyer": {
                ship: new Ship("Destroyer", 3),
                coords: null
            },
            "Submarine": {
                ship: new Ship("Submarine", 3),
                coords: null
            },
            "Patrol Boat": {
                ship: new Ship("Patrol Boat", 2),
                coords: null
            }
        }
    }

    resetFleet() {
        Object.values(this.ships).forEach(
            ship => ship.ship.resetHits()
        )
    }

    allShipsSunk() {
        let sunkShips = 0;
        Object.values(this.ships).forEach(
            ship => {
                if (ship.ship.isSunk()) sunkShips++
            }
        )
        return sunkShips === this.NUM_OF_SHIPS;
    }

}