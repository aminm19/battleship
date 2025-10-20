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
                if (this.board[x][y + i] === 'S') {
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
                if (this.board[x + i][y] === 'S') {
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
        this.ships.push({ ship, coordinates: this.getShipCoordinates(x, y, length, orientation) });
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
        if (this.board[x][y] === 'S') {
            this.board[x][y] = 'X'; // Hit marker
            this.registerHitOnShip(x, y);
        } else if (this.board[x][y] === null) {
            this.board[x][y] = 'O'; // Miss marker
        }
    }

    registerHitOnShip(x, y) {
        for (let shipObj of this.ships) {
            for (let coord of shipObj.coordinates) {
                if (coord[0] === x && coord[1] === y) {
                    shipObj.ship.hit();
                    return;
                }
            }
        }
    }

    allShipsSunk() {
        return this.ships.every(shipObj => shipObj.ship.isSunk());
    }
}

export { Gameboard };