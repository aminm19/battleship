import { Player } from '../player.js';

test('creates a player with a name', () => {
    const player = Player('Alice');
    expect(player.getName()).toBe('Alice');
});

test('player can attack opponent gameboard', () => {
    const player1 = Player('Alice');
    const mockGameboard = {
        receiveAttack: jest.fn(),
    };
    player1.attack(mockGameboard, 0, 0);
    expect(mockGameboard.receiveAttack).toHaveBeenCalledWith(0, 0);
});

test('player cannot attack the same coordinates twice', () => {
    const player1 = Player('Alice');
    const mockGameboard = {
        receiveAttack: jest.fn(),
    };
    player1.attack(mockGameboard, 0, 0);
    expect(() => {
        player1.attack(mockGameboard, 0, 0);
    }).toThrow('This coordinate has already been attacked.');
});

test('player can attack different coordinates', () => {
    const player1 = Player('Alice');
    const mockGameboard = {
        receiveAttack: jest.fn(),
    };
    player1.attack(mockGameboard, 0, 0);
    player1.attack(mockGameboard, 1, 1);
    expect(mockGameboard.receiveAttack).toHaveBeenCalledWith(0, 0);
    expect(mockGameboard.receiveAttack).toHaveBeenCalledWith(1, 1);
});

test('different players maintain separate attack histories', () => {
    const player1 = Player('Alice');
    const player2 = Player('Bob');
    const mockGameboard = {
        receiveAttack: jest.fn(),
    };
    player1.attack(mockGameboard, 0, 0);
    expect(() => {
        player2.attack(mockGameboard, 0, 0);
    }).not.toThrow();
});

test('player cannot attack out of bounds coordinates', () => {
    const player1 = Player('Alice');
    const mockGameboard = {
        receiveAttack: jest.fn(),
    };
    expect(() => {
        player1.attack(mockGameboard, -1, 0);
    }).toThrow('Attack coordinates are out of bounds.');
    expect(() => {
        player1.attack(mockGameboard, 0, 10);
    }).toThrow('Attack coordinates are out of bounds.');
});

test('player cannot attack square adjacent to sunk ship', () => {
    const player1 = Player('Alice');
    const mockGameboard = {
        receiveAttack: jest.fn(),
        isAdjacentToSunkShip: jest.fn().mockReturnValue(true),
    };
    expect(() => {
        player1.attack(mockGameboard, 2, 2);
    }).toThrow('Cannot attack adjacent to a sunk ship.');
});