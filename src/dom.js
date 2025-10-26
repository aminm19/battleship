import { Gameboard } from './gameboard.js';
import { Player } from './player.js';
import { Game } from './game.js';
import { Bot } from './bot.js';

// Game state object - now mainly for DOM state
const gameState = {
    placementPhase: true,
    currentOrientation: 'horizontal',
    currentShipIndex: 0,
    playerGameboard: null,
    enemyGameboard: null,
    game: null,
    bot: new Bot(),
    shipsToPlace: null, // Will be set to game.shipsToPlace
    aiTurn: false // Flag to prevent player clicks during AI turn
};

function loadMainPage() {
    const mainContent = document.getElementById('app-container');
    mainContent.innerHTML = `<header>
            <h1><a href='https://github.com/aminm19/battleship'>Battleship</a></h1>
        </header>

        <main class="game-area">
            <div class="boards-container">
                <!-- Player Board -->
                <div class="board-section">
                    <h2>Your board</h2>
                    <div class="board-container">
                        <div class="board player-board" id="player-board">
                            <!-- 10x10 grid for player's ships -->
                            <div class="row">
                                <div class="cell" data-x="0" data-y="0"></div>
                                <div class="cell" data-x="0" data-y="1"></div>
                                <div class="cell" data-x="0" data-y="2"></div>
                                <div class="cell" data-x="0" data-y="3"></div>
                                <div class="cell" data-x="0" data-y="4"></div>
                                <div class="cell" data-x="0" data-y="5"></div>
                                <div class="cell" data-x="0" data-y="6"></div>
                                <div class="cell" data-x="0" data-y="7"></div>
                                <div class="cell" data-x="0" data-y="8"></div>
                                <div class="cell" data-x="0" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="1" data-y="0"></div>
                                <div class="cell" data-x="1" data-y="1"></div>
                                <div class="cell" data-x="1" data-y="2"></div>
                                <div class="cell" data-x="1" data-y="3"></div>
                                <div class="cell" data-x="1" data-y="4"></div>
                                <div class="cell" data-x="1" data-y="5"></div>
                                <div class="cell" data-x="1" data-y="6"></div>
                                <div class="cell" data-x="1" data-y="7"></div>
                                <div class="cell" data-x="1" data-y="8"></div>
                                <div class="cell" data-x="1" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="2" data-y="0"></div>
                                <div class="cell" data-x="2" data-y="1"></div>
                                <div class="cell" data-x="2" data-y="2"></div>
                                <div class="cell" data-x="2" data-y="3"></div>
                                <div class="cell" data-x="2" data-y="4"></div>
                                <div class="cell" data-x="2" data-y="5"></div>
                                <div class="cell" data-x="2" data-y="6"></div>
                                <div class="cell" data-x="2" data-y="7"></div>
                                <div class="cell" data-x="2" data-y="8"></div>
                                <div class="cell" data-x="2" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="3" data-y="0"></div>
                                <div class="cell" data-x="3" data-y="1"></div>
                                <div class="cell" data-x="3" data-y="2"></div>
                                <div class="cell" data-x="3" data-y="3"></div>
                                <div class="cell" data-x="3" data-y="4"></div>
                                <div class="cell" data-x="3" data-y="5"></div>
                                <div class="cell" data-x="3" data-y="6"></div>
                                <div class="cell" data-x="3" data-y="7"></div>
                                <div class="cell" data-x="3" data-y="8"></div>
                                <div class="cell" data-x="3" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="4" data-y="0"></div>
                                <div class="cell" data-x="4" data-y="1"></div>
                                <div class="cell" data-x="4" data-y="2"></div>
                                <div class="cell" data-x="4" data-y="3"></div>
                                <div class="cell" data-x="4" data-y="4"></div>
                                <div class="cell" data-x="4" data-y="5"></div>
                                <div class="cell" data-x="4" data-y="6"></div>
                                <div class="cell" data-x="4" data-y="7"></div>
                                <div class="cell" data-x="4" data-y="8"></div>
                                <div class="cell" data-x="4" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="5" data-y="0"></div>
                                <div class="cell" data-x="5" data-y="1"></div>
                                <div class="cell" data-x="5" data-y="2"></div>
                                <div class="cell" data-x="5" data-y="3"></div>
                                <div class="cell" data-x="5" data-y="4"></div>
                                <div class="cell" data-x="5" data-y="5"></div>
                                <div class="cell" data-x="5" data-y="6"></div>
                                <div class="cell" data-x="5" data-y="7"></div>
                                <div class="cell" data-x="5" data-y="8"></div>
                                <div class="cell" data-x="5" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="6" data-y="0"></div>
                                <div class="cell" data-x="6" data-y="1"></div>
                                <div class="cell" data-x="6" data-y="2"></div>
                                <div class="cell" data-x="6" data-y="3"></div>
                                <div class="cell" data-x="6" data-y="4"></div>
                                <div class="cell" data-x="6" data-y="5"></div>
                                <div class="cell" data-x="6" data-y="6"></div>
                                <div class="cell" data-x="6" data-y="7"></div>
                                <div class="cell" data-x="6" data-y="8"></div>
                                <div class="cell" data-x="6" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="7" data-y="0"></div>
                                <div class="cell" data-x="7" data-y="1"></div>
                                <div class="cell" data-x="7" data-y="2"></div>
                                <div class="cell" data-x="7" data-y="3"></div>
                                <div class="cell" data-x="7" data-y="4"></div>
                                <div class="cell" data-x="7" data-y="5"></div>
                                <div class="cell" data-x="7" data-y="6"></div>
                                <div class="cell" data-x="7" data-y="7"></div>
                                <div class="cell" data-x="7" data-y="8"></div>
                                <div class="cell" data-x="7" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="8" data-y="0"></div>
                                <div class="cell" data-x="8" data-y="1"></div>
                                <div class="cell" data-x="8" data-y="2"></div>
                                <div class="cell" data-x="8" data-y="3"></div>
                                <div class="cell" data-x="8" data-y="4"></div>
                                <div class="cell" data-x="8" data-y="5"></div>
                                <div class="cell" data-x="8" data-y="6"></div>
                                <div class="cell" data-x="8" data-y="7"></div>
                                <div class="cell" data-x="8" data-y="8"></div>
                                <div class="cell" data-x="8" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="9" data-y="0"></div>
                                <div class="cell" data-x="9" data-y="1"></div>
                                <div class="cell" data-x="9" data-y="2"></div>
                                <div class="cell" data-x="9" data-y="3"></div>
                                <div class="cell" data-x="9" data-y="4"></div>
                                <div class="cell" data-x="9" data-y="5"></div>
                                <div class="cell" data-x="9" data-y="6"></div>
                                <div class="cell" data-x="9" data-y="7"></div>
                                <div class="cell" data-x="9" data-y="8"></div>
                                <div class="cell" data-x="9" data-y="9"></div>
                            </div>
                        </div>
                        <div class="board-labels">
                            <div class="row-labels">
                                <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                                <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span>
                            </div>
                            <div class="col-labels">
                                <span>A</span><span>B</span><span>C</span><span>D</span><span>E</span>
                                <span>F</span><span>G</span><span>H</span><span>I</span><span>J</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Enemy/Bot Board -->
                <div class="board-section">
                    <h2>Enemy's board</h2>
                    <div class="board-container">
                        <div class="board enemy-board" id="enemy-board">
                            <!-- 10x10 grid for enemy targets -->
                            <div class="row">
                                <div class="cell" data-x="0" data-y="0"></div>
                                <div class="cell" data-x="0" data-y="1"></div>
                                <div class="cell" data-x="0" data-y="2"></div>
                                <div class="cell" data-x="0" data-y="3"></div>
                                <div class="cell" data-x="0" data-y="4"></div>
                                <div class="cell" data-x="0" data-y="5"></div>
                                <div class="cell" data-x="0" data-y="6"></div>
                                <div class="cell" data-x="0" data-y="7"></div>
                                <div class="cell" data-x="0" data-y="8"></div>
                                <div class="cell" data-x="0" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="1" data-y="0"></div>
                                <div class="cell" data-x="1" data-y="1"></div>
                                <div class="cell" data-x="1" data-y="2"></div>
                                <div class="cell" data-x="1" data-y="3"></div>
                                <div class="cell" data-x="1" data-y="4"></div>
                                <div class="cell" data-x="1" data-y="5"></div>
                                <div class="cell" data-x="1" data-y="6"></div>
                                <div class="cell" data-x="1" data-y="7"></div>
                                <div class="cell" data-x="1" data-y="8"></div>
                                <div class="cell" data-x="1" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="2" data-y="0"></div>
                                <div class="cell" data-x="2" data-y="1"></div>
                                <div class="cell" data-x="2" data-y="2"></div>
                                <div class="cell" data-x="2" data-y="3"></div>
                                <div class="cell" data-x="2" data-y="4"></div>
                                <div class="cell" data-x="2" data-y="5"></div>
                                <div class="cell" data-x="2" data-y="6"></div>
                                <div class="cell" data-x="2" data-y="7"></div>
                                <div class="cell" data-x="2" data-y="8"></div>
                                <div class="cell" data-x="2" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="3" data-y="0"></div>
                                <div class="cell" data-x="3" data-y="1"></div>
                                <div class="cell" data-x="3" data-y="2"></div>
                                <div class="cell" data-x="3" data-y="3"></div>
                                <div class="cell" data-x="3" data-y="4"></div>
                                <div class="cell" data-x="3" data-y="5"></div>
                                <div class="cell" data-x="3" data-y="6"></div>
                                <div class="cell" data-x="3" data-y="7"></div>
                                <div class="cell" data-x="3" data-y="8"></div>
                                <div class="cell" data-x="3" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="4" data-y="0"></div>
                                <div class="cell" data-x="4" data-y="1"></div>
                                <div class="cell" data-x="4" data-y="2"></div>
                                <div class="cell" data-x="4" data-y="3"></div>
                                <div class="cell" data-x="4" data-y="4"></div>
                                <div class="cell" data-x="4" data-y="5"></div>
                                <div class="cell" data-x="4" data-y="6"></div>
                                <div class="cell" data-x="4" data-y="7"></div>
                                <div class="cell" data-x="4" data-y="8"></div>
                                <div class="cell" data-x="4" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="5" data-y="0"></div>
                                <div class="cell" data-x="5" data-y="1"></div>
                                <div class="cell" data-x="5" data-y="2"></div>
                                <div class="cell" data-x="5" data-y="3"></div>
                                <div class="cell" data-x="5" data-y="4"></div>
                                <div class="cell" data-x="5" data-y="5"></div>
                                <div class="cell" data-x="5" data-y="6"></div>
                                <div class="cell" data-x="5" data-y="7"></div>
                                <div class="cell" data-x="5" data-y="8"></div>
                                <div class="cell" data-x="5" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="6" data-y="0"></div>
                                <div class="cell" data-x="6" data-y="1"></div>
                                <div class="cell" data-x="6" data-y="2"></div>
                                <div class="cell" data-x="6" data-y="3"></div>
                                <div class="cell" data-x="6" data-y="4"></div>
                                <div class="cell" data-x="6" data-y="5"></div>
                                <div class="cell" data-x="6" data-y="6"></div>
                                <div class="cell" data-x="6" data-y="7"></div>
                                <div class="cell" data-x="6" data-y="8"></div>
                                <div class="cell" data-x="6" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="7" data-y="0"></div>
                                <div class="cell" data-x="7" data-y="1"></div>
                                <div class="cell" data-x="7" data-y="2"></div>
                                <div class="cell" data-x="7" data-y="3"></div>
                                <div class="cell" data-x="7" data-y="4"></div>
                                <div class="cell" data-x="7" data-y="5"></div>
                                <div class="cell" data-x="7" data-y="6"></div>
                                <div class="cell" data-x="7" data-y="7"></div>
                                <div class="cell" data-x="7" data-y="8"></div>
                                <div class="cell" data-x="7" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="8" data-y="0"></div>
                                <div class="cell" data-x="8" data-y="1"></div>
                                <div class="cell" data-x="8" data-y="2"></div>
                                <div class="cell" data-x="8" data-y="3"></div>
                                <div class="cell" data-x="8" data-y="4"></div>
                                <div class="cell" data-x="8" data-y="5"></div>
                                <div class="cell" data-x="8" data-y="6"></div>
                                <div class="cell" data-x="8" data-y="7"></div>
                                <div class="cell" data-x="8" data-y="8"></div>
                                <div class="cell" data-x="8" data-y="9"></div>
                            </div>
                            <div class="row">
                                <div class="cell" data-x="9" data-y="0"></div>
                                <div class="cell" data-x="9" data-y="1"></div>
                                <div class="cell" data-x="9" data-y="2"></div>
                                <div class="cell" data-x="9" data-y="3"></div>
                                <div class="cell" data-x="9" data-y="4"></div>
                                <div class="cell" data-x="9" data-y="5"></div>
                                <div class="cell" data-x="9" data-y="6"></div>
                                <div class="cell" data-x="9" data-y="7"></div>
                                <div class="cell" data-x="9" data-y="8"></div>
                                <div class="cell" data-x="9" data-y="9"></div>
                            </div>
                        </div>
                        <div class="board-labels">
                            <div class="row-labels">
                                <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                                <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span>
                            </div>
                            <div class="col-labels">
                                <span>A</span><span>B</span><span>C</span><span>D</span><span>E</span>
                                <span>F</span><span>G</span><span>H</span><span>I</span><span>J</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <footer class="game-controls">
        </footer>`;
    
    // Initialize the game after DOM is set up
    addEventListeners();
}

