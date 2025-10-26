import { Gameboard } from "./gameboard";

class Player {
    constructor(name) {
        this.name = name;
        this.attackedCoordinates = new Set();
    }

    getName() {
        return this.name;
    }

    attack(gameboard, x, y) {
        if (x < 0 || x >= 10 || y < 0 || y >= 10) {
            throw new Error('Attack coordinates are out of bounds.');
        }
        let gb = gameboard.getBoard();
        if(gb[x][y] === 'M') {
            throw new Error('Cannot attack adjacent to a sunk ship.');
        }
        const coordKey = `${x},${y}`;
        if (this.attackedCoordinates.has(coordKey)) {
            throw new Error('This coordinate has already been attacked.');
        }
        this.attackedCoordinates.add(coordKey);
        gameboard.receiveAttack(x, y);
    }
}

export { Player };