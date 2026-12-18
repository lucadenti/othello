// Costanti e variabili globali
const EMPTY = 0, BLACK = 1, WHITE = 2;

const TRANSLATIONS = {
  it: {
    languageLabel: "Lingua:",
    gameModeLabel: "Modalità di gioco:",
    modeHuman: "Giocatore vs Giocatore",
    modeComputer: "Giocatore vs Computer",
    playerColorLabel: "Scegli il tuo colore:",
    colorBlack: "Nero",
    colorWhite: "Bianco",
    algoLabel: "Algoritmo Computer:",
    algoRandom: "Casuale",
    algoMinimax: "Minimax (Alpha-Beta)",
    algoMcts: "Monte Carlo (UCT)",
    depthLabel: "Profondità di ricerca:",
    startGame: "Inizia Partita",
    scoreboardPrefix: "Punteggio",
    passButton: "Passa",
    newGameButton: "Nuova Partita",
    gameOver: "Partita terminata!",
    finalScore: "Punteggio finale:",
    blackWins: "Vince Nero!",
    whiteWins: "Vince Bianco!",
    draw: "È un pareggio!",
    noValidMove: "Nessuna mossa valida per {color}. Turno saltato!",
    computerNoMoves: "Il computer non ha mosse valide, turno saltato!",
    cannotPassComputer: "Non puoi passare, è il turno del computer!",
    hasValidMoves: "Hai mosse valide, non puoi passare!",
    passTurn: "Passo del turno per {color}",
    subtitle: "Il classico gioco da tavolo",
    accountLabel: "Connesso come",
    quitButton: "Esci",
    currentTurn: "Turno di {color}",
    playAgain: "Rigioca",
    backToMenu: "Menu",
    saveSuccess: "Risultato salvato.",
    saveError: "Impossibile salvare il risultato.",
    aiThinking: "Il computer sta calcolando la mossa…",
    aiFallback: "MCTS non disponibile: uso una mossa casuale.",
    showResults: "Risultati recenti",
    resultsTitle: "Le mie partite",
    refreshResults: "Aggiorna",
    closeResults: "Chiudi",
    resultsLoading: "Caricamento risultati…",
    resultsLoadError: "Impossibile caricare i risultati.",
    resultsEmpty: "Non hai ancora partite salvate.",
    resultUser: "Giocatore",
    resultScore: "Punteggio",
    resultWinner: "Vincitore",
    resultOpponent: "Modalità",
    logoutButton: "Esci dall'account",
    diagnosticsTitle: "Diagnostica salvataggio",
    copyDiagnostics: "Copia",
    copiedToClipboard: "Diagnostica copiata.",
    copyFailed: "Copia non riuscita.",
    hintNotConfigured: "L'API risponde che la variabile OTHELLO_STORAGE_CONNECTION_STRING non è configurata nella Static Web App.",
    hintStorageError: "La variabile è presente ma l'API non riesce a scrivere nello Storage: controlla connection string, account key e regole di rete dello storage account.",
    hintNotFound: "L'API non è raggiungibile (404): la cartella api non è stata deployata o il runtime API non è configurato.",
    hintNetworkError: "Nessuna risposta dal server: richiesta bloccata o rete non disponibile.",
    hintUnknownError: "Errore non classificato: controlla il corpo della risposta e i log dell'API (Application Insights)."
  },
  de: {
    languageLabel: "Sprache:",
    gameModeLabel: "Spielmodus:",
    modeHuman: "Spieler gegen Spieler",
    modeComputer: "Spieler gegen Computer",
    playerColorLabel: "Wähle deine Farbe:",
    colorBlack: "Schwarz",
    colorWhite: "Weiß",
    algoLabel: "Computer-Algorithmus:",
    algoRandom: "Zufall",
    algoMinimax: "Minimax (Alpha-Beta)",
    algoMcts: "Monte Carlo (UCT)",
    depthLabel: "Suchtiefe:",
    startGame: "Spiel starten",
    scoreboardPrefix: "Punktestand",
    passButton: "Passen",
    newGameButton: "Neues Spiel",
    gameOver: "Spiel beendet!",
    finalScore: "Endstand:",
    blackWins: "Schwarz gewinnt!",
    whiteWins: "Weiß gewinnt!",
    draw: "Unentschieden!",
    noValidMove: "Kein gültiger Zug für {color}. Zug übersprungen!",
    computerNoMoves: "Der Computer hat keine gültigen Züge, Zug übersprungen!",
    cannotPassComputer: "Du kannst nicht passen, der Computer ist am Zug!",
    hasValidMoves: "Du hast gültige Züge, du kannst nicht passen!",
    passTurn: "Zug übersprungen für {color}",
    subtitle: "Das klassische Brettspiel",
    accountLabel: "Angemeldet als",
    quitButton: "Beenden",
    currentTurn: "Am Zug: {color}",
    playAgain: "Nochmal spielen",
    backToMenu: "Zum Menü",
    saveSuccess: "Ergebnis gespeichert.",
    saveError: "Ergebnis konnte nicht gespeichert werden.",
    aiThinking: "Der Computer berechnet den Zug…",
    aiFallback: "MCTS nicht verfügbar: Zufallszug wird verwendet.",
    showResults: "Letzte Ergebnisse",
    resultsTitle: "Meine Partien",
    refreshResults: "Aktualisieren",
    closeResults: "Schließen",
    resultsLoading: "Ergebnisse werden geladen…",
    resultsLoadError: "Ergebnisse konnten nicht geladen werden.",
    resultsEmpty: "Noch keine gespeicherten Partien.",
    resultUser: "Spieler",
    resultScore: "Punktestand",
    resultWinner: "Gewinner",
    resultOpponent: "Modus",
    logoutButton: "Abmelden",
    diagnosticsTitle: "Speicher-Diagnose",
    copyDiagnostics: "Kopieren",
    copiedToClipboard: "Diagnose kopiert.",
    copyFailed: "Kopieren fehlgeschlagen.",
    hintNotConfigured: "Die API meldet, dass OTHELLO_STORAGE_CONNECTION_STRING in der Static Web App nicht konfiguriert ist.",
    hintStorageError: "Die Variable ist gesetzt, aber die API kann nicht in den Speicher schreiben: Verbindungszeichenfolge, Kontoschlüssel und Netzwerkregeln des Speicherkontos prüfen.",
    hintNotFound: "Die API ist nicht erreichbar (404): Der Ordner api wurde nicht bereitgestellt oder die API-Runtime ist nicht konfiguriert.",
    hintNetworkError: "Keine Antwort vom Server: Anfrage blockiert oder Netzwerk nicht verfügbar.",
    hintUnknownError: "Unbekannter Fehler: Antworttext und API-Protokolle (Application Insights) prüfen."
  },
  en: {
    languageLabel: "Language:",
    gameModeLabel: "Game mode:",
    modeHuman: "Player vs Player",
    modeComputer: "Player vs Computer",
    playerColorLabel: "Choose your color:",
    colorBlack: "Black",
    colorWhite: "White",
    algoLabel: "Computer algorithm:",
    algoRandom: "Random",
    algoMinimax: "Minimax (Alpha-Beta)",
    algoMcts: "Monte Carlo (UCT)",
    depthLabel: "Search depth:",
    startGame: "Start Game",
    scoreboardPrefix: "Score",
    passButton: "Pass",
    newGameButton: "New Game",
    gameOver: "Game over!",
    finalScore: "Final score:",
    blackWins: "Black wins!",
    whiteWins: "White wins!",
    draw: "It's a draw!",
    noValidMove: "No valid move for {color}. Turn skipped!",
    computerNoMoves: "The computer has no valid moves, turn skipped!",
    cannotPassComputer: "You can't pass, it's the computer's turn!",
    hasValidMoves: "You have valid moves, you can't pass!",
    passTurn: "Turn passed for {color}",
    subtitle: "The classic board game",
    accountLabel: "Signed in as",
    quitButton: "Quit",
    currentTurn: "{color} to move",
    playAgain: "Play again",
    backToMenu: "Main menu",
    saveSuccess: "Result saved.",
    saveError: "Could not save the result.",
    aiThinking: "The computer is calculating its move…",
    aiFallback: "MCTS is unavailable; using a random move.",
    showResults: "Recent results",
    resultsTitle: "My games",
    refreshResults: "Refresh",
    closeResults: "Close",
    resultsLoading: "Loading results…",
    resultsLoadError: "Could not load results.",
    resultsEmpty: "No saved games yet.",
    resultUser: "Player",
    resultScore: "Score",
    resultWinner: "Winner",
    resultOpponent: "Mode",
    logoutButton: "Sign out",
    diagnosticsTitle: "Save diagnostics",
    copyDiagnostics: "Copy",
    copiedToClipboard: "Diagnostics copied.",
    copyFailed: "Copy failed.",
    hintNotConfigured: "The API reports that OTHELLO_STORAGE_CONNECTION_STRING is not configured in the Static Web App.",
    hintStorageError: "The variable is set but the API cannot write to storage: check the connection string, account key, and storage account network rules.",
    hintNotFound: "The API is not reachable (404): the api folder was not deployed or the API runtime is not configured.",
    hintNetworkError: "No response from the server: request blocked or network unavailable.",
    hintUnknownError: "Unclassified error: check the response body and the API logs (Application Insights)."
  },
  fr: {
    languageLabel: "Langue :",
    gameModeLabel: "Mode de jeu :",
    modeHuman: "Joueur contre joueur",
    modeComputer: "Joueur contre ordinateur",
    playerColorLabel: "Choisissez votre couleur :",
    colorBlack: "Noir",
    colorWhite: "Blanc",
    algoLabel: "Algorithme de l'ordinateur :",
    algoRandom: "Aléatoire",
    algoMinimax: "Minimax (Alpha-Beta)",
    algoMcts: "Monte Carlo (UCT)",
    depthLabel: "Profondeur de recherche :",
    startGame: "Démarrer la partie",
    scoreboardPrefix: "Score",
    passButton: "Passer",
    newGameButton: "Nouvelle partie",
    gameOver: "Partie terminée !",
    finalScore: "Score final :",
    blackWins: "Noir gagne !",
    whiteWins: "Blanc gagne !",
    draw: "Match nul !",
    noValidMove: "Aucun coup valide pour {color}. Tour passé !",
    computerNoMoves: "L'ordinateur n'a aucun coup valide, tour passé !",
    cannotPassComputer: "Vous ne pouvez pas passer, c'est au tour de l'ordinateur !",
    hasValidMoves: "Vous avez des coups valides, vous ne pouvez pas passer !",
    passTurn: "Tour passé pour {color}",
    subtitle: "Le jeu de société classique",
    accountLabel: "Connecté en tant que",
    quitButton: "Quitter",
    currentTurn: "Au tour de {color}",
    playAgain: "Rejouer",
    backToMenu: "Menu",
    saveSuccess: "Résultat enregistré.",
    saveError: "Impossible d'enregistrer le résultat.",
    aiThinking: "L'ordinateur calcule son coup…",
    aiFallback: "MCTS indisponible : un coup aléatoire est joué.",
    showResults: "Résultats récents",
    resultsTitle: "Mes parties",
    refreshResults: "Actualiser",
    closeResults: "Fermer",
    resultsLoading: "Chargement des résultats…",
    resultsLoadError: "Impossible de charger les résultats.",
    resultsEmpty: "Aucune partie enregistrée.",
    resultUser: "Joueur",
    resultScore: "Score",
    resultWinner: "Vainqueur",
    resultOpponent: "Mode",
    logoutButton: "Se déconnecter",
    diagnosticsTitle: "Diagnostic d'enregistrement",
    copyDiagnostics: "Copier",
    copiedToClipboard: "Diagnostic copié.",
    copyFailed: "Copie impossible.",
    hintNotConfigured: "L'API indique que OTHELLO_STORAGE_CONNECTION_STRING n'est pas configurée dans la Static Web App.",
    hintStorageError: "La variable est définie mais l'API ne peut pas écrire dans le stockage : vérifiez la chaîne de connexion, la clé du compte et les règles réseau du compte de stockage.",
    hintNotFound: "L'API est inaccessible (404) : le dossier api n'a pas été déployé ou le runtime API n'est pas configuré.",
    hintNetworkError: "Aucune réponse du serveur : requête bloquée ou réseau indisponible.",
    hintUnknownError: "Erreur non classée : vérifiez le corps de la réponse et les journaux de l'API (Application Insights)."
  },
  lt: {
    languageLabel: "Kalba:",
    gameModeLabel: "Žaidimo režimas:",
    modeHuman: "Žaidėjas prieš žaidėją",
    modeComputer: "Žaidėjas prieš kompiuterį",
    playerColorLabel: "Pasirinkite savo spalvą:",
    colorBlack: "Juoda",
    colorWhite: "Balta",
    algoLabel: "Kompiuterio algoritmas:",
    algoRandom: "Atsitiktinis",
    algoMinimax: "Minimax (Alpha-Beta)",
    algoMcts: "Monte Carlo (UCT)",
    depthLabel: "Paieškos gylis:",
    startGame: "Pradėti žaidimą",
    scoreboardPrefix: "Rezultatas",
    passButton: "Pranešti",
    newGameButton: "Naujas žaidimas",
    gameOver: "Žaidimas baigtas!",
    finalScore: "Galutinis rezultatas:",
    blackWins: "Juoda laimi!",
    whiteWins: "Balta laimi!",
    draw: "Lygiosios!",
    noValidMove: "Nėra galiojančio ėjimo {color}. Ėjimas praleistas!",
    computerNoMoves: "Kompiuteris neturi galiojančių ėjimų, ėjimas praleistas!",
    cannotPassComputer: "Negalite praleisti ėjimo, dabar kompiuterio eilė!",
    hasValidMoves: "Turite galiojančių ėjimų, negalite praleisti!",
    passTurn: "Ėjimas praleistas už {color}",
    subtitle: "Klasikinis stalo žaidimas",
    accountLabel: "Prisijungta kaip",
    quitButton: "Išeiti",
    currentTurn: "Ėjimas: {color}",
    playAgain: "Žaisti dar kartą",
    backToMenu: "Meniu",
    saveSuccess: "Rezultatas išsaugotas.",
    saveError: "Nepavyko išsaugoti rezultato.",
    aiThinking: "Kompiuteris skaičiuoja ėjimą…",
    aiFallback: "MCTS nepasiekiamas: atliekamas atsitiktinis ėjimas.",
    showResults: "Naujausi rezultatai",
    resultsTitle: "Mano partijos",
    refreshResults: "Atnaujinti",
    closeResults: "Uždaryti",
    resultsLoading: "Įkeliami rezultatai…",
    resultsLoadError: "Nepavyko įkelti rezultatų.",
    resultsEmpty: "Išsaugotų partijų dar nėra.",
    resultUser: "Žaidėjas",
    resultScore: "Rezultatas",
    resultWinner: "Laimėtojas",
    resultOpponent: "Režimas",
    logoutButton: "Atsijungti",
    diagnosticsTitle: "Išsaugojimo diagnostika",
    copyDiagnostics: "Kopijuoti",
    copiedToClipboard: "Diagnostika nukopijuota.",
    copyFailed: "Nepavyko nukopijuoti.",
    hintNotConfigured: "API praneša, kad OTHELLO_STORAGE_CONNECTION_STRING nėra sukonfigūruotas Static Web App.",
    hintStorageError: "Kintamasis nustatytas, bet API negali rašyti į saugyklą: patikrinkite prisijungimo eilutę, paskyros raktą ir saugyklos tinklo taisykles.",
    hintNotFound: "API nepasiekiamas (404): aplankas api nebuvo įdiegtas arba API vykdymo aplinka nesukonfigūruota.",
    hintNetworkError: "Nėra atsakymo iš serverio: užklausa užblokuota arba tinklas nepasiekiamas.",
    hintUnknownError: "Nežinoma klaida: patikrinkite atsakymo turinį ir API žurnalus (Application Insights)."
  }
};