// function addPlacementEventListeners() {
//     const playerBoard = document.getElementById('player-board');
//     for (let cell of playerBoard.getElementsByClassName('cell')) {
//         cell.addEventListener('click', handlePlacementClick);
//     }
// }

// function handlePlacementClick(event) {
//     const x = parseInt(event.target.dataset.x);
//     const y = parseInt(event.target.dataset.y);
//     try {
//         placeShip(x, y, ); // Call the placeShip function from gameboard.js
//         addShipToDOM(ship, x, y, length, orientation);
//         removePlacementEventListeners(); // Remove listeners after placing ships
//     } catch (error) {
//         alert(error.message);
//     }
// }

function removePlacementEventListeners() {
    const playerBoard = document.getElementById('player-board');
    for (let cell of playerBoard.getElementsByClassName('cell')) {
        cell.removeEventListener('click', handlePlacementClick);
    }
}

function addEnemyBoardListeners() {
    const enemyCells = document.querySelectorAll('#enemy-board .cell');
    enemyCells.forEach(cell => {
        cell.addEventListener('click', handleEnemyCellClick);
    });
}

function addEventListeners() {
    // Initialize game objects
    gameState.playerGameboard = new Gameboard();
    gameState.enemyGameboard = new Gameboard();
    gameState.game = Game.createNewGame();
    
    // Sync the shipsToPlace between gameState and game
    gameState.shipsToPlace = gameState.game.shipsToPlace;
    
    // Add click listeners to existing enemy board cells
    addEnemyBoardListeners();
    
    // Add placement phase controls and listeners
    if (gameState.placementPhase) {
        showPlacementControls();
        addPlacementEventListeners();
    }
}

