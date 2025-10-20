import { Ship } from '../ship';

test('creates ship with correct length', () => {
    const ship = Ship(4);
    expect(ship.getLength()).toBe(4);
});

test('records hits on the ship', () => {
    const ship = Ship(3);
    ship.hit();
    ship.hit();
    expect(ship.getHits()).toBe(2);
});

test('identifies when ship is sunk', () => {
    const ship = Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('does not exceed hits beyond length', () => {
    const ship = Ship(2);
    ship.hit();
    ship.hit();
    ship.hit(); // Extra hit
    expect(ship.getHits()).toBe(2); // Hits should not exceed length
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 1 and sinks it', () => {
    const ship = Ship(1);
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 5 and records hits correctly', () => {
    const ship = Ship(5);
    for (let i = 0; i < 5; i++) {
        ship.hit();
    }
    expect(ship.getHits()).toBe(5);
    expect(ship.isSunk()).toBe(true);
});

test('creates ship of length 0 and checks sunk status', () => {
    const ship = Ship(0);
    expect(ship.isSunk()).toBe(true); // A ship of length 0 is considered sunk
});

test('creates ship with negative length and checks behavior', () => {
    expect(() => {
        Ship(-3);
    }).toThrow('Invalid ship length');
});