let currentLanguage = "de";

function t(key, params) {
  let text = (TRANSLATIONS[currentLanguage] && TRANSLATIONS[currentLanguage][key]) || TRANSLATIONS.de[key] || key;
  if (params) {
    for (let name in params) {
      text = text.replace("{" + name + "}", params[name]);
    }
  }
  return text;
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    el.textContent = t(el.dataset.i18n);
  });
  if (typeof board !== "undefined" && board) {
    updateScoreboard();
  }
}

const WEIGHTS = [
  [100, -20, 10, 5, 5, 10, -20, 100],
  [-20, -50, -2, -2, -2, -2, -50, -20],
  [10, -2, -1, -1, -1, -1, -2, 10],
  [5, -2, -1, -1, -1, -1, -2, 5],
  [5, -2, -1, -1, -1, -1, -2, 5],
  [10, -2, -1, -1, -1, -1, -2, 10],
  [-20, -50, -2, -2, -2, -2, -50, -20],
  [100, -20, 10, 5, 5, 10, -20, 100]
];
let board;
let currentPlayer;
let gameMode;
let playerColor;
let computerColor;
let computerAlgorithm;
let searchDepth;
let gameActive = false;
let gameSession = 0;

function cloneBoard(board) {
  let newBoard = [];
  for (let i = 0; i < 8; i++) {
    newBoard[i] = board[i].slice();
  }
  return newBoard;
}

