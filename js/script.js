// game board - Only responsible for the data (board) and manipulating that data (adding a mark)
const gameBoard = (function () {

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

  const _getBoardIndex = (x, y) => {
    return Number(x) * 3 + Number(y);
  };

  const isCellEmpty = (x, y) => board[_getBoardIndex(x, y)] === "";

  const addMark = (x, y, mark) => {
    const index = _getBoardIndex(x, y);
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
  const numOfPlayers = 2;
  let playerTurn = 0;
  let players = [];
  let ongoing = true;

  const init = () => {
    players = [];
    ongoing = true;
    for (let index = 0; index < numOfPlayers; index++) {
      const name = prompt(`Player ${index + 1} name`, `Player ${index + 1}`);
      const mark = index === 0 ? "X" : "O";
      const player = createPlayer(name, mark);
      players.push(player);
    }
    console.log(`It's ${players[playerTurn].name} to start!`);
    gameBoard.printBoardToConsole();
    gameBoard.populateBoard();
  };

  const switchPlayerTurn = () => {
    playerTurn = playerTurn === 0 ? 1 : 0;
    console.log(`It's ${players[playerTurn].name}'s turn`);
  };

  const playRound = () => {
    let move = "";
    let isValidMove = false;

    while (!isValidMove) {
      move = prompt(
        `${players[playerTurn].name}, what's your move?\n\nEnter row, then column, for example, the middle cell on the top row would be "0, 1"`,
      );

      if (move === null) {
        ongoing = false;
        return;
      }

      if (move === "") {
        alert("You must enter a valid position.");
      } else if (/^[0-2], ?[0-2]$/.test(move)) {
        const [x, y] = move.split(",").map((str) => str.trim());
        if (gameBoard.isCellEmpty(x, y)) {
          isValidMove = true;
          gameBoard.addMark(x, y, players[playerTurn].mark);
          if (gameBoard.checkWinner(players[playerTurn].mark)) {
            ongoing = false;
            console.log(
              `${players[playerTurn].name} (${players[playerTurn].mark}) wins!`,
            );
            return;
          }
          gameBoard.printBoardToConsole();

          if (!gameBoard.hasEmptyCells()) {
            ongoing = false;
            console.log("Game over! No spaces left.");
          } else {
            switchPlayerTurn();
          }
        } else {
          alert("That spot is taken! Try again.");
        }
      } else {
        alert("Invalid position! Try again.");
      }
    }
  };

  const gameLoop = () => {
    init();

    while (ongoing) {
      playRound();
    }
  };

  return { gameLoop };
})();

const displayController = (function () {
  const htmlBoard = document.querySelector(".board-container");

  const renderBoard = () => {
    const xMark =
      '<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--noto" preserveAspectRatio="xMidYMid meet" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M114.31 117.18L81.14 68.9l33-49.02c.48-.73.54-1.66.12-2.43a2.357 2.357 0 0 0-2.08-1.25H84.33c-.78 0-1.51.38-1.95 1.03L64 43.97L45.62 17.22a2.373 2.373 0 0 0-1.95-1.03H15.83c-.87 0-1.68.48-2.08 1.25c-.42.77-.36 1.71.12 2.43L46.86 68.9l-33.17 48.28c-.49.72-.55 1.66-.14 2.44c.41.77 1.22 1.26 2.09 1.26H44.9c.79 0 1.52-.39 1.96-1.04L64 94.36l17.15 25.48c.44.65 1.17 1.04 1.96 1.04h29.25c.88 0 1.68-.49 2.1-1.26c.4-.78.35-1.72-.15-2.44z" fill="#40C0E7"></path></g></svg>';
    const oMark =
      '<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--noto" preserveAspectRatio="xMidYMid meet" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M64.01 15.06c-34.13 0-55.46 24.1-55.46 53.82c0 29.73 21.33 53.82 55.46 53.82c34.12 0 55.45-24.1 55.45-53.82c-.01-29.73-21.33-53.82-55.45-53.82zm0 81.78c-17.73 0-28.82-12.52-28.82-27.96s11.08-27.96 28.82-27.96c17.73 0 28.81 12.52 28.81 27.96c-.01 15.44-11.09 27.96-28.81 27.96z" clip-rule="evenodd" fill="#40C0E7" fill-rule="evenodd"></path></g></svg>';

    if (htmlBoard.firstChild) {
      htmlBoard.lastChild.remove();
    }
    const boardDiv = document.createElement("div");
    boardDiv.classList.add("board");

    gameBoard.getBoard().forEach((item) => {
      const cell = document.createElement("div");
      if (item === "O") {
        cell.innerHTML = oMark;
      } else if (item === "X") {
        cell.innerHTML = xMark;
      }
      cell.classList.add("cell");
      boardDiv.appendChild(cell);
    });
    htmlBoard.appendChild(boardDiv);
  };

  return { renderBoard };
})();

displayController.renderBoard();
const startGameBtn = document.querySelector("#start-game");
startGameBtn.addEventListener("click", game.gameLoop);
