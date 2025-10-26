import { Ship } from './ship';
import { addShipToDOM } from './dom.js';

class Gameboard {
    constructor() {
        this.board = Array.from({ length: 10 }, () => Array(10).fill(null));
        this.ships = [];
    }

    getBoard() {
        return this.board;
    }

    placeShip(x, y, length, orientation) {
        if (orientation === 'horizontal') {
            if (y + length > 10) {
                throw new Error('Cannot place ship here, it goes out of bounds.');
            }
            for (let i = 0; i < length; i++) {
                if (this.board[x][y + i] === 'S' || this.board[x][y + i] === 'N') {
                    throw new Error('Cannot place ship here, it overlaps with another ship.');
                }
            }
            for (let i = 0; i < length; i++) {
                this.board[x][y + i] = 'S';
            }
        } else if (orientation === 'vertical') {
            if (x + length > 10) {
                throw new Error('Cannot place ship here, it goes out of bounds.');
            }
            for (let i = 0; i < length; i++) {
                if (this.board[x + i][y] === 'S' || this.board[x + i][y] === 'N') {
                    throw new Error('Cannot place ship here, it overlaps with another ship.');
                }
            }
            for (let i = 0; i < length; i++) {
                this.board[x + i][y] = 'S';
            }
        } else {
            throw new Error('Invalid orientation. Use "horizontal" or "vertical".');
        }
        const ship = new Ship(length);
        const coordinates = this.getShipCoordinates(x, y, length, orientation);
        this.makeNullOnBoardN(coordinates);
        this.ships.push({ ship, coordinates });
    }

    getShipCoordinates(x, y, length, orientation) {
        const coords = [];
        for (let i = 0; i < length; i++) {
            if (orientation === 'horizontal') {
                coords.push([x, y + i]);
            } else {
                coords.push([x + i, y]);
            }
        }
        return coords;
    }

    receiveAttack(x, y) {
        if (x < 0 || x >= 10 || y < 0 || y >= 10) {
            throw new Error('Attack coordinates are out of bounds.');
        }
        if (this.board[x][y] === 'X' || this.board[x][y] === 'O') {
            throw new Error('This position has already been attacked.');
        }
        if (this.board[x][y] === 'S') {
            this.board[x][y] = 'X'; // Hit marker
            this.registerHitOnShip(x, y);
        } else if (this.board[x][y] === null || this.board[x][y] === 'N') {
            this.board[x][y] = 'O'; // Miss marker (includes adjacent squares marked as 'N')
        }
    }

    registerHitOnShip(x, y) {
        for (let shipObj of this.ships) {
            for (let coord of shipObj.coordinates) {
                if (coord[0] === x && coord[1] === y) {
                    shipObj.ship.hit();
                    // Check if ship is now sunk and mark adjacent squares
                    if (shipObj.ship.isSunk()) {
                        this.makeNullOnBoardM(shipObj.coordinates);
                    }
                    return;
                }
            }
        }
    }

    makeNullOnBoardN(coordinates) {
        for (let coord of coordinates) {
            // Only mark adjacent squares that are currently null
            if (coord[0] - 1 >= 0 && coord[1] - 1 >= 0 && this.board[coord[0]-1][coord[1]-1] === null) {
                this.board[coord[0]-1][coord[1]-1] = 'N'; // Mark adjacent squares as N for a non sunk ship
            }
            if (coord[0] - 1 >= 0 && this.board[coord[0]-1][coord[1]] === null) {
                this.board[coord[0]-1][coord[1]] = 'N';
            }
            if (coord[0] - 1 >= 0 && coord[1] + 1 < 10 && this.board[coord[0]-1][coord[1]+1] === null) {
                this.board[coord[0]-1][coord[1]+1] = 'N';
            }
            if (coord[1] - 1 >= 0 && this.board[coord[0]][coord[1]-1] === null) {
                this.board[coord[0]][coord[1]-1] = 'N';
            }
            if (coord[1] + 1 < 10 && this.board[coord[0]][coord[1]+1] === null) {
                this.board[coord[0]][coord[1]+1] = 'N';
            }
            if (coord[0] + 1 < 10 && coord[1] - 1 >= 0 && this.board[coord[0]+1][coord[1]-1] === null) {
                this.board[coord[0]+1][coord[1]-1] = 'N';
            }
            if (coord[0] + 1 < 10 && this.board[coord[0]+1][coord[1]] === null) {
                this.board[coord[0]+1][coord[1]] = 'N';
            }
            if (coord[0] + 1 < 10 && coord[1] + 1 < 10 && this.board[coord[0]+1][coord[1]+1] === null) {
                this.board[coord[0]+1][coord[1]+1] = 'N';
            }
        }
    }

