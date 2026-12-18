const { app } = require("@azure/functions");
const { TableClient } = require("@azure/data-tables");
const { makeEntity, validateGameResult } = require("../gameResult");
const { parseClientPrincipal } = require("../loginRecord");
const { listRecentResults } = require("../resultListing");

const TABLE_NAME = "OthelloGames";

async function ensureTable(tableClient) {
  try {
    await tableClient.createTable();
  } catch (error) {
    if (error.statusCode !== 409) throw error;
  }
}

app.http("results", {
  methods: ["GET", "POST"],
  authLevel: "anonymous",
  route: "results",
  handler: async (request, context) => {
    const principal = parseClientPrincipal(request.headers.get("x-ms-client-principal"));
    if (!principal) {
      return { status: 401, jsonBody: { error: "Authentication required." } };
    }

    let result;
    if (request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return { status: 400, jsonBody: { error: "Invalid JSON body." } };
      }

      result = validateGameResult(body);
      if (!result) {
        return { status: 400, jsonBody: { error: "Invalid game result." } };
      }
    }

    const connectionString = process.env.OTHELLO_STORAGE_CONNECTION_STRING;
    if (!connectionString) {
      context.error("OTHELLO_STORAGE_CONNECTION_STRING is not configured.");
      return { status: 500, jsonBody: { error: "Game results storage is not configured." } };
    }

    try {
      const tableClient = TableClient.fromConnectionString(connectionString, TABLE_NAME);
      await ensureTable(tableClient);

      if (request.method === "GET") {
        const results = await listRecentResults(tableClient, principal.userId);
        return { status: 200, jsonBody: { results } };
      }

      const playedAt = new Date().toISOString();
      await tableClient.createEntity(makeEntity(result, playedAt, principal));
      return { status: 201, jsonBody: { saved: true } };
    } catch (error) {
      context.error(request.method === "GET" ? "Failed to read game results." : "Failed to store game result.", error);
      return {
        status: 500,
        jsonBody: { error: request.method === "GET" ? "Unable to read game results." : "Unable to save game result." }
      };
    }
  }
});