function simulateMove(simBoard, row, col, player) {
  let flips = getFlippableDiscs(simBoard, row, col, player);
  if (flips.length === 0) return false;
  simBoard[row][col] = player;
  for (let pos of flips) {
    simBoard[pos[0]][pos[1]] = player;
  }
  return true;
}

function evaluateBoard(simBoard) {
  let score = 0;
  let opponent = (computerColor === BLACK ? WHITE : BLACK);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (simBoard[i][j] === computerColor) {
        score += WEIGHTS[i][j];
      } else if (simBoard[i][j] === opponent) {
        score -= WEIGHTS[i][j];
      }
    }
  }
  return score;
}

function minimax(simBoard, depth, alpha, beta, player) {
  let opponent = (player === BLACK ? WHITE : BLACK);
  let validMoves = getValidMoves(simBoard, player);
  if (depth === 0 || (validMoves.length === 0 && getValidMoves(simBoard, opponent).length === 0)) {
    return [evaluateBoard(simBoard), null];
  }
  if (validMoves.length === 0) {
    return minimax(simBoard, depth, alpha, beta, opponent);
  }
  if (player === computerColor) {
    let maxEval = -Infinity;
    let bestMove = null;
    for (let move of validMoves) {
      let newBoard = cloneBoard(simBoard);
      simulateMove(newBoard, move[0], move[1], player);
      let [evalScore] = minimax(newBoard, depth - 1, alpha, beta, opponent);
      if (evalScore > maxEval) {
        maxEval = evalScore;
        bestMove = move;
      }
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return [maxEval, bestMove];
  } else {
    let minEval = Infinity;
    let bestMove = null;
    for (let move of validMoves) {
      let newBoard = cloneBoard(simBoard);
      simulateMove(newBoard, move[0], move[1], player);
      let [evalScore] = minimax(newBoard, depth - 1, alpha, beta, opponent);
      if (evalScore < minEval) {
        minEval = evalScore;
        bestMove = move;
      }
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return [minEval, bestMove];
  }
}

function initGame() {
  board = [];
  for (let i = 0; i < 8; i++) {
    board[i] = [];
    for (let j = 0; j < 8; j++) {
      board[i][j] = EMPTY;
    }
  }
  board[3][3] = WHITE;
  board[3][4] = BLACK;
  board[4][3] = BLACK;
  board[4][4] = WHITE;
}

function drawBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  let highlightValid = (gameMode === "human") || (gameMode === "computer" && currentPlayer === playerColor);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.row = i;
      cell.dataset.col = j;
      if (board[i][j] === EMPTY && highlightValid && isValidMove(board, i, j, currentPlayer)) {
        cell.classList.add("validMove");
      }
      if (board[i][j] !== EMPTY) {
        let disc = document.createElement("div");
        disc.className = "disc " + (board[i][j] === BLACK ? "black" : "white");
        cell.appendChild(disc);
      }
      boardDiv.appendChild(cell);
    }
  }
}

