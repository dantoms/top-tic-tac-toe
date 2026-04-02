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
