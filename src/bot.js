// Bot AI logic for Battleship game

class Bot {
    constructor() {
        this.lastHit = null;
        this.targetQueue = [];
        this.huntMode = false;
        this.shipDirection = null; // 'horizontal' or 'vertical'
        this.shipHits = []; // Track all hits on current target ship
    }

    // Get adjacent coordinates in all four directions
    getAdjacentCoords(x, y) {
        const coords = [];
        // Up, Down, Left, Right
        const directions = [
            { x: x - 1, y: y },     // Up
            { x: x + 1, y: y },     // Down  
            { x: x, y: y - 1 },     // Left
            { x: x, y: y + 1 }      // Right
        ];
        
        directions.forEach(coord => {
            if (coord.x >= 0 && coord.x < 10 && coord.y >= 0 && coord.y < 10) {
                coords.push(coord);
            }
        });
        
        return coords;
    }

    // Get coordinates in a specific direction from a starting point
    getDirectionalCoords(x, y, direction) {
        const coords = [];
        
        if (direction === 'horizontal') {
            // Continue left and right
            for (let newY = y - 1; newY >= 0; newY--) {
                coords.push({ x, y: newY });
            }
            for (let newY = y + 1; newY < 10; newY++) {
                coords.push({ x, y: newY });
            }
        } else if (direction === 'vertical') {
            // Continue up and down
            for (let newX = x - 1; newX >= 0; newX--) {
                coords.push({ x: newX, y });
            }
            for (let newX = x + 1; newX < 10; newX++) {
                coords.push({ x: newX, y });
            }
        }
        
        return coords;
    }

    // Determine ship direction from two hits
    determineDirection(hit1, hit2) {
        if (hit1.x === hit2.x) {
            return 'horizontal'; // Same row, different columns
        } else if (hit1.y === hit2.y) {
            return 'vertical'; // Same column, different rows
        }
        return null;
    }

    // Check if a coordinate is valid for attack (not hit, miss, or blocked)
    isValidTarget(x, y, gameboard) {
        const board = gameboard.getBoard();
        return board[x][y] !== 'X' && board[x][y] !== 'O' && board[x][y] !== 'M';
    }

    // Smart attack strategy with hunt and target mode
    makeSmartAttack(gameboard) {
        const board = gameboard.getBoard();
        
        // If we have targets queued up, attack them
        if (this.targetQueue.length > 0) {
            for (let i = 0; i < this.targetQueue.length; i++) {
                const target = this.targetQueue[i];
                // Skip cells that are already attacked (X, O) or blocked adjacent to sunk ships (M)
                if (this.isValidTarget(target.x, target.y, gameboard)) {
                    // Remove this target from queue and return it
                    this.targetQueue.splice(i, 1);
                    return target;
                }
            }
            // All queued targets were invalid, clear queue
            this.targetQueue = [];
        }
        
        // Fall back to random attack
        return this.makeRandomAttack(gameboard);
    }

    // Simple random attack strategy
    makeRandomAttack(gameboard) {
        let attacked = false;
        let attempts = 0;
        let attackCoords = null;
        
        while (!attacked && attempts < 100) {
            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);
            
            // Check gameboard state instead of DOM classes
            if (this.isValidTarget(x, y, gameboard)) {
                attackCoords = { x, y };
                attacked = true;
            } else {
                attempts++;
            }
        }
        