function getFlippableDiscs(b, row, col, player) {
  if (b[row][col] !== EMPTY) return [];
  const opponent = (player === BLACK) ? WHITE : BLACK;
  let discsToFlip = [];
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [ 0, -1],          [ 0, 1],
    [ 1, -1], [ 1, 0], [ 1, 1]
  ];
  for (let d of directions) {
    let r = row + d[0];
    let c = col + d[1];
    let discsInDir = [];
    while (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c] === opponent) {
      discsInDir.push([r, c]);
      r += d[0];
      c += d[1];
    }
    if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c] === player && discsInDir.length > 0) {
      discsToFlip = discsToFlip.concat(discsInDir);
    }
  }
  return discsToFlip;
}

function isValidMove(b, row, col, player) {
  return getFlippableDiscs(b, row, col, player).length > 0;
}

function getValidMoves(b, player) {
  let moves = [];
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (isValidMove(b, i, j, player)) {
        moves.push([i, j]);
      }
    }
  }
  return moves;
}

function makeMove(row, col, player) {
  const flips = getFlippableDiscs(board, row, col, player);
  if (flips.length === 0) return false;
  board[row][col] = player;
  for (let pos of flips) {
    board[pos[0]][pos[1]] = player;
  }
  return true;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function() {
    toast.classList.remove("show");
  }, 2400);
}

