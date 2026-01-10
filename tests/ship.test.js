import Ship from '../src/ship'

test('Ship sinks', () => {
    let ship = new Ship("Patrol", 2);

    expect(ship.isSunk()).toBeFalsy();
    ship.hit()
    expect(ship.isSunk()).toBeFalsy();
    ship.hit()
    expect(ship.isSunk()).toBeTruthy();
    ship.resetHits()
    expect(ship.isSunk()).toBeFalsy();
})