// ===== SHIP PLACEMENT SYSTEM =====

function showPlacementControls() {
    const controlsHTML = `
        <div class="placement-controls" id="placement-controls">
            <button id="orientation-toggle" class="orientation-btn">
                Orientation: ${gameState.currentOrientation}
            </button>
            <div class="ship-status">
                <p id="ship-status">${getCurrentShipDescription()}</p>
            </div>
            <div class="current-ship-preview" id="current-ship-preview">
                <p>Current ship:</p>
                <div class="ship-visual" id="ship-visual"></div>
            </div>
            <button id="auto-place" class="auto-place-btn">Auto Place Ships</button>
        </div>
    `;
    
    // Insert controls underneath the player board
    const boardContainer = document.querySelector('.board-section .board-container');
    boardContainer.insertAdjacentHTML('afterend', controlsHTML);
    
    // Show initial ship preview
    updateShipPreview();
}

function addPlacementEventListeners() {
    // Add click listeners to player board cells
    const playerCells = document.querySelectorAll('#player-board .cell');
    playerCells.forEach(cell => {
        cell.addEventListener('click', handlePlacementClick);
        cell.addEventListener('mouseenter', showPlacementPreview);
        cell.addEventListener('mouseleave', hidePlacementPreview);
    });
    
    // Add orientation toggle listener
    document.getElementById('orientation-toggle').addEventListener('click', toggleOrientation);
    
    // Add auto-place listener
    document.getElementById('auto-place').addEventListener('click', autoPlaceAllShips);
}