    makeNullOnBoardM(coordinates) {
        for (let coord of coordinates) {
            // Only mark adjacent squares that are not ship squares
            if (coord[0] - 1 >= 0 && coord[1] - 1 >= 0 && this.board[coord[0]-1][coord[1]-1] !== 'S' && this.board[coord[0]-1][coord[1]-1] !== 'X') {
                this.board[coord[0]-1][coord[1]-1] = 'M'; // Mark adjacent squares as M for a sunk ship
            }
            if (coord[0] - 1 >= 0 && this.board[coord[0]-1][coord[1]] !== 'S' && this.board[coord[0]-1][coord[1]] !== 'X') {
                this.board[coord[0]-1][coord[1]] = 'M';
            }
            if (coord[0] - 1 >= 0 && coord[1] + 1 < 10 && this.board[coord[0]-1][coord[1]+1] !== 'S' && this.board[coord[0]-1][coord[1]+1] !== 'X') {
                this.board[coord[0]-1][coord[1]+1] = 'M';
            }
            if (coord[1] - 1 >= 0 && this.board[coord[0]][coord[1]-1] !== 'S' && this.board[coord[0]][coord[1]-1] !== 'X') {
                this.board[coord[0]][coord[1]-1] = 'M';
            }
            if (coord[1] + 1 < 10 && this.board[coord[0]][coord[1]+1] !== 'S' && this.board[coord[0]][coord[1]+1] !== 'X') {
                this.board[coord[0]][coord[1]+1] = 'M';
            }
            if (coord[0] + 1 < 10 && coord[1] - 1 >= 0 && this.board[coord[0]+1][coord[1]-1] !== 'S' && this.board[coord[0]+1][coord[1]-1] !== 'X') {
                this.board[coord[0]+1][coord[1]-1] = 'M';
            }
            if (coord[0] + 1 < 10 && this.board[coord[0]+1][coord[1]] !== 'S' && this.board[coord[0]+1][coord[1]] !== 'X') {
                this.board[coord[0]+1][coord[1]] = 'M';
            }
            if (coord[0] + 1 < 10 && coord[1] + 1 < 10 && this.board[coord[0]+1][coord[1]+1] !== 'S' && this.board[coord[0]+1][coord[1]+1] !== 'X') {
                this.board[coord[0]+1][coord[1]+1] = 'M';
            }
        }
    }

    allShipsSunk() {
        return this.ships.every(shipObj => shipObj.ship.isSunk());
    }

    // Utility method to get ship cells based on position and orientation
    static getShipCells(x, y, length, orientation) {
        const cells = [];
        for (let i = 0; i < length; i++) {
            if (orientation === 'horizontal') {
                cells.push([x, y + i]);
            } else {
                cells.push([x + i, y]);
            }
        }
        return cells;
    }

    // Check if ship at given coordinates is sunk
    isShipSunkAt(x, y) {
        for (let shipObj of this.ships) {
            for (let coord of shipObj.coordinates) {
                if (coord[0] === x && coord[1] === y) {
                    return shipObj.ship.isSunk();
                }
            }
        }
        return false;
    }

    // Get ship object at given coordinates
    getShipAt(x, y) {
        for (let shipObj of this.ships) {
            for (let coord of shipObj.coordinates) {
                if (coord[0] === x && coord[1] === y) {
                    return shipObj;
                }
            }
        }
        return null;
    }

    // Get all coordinates that should be marked as blocked (missed cells around sunk ships)
    getBlockedCoordinates() {
        const blocked = [];
        for (let x = 0; x < 10; x++) {
            for (let y = 0; y < 10; y++) {
                if (this.board[x][y] === 'M') {
                    blocked.push([x, y]);
                }
            }
        }
        return blocked;
    }
}

export { Gameboard };