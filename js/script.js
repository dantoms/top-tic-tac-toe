// game board - Only responsible for the data (board) and manipulating that data (adding a mark)
const gameBoard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];

  const winPatterns = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Cols
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (mark) => {
    return winPatterns.some((set) => {
      return (
        board[set[0]] === mark &&
        board[set[1]] === mark &&
        board[set[2]] === mark
      );
    });
  };

  const getBoard = () => [...board];

  const resetBoard = () => (board = ["", "", "", "", "", "", "", "", ""]);

  const printBoardToConsole = () => {
    const rows = [board.slice(0, 3), board.slice(3, 6), board.slice(6, 9)];

    console.table(rows);
  };

  const isCellEmpty = (index) => board[index] === "";

  const addMark = (index, mark) => {
    board[index] = mark;
  };

  const hasEmptyCells = () => board.includes("");

  return {
    getBoard,
    isCellEmpty,
    resetBoard,
    printBoardToConsole,
    addMark,
    hasEmptyCells,
    checkWinner,
  };
})();

// player responsible for creating players
const createPlayer = (name, mark) => {
  return { name, mark };
};

// game controller manages the rest of the game
const game = (function () {
  let playerTurn = 0;
  let players = [];
  let ongoing = true;

  const init = (playerNames) => {
    players = [];
    playerTurn = 0;
    ongoing = true;

    if (playerNames.player1 === "") {
      playerNames.player1 = "Player 1";
    }

    if (playerNames.player2 === "") {
      playerNames.player2 = "Player 2";
    }

    const player1 = createPlayer(playerNames.player1, "X");
    const player2 = createPlayer(playerNames.player2, "O");
    players.push(player1, player2);
    displayController.updateStatus(
      `It's ${players[playerTurn].name} to start!`,
    );
    displayController.renderBoard();
  };

  const switchPlayerTurn = () => {
    playerTurn = playerTurn === 0 ? 1 : 0;
    displayController.updateStatus(`It's ${players[playerTurn].name}'s turn`);
  };

  const playTurn = (index) => {
    if (!ongoing) return;

    if (gameBoard.isCellEmpty(index)) {
      gameBoard.addMark(index, players[playerTurn].mark);

      if (gameBoard.checkWinner(players[playerTurn].mark)) {
        ongoing = false;
        displayController.updateStatus(`${players[playerTurn].name} wins!`);
        displayController.openResetModal();
      } else if (!gameBoard.hasEmptyCells()) {
        ongoing = false;
        displayController.updateStatus("Tie!");
        displayController.openResetModal();
      } else {
        switchPlayerTurn();
      }
    }
  };

  const reset = () => {
    gameBoard.resetBoard();
    init({ player1: players[0].name, player2: players[1].name });
  };

  return { init, playTurn, reset };
})();

const displayController = (function () {
  const htmlBoard = document.querySelector(".board-container");
  const startModal = document.querySelector("#start-modal");
  const resetModal = document.querySelector(".restart-modal");
  const resetBtn = document.querySelector(".reset-btn");
  const playerForm = document.querySelector("#player-form");
  const status = document.querySelector(".status");

  const renderBoard = () => {
    const board = gameBoard.getBoard();
    const xMark =
      '<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--noto" preserveAspectRatio="xMidYMid meet" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M114.31 117.18L81.14 68.9l33-49.02c.48-.73.54-1.66.12-2.43a2.357 2.357 0 0 0-2.08-1.25H84.33c-.78 0-1.51.38-1.95 1.03L64 43.97L45.62 17.22a2.373 2.373 0 0 0-1.95-1.03H15.83c-.87 0-1.68.48-2.08 1.25c-.42.77-.36 1.71.12 2.43L46.86 68.9l-33.17 48.28c-.49.72-.55 1.66-.14 2.44c.41.77 1.22 1.26 2.09 1.26H44.9c.79 0 1.52-.39 1.96-1.04L64 94.36l17.15 25.48c.44.65 1.17 1.04 1.96 1.04h29.25c.88 0 1.68-.49 2.1-1.26c.4-.78.35-1.72-.15-2.44z" fill="#40C0E7"></path></g></svg>';
    const oMark =
      '<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--noto" preserveAspectRatio="xMidYMid meet" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M64.01 15.06c-34.13 0-55.46 24.1-55.46 53.82c0 29.73 21.33 53.82 55.46 53.82c34.12 0 55.45-24.1 55.45-53.82c-.01-29.73-21.33-53.82-55.45-53.82zm0 81.78c-17.73 0-28.82-12.52-28.82-27.96s11.08-27.96 28.82-27.96c17.73 0 28.81 12.52 28.81 27.96c-.01 15.44-11.09 27.96-28.81 27.96z" clip-rule="evenodd" fill="#40C0E7" fill-rule="evenodd"></path></g></svg>';

    if (htmlBoard.firstChild) {
      htmlBoard.lastChild.remove();
    }
    const boardDiv = document.createElement("div");
    boardDiv.classList.add("board");

    board.forEach((item, index) => {
      const cell = document.createElement("div");
      if (item === "O") {
        cell.innerHTML = oMark;
      } else if (item === "X") {
        cell.innerHTML = xMark;
      }
      cell.classList.add("cell");
      cell.dataset.index = index;
      boardDiv.appendChild(cell);
    });
    htmlBoard.appendChild(boardDiv);
  };

  const _handleBoardClick = (e) => {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    game.playTurn(index);
    renderBoard();
  };

  const _getStartValues = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const names = Object.fromEntries(data.entries());
    console.log("Open?", startModal.hasAttribute("open"));
    startModal.close();
    console.log("Open?", startModal.hasAttribute("open"));
    game.init(names);
  };

  htmlBoard.addEventListener("click", _handleBoardClick);
  playerForm.addEventListener("submit", _getStartValues);
  resetBtn.addEventListener("click", () => {
    resetModal.close();
    game.reset();
  });

  const openStartModal = () => {
    startModal.showModal();
  };

  const openResetModal = () => {
    resetModal.showModal();
  };

  const updateStatus = (message) => {
    status.textContent = message;
  };

  return { renderBoard, openStartModal, updateStatus, openResetModal };
})();

displayController.openStartModal();
