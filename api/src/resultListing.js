const MAX_RESULTS = 50;
const MONTHS_TO_SEARCH = 24;

function monthKey(date, offset) {
  const monthDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - offset, 1));
  return `${monthDate.getUTCFullYear()}-${String(monthDate.getUTCMonth() + 1).padStart(2, "0")}`;
}

async function listRecentResults(tableClient, userId, now = new Date()) {
  const results = [];
  const safeUserId = userId.replace(/'/g, "''");

  for (let offset = 0; offset < MONTHS_TO_SEARCH && results.length < MAX_RESULTS; offset++) {
    const partition = monthKey(now, offset);
    const filter = `PartitionKey eq '${partition}' and userId eq '${safeUserId}'`;
    for await (const entity of tableClient.listEntities({ queryOptions: { filter } })) {
      results.push({
        playedAt: entity.playedAt,
        winner: entity.winner,
        blackScore: entity.blackScore,
        whiteScore: entity.whiteScore,
        opponentType: entity.opponentType,
        computerAlgorithm: entity.computerAlgorithm || null,
        searchDepth: entity.searchDepth ?? null,
        userDetails: entity.userDetails || "",
        identityProvider: entity.identityProvider || ""
      });
    }
  }

  results.sort((left, right) => right.playedAt.localeCompare(left.playedAt));
  return results.slice(0, MAX_RESULTS);
}

module.exports = { listRecentResults, monthKey };
