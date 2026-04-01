// game board - Only responsible for the data (board) and manipulating that data (adding a mark)
const gameBoard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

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

