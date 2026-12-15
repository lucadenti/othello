const assert = require("node:assert/strict");
const test = require("node:test");
const {
  loginRowKey,
  makeLoginEntity,
  makeUpdatedLoginEntity,
  parseClientPrincipal
} = require("../src/loginRecord");

function encodePrincipal(principal) {
  return Buffer.from(JSON.stringify(principal), "utf8").toString("base64");
}

test("parses the client principal header into a login identity", () => {
  const principal = parseClientPrincipal(encodePrincipal({
    identityProvider: "aad",
    userId: "8d2b0c5e-0000-0000-0000-000000000000",
    userDetails: "player@example.com",
    userRoles: ["anonymous", "authenticated"]
  }));

  assert.deepEqual(principal, {
    identityProvider: "aad",
    userId: "8d2b0c5e-0000-0000-0000-000000000000",
    userDetails: "player@example.com",
    userRoles: "anonymous,authenticated"
  });
});

test("rejects missing, malformed, and incomplete principal headers", () => {
  assert.equal(parseClientPrincipal(undefined), null);
  assert.equal(parseClientPrincipal(""), null);
  assert.equal(parseClientPrincipal("not-base64-json"), null);
  assert.equal(parseClientPrincipal(encodePrincipal({ userDetails: "someone" })), null);
});

test("creates a login entity keyed per user and provider", () => {
  const principal = { identityProvider: "aad", userId: "user-1", userDetails: "a@b.c", userRoles: "" };
  const entity = makeLoginEntity(principal, "2026-12-15T10:00:00.000Z");

  assert.equal(entity.partitionKey, "logins");
  assert.match(entity.rowKey, /^[0-9a-f]{64}$/);
  assert.equal(entity.userDetails, "a@b.c");
  assert.equal(entity.identityProvider, "aad");
  assert.equal(entity.firstSeenAt, "2026-12-15T10:00:00.000Z");
  assert.equal(entity.lastLoginAt, "2026-12-15T10:00:00.000Z");
  assert.equal(entity.loginCount, 1);

  const sameUser = { identityProvider: "aad", userId: "user-1" };
  assert.equal(loginRowKey(sameUser), loginRowKey(sameUser));
  assert.notEqual(
    loginRowKey({ identityProvider: "github", userId: "user-1" }),
    loginRowKey(sameUser)
  );
});

test("keeps the first login timestamp and increments the login count", () => {
  const principal = { identityProvider: "aad", userId: "user-1", userDetails: "a@b.c", userRoles: "" };
  const existing = {
    partitionKey: "logins",
    rowKey: loginRowKey(principal),
    firstSeenAt: "2026-12-01T08:00:00.000Z",
    lastLoginAt: "2026-12-10T08:00:00.000Z",
    loginCount: 4
  };

  const updated = makeUpdatedLoginEntity(existing, principal, "2026-12-15T10:00:00.000Z");

  assert.equal(updated.firstSeenAt, "2026-12-01T08:00:00.000Z");
  assert.equal(updated.lastLoginAt, "2026-12-15T10:00:00.000Z");
  assert.equal(updated.loginCount, 5);
});