function countDiscs() {
  let blackCount = 0, whiteCount = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (board[i][j] === BLACK) blackCount++;
      else if (board[i][j] === WHITE) whiteCount++;
    }
  }
  return { black: blackCount, white: whiteCount };
}

function updateScoreboard() {
  const counts = countDiscs();
  const blackScore = document.getElementById("blackScore");
  const whiteScore = document.getElementById("whiteScore");
  const turnIndicator = document.getElementById("turnIndicator");
  const blackCard = document.getElementById("blackScoreCard");
  const whiteCard = document.getElementById("whiteScoreCard");

  if (blackScore) blackScore.textContent = counts.black;
  if (whiteScore) whiteScore.textContent = counts.white;

  if (turnIndicator) {
    const isBlackTurn = currentPlayer === BLACK;
    turnIndicator.textContent = t("currentTurn", {
      color: isBlackTurn ? t("colorBlack") : t("colorWhite")
    });
    if (blackCard) blackCard.classList.toggle("active", isBlackTurn);
    if (whiteCard) whiteCard.classList.toggle("active", !isBlackTurn);
  }
}

function gameOver() {
  gameActive = false;
  const counts = countDiscs();
  let title;
  if (counts.black > counts.white) title = t("blackWins");
  else if (counts.white > counts.black) title = t("whiteWins");
  else title = t("draw");

  document.getElementById("gameOverTitle").textContent = title;
  document.getElementById("gameOverScore").textContent =
    t("finalScore") + " " + t("colorBlack") + ": " + counts.black + "  ·  " + t("colorWhite") + ": " + counts.white;
  document.getElementById("gameOverOverlay").style.display = "flex";

  document.getElementById("newGameButton").style.display = "inline-block";
  document.getElementById("passButton").style.display = "none";
  saveGameResult(counts);
}

