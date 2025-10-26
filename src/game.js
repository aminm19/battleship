import { Player } from "./player.js";
import { Gameboard } from "./gameboard.js";
import { Bot } from "./bot.js";

class Game {
    constructor(player1, player2) {
        this.player1 = player1;
        this.player2 = player2;
        this.currentTurn = player1;
        
        // Game phases
        this.placementPhase = true;
        this.gamePhase = false;
        
        // Ship placement configuration
        this.shipsToPlace = [
            { length: 4, count: 2, placed: 0 },
            { length: 3, count: 2, placed: 0 },
            { length: 2, count: 1, placed: 0 }
        ];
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

    // ===== PLACEMENT PHASE METHODS =====

    getCurrentShipToPlace() {
        for (let ship of this.shipsToPlace) {
            if (ship.placed < ship.count) {
                return ship;
            }
        }
        return null; // All ships placed
    }

    allShipsPlaced() {
        return this.shipsToPlace.every(ship => ship.placed >= ship.count);
    }

    autoPlaceAllShips(gameboard, onShipPlaced = null) {
        // Auto-place remaining ships randomly
        for (let shipType of this.shipsToPlace) {
            while (shipType.placed < shipType.count) {
                let placed = false;
                let attempts = 0;
                
                while (!placed && attempts < 100) {
                    const x = Math.floor(Math.random() * 10);
                    const y = Math.floor(Math.random() * 10);
                    const orientation = Math.random() < 0.5 ? 'horizontal' : 'vertical';
                    
                    try {
                        gameboard.placeShip(x, y, shipType.length, orientation);
                        shipType.placed++;
                        placed = true;
                        
                        // Callback for DOM updates
                        if (onShipPlaced) {
                            onShipPlaced(x, y, shipType.length, orientation);
                        }
                    } catch (error) {
                        attempts++;
                    }
                }
            }
        }
    }



    endPlacementPhase() {
        this.placementPhase = false;
        this.gamePhase = true;
    }

    startGamePhase(playerGameboard, enemyGameboard) {
        // Initialize players with their gameboards
        this.player1.gameboard = playerGameboard;
        this.player2.gameboard = enemyGameboard;
        
        // Auto-place enemy ships (hidden)
        const bot = new Bot();
        bot.autoPlaceShips(enemyGameboard);
        
        // End placement phase
        this.endPlacementPhase();
        
        return this; // Return game instance for chaining
    }

    // ===== STATIC FACTORY METHODS =====
    
    static createNewGame() {
        const player1 = new Player('Human');
        const player2 = new Player('AI');
        return new Game(player1, player2);
    }

    static createGameWithGameboards() {
        const game = Game.createNewGame();
        const playerGameboard = new Gameboard();
        const enemyGameboard = new Gameboard();
        
        return {
            game,
            playerGameboard,
            enemyGameboard
        };
    }

    static resetGameState(gameState) {
        // Reset game state properties
        gameState.placementPhase = true;
        gameState.currentOrientation = 'horizontal';
        gameState.currentShipIndex = 0;
        gameState.aiTurn = false;
        
        // Create new game instance and fresh bot
        gameState.game = Game.createNewGame();
        gameState.bot = new Bot();
        gameState.shipsToPlace = gameState.game.shipsToPlace;
        
        return gameState;
    }
}

export { Game };