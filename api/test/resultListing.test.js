const assert = require("node:assert/strict");
const test = require("node:test");
const { listRecentResults, monthKey } = require("../src/resultListing");

test("calculates month keys across year boundaries", () => {
  assert.equal(monthKey(new Date("2027-01-10T12:00:00.000Z"), 0), "2027-01");
  assert.equal(monthKey(new Date("2027-01-10T12:00:00.000Z"), 1), "2026-12");
});

test("lists recent records for the requested user in descending time order", async () => {
  const seenFilters = [];
  const tableClient = {
    async *listEntities(options) {
      seenFilters.push(options.queryOptions.filter);
      if (options.queryOptions.filter.includes("PartitionKey eq '2027-01'")) {
        yield {
          playedAt: "2027-01-02T10:00:00.000Z",
          winner: "white",
          blackScore: 30,
          whiteScore: 34,
          opponentType: "computer",
          computerAlgorithm: "mcts",
          userDetails: "player@example.com",
          identityProvider: "aad"
        };
        yield {
          playedAt: "2027-01-04T10:00:00.000Z",
          winner: "black",
          blackScore: 40,
          whiteScore: 24,
          opponentType: "human",
          userDetails: "player@example.com",
          identityProvider: "aad"
        };
      }
    }
  };

  const results = await listRecentResults(tableClient, "user-1", new Date("2027-01-10T12:00:00.000Z"));

  assert.equal(results.length, 2);
  assert.equal(results[0].playedAt, "2027-01-04T10:00:00.000Z");
  assert.equal(results[1].computerAlgorithm, "mcts");
  assert.ok(seenFilters.every((filter) => filter.includes("userId eq 'user-1'")));
});

test("escapes OData quotes in user IDs", async () => {
  let filter;
  const tableClient = {
    async *listEntities(options) {
      filter = options.queryOptions.filter;
    }
  };

  await listRecentResults(tableClient, "u'ser", new Date("2027-01-10T12:00:00.000Z"));
  assert.ok(filter.includes("userId eq 'u''ser'"));
});