function handlePlacementClick(event) {
    if (!gameState.placementPhase) return;
    
    const cell = event.target;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    
    // Get current ship to place
    const currentShip = gameState.game.getCurrentShipToPlace();
    if (!currentShip) {
        endPlacementPhase();
        return;
    }
    
    try {
        // Attempt to place ship
        gameState.playerGameboard.placeShip(
            x, y, 
            currentShip.length, 
            gameState.currentOrientation
        );
        
        // Success - update state and UI
        currentShip.placed++;
        
        // Clear any preview that might be showing
        hidePlacementPreview();
        
        updateShipPlacementUI(x, y, currentShip.length, gameState.currentOrientation);
        updatePlacementStatus();
        
        // Check if all ships are placed
        if (gameState.game.allShipsPlaced()) {
            endPlacementPhase();
        }
        
    } catch (error) {
        showPlacementError(error.message);
    }
}

function toggleOrientation() {
    gameState.currentOrientation = gameState.currentOrientation === 'horizontal' ? 'vertical' : 'horizontal';
    document.getElementById('orientation-toggle').textContent = `Orientation: ${gameState.currentOrientation}`;
    updateShipPreview();
}

// getCurrentShipToPlace moved to game.js

function getCurrentShipDescription() {
    const ship = gameState.game.getCurrentShipToPlace();
    if (!ship) return "All ships placed!";
    
    const remaining = ship.count - ship.placed;
    return `Place ${ship.length}-length ship (${remaining} remaining)`;
}

