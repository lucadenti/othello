const { createHash } = require("node:crypto");

function parseClientPrincipal(headerValue) {
  if (typeof headerValue !== "string" || headerValue.length === 0) {
    return null;
  }

  let decoded;
  try {
    decoded = JSON.parse(Buffer.from(headerValue, "base64").toString("utf8"));
  } catch {
    return null;
  }

  if (!decoded || typeof decoded !== "object") {
    return null;
  }

  const identityProvider = typeof decoded.identityProvider === "string" ? decoded.identityProvider : "";
  const userId = typeof decoded.userId === "string" ? decoded.userId : "";
  const userDetails = typeof decoded.userDetails === "string" ? decoded.userDetails : "";
  if (!identityProvider || !userId) {
    return null;
  }

  const userRoles = Array.isArray(decoded.userRoles)
    ? decoded.userRoles.filter((role) => typeof role === "string").join(",")
    : "";

  return { identityProvider, userId, userDetails, userRoles };
}

function loginRowKey(principal) {
  return createHash("sha256")
    .update(principal.identityProvider + ":" + principal.userId)
    .digest("hex");
}

function makeLoginEntity(principal, loggedInAt) {
  return {
    partitionKey: "logins",
    rowKey: loginRowKey(principal),
    userDetails: principal.userDetails,
    identityProvider: principal.identityProvider,
    userId: principal.userId,
    userRoles: principal.userRoles,
    firstSeenAt: loggedInAt,
    lastLoginAt: loggedInAt,
    loginCount: 1
  };
}

function makeUpdatedLoginEntity(existing, principal, loggedInAt) {
  const entity = makeLoginEntity(principal, loggedInAt);
  return {
    ...entity,
    firstSeenAt: existing.firstSeenAt || loggedInAt,
    loginCount: (Number(existing.loginCount) || 0) + 1
  };
}

module.exports = { loginRowKey, makeLoginEntity, makeUpdatedLoginEntity, parseClientPrincipal };
