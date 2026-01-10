import Gameboard from '../src/gameboard'

test('Place Carrier vertically at (0,0)', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "y");

    for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
        expect(board.grid[i][0].ship).toBe(board.fleet.ships["Carrier"].ship)
    }
})

test('Place Carrier vertically at (6,0)', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [6,0], "y");

    for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
        expect(board.grid[i + 5][0].ship).toBe(board.fleet.ships["Carrier"].ship)
    }
})

test('Place Carrier horizontally at (0,0)', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "x");

    for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
        expect(board.grid[0][i].ship).toBe(board.fleet.ships["Carrier"].ship)
    }
})

test('Place Carrier horizontally at (0,6)', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [0,6], "x");

    for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
        expect(board.grid[0][i + 5].ship).toBe(board.fleet.ships["Carrier"].ship)
    }
})

describe('Placing multiple ships', () => {
    test('Place Carrier and Destroyer horizontally at (0,0)', () => {
        let board = new Gameboard();
        board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "x");
        board.placeShip(board.fleet.ships["Destroyer"].ship, [0,0], "x");
        for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
            expect(board.grid[0][i].ship).toBe(board.fleet.ships["Carrier"].ship)
        }
    })
    
    test('Place Carrier horizontally at (0,1) and Destroyer horizontally at (0,0)', () => {
        let board = new Gameboard();
        board.placeShip(board.fleet.ships["Carrier"].ship, [0,1], "x");
        board.placeShip(board.fleet.ships["Destroyer"].ship, [0,0], "x");
        expect(board.grid[0][0].ship).toBe(null)
        expect(board.grid[0][1].ship).toBe(board.fleet.ships["Carrier"].ship)
    })
    
    test('Place Carrier horizontally at (0,0) and Destroyer vertically at (1,0)', () => {
        let board = new Gameboard();
        board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "x");
        board.placeShip(board.fleet.ships["Destroyer"].ship, [1,0], "y");
        for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
            expect(board.grid[0][i].ship).toBe(board.fleet.ships["Carrier"].ship)
        }
        for (let i = 0; i < board.fleet.ships["Destroyer"].ship.length; i++) {
            expect(board.grid[i + 1][0].ship).toBe(board.fleet.ships["Destroyer"].ship)
        }
    })

    test('Place Carrier horizontally at (1,0) and Destroyer vertically at (0,0)', () => {
        let board = new Gameboard();
        board.placeShip(board.fleet.ships["Carrier"].ship, [1,0], "x");
        board.placeShip(board.fleet.ships["Destroyer"].ship, [0,0], "y");
        expect(board.grid[0][0].ship).toBe(null)
        expect(board.grid[1][0].ship).toBe(board.fleet.ships["Carrier"].ship)
    })
    
    test('Place Carrier horizontally at (0,0), Destroyer vertically at (1,0), and Battleship horizontally at (0,5)', () => {
        let board = new Gameboard();
        board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "x");
        board.placeShip(board.fleet.ships["Destroyer"].ship, [1,0], "y");
        board.placeShip(board.fleet.ships["Battleship"].ship, [0,5], "x");
        for (let i = 0; i < board.fleet.ships["Carrier"].ship.length; i++) {
            expect(board.grid[0][i].ship).toBe(board.fleet.ships["Carrier"].ship)
        }
        for (let i = 0; i < board.fleet.ships["Destroyer"].ship.length; i++) {
            expect(board.grid[i + 1][0].ship).toBe(board.fleet.ships["Destroyer"].ship)
        }
        for (let i = 0; i < board.fleet.ships["Battleship"].ship.length; i++) {
            expect(board.grid[0][i + 5].ship).toBe(board.fleet.ships["Battleship"].ship)
        }
    })
})

test('Board receives attack and hits ship', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "y");

    board.receiveAttack([0,0]);

    expect(board.grid[0][0].attacked).toBeTruthy();
    expect(board.fleet.ships["Carrier"].ship.hits).toBe(1); 
})

test('Board receives attack and misses ship', () => {
    let board = new Gameboard();

    board.placeShip(board.fleet.ships["Carrier"].ship, [0,0], "y");

    board.receiveAttack([0,1]);

    expect(board.grid[0][0].attacked).toBeFalsy();
    expect(board.grid[0][1].attacked).toBeTruthy();
    expect(board.fleet.ships["Carrier"].ship.hits).toBe(0);
})

test('Board receives attack to already attacked spot', () => {
    let board = new Gameboard();

    board.receiveAttack([0,0]);
    expect(board.receiveAttack([0,0])).toBeFalsy();
})

test('Ships are placed randomly: All ships sink and fleet resets correctly', () => {
    let board = new Gameboard();

    board.placeShipsRandom();
    expect(board.fleet.ships["Carrier"].ship.isSunk()).toBeFalsy(); 
    expect(board.fleet.ships["Destroyer"].ship.isSunk()).toBeFalsy(); 
    expect(board.fleet.ships["Battleship"].ship.isSunk()).toBeFalsy();
    expect(board.fleet.ships["Submarine"].ship.isSunk()).toBeFalsy(); 
    expect(board.fleet.ships["Patrol Boat"].ship.isSunk()).toBeFalsy(); 

    for (let r = 0; r < board.GRID_DIMENSIONS[0]; r++) {
        for (let c = 0; c < board.GRID_DIMENSIONS[1]; c++) {
            board.receiveAttack([r,c]);
        }
    }
    expect(board.fleet.ships["Carrier"].ship.isSunk()).toBeTruthy(); 
    expect(board.fleet.ships["Destroyer"].ship.isSunk()).toBeTruthy(); 
    expect(board.fleet.ships["Battleship"].ship.isSunk()).toBeTruthy();
    expect(board.fleet.ships["Submarine"].ship.isSunk()).toBeTruthy(); 
    expect(board.fleet.ships["Patrol Boat"].ship.isSunk()).toBeTruthy(); 
    
    expect(board.fleet.allShipsSunk()).toBeTruthy();
    board.clearBoard();
    expect(board.fleet.allShipsSunk()).toBeFalsy();
})