function updateShipPlacementUI(x, y, length, orientation) {
    // Visual feedback for placed ship using the more flexible addShipToDOM function
    addShipToDOM('player-board', x, y, length, orientation, 'ship');
}

function addShipToDOM(boardId, x, y, length, orientation, cssClass = 'ship') {
    /**
     * Adds a ship to the DOM by applying CSS classes to the appropriate cells
     * @param {string} boardId - The ID of the board ('player-board' or 'enemy-board')
     * @param {number} x - Starting X coordinate (row)
     * @param {number} y - Starting Y coordinate (column)
     * @param {number} length - Length of the ship
     * @param {string} orientation - 'horizontal' or 'vertical'
     * @param {string} cssClass - CSS class to apply to ship cells (default: 'ship')
     * @returns {HTMLElement[]} Array of DOM elements that represent the ship cells
     */
    const shipCells = [];
    
    for (let i = 0; i < length; i++) {
        let cellX = x;
        let cellY = y;
        
        if (orientation === 'horizontal') {
            cellY += i;
        } else {
            cellX += i;
        }
        
        // Validate coordinates are within bounds
        if (cellX < 0 || cellX >= 10 || cellY < 0 || cellY >= 10) {
            console.error(`Ship coordinates out of bounds: (${cellX}, ${cellY})`);
            continue;
        }
        
        const cell = document.querySelector(`#${boardId} .cell[data-x="${cellX}"][data-y="${cellY}"]`);
        if (cell) {
            cell.classList.add(cssClass);
            // Store ship data on the cell for future reference
            cell.dataset.shipLength = length;
            cell.dataset.shipOrientation = orientation;
            cell.dataset.shipIndex = i; // Position within the ship (0 = start, length-1 = end)
            shipCells.push(cell);
        } else {
            console.error(`Cell not found at coordinates: (${cellX}, ${cellY}) on board ${boardId}`);
        }
    }
    
    return shipCells;
}

function updatePlacementStatus() {
    const statusElement = document.getElementById('ship-status');
    if (statusElement) {
        statusElement.textContent = getCurrentShipDescription();
    }
    updateShipPreview();
}

function updateShipPreview() {
    const shipVisual = document.getElementById('ship-visual');
    if (!shipVisual) return;
    
    const currentShip = gameState.game.getCurrentShipToPlace();
    if (!currentShip) {
        shipVisual.innerHTML = '<span class="all-placed">All ships placed!</span>';
        return;
    }
    
    // Create visual representation of the current ship
    const shipCells = [];
    for (let i = 0; i < currentShip.length; i++) {
        shipCells.push('<div class="preview-cell ship"></div>');
    }
    
    shipVisual.innerHTML = `
        <div class="ship-container ${gameState.currentOrientation}">
            ${shipCells.join('')}
        </div>
    `;
}

