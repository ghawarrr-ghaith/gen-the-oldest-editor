import { useState, useEffect, RefObject } from 'react';
import { Layer } from '../types';

interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  initialLayerX: number;
  initialLayerY: number;
  layerId: string;
}

export const useCanvasInteraction = (
  canvasRef: RefObject<HTMLDivElement>,
  onUpdateLayerPosition: (id: string, x: number, y: number) => void,
  onSelectLayer: (id: string) => void
) => {
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [guides, setGuides] = useState<{ x: boolean; y: boolean }>({ x: false, y: false });

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!dragState || !dragState.isDragging || !canvasRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const scaleX = 100 / rect.width;
      const scaleY = 100 / rect.height;

      const deltaX = (e.clientX - dragState.startX) * scaleX;
      const deltaY = (e.clientY - dragState.startY) * scaleY;

      let newX = dragState.initialLayerX + deltaX;
      let newY = dragState.initialLayerY + deltaY;

      // SNAP LOGIC
      const SNAP_THRESHOLD = 1.5; // percent
      let snappedX = false;
      let snappedY = false;

      // Snap to Center X (50%)
      if (Math.abs(newX - 50) < SNAP_THRESHOLD) {
        newX = 50;
        snappedX = true;
      }

      // Snap to Center Y (50%)
      if (Math.abs(newY - 50) < SNAP_THRESHOLD) {
        newY = 50;
        snappedY = true;
      }

      setGuides({ x: snappedX, y: snappedY });

      // Optional: Snap to edges (0, 100)
      if (Math.abs(newX) < SNAP_THRESHOLD) newX = 0;
      if (Math.abs(newX - 100) < SNAP_THRESHOLD) newX = 100;
      if (Math.abs(newY) < SNAP_THRESHOLD) newY = 0;
      if (Math.abs(newY - 100) < SNAP_THRESHOLD) newY = 100;

      onUpdateLayerPosition(dragState.layerId, Math.round(newX * 10) / 10, Math.round(newY * 10) / 10);
    };

    const handleWindowMouseUp = () => {
      if (dragState) {
        setDragState(null);
        setGuides({ x: false, y: false });
      }
    };

    if (dragState?.isDragging) {
      window.addEventListener('mousemove', handleWindowMouseMove);
      window.addEventListener('mouseup', handleWindowMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [dragState, onUpdateLayerPosition, canvasRef]);

  const handleLayerMouseDown = (e: React.MouseEvent, layer: Layer) => {
    e.stopPropagation(); // Stop bubbling to background
    onSelectLayer(layer.id);

    setDragState({
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      initialLayerX: layer.x,
      initialLayerY: layer.y,
      layerId: layer.id
    });
  };

  const handleBackgroundMouseDown = (e: React.MouseEvent) => {
    // Deselect if we click on background areas
    onSelectLayer('');
  };

  return {
    dragState,
    guides,
    handleLayerMouseDown,
    handleBackgroundMouseDown
  };
};
