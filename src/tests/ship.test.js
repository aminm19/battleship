import { Ship } from '../ship';

test('creates ship with correct length', () => {
    const ship = new Ship(4, 0, 0, 'horizontal');
    expect(ship.getLength()).toBe(4);
});

test('records hits on the ship', () => {
    const ship = new Ship(3, 0, 0, 'horizontal');
    ship.hit();
    ship.hit();
    expect(ship.getHits()).toBe(2);
});

test('identifies when ship is sunk', () => {
    const ship = new Ship(2, 0, 0, 'horizontal');
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('does not exceed hits beyond length', () => {
    const ship = new Ship(2, 0, 0, 'horizontal');
    ship.hit();
    ship.hit();
    ship.hit(); // Extra hit
    expect(ship.getHits()).toBe(2); // Hits should not exceed length
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 1 and sinks it', () => {
    const ship = new Ship(1, 0, 0, 'horizontal');
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 5 and records hits correctly', () => {
    const ship = new Ship(5, 0, 0, 'horizontal');
    for (let i = 0; i < 5; i++) {
        ship.hit();
    }
    expect(ship.getHits()).toBe(5);
    expect(ship.isSunk()).toBe(true);
});

test('creates vertical ship and checks hits', () => {
    const ship = new Ship(3, 3, 3, 'vertical');
    ship.hit();
    ship.hit();
    expect(ship.getHits()).toBe(2);
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 0 and checks sunk status', () => {
    const ship = new Ship(0, 0, 0, 'horizontal');
    expect(ship.isSunk()).toBe(true); // A ship of length 0 is considered sunk
});

test('creates ship with negative length and checks behavior', () => {
    expect(() => {
        new Ship(-3, 0, 0, 'horizontal');
    }).toThrow('Invalid ship length');
});