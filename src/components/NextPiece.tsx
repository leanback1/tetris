import { Tetromino } from '@/types/tetris';

interface NextPieceProps {
  nextPiece: Tetromino | null;
}

export default function NextPiece({ nextPiece }: NextPieceProps) {
  if (!nextPiece) return null;
  
  const { shape, color } = nextPiece.type;
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-white text-lg font-bold mb-2">Next</h3>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${shape[0].length}, 1fr)` }}>
        {shape.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="w-5 h-5 border border-gray-600"
              style={{
                backgroundColor: cell ? color : 'transparent'
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}