import { useEffect, useCallback } from 'react';

interface KeyboardControls {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onMoveDown: () => void;
  onRotate: () => void;
  onHardDrop: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function useKeyboard(controls: KeyboardControls) {
  const {
    onMoveLeft,
    onMoveRight,
    onMoveDown,
    onRotate,
    onHardDrop,
    onPause,
    onReset
  } = controls;

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    switch (event.code) {
      case 'ArrowLeft':
        event.preventDefault();
        onMoveLeft();
        break;
      case 'ArrowRight':
        event.preventDefault();
        onMoveRight();
        break;
      case 'ArrowDown':
        event.preventDefault();
        onMoveDown();
        break;
      case 'ArrowUp':
      case 'Space':
        event.preventDefault();
        onRotate();
        break;
      case 'KeyQ':
        event.preventDefault();
        onHardDrop();
        break;
      case 'KeyP':
      case 'Escape':
        event.preventDefault();
        onPause();
        break;
      case 'KeyR':
        event.preventDefault();
        onReset();
        break;
    }
  }, [onMoveLeft, onMoveRight, onMoveDown, onRotate, onHardDrop, onPause, onReset]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);
}