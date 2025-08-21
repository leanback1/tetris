import { useCallback, useEffect, useRef, useState } from 'react';
import {
  GameState,
  Tetromino,
  BOARD_WIDTH,
  BOARD_HEIGHT
} from '@/types/tetris';
import {
  createEmptyBoard,
  getRandomTetromino,
  rotatePiece,
  isValidPosition,
  placePiece,
  clearLines,
  calculateScore,
  getDropSpeed,
  canMovePiece,
  movePiece
} from '@/lib/tetris-logic';

export function useGameLogic() {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 0,
    lines: 0,
    isGameOver: false,
    isPaused: false
  });

  const dropTimeRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const initGame = useCallback(() => {
    const firstPiece = getRandomTetromino();
    const secondPiece = getRandomTetromino();
    
    setGameState({
      board: createEmptyBoard(),
      currentPiece: firstPiece,
      nextPiece: secondPiece,
      score: 0,
      level: 0,
      lines: 0,
      isGameOver: false,
      isPaused: false
    });
  }, []);

  const spawnNewPiece = useCallback((state: GameState): GameState => {
    const newPiece = state.nextPiece || getRandomTetromino();
    const nextPiece = getRandomTetromino();
    
    if (!isValidPosition(state.board, newPiece, newPiece.position)) {
      return { ...state, isGameOver: true };
    }
    
    return {
      ...state,
      currentPiece: newPiece,
      nextPiece: nextPiece
    };
  }, []);

  const hardDrop = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.isGameOver || prevState.isPaused) {
        return prevState;
      }

      let dropDistance = 0;
      let testPiece = prevState.currentPiece;

      while (canMovePiece(prevState.board, testPiece, 'down')) {
        testPiece = movePiece(testPiece, 'down');
        dropDistance++;
      }

      if (dropDistance === 0) return prevState;

      const newBoard = placePiece(prevState.board, testPiece);
      const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
      const newScore = prevState.score + calculateScore(linesCleared, prevState.level);
      const newLines = prevState.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10);

      const newState = {
        ...prevState,
        board: clearedBoard,
        currentPiece: null,
        score: newScore,
        level: newLevel,
        lines: newLines
      };

      return spawnNewPiece(newState);
    });
  }, [spawnNewPiece]);

  const movePieceAction = useCallback((direction: 'left' | 'right' | 'down') => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.isGameOver || prevState.isPaused) {
        return prevState;
      }

      if (!canMovePiece(prevState.board, prevState.currentPiece, direction)) {
        if (direction === 'down') {
          const newBoard = placePiece(prevState.board, prevState.currentPiece);
          const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
          const newScore = prevState.score + calculateScore(linesCleared, prevState.level);
          const newLines = prevState.lines + linesCleared;
          const newLevel = Math.floor(newLines / 10);

          const newState = {
            ...prevState,
            board: clearedBoard,
            currentPiece: null,
            score: newScore,
            level: newLevel,
            lines: newLines
          };

          return spawnNewPiece(newState);
        }
        return prevState;
      }

      return {
        ...prevState,
        currentPiece: movePiece(prevState.currentPiece, direction)
      };
    });
  }, [spawnNewPiece]);

  const rotatePieceAction = useCallback(() => {
    setGameState(prevState => {
      if (!prevState.currentPiece || prevState.isGameOver || prevState.isPaused) {
        return prevState;
      }

      const rotatedPiece = rotatePiece(prevState.currentPiece);
      
      if (!isValidPosition(prevState.board, rotatedPiece, rotatedPiece.position)) {
        return prevState;
      }

      return {
        ...prevState,
        currentPiece: rotatedPiece
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState(prevState => ({
      ...prevState,
      isPaused: !prevState.isPaused
    }));
  }, []);

  const resetGame = useCallback(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    const gameLoop = (time: number) => {
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!gameState.isPaused && !gameState.isGameOver) {
        dropTimeRef.current += deltaTime;
        const dropSpeed = getDropSpeed(gameState.level);

        if (dropTimeRef.current > dropSpeed) {
          movePieceAction('down');
          dropTimeRef.current = 0;
        }
      }

      requestAnimationFrame(gameLoop);
    };

    const animationId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationId);
  }, [gameState.isPaused, gameState.isGameOver, gameState.level, movePieceAction]);

  return {
    gameState,
    movePieceAction,
    rotatePieceAction,
    hardDrop,
    togglePause,
    resetGame
  };
}