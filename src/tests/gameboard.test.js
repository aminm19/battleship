import { Gameboard } from '../gameboard.js';

test('makes 10x10 gameboard', () => {
    const gameboard = new Gameboard();
    const board = gameboard.getBoard();
    expect(board.length).toBe(10);
    for (let row of board) {
        expect(row.length).toBe(10);
    }
});

test('places ship on the board correctly', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 4, 'horizontal'); // Place a ship of length 4 at (0,0) horizontally
    const board = gameboard.getBoard();
    expect(board[0][0]).toBe('S');
    expect(board[0][1]).toBe('S');
    expect(board[0][2]).toBe('S');
    expect(board[0][3]).toBe('S');
});

test('registers hits and misses correctly', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 3, 'vertical'); // Place a ship of length 3 at (0,0) vertically
    gameboard.receiveAttack(0, 0); // Hit
    gameboard.receiveAttack(1, 1); // Miss
    const board = gameboard.getBoard();
    expect(board[0][0]).toBe('X'); // Hit marker
    expect(board[1][1]).toBe('O'); // Miss marker
});

test('detects when all ships are sunk', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 2, 'horizontal'); // Place a ship of length 2 at (0,0) horizontally
    gameboard.receiveAttack(0, 0); // Hit
    gameboard.receiveAttack(0, 1); // Hit
    expect(gameboard.allShipsSunk()).toBe(true);
});

test('does not allow overlapping ships', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 3, 'horizontal'); // Place first ship
    expect(() => {
        gameboard.placeShip(0, 1, 4, 'vertical'); // Attempt to place overlapping ship
    }).toThrow('Cannot place ship here, it overlaps with another ship.');
});

test('does not allow ships to be placed out of bounds', () => {
    const gameboard = new Gameboard();
    expect(() => {
        gameboard.placeShip(8, 8, 4, 'horizontal'); // Attempt to place ship out of bounds
    }).toThrow('Cannot place ship here, it goes out of bounds.');
});

test('does not allow attacks out of bounds', () => {
    const gameboard = new Gameboard();
    expect(() => {
        gameboard.receiveAttack(10, 10); // Attempt to attack out of bounds
    }).toThrow('Attack coordinates are out of bounds.');
});

test('does not allow attacking the same position twice', () => {
    const gameboard = new Gameboard();
    gameboard.receiveAttack(5, 5); // First attack
    expect(() => {
        gameboard.receiveAttack(5, 5); // Second attack on the same position
    }).toThrow('This position has already been attacked.');
});

test('places ship vertically on the board correctly', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(2, 3, 5, 'vertical'); // Place a ship of length 5 at (2,3) vertically
    const board = gameboard.getBoard();
    expect(board[2][3]).toBe('S');
    expect(board[3][3]).toBe('S');
    expect(board[4][3]).toBe('S');
    expect(board[5][3]).toBe('S');
    expect(board[6][3]).toBe('S');
});

test('registers multiple hits on different ships correctly', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 2, 'horizontal'); // Place first ship
    gameboard.placeShip(5, 5, 3, 'vertical');   // Place second ship
    gameboard.receiveAttack(0, 0); // Hit first ship
    gameboard.receiveAttack(5, 5); // Hit second ship
    const board = gameboard.getBoard();
    expect(board[0][0]).toBe('X'); // Hit marker for first ship
    expect(board[5][5]).toBe('X'); // Hit marker for second ship
});

test('allShipsSunk returns false when not all ships are sunk', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 2, 'horizontal'); // Place a ship of length 2 at (0,0) horizontally
    gameboard.receiveAttack(0, 0); // Hit
    expect(gameboard.allShipsSunk()).toBe(false);
});

// Tests for new utility methods
test('getShipCells returns correct coordinates for horizontal ship', () => {
    const cells = Gameboard.getShipCells(2, 3, 3, 'horizontal');
    expect(cells).toEqual([[2, 3], [2, 4], [2, 5]]);
});

test('getShipCells returns correct coordinates for vertical ship', () => {
    const cells = Gameboard.getShipCells(2, 3, 3, 'vertical');
    expect(cells).toEqual([[2, 3], [3, 3], [4, 3]]);
});

test('isShipSunkAt returns true when ship is sunk', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 2, 'horizontal');
    gameboard.receiveAttack(0, 0); // Hit
    gameboard.receiveAttack(0, 1); // Hit - ship should be sunk
    expect(gameboard.isShipSunkAt(0, 0)).toBe(true);
    expect(gameboard.isShipSunkAt(0, 1)).toBe(true);
});

test('isShipSunkAt returns false when ship is not sunk', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(0, 0, 2, 'horizontal');
    gameboard.receiveAttack(0, 0); // Hit
    expect(gameboard.isShipSunkAt(0, 0)).toBe(false);
});

test('isShipSunkAt returns false when no ship at coordinates', () => {
    const gameboard = new Gameboard();
    expect(gameboard.isShipSunkAt(5, 5)).toBe(false);
});

test('getShipAt returns ship object when ship exists at coordinates', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(2, 3, 3, 'horizontal');
    const shipObj = gameboard.getShipAt(2, 4);
    expect(shipObj).toBeTruthy();
    expect(shipObj.ship.length).toBe(3);
});

test('getShipAt returns null when no ship at coordinates', () => {
    const gameboard = new Gameboard();
    const shipObj = gameboard.getShipAt(5, 5);
    expect(shipObj).toBeNull();
});

test('getBlockedCoordinates returns coordinates of cells blocked by sunk ships', () => {
    const gameboard = new Gameboard();
    gameboard.placeShip(1, 1, 2, 'horizontal'); // Ship at (1,1) and (1,2)
    gameboard.receiveAttack(1, 1); // Hit
    gameboard.receiveAttack(1, 2); // Hit - ship sunk, adjacent cells blocked
    
    const blocked = gameboard.getBlockedCoordinates();
    expect(blocked.length).toBeGreaterThan(0);
    // Check that some expected adjacent cells are blocked
    expect(blocked).toContainEqual([0, 0]); // Top-left diagonal
    expect(blocked).toContainEqual([1, 0]); // Left of ship
    expect(blocked).toContainEqual([1, 3]); // Right of ship
});