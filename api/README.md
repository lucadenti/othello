# Othello game results API

The Static Web App sends completed match results to `POST /api/results`. The API
creates the `OthelloGames` table in the configured Azure Storage account if it
does not exist, then stores one entity per completed match. `GET /api/results`
returns up to 50 results from the last 24 months belonging to the signed-in user.
The Static Web App configuration selects the Node.js 22 API runtime.

Configure `OTHELLO_STORAGE_CONNECTION_STRING` in the Static Web App's
**Settings > Environment variables** (or **Configuration**) using the
connection string for the `othello` storage account. Do not put the connection
string in source control or in the browser code. The API needs permission to
create tables and entities. If the storage account restricts network access,
allow connectivity from the deployed API.

Each entity stores a UTC `playedAt` timestamp, `winner` (`black`, `white`, or
`draw`), both scores, `opponentType`, and the authenticated user's `userId`,
`userDetails`, and `identityProvider`. Computer matches also store
`computerAlgorithm`; Minimax matches additionally store `searchDepth`.

`POST /api/ai/move` accepts a board and player, then returns a legal move chosen
by a server-side Monte Carlo Tree Search (UCT) implementation. The endpoint
validates the board and requires an authenticated Static Web Apps principal.

## Login tracking

The Static Web App calls `POST /api/presence` once per browser session from the
menu page. Static Web Apps forwards the signed-in user as the base64-encoded
`x-ms-client-principal` header; the API decodes it and records the user in the
`OthelloLogins` table (created on first use).

One entity is stored per user, with partition key `logins` and a row key derived
from the identity provider and user ID. Each entity stores `userDetails` (for
example the email or GitHub login), `identityProvider`, `userId`, `userRoles`,
`firstSeenAt`, `lastLoginAt`, and `loginCount`. Because a session is counted
once per browser tab, `loginCount` approximates the number of sessions, not the
exact number of sign-in events.

Routes for `/*` and `/api/*` require an authenticated user (see
`staticwebapp.config.json`); `/.auth/login/aad` and the `Sign out` button map to
the built-in Static Web Apps authentication endpoints.

