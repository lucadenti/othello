const { randomUUID } = require("node:crypto");

function validateGameResult(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const { blackScore, whiteScore, opponentType, computerAlgorithm, searchDepth } = body;
  if (
    !Number.isInteger(blackScore) ||
    !Number.isInteger(whiteScore) ||
    blackScore < 0 ||
    whiteScore < 0 ||
    blackScore > 64 ||
    whiteScore > 64 ||
    blackScore + whiteScore > 64
  ) {
    return null;
  }

  if (opponentType === "human") {
    if (computerAlgorithm != null || searchDepth != null) {
      return null;
    }
  } else if (opponentType === "computer") {
    if (computerAlgorithm === "minimax") {
      if (!Number.isInteger(searchDepth) || searchDepth < 1 || searchDepth > 10) {
        return null;
      }
    } else if (computerAlgorithm === "random" || computerAlgorithm === "mcts") {
      if (searchDepth != null) {
        return null;
      }
    } else {
      return null;
    }
  } else {
    return null;
  }

  const winner =
    blackScore > whiteScore ? "black" :
      whiteScore > blackScore ? "white" : "draw";

  return {
    blackScore,
    whiteScore,
    winner,
    opponentType,
    computerAlgorithm: opponentType === "computer" ? computerAlgorithm : undefined,
    searchDepth: opponentType === "computer" && computerAlgorithm === "minimax"
      ? searchDepth
      : undefined
  };
}

function makeEntity(result, playedAt, principal) {
  const entity = {
    partitionKey: playedAt.slice(0, 7),
    rowKey: `${playedAt}_${randomUUID()}`,
    playedAt,
    winner: result.winner,
    blackScore: result.blackScore,
    whiteScore: result.whiteScore,
    opponentType: result.opponentType
  };

  if (principal) {
    entity.userDetails = principal.userDetails;
    entity.identityProvider = principal.identityProvider;
    entity.userId = principal.userId;
  }

  if (result.computerAlgorithm) {
    entity.computerAlgorithm = result.computerAlgorithm;
  }
  if (result.searchDepth !== undefined) {
    entity.searchDepth = result.searchDepth;
  }

  return entity;
}

module.exports = { makeEntity, validateGameResult };
