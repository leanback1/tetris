import { GameState } from '@/types/tetris';

interface GameInfoProps {
  gameState: GameState;
  onPause: () => void;
  onReset: () => void;
}

export default function GameInfo({ gameState, onPause, onReset }: GameInfoProps) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg space-y-4">
      <div className="text-white">
        <h3 className="text-lg font-bold mb-2">Score</h3>
        <p className="text-2xl font-mono">{gameState.score.toLocaleString()}</p>
      </div>
      
      <div className="text-white">
        <h3 className="text-lg font-bold mb-2">Level</h3>
        <p className="text-xl font-mono">{gameState.level}</p>
      </div>
      
      <div className="text-white">
        <h3 className="text-lg font-bold mb-2">Lines</h3>
        <p className="text-xl font-mono">{gameState.lines}</p>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={onPause}
          className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded font-semibold transition-colors"
        >
          {gameState.isPaused ? 'Resume' : 'Pause'}
        </button>
        
        <button
          onClick={onReset}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition-colors"
        >
          Reset
        </button>
      </div>
      
      {gameState.isGameOver && (
        <div className="text-red-400 text-center font-bold">
          GAME OVER
        </div>
      )}
      
      {gameState.isPaused && !gameState.isGameOver && (
        <div className="text-yellow-400 text-center font-bold">
          PAUSED
        </div>
      )}
    </div>
  );
}