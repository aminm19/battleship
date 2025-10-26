import { Bot } from '../bot.js';
import { Gameboard } from '../gameboard.js';

describe('Bot', () => {
    let bot;
    let gameboard;

    beforeEach(() => {
        bot = new Bot();
        gameboard = new Gameboard();
    });

    test('should create a bot instance', () => {
        expect(bot).toBeInstanceOf(Bot);
        expect(bot.lastHit).toBeNull();
        expect(bot.targetQueue).toEqual([]);
        expect(bot.huntMode).toBe(false);
    });

    test('should make random attacks on valid coordinates', () => {
        const attack = bot.makeRandomAttack(gameboard);
        
        expect(attack).toBeDefined();
        expect(attack.x).toBeGreaterThanOrEqual(0);
        expect(attack.x).toBeLessThan(10);
        expect(attack.y).toBeGreaterThanOrEqual(0);
        expect(attack.y).toBeLessThan(10);
    });

    test('should auto-place ships on gameboard', () => {
        bot.autoPlaceShips(gameboard);
        
        // Check that ships were placed
        expect(gameboard.ships.length).toBe(5);
        
        // Check ship lengths
        const shipLengths = gameboard.ships.map(shipObj => shipObj.ship.length).sort();
        expect(shipLengths).toEqual([2, 3, 3, 4, 4]);
    });

    test('should not attack already attacked coordinates', () => {
        // Fill most of the board to force bot to find valid spots
        const board = gameboard.getBoard();
        for (let x = 0; x < 10; x++) {
            for (let y = 0; y < 9; y++) { // Leave last column free
                board[x][y] = 'O'; // Mark as attacked (miss)
            }
        }
        
        const attack = bot.makeRandomAttack(gameboard);
        expect(attack.y).toBe(9); // Should attack the only free column
    });

    test('should handle attack turn with callback functions', () => {
        const mockGame = {
            isGameOver: jest.fn().mockReturnValue(false),
            getCurrentPlayer: jest.fn().mockReturnValue({
                attack: jest.fn()
            }),
            switchTurn: jest.fn()
        };
        
        const mockGameState = {
            playerGameboard: {
                getBoard: jest.fn().mockReturnValue(Array(10).fill(0).map(() => Array(10).fill(null))),
                ships: []
            }
        };
        
        const mockUpdateAttackUI = jest.fn();
        const mockEndGame = jest.fn();
        const mockUpdateGameStatus = jest.fn();
        const mockEndAITurn = jest.fn();
        
        bot.attackTurn(mockGame, mockGameState, mockUpdateAttackUI, mockEndGame, mockUpdateGameStatus, mockEndAITurn);
        
        // Verify the attack turn was initiated
        expect(mockGame.getCurrentPlayer).toHaveBeenCalled();
        expect(mockUpdateAttackUI).toHaveBeenCalled();
    });

    test('should get adjacent coordinates correctly', () => {
        const adjacent = bot.getAdjacentCoords(5, 5);
        expect(adjacent).toHaveLength(4);
        expect(adjacent).toContainEqual({ x: 4, y: 5 }); // Up
        expect(adjacent).toContainEqual({ x: 6, y: 5 }); // Down
        expect(adjacent).toContainEqual({ x: 5, y: 4 }); // Left
        expect(adjacent).toContainEqual({ x: 5, y: 6 }); // Right
    });

    test('should get adjacent coordinates at board edge', () => {
        const adjacent = bot.getAdjacentCoords(0, 0);
        expect(adjacent).toHaveLength(2);
        expect(adjacent).toContainEqual({ x: 1, y: 0 }); // Down
        expect(adjacent).toContainEqual({ x: 0, y: 1 }); // Right
    });

    test('should determine ship direction correctly', () => {
        // Horizontal ship (same row, different columns)
        expect(bot.determineDirection({ x: 3, y: 2 }, { x: 3, y: 3 })).toBe('horizontal');
        
        // Vertical ship (same column, different rows)
        expect(bot.determineDirection({ x: 2, y: 3 }, { x: 3, y: 3 })).toBe('vertical');
    });

    test('should process attack results and update hunt mode', () => {
        const mockGameboard = {
            getBoard: jest.fn().mockReturnValue(Array(10).fill(0).map(() => Array(10).fill(null)))
        };
        
        // First hit should enable hunt mode and queue adjacent targets
        bot.processAttackResult(5, 5, true, mockGameboard);
        expect(bot.huntMode).toBe(true);
        expect(bot.shipHits).toHaveLength(1);
        expect(bot.targetQueue.length).toBeGreaterThan(0);
        
        // Second hit should determine direction
        bot.processAttackResult(5, 6, true, mockGameboard);
        expect(bot.shipHits).toHaveLength(2);
        expect(bot.shipDirection).toBe('horizontal');
    });

    test('should reset hunt mode', () => {
        bot.huntMode = true;
        bot.shipDirection = 'horizontal';
        bot.shipHits = [{ x: 5, y: 5 }];
        bot.targetQueue = [{ x: 5, y: 6 }];
        
        bot.resetHuntMode();
        
        expect(bot.huntMode).toBe(false);
        expect(bot.shipDirection).toBeNull();
        expect(bot.shipHits).toHaveLength(0);
        expect(bot.targetQueue).toHaveLength(0);
    });

    test('should not target blocked cells (M) adjacent to sunk ships', () => {
        const board = Array(10).fill(0).map(() => Array(10).fill(null));
        // Mark some cells as blocked (adjacent to sunk ship)
        board[3][4] = 'M';
        board[3][6] = 'M';
        board[4][5] = 'M';
        board[2][5] = 'M';
        
        const mockGameboard = {
            getBoard: jest.fn().mockReturnValue(board)
        };
        
        // Test isValidTarget method
        expect(bot.isValidTarget(3, 4, mockGameboard)).toBe(false); // Blocked cell
        expect(bot.isValidTarget(3, 5, mockGameboard)).toBe(true);  // Valid cell
        expect(bot.isValidTarget(3, 6, mockGameboard)).toBe(false); // Blocked cell
        
        // Test that blocked cells are filtered out when processing attack results
        bot.processAttackResult(3, 5, true, mockGameboard); // First hit
        
        // Target queue should only contain valid adjacent cells (not blocked ones)
        const validTargets = bot.targetQueue;
        expect(validTargets.some(target => target.x === 3 && target.y === 4)).toBe(false); // Should not target blocked cell
        expect(validTargets.some(target => target.x === 3 && target.y === 6)).toBe(false); // Should not target blocked cell
    });

    test('should not make random attacks on blocked cells', () => {
        const board = Array(10).fill(0).map(() => Array(10).fill('M')); // All missed
        board[5][5] = null; // Only one valid cell
        
        const mockGameboard = {
            getBoard: () => board
        };
        
        // Test isValidTarget directly first
        expect(bot.isValidTarget(5, 5, mockGameboard)).toBe(true);
        expect(bot.isValidTarget(0, 0, mockGameboard)).toBe(false); // Should be blocked (missed)
        
        // Create a scenario where there are actually some valid targets
        // Clear some cells to ensure the bot can find valid targets
        for (let i = 4; i <= 6; i++) {
            for (let j = 4; j <= 6; j++) {
                board[i][j] = null; // Make a 3x3 area of valid targets
            }
        }
        
        const attack = bot.makeRandomAttack(mockGameboard);
        expect(attack).toBeTruthy(); // Should find some valid attack
        if (attack) {
            expect(attack.x).toBeGreaterThanOrEqual(4);
            expect(attack.x).toBeLessThanOrEqual(6);
            expect(attack.y).toBeGreaterThanOrEqual(4);
            expect(attack.y).toBeLessThanOrEqual(6);
        }
    });

    test('should handle edge case of ships separated by one cell', () => {
        // Simulate scenario: Ship A is sunk, Ship B is one cell away
        // Ship A at (2,2)-(2,4), Ship B at (2,6)-(2,8)
        // Cell (2,5) is the gap between them
        const board = Array(10).fill(0).map(() => Array(10).fill(null));
        
        // Ship A is sunk (marked as X)
        board[2][2] = 'X';
        board[2][3] = 'X'; 
        board[2][4] = 'X';
        
        // Adjacent cells to Ship A are blocked (marked as M)
        board[1][1] = 'M'; board[1][2] = 'M'; board[1][3] = 'M'; board[1][4] = 'M'; board[1][5] = 'M';
        board[2][1] = 'M'; /* Ship A cells */                                        board[2][5] = 'M';
        board[3][1] = 'M'; board[3][2] = 'M'; board[3][3] = 'M'; board[3][4] = 'M'; board[3][5] = 'M';
        
        // Ship B is partially hit
        board[2][6] = 'X'; // First hit on Ship B
        board[2][7] = 'S'; // Rest of Ship B (not yet hit)
        board[2][8] = 'S';
        
        const mockGameboard = {
            getBoard: jest.fn().mockReturnValue(board),
            ships: []
        };
        
        // Bot hits Ship B at (2,6), should not try to target blocked cell (2,5)
        bot.processAttackResult(2, 6, true, mockGameboard);
        
        // Check that blocked cell (2,5) is not in target queue
        expect(bot.targetQueue.some(target => target.x === 2 && target.y === 5)).toBe(false);
        
        // But valid adjacent cells should be in queue
        expect(bot.targetQueue.some(target => target.x === 2 && target.y === 7)).toBe(true);
        expect(bot.targetQueue.some(target => target.x === 1 && target.y === 6)).toBe(true);
        expect(bot.targetQueue.some(target => target.x === 3 && target.y === 6)).toBe(true);
    });

    test('should not continue attacking past a miss in determined direction', () => {
        const board = Array(10).fill(0).map(() => Array(10).fill(null));
        
        // 3-cell horizontal ship: [S][S][S] at (5,3), (5,4), (5,5)
        board[5][3] = 'S';
        board[5][4] = 'S'; 
        board[5][5] = 'S';
        
        const mockGameboard = {
            getBoard: () => board
        };
        
        // AI hits center cell first
        bot.processAttackResult(5, 4, true, mockGameboard);
        expect(bot.huntMode).toBe(true);
        expect(bot.shipHits).toHaveLength(1);
        
        // AI tries up, misses
        board[4][4] = 'O'; // Mark as miss
        bot.processAttackResult(4, 4, false, mockGameboard);
        
        // AI tries down, misses  
        board[6][4] = 'O'; // Mark as miss
        bot.processAttackResult(6, 4, false, mockGameboard);
        
        // AI tries left, hits (now knows direction is horizontal)
        board[5][3] = 'X'; // Mark as hit
        bot.processAttackResult(5, 3, true, mockGameboard);
        expect(bot.shipDirection).toBe('horizontal');
        expect(bot.shipHits).toHaveLength(2);
        
        // AI tries left again, misses (this should prune targets beyond the miss)
        board[5][2] = 'O'; // Mark as miss
        bot.processAttackResult(5, 2, false, mockGameboard);
        
        // After this miss, AI should NOT continue attacking left
        // It should only have the right end (5,5) as a target
        const validTargets = bot.targetQueue.filter(target => 
            bot.isValidTarget(target.x, target.y, mockGameboard)
        );
        
        // Should not target left of the miss (5,1), (5,0), etc.
        expect(validTargets.some(target => target.x === 5 && target.y < 2)).toBe(false);
        
        // Should target the right end
        expect(validTargets.some(target => target.x === 5 && target.y === 5)).toBe(true);
    });

    test('should get correct ship end targets', () => {
        // Set up horizontal ship hits
        bot.shipDirection = 'horizontal';
        bot.shipHits = [{ x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }];
        
        const endTargets = bot.getShipEndTargets();
        expect(endTargets).toContainEqual({ x: 3, y: 1 }); // Left end
        expect(endTargets).toContainEqual({ x: 3, y: 5 }); // Right end
        
        // Set up vertical ship hits
        bot.shipDirection = 'vertical';
        bot.shipHits = [{ x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }];
        
        const endTargetsVertical = bot.getShipEndTargets();
        expect(endTargetsVertical).toContainEqual({ x: 1, y: 5 }); // Top end
        expect(endTargetsVertical).toContainEqual({ x: 5, y: 5 }); // Bottom end
    });

    test('should only target ship ends after determining direction, not entire line', () => {
        // Simulate the scenario: ship at (0,2), (0,3), (0,4)
        // Bot hits (0,2) first, then (0,3) second
        
        const mockGameboard = {
            getBoard: jest.fn().mockReturnValue(Array(10).fill(0).map(() => Array(10).fill(null)))
        };
        
        // Start fresh
        bot.huntMode = false;
        bot.shipHits = [];
        bot.targetQueue = [];
        bot.shipDirection = null;
        
        // First hit - should target adjacent cells
        bot.processAttackResult(0, 2, true, mockGameboard);
        expect(bot.huntMode).toBe(true);
        expect(bot.targetQueue.length).toBeGreaterThan(0);
        
        // Second hit at (0,3) - should determine horizontal direction and only target ends
        bot.processAttackResult(0, 3, true, mockGameboard);
        expect(bot.shipDirection).toBe('horizontal');
        
        // Should only have end targets: (0,1) and (0,4)
        // Should NOT have (0,0), (0,5), (0,6), etc.
        const yCoords = bot.targetQueue.map(target => target.y).sort();
        expect(yCoords).toEqual([1, 4]); // Only the immediate ends
        
        // Should not include cells far from the ship
        expect(bot.targetQueue.some(target => target.y === 0)).toBe(false);
        expect(bot.targetQueue.some(target => target.y === 5)).toBe(false);
    });

    test('should not target non-adjacent cells after miss in determined direction', () => {
        // Test the specific bug scenario: ship at (0,2), (0,3), (0,4)
        // Bot hits (0,2), then misses vertically, then hits (0,3)
        // Should not then target (0,0) or other non-adjacent cells
        
        const mockGameboard = {
            getBoard: jest.fn().mockReturnValue(Array(10).fill(0).map(() => Array(10).fill(null)))
        };
        
        // Start fresh
        bot.huntMode = false;
        bot.shipHits = [];
        bot.targetQueue = [];
        bot.shipDirection = null;
        
        // First hit at (0,2)
        bot.processAttackResult(0, 2, true, mockGameboard);
        expect(bot.huntMode).toBe(true);
        
        // Bot would try vertical direction first, miss at (1,2)
        bot.processAttackResult(1, 2, false, mockGameboard);
        
        // Then miss at (0,1) 
        bot.processAttackResult(0, 1, false, mockGameboard);
        
        // Then hit at (0,3) - this determines horizontal direction
        bot.processAttackResult(0, 3, true, mockGameboard);
        expect(bot.shipDirection).toBe('horizontal');
        
        // After determining direction, should only target ship ends: (0,1) and (0,4)
        // But (0,1) was already missed, so should only target (0,4)
        const validTargets = bot.targetQueue.filter(target => 
            bot.isValidTarget(target.x, target.y, mockGameboard)
        );
        
        // Should only target (0,4), not (0,0) or other far cells
        expect(validTargets.some(target => target.x === 0 && target.y === 4)).toBe(true);
        expect(validTargets.some(target => target.x === 0 && target.y === 0)).toBe(false);
        expect(validTargets.some(target => target.x === 0 && target.y === 5)).toBe(false);
    });
});