let lastSaveInfo = null;

function buildResultPayload(counts) {
  const isComputerGame = gameMode === "computer";
  return {
    blackScore: counts.black,
    whiteScore: counts.white,
    opponentType: gameMode,
    computerAlgorithm: isComputerGame ? computerAlgorithm : null,
    searchDepth: isComputerGame && computerAlgorithm === "minimax" ? searchDepth : null
  };
}

async function postGameResult(payload) {
  const info = {
    timestamp: new Date().toISOString(),
    requestUrl: new URL("/api/results", window.location.href).href,
    requestBody: payload,
    status: null,
    statusText: "",
    ok: false,
    durationMs: null,
    responseBody: "",
    networkError: "",
    language: currentLanguage,
    userAgent: navigator.userAgent
  };

  const startedAt = performance.now();
  try {
    const response = await fetch("/api/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    info.status = response.status;
    info.statusText = response.statusText;
    info.ok = response.ok;
    info.responseBody = await response.text();
  } catch (error) {
    info.networkError = (error && error.message) ? error.message : String(error);
  }
  info.durationMs = Math.round(performance.now() - startedAt);
  return info;
}

function describeSaveInfo(info) {
  if (info.networkError) return t("hintNetworkError");
  if (info.responseBody.indexOf("Game results storage is not configured.") !== -1) {
    return t("hintNotConfigured");
  }
  if (info.responseBody.indexOf("Unable to save game result.") !== -1) {
    return t("hintStorageError");
  }
  if (info.status === 404) return t("hintNotFound");
  if (!info.ok) return t("hintUnknownError");
  return "";
}

function formatSaveInfo(info) {
  const statusLine = info.status === null
    ? "no response"
    : (info.status + " " + info.statusText).trim();
  const lines = [
    "time: " + info.timestamp + " (" + info.durationMs + " ms)",
    "request: POST " + info.requestUrl,
    "request body: " + JSON.stringify(info.requestBody),
    "status: " + statusLine,
    "response body: " + (info.responseBody || "(empty)")
  ];
  if (info.networkError) lines.push("network error: " + info.networkError);
  lines.push("language: " + info.language);
  lines.push("user agent: " + info.userAgent);
  return lines.join("\n");
}

function updateDiagnosticsHint() {
  const hint = document.getElementById("diagnosticsHint");
  if (hint && lastSaveInfo) hint.textContent = describeSaveInfo(lastSaveInfo);
}

function renderSaveDiagnostics(info) {
  lastSaveInfo = info;
  const panel = document.getElementById("saveDiagnostics");
  const content = document.getElementById("diagnosticsContent");
  if (panel) panel.hidden = false;
  if (content) content.textContent = formatSaveInfo(info);
  updateDiagnosticsHint();
}

async function saveGameResult(counts) {
  const info = await postGameResult(buildResultPayload(counts));
  if (info.ok) {
    showToast(t("saveSuccess"));
    return;
  }
  console.error("Could not save game result", info);
  showToast(t("saveError"));
  renderSaveDiagnostics(info);
}

async function recordLogin() {
  let alreadyRecorded = false;
  try {
    alreadyRecorded = sessionStorage.getItem("othelloLoginRecorded") === "1";
  } catch (e) {}
  if (alreadyRecorded) return;

  try {
    const response = await fetch("/api/presence", { method: "POST" });
    if (!response.ok) {
      console.warn("Could not record login: HTTP " + response.status);
      return;
    }
    try {
      sessionStorage.setItem("othelloLoginRecorded", "1");
    } catch (e) {}
  } catch (error) {
    console.warn("Could not record login", error);
  }
}

async function loadAccountInfo() {
  try {
    const response = await fetch("/.auth/me");
    if (!response.ok) return;
    const data = await response.json();
    const principal = data && data.clientPrincipal;
    const container = document.getElementById("accountInfo");
    const name = document.getElementById("accountName");
    if (!container || !name || !principal || !principal.userDetails) return;
    name.textContent = principal.userDetails;
    container.hidden = false;
  } catch (error) {
    console.warn("Could not load account info", error);
  }
}

let resultsCache = null;

function resultAlgorithmName(algorithm) {
  const keys = { minimax: "algoMinimax", mcts: "algoMcts", random: "algoRandom" };
  return keys[algorithm] ? t(keys[algorithm]) : "";
}

function renderResults(results) {
  const list = document.getElementById("resultsList");
  const status = document.getElementById("resultsStatus");
  if (!list || !status) return;
  list.replaceChildren();

  if (results.length === 0) {
    status.textContent = t("resultsEmpty");
    return;
  }

  status.textContent = "";
  const locale = currentLanguage;
  for (const result of results) {
    const item = document.createElement("article");
    item.className = "result-item";

    const heading = document.createElement("div");
    heading.className = "result-heading";
    const player = document.createElement("strong");
    player.textContent = result.userDetails || t("resultUser");
    const date = document.createElement("time");
    date.dateTime = result.playedAt;
    date.textContent = new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(result.playedAt));
    heading.append(player, date);

    const score = document.createElement("p");
    score.className = "result-score";
    score.textContent = `${t("resultScore")}: ${t("colorBlack")} ${result.blackScore} – ${t("colorWhite")} ${result.whiteScore}`;

    const details = document.createElement("p");
    details.className = "result-details";
    const opponent = result.opponentType === "computer" ? t("modeComputer") : t("modeHuman");
    const algorithm = result.computerAlgorithm ? " · " + resultAlgorithmName(result.computerAlgorithm) : "";
    const winner = result.winner === "black" ? t("blackWins") :
      result.winner === "white" ? t("whiteWins") : t("draw");
    details.textContent = `${t("resultWinner")}: ${winner} · ${t("resultOpponent")}: ${opponent}${algorithm}`;

    item.append(heading, score, details);
    list.appendChild(item);
  }
}

