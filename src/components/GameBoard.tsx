import { Tetromino } from '@/types/tetris';
import { TETROMINO_SHAPES } from '@/types/tetris';

interface GameBoardProps {
  board: number[][];
  currentPiece: Tetromino | null;
}

function getCellColor(cellValue: number): string {
  if (cellValue === 0) return 'bg-gray-900';
  
  const colors = Object.values(TETROMINO_SHAPES).map(shape => shape.color);
  return cellValue <= colors.length ? `bg-[${colors[cellValue - 1]}]` : 'bg-gray-500';
}

function renderPieceOnBoard(board: number[][], piece: Tetromino | null): number[][] {
  if (!piece) return board;
  
  const renderedBoard = board.map(row => [...row]);
  const { shape, color } = piece.type;
  const colorIndex = Object.values(TETROMINO_SHAPES).findIndex(t => t.color === color) + 1;
  
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardX = piece.position.x + x;
        const boardY = piece.position.y + y;
        
        if (
          boardX >= 0 && 
          boardX < renderedBoard[0].length && 
          boardY >= 0 && 
          boardY < renderedBoard.length
        ) {
          renderedBoard[boardY][boardX] = colorIndex;
        }
      }
    }
  }
  
  return renderedBoard;
}

export default function GameBoard({ board, currentPiece }: GameBoardProps) {
  const renderedBoard = renderPieceOnBoard(board, currentPiece);
  
  return (
    <div className="grid grid-cols-10 gap-1 p-4 bg-black border-4 border-gray-600 rounded-lg">
      {renderedBoard.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`w-6 h-6 border border-gray-700 ${getCellColor(cell)}`}
            style={{
              backgroundColor: cell !== 0 ? Object.values(TETROMINO_SHAPES)[cell - 1]?.color : '#1f2937'
            }}
          />
        ))
      )}
    </div>
  );
}