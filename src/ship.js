class Ship {
    constructor(length, x, y, orientation) {
        if (length < 0) {
            throw new Error('Invalid ship length');
        }
        this.length = length;
        this.hits = 0;
        this.x = x;
        this.y = y;
        this.orientation = orientation;
    }

    hit() {
        if (this.hits < this.length) {
            this.hits += 1;
        }
    }

    sinkShip(ship) {
        this.hits = this.length;
    }

    isSunk() {
        return this.hits >= this.length;
    }

    getLength() {
        return this.length;
    }

    getHits() {
        return this.hits;
    }

    getCoordinatesArray() {
        const coordinates = [];
        for (let i = 0; i < this.length; i++) {
            if (this.orientation === 'horizontal') {
                coordinates.push([this.x + i, this.y]);
            } else {
                coordinates.push([this.x, this.y + i]);
            }
        }
        return coordinates;
    }
}

export { Ship };