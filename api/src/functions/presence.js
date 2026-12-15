const { app } = require("@azure/functions");
const { TableClient } = require("@azure/data-tables");
const { makeLoginEntity, makeUpdatedLoginEntity, parseClientPrincipal } = require("../loginRecord");

const TABLE_NAME = "OthelloLogins";
const PARTITION_KEY = "logins";
const MAX_ATTEMPTS = 3;

async function saveLogin(tableClient, principal, loggedInAt) {
  const entity = makeLoginEntity(principal, loggedInAt);

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    try {
      const existing = await tableClient.getEntity(PARTITION_KEY, entity.rowKey);
      const updated = makeUpdatedLoginEntity(existing, principal, loggedInAt);
      await tableClient.updateEntity(updated, "Replace", { etag: existing.etag });
      return;
    } catch (error) {
      if (error.statusCode === 404) {
        try {
          await tableClient.createEntity(entity);
          return;
        } catch (createError) {
          if (createError.statusCode === 409) continue;
          throw createError;
        }
      }
      if (error.statusCode === 412 || error.statusCode === 409) continue;
      throw error;
    }
  }

  throw new Error("Could not save login record after repeated concurrency conflicts.");
}

app.http("presence", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "presence",
  handler: async (request, context) => {
    const principal = parseClientPrincipal(request.headers.get("x-ms-client-principal"));
    if (!principal) {
      return { status: 401, jsonBody: { error: "Authentication required." } };
    }

    const connectionString = process.env.OTHELLO_STORAGE_CONNECTION_STRING;
    if (!connectionString) {
      context.error("OTHELLO_STORAGE_CONNECTION_STRING is not configured.");
      return { status: 500, jsonBody: { error: "Login storage is not configured." } };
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

      await saveLogin(tableClient, principal, new Date().toISOString());
      return { status: 201, jsonBody: { recorded: true } };
    } catch (error) {
      context.error("Failed to store login record.", error);
      return { status: 500, jsonBody: { error: "Unable to store login record." } };
    }
  }
});