function showPlacementPreview(event) {
    const cell = event.target;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    const ship = gameState.game.getCurrentShipToPlace();
    
    if (!ship) return;
    
    // Show preview of where ship would be placed
    const cells = Gameboard.getShipCells(x, y, ship.length, gameState.currentOrientation);
    cells.forEach(([cellX, cellY]) => {
        const previewCell = document.querySelector(`#player-board .cell[data-x="${cellX}"][data-y="${cellY}"]`);
        if (previewCell && !previewCell.classList.contains('ship')) {
            previewCell.classList.add('ship-preview');
        }
    });
}

function hidePlacementPreview() {
    const previewCells = document.querySelectorAll('#player-board .ship-preview');
    previewCells.forEach(cell => cell.classList.remove('ship-preview'));
}

// Moved to Gameboard.getShipCells() static method

// allShipsPlaced moved to game.js

function showPlacementError(message) {
    // Show temporary error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'placement-error';
    errorDiv.textContent = message;
    
    const controls = document.getElementById('placement-controls');
    controls.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

function autoPlaceAllShips() {
    // Use game logic with DOM callback
    gameState.game.autoPlaceAllShips(
        gameState.playerGameboard,
        (x, y, length, orientation) => {
            updateShipPlacementUI(x, y, length, orientation);
        }
    );
    
    updatePlacementStatus();
    endPlacementPhase();
}

function endPlacementPhase() {
    gameState.placementPhase = false;
    
    // Remove placement controls
    const controls = document.getElementById('placement-controls');
    if (controls) {
        controls.remove();
    }
    
    // Remove placement event listeners
    const playerCells = document.querySelectorAll('#player-board .cell');
    playerCells.forEach(cell => {
        cell.removeEventListener('click', handlePlacementClick);
        cell.removeEventListener('mouseenter', showPlacementPreview);
        cell.removeEventListener('mouseleave', hidePlacementPreview);
    });
    
    // Start the actual game
    startGamePhase();
}

function startGamePhase() {
    // Use game logic to start game phase
    gameState.game.startGamePhase(gameState.playerGameboard, gameState.enemyGameboard);
    
    // Show game status
    showGameControls();
}

// autoPlaceEnemyShips moved to game.js

function showGameControls() {
    const controlsHTML = `
        <div class="game-controls">
            <button id="reset-btn">Reset Game</button>
            <div class="game-status">
                <p id="game-status">Your turn - Click on enemy board to attack!</p>
            </div>
        </div>
    `;
    
    const gameArea = document.querySelector('.game-area');
    gameArea.insertAdjacentHTML('afterend', controlsHTML);
    
    document.getElementById('reset-btn').addEventListener('click', resetGame);
}

function resetGame() {
    // Reset game state using Game class
    Game.resetGameState(gameState);
    
    // Reload the DOM
    loadMainPage();
}

// ===== AI TURN MANAGEMENT =====

function startAITurn() {
    gameState.aiTurn = true;
    document.getElementById('enemy-board').classList.add('ai-turn');
    updateGameStatus('AI is thinking...');
    setTimeout(() => {
        gameState.bot.attackTurn(gameState.game, gameState, updateAttackUI, endGame, updateGameStatus, endAITurn);
    }, 1000);
}

function endAITurn() {
    gameState.aiTurn = false;
    document.getElementById('enemy-board').classList.remove('ai-turn');
}

// ===== ATTACK PHASE FUNCTIONS =====

function handleEnemyCellClick(event) {
    if (gameState.placementPhase || !gameState.game.gamePhase) return;
    
    // Prevent clicks during AI turn
    if (gameState.aiTurn) {
        showGameMessage('Wait for AI to make its move!');
        return;
    }
    
    const cell = event.target;
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    
    // Check if cell already attacked
    if (cell.classList.contains('hit') || cell.classList.contains('miss')) {
        showGameMessage('You already attacked this location!');
        return;
    }
    
    try {
        // Player attacks enemy
        const currentPlayer = gameState.game.getCurrentPlayer();
        currentPlayer.attack(gameState.enemyGameboard, x, y);
        
        // Update UI based on attack result
        updateAttackUI('enemy-board', x, y);
        
        // Check for game over
        if (gameState.game.isGameOver()) {
            endGame();
            return;
        }
        
        // Check if attack was a hit or miss
        const board = gameState.enemyGameboard.getBoard();
        const wasHit = board[x][y] === 'X';
        
        if (wasHit) {
            // Hit! Player gets another turn
            updateGameStatus('Hit! Click again to attack!');
        } else {
            // Miss! Switch to AI turn
            gameState.game.switchTurn();
            startAITurn();
        }
        
    } catch (error) {
        showGameMessage(error.message);
    }
}


function updateAttackUI(boardId, x, y) {
    const cell = document.querySelector(`#${boardId} .cell[data-x="${x}"][data-y="${y}"]`);
    if (!cell) return;
    
    // Check if it's a hit by looking at the gameboard state
    const gameboard = boardId === 'player-board' ? gameState.playerGameboard : gameState.enemyGameboard;
    const board = gameboard.getBoard();
    
    if (board[x][y] === 'X') {
        // Hit
        cell.classList.add('hit');
        
        // Check if ship is sunk
        const isShipSunk = gameboard.isShipSunkAt(x, y);
        if (isShipSunk) {
            markShipAsSunk(gameboard, x, y);
        }
    } else if (board[x][y] === 'O') {
        // Miss
        cell.classList.add('miss');
    }
}

// Moved to gameboard.isShipSunkAt() method

function markShipAsSunk(gameboard, hitX, hitY) {
    // Use gameboard method to find the ship
    const shipObj = gameboard.getShipAt(hitX, hitY);
    if (!shipObj) return;
    
    // Mark all ship coordinates as sunk in the DOM
    const boardId = gameboard === gameState.playerGameboard ? 'player-board' : 'enemy-board';
    shipObj.coordinates.forEach(([x, y]) => {
        const cell = document.querySelector(`#${boardId} .cell[data-x="${x}"][data-y="${y}"]`);
        if (cell) {
            cell.classList.remove('hit');
            cell.classList.add('sunk');
        }
    });
    
    // Mark adjacent cells as blocked (greyed out)
    markAdjacentCellsAsBlocked(gameboard);
}

function markAdjacentCellsAsBlocked(gameboard) {
    const boardId = gameboard === gameState.playerGameboard ? 'player-board' : 'enemy-board';
    
    // Use gameboard method to get blocked coordinates
    const blockedCoords = gameboard.getBlockedCoordinates();
    blockedCoords.forEach(([x, y]) => {
        const cell = document.querySelector(`#${boardId} .cell[data-x="${x}"][data-y="${y}"]`);
        if (cell) {
            cell.classList.add('blocked');
        }
    });
}

function showGameMessage(message) {
    updateGameStatus(message);
    
    // Show temporary message
    const messageDiv = document.createElement('div');
    messageDiv.className = 'game-message';
    messageDiv.textContent = message;
    
    const gameArea = document.querySelector('.game-area');
    gameArea.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function updateGameStatus(message) {
    const statusElement = document.getElementById('game-status');
    if (statusElement) {
        statusElement.textContent = message;
    }
}

function endGame() {
    const winner = gameState.game.player1.gameboard.allShipsSunk() ? 'AI' : 'You';
    
    updateGameStatus(`Game Over! ${winner} won!`);
    
    // Disable enemy board clicks
    const enemyCells = document.querySelectorAll('#enemy-board .cell');
    enemyCells.forEach(cell => {
        cell.removeEventListener('click', handleEnemyCellClick);
        cell.style.pointerEvents = 'none';
    });
    
    // Show winning animation with confetti
    setTimeout(() => {
        showWinningAnimation(winner);
    }, 1000);
}

function showWinningAnimation(winner) {
    // Create simple winning text
    const winningText = document.createElement('div');
    winningText.className = winner === 'You' ? 'winning-text victory' : 'winning-text defeat';
    winningText.textContent = winner === 'You' ? 
        'VICTORY! You sunk all enemy ships!' : 
        'GAME OVER! The AI has defeated you!';
    
    // Insert after the header
    const header = document.querySelector('header');
    header.insertAdjacentElement('afterend', winningText);
    
    // Add confetti if player won
    if (winner === 'You') {
        createConfetti(document.body);
    }
}

function createConfetti(container) {
    const colors = ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#f39c12'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.position = 'fixed';
            confetti.style.top = '0';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.zIndex = '999';
            confetti.style.pointerEvents = 'none';
            container.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }, i * 100);
    }
}

export { loadMainPage, addShipToDOM };