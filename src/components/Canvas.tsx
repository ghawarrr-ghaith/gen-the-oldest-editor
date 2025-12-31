import React, { useRef, useState, useEffect } from 'react';
import { DesignState } from '../types';
import { useCanvasInteraction } from '../hooks/useCanvasInteraction';
import { OverlayRenderer } from './canvas/OverlayRenderer';
import { LayerRenderer } from './canvas/LayerRenderer';
import { SnapGuides } from './canvas/SnapGuides';

interface CanvasProps {
  design: DesignState;
  onSelectLayer: (id: string) => void;
  onUpdateLayerPosition: (id: string, x: number, y: number) => void;
}

const Canvas: React.FC<CanvasProps> = ({ design, onSelectLayer, onUpdateLayerPosition }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const currentFrame = design.frames.find(f => f.id === design.currentFrameId);

  // Responsive Scaling Logic
  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const padding = 64; // Account for container padding
      const availableWidth = containerRef.current.clientWidth - padding;
      const availableHeight = containerRef.current.clientHeight - padding;

      const baseWidth = 500;
      const baseHeight = (500 * design.canvasHeight) / design.canvasWidth;

      const scaleW = availableWidth / baseWidth;
      const scaleH = availableHeight / baseHeight;
      const newScale = Math.min(scaleW, scaleH, 1); // Never scale up beyond 1

      setScale(newScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);

    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [design.canvasWidth, design.canvasHeight]);

  const {
    dragState,
    guides,
    handleLayerMouseDown,
    handleBackgroundMouseDown
  } = useCanvasInteraction(canvasRef, onUpdateLayerPosition, onSelectLayer);

  if (!currentFrame) return <div className="text-white">ERR: NO FRAME SIGNAL</div>;

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex items-center justify-center p-4 md:p-8 bg-[#0a0a0a] overflow-hidden"
      onMouseDown={handleBackgroundMouseDown}
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at center, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}
      />

      {/* Scaling Wrapper */}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div
          ref={canvasRef}
          id="canvas-export-target"
          className="relative bg-white shadow-2xl select-none"
          style={{
            width: '500px',
            height: `${(500 * design.canvasHeight) / design.canvasWidth}px`,
            backgroundColor: currentFrame.backgroundColor,
          }}
          onMouseDown={handleBackgroundMouseDown}
        >
          <SnapGuides guides={guides} />

          {/* Grid Overlay */}
          {design.gridEnabled && (
            <div className="absolute inset-0 pointer-events-none opacity-20 z-0"
              style={{
                backgroundImage: `linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}>
            </div>
          )}

          <OverlayRenderer type={currentFrame.overlayType} />

          {/* Render Layers */}
          {currentFrame.layers.sort((a, b) => a.zIndex - b.zIndex).map(layer => (
            <LayerRenderer
              key={layer.id}
              layer={layer}
              isSelected={layer.id === design.selectedLayerId}
              isDragging={dragState?.layerId === layer.id}
              onMouseDown={handleLayerMouseDown}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Canvas;