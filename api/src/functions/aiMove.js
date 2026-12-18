const { app } = require("@azure/functions");
const { parseClientPrincipal } = require("../loginRecord");
const { chooseMctsMove, isValidBoard } = require("../othelloMcts");

app.http("aiMove", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "ai/move",
  handler: async (request) => {
    if (!parseClientPrincipal(request.headers.get("x-ms-client-principal"))) {
      return { status: 401, jsonBody: { error: "Authentication required." } };
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return { status: 400, jsonBody: { error: "Invalid JSON body." } };
    }

    if (!body || !isValidBoard(body.board) || (body.player !== 1 && body.player !== 2)) {
      return { status: 400, jsonBody: { error: "Invalid board or player." } };
    }

    const move = chooseMctsMove(body.board, body.player);
    if (!move) {
      return { status: 409, jsonBody: { error: "No legal move available." } };
    }

    return { status: 200, jsonBody: { move } };
  }
});
