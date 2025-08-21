import {
  Position,
  Tetromino,
  TetrominoType,
  GameState,
  TETROMINO_SHAPES,
  BOARD_WIDTH,
  BOARD_HEIGHT
} from '@/types/tetris';

export function createEmptyBoard(): number[][] {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(0));
}

export function getRandomTetromino(): Tetromino {
  const shapes = Object.values(TETROMINO_SHAPES);
  const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
  
  return {
    type: {
      shape: randomShape.shape.map(row => [...row]),
      color: randomShape.color
    },
    position: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 },
    rotation: 0
  };
}

export function rotatePiece(piece: Tetromino): Tetromino {
  const shape = piece.type.shape;
  const rotated = shape[0].map((_, index) =>
    shape.map(row => row[index]).reverse()
  );
  
  return {
    ...piece,
    type: { ...piece.type, shape: rotated },
    rotation: (piece.rotation + 1) % 4
  };
}

export function isValidPosition(
  board: number[][],
  piece: Tetromino,
  newPosition: Position
): boolean {
  const { shape } = piece.type;
  
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const newX = newPosition.x + x;
        const newY = newPosition.y + y;
        
        if (
          newX < 0 ||
          newX >= BOARD_WIDTH ||
          newY >= BOARD_HEIGHT ||
          (newY >= 0 && board[newY][newX])
        ) {
          return false;
        }
      }
    }
  }
  
  return true;
}

export function placePiece(board: number[][], piece: Tetromino): number[][] {
  const newBoard = board.map(row => [...row]);
  const { shape, color } = piece.type;
  const colorIndex = Object.values(TETROMINO_SHAPES).findIndex(t => t.color === color) + 1;
  
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardX = piece.position.x + x;
        const boardY = piece.position.y + y;
        if (boardY >= 0) {
          newBoard[boardY][boardX] = colorIndex;
        }
      }
    }
  }
  
  return newBoard;
}

export function clearLines(board: number[][]): { newBoard: number[][], linesCleared: number } {
  const fullLines: number[] = [];
  
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    if (board[y].every(cell => cell !== 0)) {
      fullLines.push(y);
    }
  }
  
  if (fullLines.length === 0) {
    return { newBoard: board, linesCleared: 0 };
  }
  
  const newBoard = board.filter((_, index) => !fullLines.includes(index));
  
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(0));
  }
  
  return { newBoard, linesCleared: fullLines.length };
}

export function calculateScore(lines: number, level: number): number {
  const baseScores = [0, 40, 100, 300, 1200];
  return baseScores[lines] * (level + 1);
}

export function getDropSpeed(level: number): number {
  return Math.max(50, 1000 - (level * 50));
}

export function canMovePiece(
  board: number[][],
  piece: Tetromino,
  direction: 'left' | 'right' | 'down'
): boolean {
  const newPosition = { ...piece.position };
  
  switch (direction) {
    case 'left':
      newPosition.x -= 1;
      break;
    case 'right':
      newPosition.x += 1;
      break;
    case 'down':
      newPosition.y += 1;
      break;
  }
  
  return isValidPosition(board, piece, newPosition);
}

export function movePiece(
  piece: Tetromino,
  direction: 'left' | 'right' | 'down'
): Tetromino {
  const newPosition = { ...piece.position };
  
  switch (direction) {
    case 'left':
      newPosition.x -= 1;
      break;
    case 'right':
      newPosition.x += 1;
      break;
    case 'down':
      newPosition.y += 1;
      break;
  }
  
  return { ...piece, position: newPosition };
}