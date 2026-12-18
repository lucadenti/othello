const assert = require("node:assert/strict");
const test = require("node:test");
const { chooseMctsMove, getValidMoves, isValidBoard } = require("../src/othelloMcts");

function openingBoard() {
  const board = Array.from({ length: 8 }, () => Array(8).fill(0));
  board[3][3] = 2;
  board[3][4] = 1;
  board[4][3] = 1;
  board[4][4] = 2;
  return board;
}

test("validates an 8 by 8 board with only supported cell values", () => {
  assert.equal(isValidBoard(openingBoard()), true);
  assert.equal(isValidBoard([[0, 1]]), false);
  const invalidBoard = openingBoard();
  invalidBoard[0][0] = 3;
  assert.equal(isValidBoard(invalidBoard), false);
});

test("MCTS chooses a legal move from the opening position", () => {
  const board = openingBoard();
  const move = chooseMctsMove(board, 1, 80);

  assert.ok(move);
  assert.ok(getValidMoves(board, 1).some(([row, col]) => row === move.row && col === move.col));
});

test("returns no move for invalid boards, invalid players, or positions without legal moves", () => {
  const fullBoard = Array.from({ length: 8 }, () => Array(8).fill(1));
  assert.equal(chooseMctsMove([[0]], 1), null);
  assert.equal(chooseMctsMove(openingBoard(), 0), null);
  assert.equal(chooseMctsMove(fullBoard, 1), null);
});
