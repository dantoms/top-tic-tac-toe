// game board - Only responsible for the data (board) and manipulating that data (adding a mark)
const gameBoard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => [...board];

  const resetBoard = () => (board = ["", "", "", "", "", "", "", "", ""]);

  const printBoardToConsole = () => {
    const rows = [board.slice(0, 3), board.slice(3, 6), board.slice(-3)];

    console.table(rows);
  };

  return {
    getBoard,
    resetBoard,
    printBoardToConsole,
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

  const checkMoveIsValid = (x, y) => {
    const board = gameBoard.getBoard();
    const index = Number(x) * 3 + Number(y);
    const valid = board[index] === "";

    return valid;
  };

  const playRound = () => {
    let move = "";
    while (!/^[0-2], ?[0-2]$/.test(move)) {
      move = prompt(
        `${players[playerTurn].name}, what's your move?\n\nEnter row, then column, for example, the middle cell on the top row would be "0, 1"`,
      );
    }
    const [x, y] = move.split(",");
    console.log(checkMoveIsValid(x, y));
  };

  return { switchPlayerTurn, init, playRound };
})();
