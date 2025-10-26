import { Game } from '../game.js';
import { Bot } from '../bot.js';

test('initializes game with two players and sets current turn', () => {
    const mockPlayer1 = { name: 'Alice', gameboard: { ships: [] } };
    const mockPlayer2 = { name: 'Bob', gameboard: { ships: [] } };
    const game = new Game(mockPlayer1, mockPlayer2);
    expect(game.getCurrentPlayer()).toBe(mockPlayer1);
});

test('switches turn between players', () => {
    const mockPlayer1 = { name: 'Alice', gameboard: { ships: [] } };
    const mockPlayer2 = { name: 'Bob', gameboard: { ships: [] } };
    const game = new Game(mockPlayer1, mockPlayer2);
    game.switchTurn();
    expect(game.getCurrentPlayer()).toBe(mockPlayer2);
    game.switchTurn();
    expect(game.getCurrentPlayer()).toBe(mockPlayer1);
});

test('detects game over when all ships of a player are sunk', () => {
    const mockShip1 = { isSunk: () => true };
    const mockShip2 = { isSunk: () => false };
    const mockPlayer1 = { name: 'Alice', gameboard: { ships: [{ ship: mockShip1 }] } };
    const mockPlayer2 = { name: 'Bob', gameboard: { ships: [{ ship: mockShip2 }] } };
    const game = new Game(mockPlayer1, mockPlayer2);
    expect(game.isGameOver()).toBe(true);
});

test('detects game not over when at least one ship is not sunk', () => {
    const mockShip1 = { isSunk: () => false };
    const mockShip2 = { isSunk: () => false };
    const mockPlayer1 = { name: 'Alice', gameboard: { ships: [{ ship: mockShip1 }] } };
    const mockPlayer2 = { name: 'Bob', gameboard: { ships: [{ ship: mockShip2 }] } };
    const game = new Game(mockPlayer1, mockPlayer2);
    expect(game.isGameOver()).toBe(false);
});

test('detects game over when all ships of the second player are sunk', () => {
    const mockShip1 = { isSunk: () => false };
    const mockShip2 = { isSunk: () => true };
    const mockPlayer1 = { name: 'Alice', gameboard: { ships: [{ ship: mockShip1 }] } };
    const mockPlayer2 = { name: 'Bob', gameboard: { ships: [{ ship: mockShip2 }] } };
    const game = new Game(mockPlayer1, mockPlayer2);
    expect(game.isGameOver()).toBe(true);
});

test('resetGameState should properly reset game state object', () => {
    // Create initial game state
    const gameState = {
        placementPhase: false,
        currentOrientation: 'vertical',
        currentShipIndex: 3,
        aiTurn: true,
        game: null,
        bot: null,
        shipsToPlace: null
    };
    
    // Reset the game state
    Game.resetGameState(gameState);
    
    // Verify all properties are reset
    expect(gameState.placementPhase).toBe(true);
    expect(gameState.currentOrientation).toBe('horizontal');
    expect(gameState.currentShipIndex).toBe(0);
    expect(gameState.aiTurn).toBe(false);
    expect(gameState.game).toBeInstanceOf(Game);
    expect(gameState.bot).toBeDefined();
    expect(gameState.shipsToPlace).toBeDefined();
});