async function loadResults() {
  const status = document.getElementById("resultsStatus");
  const list = document.getElementById("resultsList");
  status.textContent = t("resultsLoading");
  list.replaceChildren();
  try {
    const response = await fetch("/api/results", { method: "GET" });
    if (!response.ok) throw new Error("Results API returned HTTP " + response.status);
    const data = await response.json();
    resultsCache = Array.isArray(data.results) ? data.results : [];
    renderResults(resultsCache);
  } catch (error) {
    console.error("Could not load game results", error);
    resultsCache = null;
    status.textContent = t("resultsLoadError");
  }
}

function switchTurn() {
  currentPlayer = (currentPlayer === BLACK) ? WHITE : BLACK;
  let valid = getValidMoves(board, currentPlayer);
  if (valid.length === 0) {
    if (getValidMoves(board, (currentPlayer === BLACK ? WHITE : BLACK)).length === 0) {
      drawBoard();
      updateScoreboard();
      gameOver();
      return;
    } else {
      showToast(t("noValidMove", { color: currentPlayer === BLACK ? t("colorBlack") : t("colorWhite") }));
      currentPlayer = (currentPlayer === BLACK) ? WHITE : BLACK;
    }
  }
  if (gameMode === "computer" && currentPlayer === computerColor) {
    computerTurn();
  }
  drawBoard();
  updateScoreboard();
}

async function computerTurn() {
  const session = gameSession;
  setTimeout(async function() {
    if (!gameActive || session !== gameSession) return;
    const moves = getValidMoves(board, currentPlayer);
    if (moves.length > 0) {
      let move;
      if (computerAlgorithm === "minimax") {
        const [, bestMove] = minimax(board, searchDepth, -Infinity, Infinity, currentPlayer);
        move = bestMove || moves[Math.floor(Math.random() * moves.length)];
      } else if (computerAlgorithm === "mcts") {
        showToast(t("aiThinking"));
        try {
          const response = await fetch("/api/ai/move", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ board, player: currentPlayer })
          });
          if (!response.ok) throw new Error("MCTS API returned HTTP " + response.status);
          const data = await response.json();
          if (!data.move || !isValidMove(board, data.move.row, data.move.col, currentPlayer)) {
            throw new Error("MCTS API returned an invalid move.");
          }
          move = [data.move.row, data.move.col];
        } catch (error) {
          console.error("Could not get MCTS move", error);
          showToast(t("aiFallback"));
          move = moves[Math.floor(Math.random() * moves.length)];
        }
        if (!gameActive || session !== gameSession) return;
      } else {
        move = moves[Math.floor(Math.random() * moves.length)];
      }

      makeMove(move[0], move[1], currentPlayer);
      drawBoard();
      updateScoreboard();
      switchTurn();
    } else {
      showToast(t("computerNoMoves"));
      switchTurn();
    }
  }, 500);
}

