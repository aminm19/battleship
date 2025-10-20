class Ship {
    constructor(length) {
        if (length < 0) {
            throw new Error('Invalid ship length');
        }
        this.length = length;
        this.hits = 0;
    }

    hit() {
        if (this.hits < this.length) {
            this.hits += 1;
        }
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
}