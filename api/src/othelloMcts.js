const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;
const SIZE = 8;
const SIMULATIONS = 400;
const EXPLORATION = Math.SQRT2;

function isValidBoard(board) {
  return Array.isArray(board) && board.length === SIZE && board.every((row) =>
    Array.isArray(row) && row.length === SIZE && row.every((cell) =>
      Number.isInteger(cell) && (cell === EMPTY || cell === BLACK || cell === WHITE)
    )
  );
}

function getFlips(board, row, col, player) {
  if (board[row][col] !== EMPTY) return [];
  const opponent = player === BLACK ? WHITE : BLACK;
  const flips = [];

  for (let rowStep = -1; rowStep <= 1; rowStep++) {
    for (let colStep = -1; colStep <= 1; colStep++) {
      if (rowStep === 0 && colStep === 0) continue;
      let nextRow = row + rowStep;
      let nextCol = col + colStep;
      const line = [];

      while (
        nextRow >= 0 && nextRow < SIZE &&
        nextCol >= 0 && nextCol < SIZE &&
        board[nextRow][nextCol] === opponent
      ) {
        line.push([nextRow, nextCol]);
        nextRow += rowStep;
        nextCol += colStep;
      }

      if (
        line.length > 0 &&
        nextRow >= 0 && nextRow < SIZE &&
        nextCol >= 0 && nextCol < SIZE &&
        board[nextRow][nextCol] === player
      ) {
        flips.push(...line);
      }
    }
  }

  return flips;
}

function getValidMoves(board, player) {
  const moves = [];
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      if (getFlips(board, row, col, player).length > 0) moves.push([row, col]);
    }
  }
  return moves;
}

function cloneBoard(board) {
  return board.map((row) => row.slice());
}

function applyMove(board, move, player) {
  const [row, col] = move;
  const flips = getFlips(board, row, col, player);
  if (flips.length === 0) return false;
  board[row][col] = player;
  for (const [flipRow, flipCol] of flips) board[flipRow][flipCol] = player;
  return true;
}

function createNode(board, toPlay, parent = null, move = null) {
  return {
    board,
    toPlay,
    parent,
    move,
    children: [],
    untriedMoves: getValidMoves(board, toPlay),
    passChild: null,
    visits: 0,
    wins: 0
  };
}

function selectChild(node, rootPlayer) {
  let selected = null;
  let bestScore = -Infinity;
  const logVisits = Math.log(Math.max(1, node.visits));

  for (const child of node.children) {
    const winRate = child.wins / child.visits;
    const exploitation = node.toPlay === rootPlayer ? winRate : 1 - winRate;
    const score = exploitation + EXPLORATION * Math.sqrt(logVisits / child.visits);
    if (score > bestScore) {
      bestScore = score;
      selected = child;
    }
  }

  return selected;
}

function selectOrExpand(root, rootPlayer) {
  let node = root;
  while (true) {
    if (node.untriedMoves.length > 0) {
      const moveIndex = Math.floor(Math.random() * node.untriedMoves.length);
      const [row, col] = node.untriedMoves.splice(moveIndex, 1)[0];
      const nextBoard = cloneBoard(node.board);
      applyMove(nextBoard, [row, col], node.toPlay);
      const child = createNode(nextBoard, node.toPlay === BLACK ? WHITE : BLACK, node, [row, col]);
      node.children.push(child);
      return child;
    }

    if (getValidMoves(node.board, node.toPlay).length === 0) {
      const nextPlayer = node.toPlay === BLACK ? WHITE : BLACK;
      if (getValidMoves(node.board, nextPlayer).length === 0) return node;
      if (!node.passChild) {
        node.passChild = createNode(cloneBoard(node.board), nextPlayer, node, null);
        node.children.push(node.passChild);
        return node.passChild;
      }
      node = node.passChild;
      continue;
    }

    if (node.children.length === 0) return node;
    node = selectChild(node, rootPlayer);
  }
}

function chooseWeightedMove(board, moves) {
  const weightedMoves = moves.map(([row, col]) => {
    if ((row === 0 || row === 7) && (col === 0 || col === 7)) {
      return { move: [row, col], weight: 12 };
    }

    let weight = row === 0 || row === 7 || col === 0 || col === 7 ? 1.8 : 1;
    const adjacentCorners = [
      { corner: [0, 0], cells: [[0, 1], [1, 0], [1, 1]] },
      { corner: [0, 7], cells: [[0, 6], [1, 6], [1, 7]] },
      { corner: [7, 0], cells: [[6, 0], [6, 1], [7, 1]] },
      { corner: [7, 7], cells: [[6, 6], [6, 7], [7, 6]] }
    ];
    for (const entry of adjacentCorners) {
      if (board[entry.corner[0]][entry.corner[1]] === EMPTY &&
          entry.cells.some(([cellRow, cellCol]) => cellRow === row && cellCol === col)) {
        weight *= 0.12;
      }
    }
    return { move: [row, col], weight };
  });

  const totalWeight = weightedMoves.reduce((sum, item) => sum + item.weight, 0);
  let selection = Math.random() * totalWeight;
  for (const item of weightedMoves) {
    selection -= item.weight;
    if (selection <= 0) return item.move;
  }
  return weightedMoves[weightedMoves.length - 1].move;
}

function rollout(board, player, rootPlayer) {
  let currentBoard = cloneBoard(board);
  let currentPlayer = player;
  let consecutivePasses = 0;
  let turns = 0;

  while (consecutivePasses < 2 && turns < 130) {
    const moves = getValidMoves(currentBoard, currentPlayer);
    if (moves.length === 0) {
      consecutivePasses++;
      currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
      continue;
    }

    consecutivePasses = 0;
    applyMove(currentBoard, chooseWeightedMove(currentBoard, moves), currentPlayer);
    currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
    turns++;
  }

  let rootDiscs = 0;
  let opponentDiscs = 0;
  const opponent = rootPlayer === BLACK ? WHITE : BLACK;
  for (const row of currentBoard) {
    for (const cell of row) {
      if (cell === rootPlayer) rootDiscs++;
      else if (cell === opponent) opponentDiscs++;
    }
  }

  if (rootDiscs > opponentDiscs) return 1;
  if (rootDiscs < opponentDiscs) return 0;
  return 0.5;
}

function chooseMctsMove(board, player, iterations = SIMULATIONS) {
  if (!isValidBoard(board) || (player !== BLACK && player !== WHITE)) return null;
  const rootMoves = getValidMoves(board, player);
  if (rootMoves.length === 0) return null;
  if (rootMoves.length === 1) return { row: rootMoves[0][0], col: rootMoves[0][1] };

  const root = createNode(cloneBoard(board), player);
  for (let iteration = 0; iteration < iterations; iteration++) {
    const node = selectOrExpand(root, player);
    const result = rollout(node.board, node.toPlay, player);
    for (let current = node; current; current = current.parent) {
      current.visits++;
      current.wins += result;
    }
  }

  const bestChild = root.children.reduce((best, child) => {
    if (!best || child.visits > best.visits ||
        (child.visits === best.visits && child.wins > best.wins)) return child;
    return best;
  }, null);

  return bestChild ? { row: bestChild.move[0], col: bestChild.move[1] } : null;
}

module.exports = { getValidMoves, isValidBoard, chooseMctsMove };
