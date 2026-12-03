const { randomUUID } = require("node:crypto");
const { app } = require("@azure/functions");
const { TableClient } = require("@azure/data-tables");
const { makeEntity, validateGameResult } = require("../gameResult");

const TABLE_NAME = "OthelloGames";

app.http("results", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "results",
  handler: async (request, context) => {
    let body;
    try {
      body = await request.json();
    } catch {
      return { status: 400, jsonBody: { error: "Invalid JSON body." } };
    }

    const result = validateGameResult(body);
    if (!result) {
      return { status: 400, jsonBody: { error: "Invalid game result." } };
    }

    const connectionString = process.env.OTHELLO_STORAGE_CONNECTION_STRING;
    if (!connectionString) {
      context.error("OTHELLO_STORAGE_CONNECTION_STRING is not configured.");
      return { status: 500, jsonBody: { error: "Game results storage is not configured." } };
    }

    try {
      const tableClient = TableClient.fromConnectionString(connectionString, TABLE_NAME);
      try {
        await tableClient.createTable();
      } catch (error) {
        if (error.statusCode !== 409) {
          throw error;
        }
      }

      const playedAt = new Date().toISOString();
      await tableClient.createEntity(makeEntity(result, playedAt));
      return { status: 201, jsonBody: { saved: true } };
    } catch (error) {
      context.error("Failed to store game result.", error);
      return { status: 500, jsonBody: { error: "Unable to save game result." } };
    }
  }
});
