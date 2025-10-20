class Game {
    constructor(player1, player2) {
        this.player1 = player1;
        this.player2 = player2;
        this.currentTurn = player1;
    }

    getCurrentPlayer() {
        return this.currentTurn;
    }

    switchTurn() {
        this.currentTurn = this.currentTurn === this.player1 ? this.player2 : this.player1;
    }

    isGameOver() {
        const allShipsSunk = (player) => {
            return player.gameboard.ships.every(({ ship }) => ship.isSunk());
        };

        return allShipsSunk(this.player1) || allShipsSunk(this.player2);
    }
}