document.getElementById("board").addEventListener("click", function(e) {
  if (!gameActive) return;
  let cell = e.target;
  if (!cell.classList.contains("cell")) {
    cell = cell.parentElement;
  }
  if (!cell || !cell.classList.contains("cell")) return;
  let row = parseInt(cell.dataset.row);
  let col = parseInt(cell.dataset.col);
  if (gameMode === "computer" && currentPlayer === computerColor) {
    return;
  }
  if (isValidMove(board, row, col, currentPlayer)) {
    makeMove(row, col, currentPlayer);
    drawBoard();
    updateScoreboard();
    switchTurn();
  }
});

document.getElementById("passButton").addEventListener("click", function() {
  if (gameMode === "computer" && currentPlayer === computerColor) {
    showToast(t("cannotPassComputer"));
    return;
  }
  let moves = getValidMoves(board, currentPlayer);
  if (moves.length > 0) {
    showToast(t("hasValidMoves"));
    return;
  }
  showToast(t("passTurn", { color: currentPlayer === BLACK ? t("colorBlack") : t("colorWhite") }));
  switchTurn();
  drawBoard();
  updateScoreboard();
});

document.getElementById("newGameButton").addEventListener("click", function() {
  startNewGame();
});

document.getElementById("quitButton").addEventListener("click", function() {
  returnToMenu();
});

document.getElementById("playAgainButton").addEventListener("click", function() {
  startNewGame();
});

document.getElementById("backToMenuButton").addEventListener("click", function() {
  returnToMenu();
});

document.getElementById("languageSelect").addEventListener("change", function() {
  currentLanguage = this.value;
  try { localStorage.setItem("othelloLanguage", currentLanguage); } catch (e) {}
  applyTranslations();
  updateDiagnosticsHint();
  if (resultsCache) renderResults(resultsCache);
});

let savedLanguage;
try { savedLanguage = localStorage.getItem("othelloLanguage"); } catch (e) {}
if (savedLanguage && TRANSLATIONS[savedLanguage]) {
  currentLanguage = savedLanguage;
}
document.getElementById("languageSelect").value = currentLanguage;
applyTranslations();

document.getElementById("algoSelect").addEventListener("change", updateAlgorithmOptions);

function updateAlgorithmOptions() {
  document.getElementById("depthSelectDiv").style.display =
    document.getElementById("algoSelect").value === "minimax" ? "block" : "none";
}

updateAlgorithmOptions();

document.getElementById("gameMode").addEventListener("change", function() {
  document.getElementById("computerOptions").style.display = this.value === "computer" ? "flex" : "none";
});
document.getElementById("computerOptions").style.display =
  document.getElementById("gameMode").value === "computer" ? "flex" : "none";

function startNewGame() {
  gameMode = document.getElementById("gameMode").value;
  const chosenColor = document.getElementById("playerColor").value;
  if (chosenColor === "black") {
    playerColor = BLACK;
    computerColor = WHITE;
  } else {
    playerColor = WHITE;
    computerColor = BLACK;
  }
  if (gameMode === "computer") {
    computerAlgorithm = document.getElementById("algoSelect").value;
    searchDepth = parseInt(document.getElementById("searchDepth").value);
  }
  currentPlayer = BLACK;
  gameActive = true;
  gameSession++;
  initGame();
  document.getElementById("gameOverOverlay").style.display = "none";
  document.getElementById("newGameButton").style.display = "none";
  document.getElementById("passButton").style.display = "inline-block";
  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "flex";
  drawBoard();
  updateScoreboard();
  if (gameMode === "computer" && currentPlayer === computerColor) {
    computerTurn();
  }
}

function returnToMenu() {
  gameActive = false;
  gameSession++;
  document.getElementById("gameOverOverlay").style.display = "none";
  document.getElementById("game").style.display = "none";
  document.getElementById("menu").style.display = "flex";
}

document.getElementById("startGame").addEventListener("click", function() {
  startNewGame();
});

document.getElementById("showResultsButton").addEventListener("click", function() {
  const panel = document.getElementById("resultsPanel");
  panel.hidden = !panel.hidden;
  if (!panel.hidden) loadResults();
});

document.getElementById("refreshResultsButton").addEventListener("click", loadResults);
document.getElementById("closeResultsButton").addEventListener("click", function() {
  document.getElementById("resultsPanel").hidden = true;
});

document.getElementById("logoutButton").addEventListener("click", function() {
  window.location.href = "/.auth/logout";
});

recordLogin();
loadAccountInfo();

document.getElementById("copyDiagnostics").addEventListener("click", async function() {
  const content = document.getElementById("diagnosticsContent");
  const text = content ? content.textContent : "";
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("copiedToClipboard"));
  } catch (error) {
    console.error("Could not copy diagnostics", error);
    showToast(t("copyFailed"));
  }
});
