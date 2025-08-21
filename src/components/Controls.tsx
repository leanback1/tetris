export default function Controls() {
  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white">
      <h3 className="text-lg font-bold mb-3">Controls</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Move Left:</span>
          <span className="font-mono">←</span>
        </div>
        <div className="flex justify-between">
          <span>Move Right:</span>
          <span className="font-mono">→</span>
        </div>
        <div className="flex justify-between">
          <span>Soft Drop:</span>
          <span className="font-mono">↓</span>
        </div>
        <div className="flex justify-between">
          <span>Rotate:</span>
          <span className="font-mono">↑ / Space</span>
        </div>
        <div className="flex justify-between">
          <span>Hard Drop:</span>
          <span className="font-mono">Q</span>
        </div>
        <div className="flex justify-between">
          <span>Pause:</span>
          <span className="font-mono">P / Esc</span>
        </div>
        <div className="flex justify-between">
          <span>Reset:</span>
          <span className="font-mono">R</span>
        </div>
      </div>
    </div>
  );
}