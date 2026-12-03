# Othello game results API

The Static Web App sends completed match results to `POST /api/results`. The API
creates the `OthelloGames` table in the configured Azure Storage account if it
does not exist, then stores one entity per completed match.
The Static Web App configuration selects the Node.js 22 API runtime.

Configure `OTHELLO_STORAGE_CONNECTION_STRING` in the Static Web App's
**Settings > Environment variables** (or **Configuration**) using the
connection string for the `othello` storage account. Do not put the connection
string in source control or in the browser code. The API needs permission to
create tables and entities. If the storage account restricts network access,
allow connectivity from the deployed API.

Each entity stores a UTC `playedAt` timestamp, `winner` (`black`, `white`, or
`draw`), both scores, and `opponentType`. Computer matches also store
`computerAlgorithm`; Minimax matches additionally store `searchDepth`.
