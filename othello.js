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
    passTurn: "Passo del turno per {color}"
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
    passTurn: "Zug übersprungen für {color}"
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
    passTurn: "Turn passed for {color}"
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
    passTurn: "Tour passé pour {color}"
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
    passTurn: "Ėjimas praleistas už {color}"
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

function updateScoreboard() {
  let blackCount = 0, whiteCount = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (board[i][j] === BLACK) blackCount++;
      else if (board[i][j] === WHITE) whiteCount++;
    }
  }
  document.getElementById("scoreboard").innerText = t("scoreboardPrefix") + ": " + t("colorBlack") + ": " + blackCount + ", " + t("colorWhite") + ": " + whiteCount;
}

function gameOver() {
  let blackCount = 0, whiteCount = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (board[i][j] === BLACK) blackCount++;
      else if (board[i][j] === WHITE) whiteCount++;
    }
  }
  let message = t("gameOver") + "\n" + t("finalScore") + " " + t("colorBlack") + ": " + blackCount + ", " + t("colorWhite") + ": " + whiteCount;
  if (blackCount > whiteCount) message += "\n" + t("blackWins");
  else if (whiteCount > blackCount) message += "\n" + t("whiteWins");
  else message += "\n" + t("draw");
  alert(message);
  document.getElementById("newGameButton").style.display = "inline-block";
  document.getElementById("passButton").style.display = "none";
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
      alert(t("noValidMove", { color: currentPlayer === BLACK ? t("colorBlack") : t("colorWhite") }));
      currentPlayer = (currentPlayer === BLACK) ? WHITE : BLACK;
    }
  }
  if (gameMode === "computer" && currentPlayer === computerColor) {
    computerTurn();
  }
  drawBoard();
  updateScoreboard();
}

function computerTurn() {
  setTimeout(() => {
    let moves = getValidMoves(board, currentPlayer);
    if (moves.length > 0) {
      if (computerAlgorithm === "minimax") {
        let depth = searchDepth;
        let [score, bestMove] = minimax(board, depth, -Infinity, Infinity, currentPlayer);
        if (bestMove) {
          makeMove(bestMove[0], bestMove[1], currentPlayer);
        } else {
          let randomIndex = Math.floor(Math.random() * moves.length);
          let move = moves[randomIndex];
          makeMove(move[0], move[1], currentPlayer);
        }
      } else {
        let randomIndex = Math.floor(Math.random() * moves.length);
        let move = moves[randomIndex];
        makeMove(move[0], move[1], currentPlayer);
      }
      drawBoard();
      updateScoreboard();
      switchTurn();
    } else {
      alert(t("computerNoMoves"));
      switchTurn();
    }
  }, 500);
}

document.getElementById("board").addEventListener("click", function(e) {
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
    alert(t("cannotPassComputer"));
    return;
  }
  let moves = getValidMoves(board, currentPlayer);
  if (moves.length > 0) {
    alert(t("hasValidMoves"));
    return;
  }
  alert(t("passTurn", { color: currentPlayer === BLACK ? t("colorBlack") : t("colorWhite") }));
  switchTurn();
  drawBoard();
  updateScoreboard();
});

document.getElementById("newGameButton").addEventListener("click", function() {
  document.getElementById("menu").style.display = "block";
  document.getElementById("game").style.display = "none";
  document.getElementById("newGameButton").style.display = "none";
  document.getElementById("passButton").style.display = "inline-block";
});

document.getElementById("languageSelect").addEventListener("change", function() {
  currentLanguage = this.value;
  try { localStorage.setItem("othelloLanguage", currentLanguage); } catch (e) {}
  applyTranslations();
});

let savedLanguage;
try { savedLanguage = localStorage.getItem("othelloLanguage"); } catch (e) {}
if (savedLanguage && TRANSLATIONS[savedLanguage]) {
  currentLanguage = savedLanguage;
}
document.getElementById("languageSelect").value = currentLanguage;
applyTranslations();

document.getElementById("algoSelect").addEventListener("change", function() {
  if (this.value === "minimax") {
    document.getElementById("depthSelectDiv").style.display = "block";
  } else {
    document.getElementById("depthSelectDiv").style.display = "none";
  }
});

document.getElementById("startGame").addEventListener("click", function() {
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
  initGame();
  drawBoard();
  updateScoreboard();
  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "block";
  document.getElementById("newGameButton").style.display = "none";
  document.getElementById("passButton").style.display = "inline-block";
  if (gameMode === "computer" && currentPlayer === computerColor) {
    computerTurn();
  }
});
