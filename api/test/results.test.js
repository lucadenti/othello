const assert = require("node:assert/strict");
const test = require("node:test");
const { makeEntity, validateGameResult } = require("../src/gameResult");

test("validates and derives the winner for a human match", () => {
  assert.deepEqual(
    validateGameResult({
      blackScore: 34,
      whiteScore: 30,
      opponentType: "human",
      computerAlgorithm: null,
      searchDepth: null
    }),
    {
      blackScore: 34,
      whiteScore: 30,
      winner: "black",
      opponentType: "human",
      computerAlgorithm: undefined,
      searchDepth: undefined
    }
  );
});

test("keeps the minimax algorithm and configured search depth", () => {
  const result = validateGameResult({
    blackScore: 26,
    whiteScore: 38,
    opponentType: "computer",
    computerAlgorithm: "minimax",
    searchDepth: 5
  });

  assert.equal(result.winner, "white");
  assert.equal(result.computerAlgorithm, "minimax");
  assert.equal(result.searchDepth, 5);
});

test("records a draw and the random algorithm without a search depth", () => {
  const result = validateGameResult({
    blackScore: 32,
    whiteScore: 32,
    opponentType: "computer",
    computerAlgorithm: "random",
    searchDepth: null
  });

  assert.equal(result.winner, "draw");
  assert.equal(result.computerAlgorithm, "random");
  assert.equal(result.searchDepth, undefined);
});

test("accepts MCTS games without a search depth", () => {
  const result = validateGameResult({
    blackScore: 29,
    whiteScore: 35,
    opponentType: "computer",
    computerAlgorithm: "mcts",
    searchDepth: null
  });

  assert.equal(result.winner, "white");
  assert.equal(result.computerAlgorithm, "mcts");
  assert.equal(result.searchDepth, undefined);
});

test("does not accept invalid scores or inconsistent computer settings", () => {
  assert.equal(
    validateGameResult({
      blackScore: 65,
      whiteScore: 0,
      opponentType: "human",
      computerAlgorithm: null,
      searchDepth: null
    }),
    null
  );
  assert.equal(
    validateGameResult({
      blackScore: 20,
      whiteScore: 20,
      opponentType: "computer",
      computerAlgorithm: "minimax",
      searchDepth: 11
    }),
    null
  );
});

test("creates a table entity with algorithm details only when applicable", () => {
  const playedAt = "2026-12-03T10:00:00.000Z";
  const principal = {
    userDetails: "player@example.com",
    identityProvider: "aad",
    userId: "user-123"
  };
  const entity = makeEntity({
    blackScore: 20,
    whiteScore: 44,
    winner: "white",
    opponentType: "computer",
    computerAlgorithm: "minimax",
    searchDepth: 4
  }, playedAt, principal);

  assert.equal(entity.partitionKey, "2026-12");
  assert.match(entity.rowKey, /^2026-12-03T10:00:00\.000Z_/);
  assert.equal(entity.playedAt, playedAt);
  assert.equal(entity.winner, "white");
  assert.equal(entity.searchDepth, 4);
  assert.equal(entity.userDetails, "player@example.com");
  assert.equal(entity.identityProvider, "aad");
  assert.equal(entity.userId, "user-123");
});