        return attackCoords;
    }

    // Handle the result of an attack
    processAttackResult(x, y, wasHit, gameboard) {
        if (wasHit) {
            this.huntMode = true;
            this.shipHits.push({ x, y });
            
            if (this.shipHits.length === 1) {
                // First hit on this ship - add all adjacent cells to target queue
                const adjacent = this.getAdjacentCoords(x, y);
                this.targetQueue = adjacent.filter(coord => 
                    this.isValidTarget(coord.x, coord.y, gameboard)
                );
            } else if (this.shipHits.length === 2) {
                // Second hit - determine direction and focus on ship ends only
                const direction = this.determineDirection(this.shipHits[0], this.shipHits[1]);
                this.shipDirection = direction;
                
                if (direction) {
                    // Clear old targets and focus on the ends of the known ship
                    this.targetQueue = [];
                    const endTargets = this.getShipEndTargets();
                    this.targetQueue = endTargets.filter(coord => 
                        this.isValidTarget(coord.x, coord.y, gameboard)
                    );
                }
            } else {
                // Third+ hit - focus on ship ends only
                if (this.shipDirection) {
                    // Clear old targets and refocus on ship ends
                    this.targetQueue = [];
                    const endTargets = this.getShipEndTargets();
                    this.targetQueue = endTargets.filter(coord => 
                        this.isValidTarget(coord.x, coord.y, gameboard)
                    );
                }
            }
        } else {
            // Miss - handle different cases based on hunt progress
            if (this.huntMode) {
                if (this.shipHits.length === 1) {
                    // First hit, just remove the missed coordinate from queue
                    this.targetQueue = this.targetQueue.filter(target => !(target.x === x && target.y === y));
                } else if (this.shipDirection) {
                    // We know the ship direction but missed - we hit the end of the ship in this direction
                    // Remove all targets in the direction of the miss and focus on the opposite direction
                    this.pruneTargetsAfterMiss(x, y, gameboard);
                }
            }
        }
    }

    // Get the end coordinates of known ship hits (where we should attack next)
    getShipEndTargets() {
        if (!this.shipDirection || this.shipHits.length < 2) return [];
        
        const targets = [];
        
        if (this.shipDirection === 'horizontal') {
            // Sort by y coordinate to find leftmost and rightmost hits
            const sortedHits = [...this.shipHits].sort((a, b) => a.y - b.y);
            const leftmost = sortedHits[0];
            const rightmost = sortedHits[sortedHits.length - 1];
            const row = leftmost.x; // All hits should be in same row
            
            // Add target to the left of leftmost hit
            if (leftmost.y > 0) {
                targets.push({ x: row, y: leftmost.y - 1 });
            }
            // Add target to the right of rightmost hit
            if (rightmost.y < 9) {
                targets.push({ x: row, y: rightmost.y + 1 });
            }
        } else if (this.shipDirection === 'vertical') {
            // Sort by x coordinate to find topmost and bottommost hits
            const sortedHits = [...this.shipHits].sort((a, b) => a.x - b.x);
            const topmost = sortedHits[0];
            const bottommost = sortedHits[sortedHits.length - 1];
            const col = topmost.y; // All hits should be in same column
            
            // Add target above topmost hit
            if (topmost.x > 0) {
                targets.push({ x: topmost.x - 1, y: col });
            }
            // Add target below bottommost hit
            if (bottommost.x < 9) {
                targets.push({ x: bottommost.x + 1, y: col });
            }
        }
        
        return targets;
    }

    // Remove targets beyond a miss and refocus on ship ends
    pruneTargetsAfterMiss(missX, missY, gameboard) {
        if (!this.shipDirection || this.shipHits.length < 2) {
            // Just remove the miss coordinate if we don't have direction yet
            this.targetQueue = this.targetQueue.filter(target => !(target.x === missX && target.y === missY));
            return;
        }
        
        // When we miss after determining direction, we need to stop pursuing that direction
        // and only focus on the opposite end of the ship
        this.targetQueue = [];
        
        // Get the ship end targets (only the ends of known hits)
        const endTargets = this.getShipEndTargets();
        endTargets.forEach(target => {
            if (this.isValidTarget(target.x, target.y, gameboard)) {
                // Make sure we're not adding the miss coordinate back
                if (!(target.x === missX && target.y === missY)) {
                    this.targetQueue.push(target);
                }
            }
        });
    }

    // Reset hunt mode when ship is sunk
    resetHuntMode() {
        this.huntMode = false;
        this.shipDirection = null;
        this.shipHits = [];
        this.targetQueue = [];
    }

    // Auto-place ships randomly on the enemy gameboard
    autoPlaceShips(gameboard) {
        const shipsToPlace = [4, 4, 3, 3, 2]; // Two 4s, two 3s, one 2
        
        for (let length of shipsToPlace) {
            let placed = false;
            let attempts = 0;
            
            while (!placed && attempts < 100) {
                const x = Math.floor(Math.random() * 10);
                const y = Math.floor(Math.random() * 10);
                const orientation = Math.random() < 0.5 ? 'horizontal' : 'vertical';
                
                try {
                    gameboard.placeShip(x, y, length, orientation);
                    placed = true;
                } catch (error) {
                    attempts++;
                }
            }
        }
    }

    // Check if a ship was sunk at the given coordinates
    isShipSunk(gameboard, x, y) {
        for (let shipObj of gameboard.ships) {
            for (let coord of shipObj.coordinates) {
                if (coord[0] === x && coord[1] === y) {
                    return shipObj.ship.isSunk();
                }
            }
        }
        return false;
    }

    // Execute an AI attack turn
    attackTurn(game, gameState, updateAttackUI, endGame, updateGameStatus, endAITurn = null) {
        if (game.isGameOver()) return;
        
        const attackCoords = this.makeSmartAttack(gameState.playerGameboard);
        
        if (attackCoords) {
            try {
                const aiPlayer = game.getCurrentPlayer();
                aiPlayer.attack(gameState.playerGameboard, attackCoords.x, attackCoords.y);
                
                updateAttackUI('player-board', attackCoords.x, attackCoords.y);
                
                // Check for game over
                if (game.isGameOver()) {
                    endGame();
                    if (endAITurn) endAITurn(); // Make sure to end AI turn even on game over
                    return;
                }
                
                // Check if attack was a hit or miss
                const board = gameState.playerGameboard.getBoard();
                const wasHit = board[attackCoords.x][attackCoords.y] === 'X';
                
                // Process the attack result for AI learning
                this.processAttackResult(attackCoords.x, attackCoords.y, wasHit, gameState.playerGameboard);
                
                // Check if ship was sunk
                if (wasHit && this.isShipSunk(gameState.playerGameboard, attackCoords.x, attackCoords.y)) {
                    this.resetHuntMode(); // Ship sunk, return to hunting mode
                    updateGameStatus('AI sunk your ship! AI attacks again...');
                } else if (wasHit) {
                    // Hit but not sunk! AI gets another turn
                    const hitCount = this.shipHits.length;
                    if (hitCount === 1) {
                        updateGameStatus('AI hit your ship! AI is targeting adjacent cells...');
                    } else {
                        updateGameStatus(`AI hit your ship again! AI is following the ${this.shipDirection || 'ship'} pattern...`);
                    }
                } else {
                    // Miss! Switch back to player
                    game.switchTurn();
                    updateGameStatus('Your turn - Click on enemy board to attack!');
                    if (endAITurn) endAITurn(); // End AI turn and re-enable player input
                    return; // Exit early on miss
                }
                
                // Hit or sunk - schedule another AI attack
                setTimeout(() => {
                    this.attackTurn(game, gameState, updateAttackUI, endGame, updateGameStatus, endAITurn);
                }, 1500); // Slightly longer delay for AI consecutive attacks
                
            } catch (error) {
                console.error('AI attack failed:', error);
                // On error, end AI turn
                if (endAITurn) endAITurn();
            }
        }
    }
}

export { Bot };
