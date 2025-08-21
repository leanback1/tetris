'use client';

import { useGameLogic } from '@/hooks/useGameLogic';
import { useKeyboard } from '@/hooks/useKeyboard';
import GameBoard from '@/components/GameBoard';
import NextPiece from '@/components/NextPiece';
import GameInfo from '@/components/GameInfo';
import Controls from '@/components/Controls';

export default function Home() {
  const {
    gameState,
    movePieceAction,
    rotatePieceAction,
    hardDrop,
    togglePause,
    resetGame
  } = useGameLogic();

  useKeyboard({
    onMoveLeft: () => movePieceAction('left'),
    onMoveRight: () => movePieceAction('right'),
    onMoveDown: () => movePieceAction('down'),
    onRotate: rotatePieceAction,
    onHardDrop: hardDrop,
    onPause: togglePause,
    onReset: resetGame
  });

  return (
    <main className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Tetris
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
          <div className="flex flex-col gap-4">
            <NextPiece nextPiece={gameState.nextPiece} />
            <Controls />
          </div>
          
          <div className="flex-shrink-0">
            <GameBoard
              board={gameState.board}
              currentPiece={gameState.currentPiece}
            />
          </div>
          
          <div>
            <GameInfo
              gameState={gameState}
              onPause={togglePause}
              onReset={resetGame}
            />
          </div>
        </div>
      </div>
    </main>
  );
}