import { Dispatch, SetStateAction } from 'react';
import { DesignState, Layer, LayerType } from '../types';
import { CONTROL_RED } from '../constants';

export interface LayerManagementReturn {
  addLayer: (type: LayerType) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  removeLayer: (id: string) => void;
  duplicateLayer: (id: string) => void;
  moveLayerOrder: (id: string, direction: 'up' | 'down') => void;
}

export const useLayerManagement = (
  design: DesignState,
  setDesign: Dispatch<SetStateAction<DesignState>>
): LayerManagementReturn => {
  
  const addLayer = (type: LayerType) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
    if (!currentFrame) return;

    const maxZ = currentFrame.layers.length > 0 ? Math.max(0, ...currentFrame.layers.map(l => l.zIndex)) : 0;
    
    const newLayer: Layer = {
      id: Date.now().toString(),
      type,
      x: 50,
      y: 50,
      zIndex: maxZ + 1,
      color: type === 'shape' ? CONTROL_RED : 'black',
      ...(type === 'text' && {
        content: 'NEW ENTRY',
        fontSize: 32,
        fontFamily: 'control' as const,
        fontWeight: 'bold' as const
      }),
      ...(type === 'shape' && {
        width: 20,
        height: 20,
        shapeType: 'rectangle' as const,
        backgroundColor: 'transparent'
      })
    };

    const updatedFrame = {
        ...currentFrame,
        layers: [...currentFrame.layers, newLayer]
    };

    setDesign({
        ...design,
        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f),
        selectedLayerId: newLayer.id
    });
  };

  const updateLayer = (id: string, updates: Partial<Layer>) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
    if (!currentFrame) return;

    const updatedFrame = {
        ...currentFrame,
        layers: currentFrame.layers.map(l => l.id === id ? { ...l, ...updates } : l)
    };

    setDesign({
        ...design,
        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f)
    });
  };

  const removeLayer = (id: string) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
    if (!currentFrame) return;

    const updatedFrame = {
        ...currentFrame,
        layers: currentFrame.layers.filter(l => l.id !== id)
    };

    setDesign({
        ...design,
        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f),
        selectedLayerId: null
    });
  };

  const duplicateLayer = (id: string) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
    if (!currentFrame) return;

    const layerToDup = currentFrame.layers.find(l => l.id === id);
    if (!layerToDup) return;

    const newLayer = {
        ...layerToDup,
        id: Date.now().toString(),
        x: layerToDup.x + 2,
        y: layerToDup.y + 2,
        zIndex: Math.max(0, ...currentFrame.layers.map(l => l.zIndex)) + 1
    };

    const updatedFrame = {
        ...currentFrame,
        layers: [...currentFrame.layers, newLayer]
    };

    setDesign({
        ...design,
        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f),
        selectedLayerId: newLayer.id
    });
  };

  const moveLayerOrder = (id: string, direction: 'up' | 'down') => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
    if (!currentFrame) return;

    const layers = [...currentFrame.layers].sort((a, b) => a.zIndex - b.zIndex);
    const index = layers.findIndex(l => l.id === id);
    if (index === -1) return;

    if (direction === 'up' && index < layers.length - 1) {
        // Swap z-index with the one above
        const tempZ = layers[index].zIndex;
        layers[index].zIndex = layers[index + 1].zIndex;
        layers[index + 1].zIndex = tempZ;
    } else if (direction === 'down' && index > 0) {
        // Swap z-index with the one below
        const tempZ = layers[index].zIndex;
        layers[index].zIndex = layers[index - 1].zIndex;
        layers[index - 1].zIndex = tempZ;
    }
    
    // Re-normalize z-indices just in case
    layers.sort((a,b) => a.zIndex - b.zIndex).forEach((l, i) => l.zIndex = i + 1);

    const updatedFrame = { ...currentFrame, layers };
    setDesign({
        ...design,
        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f)
    });
  };

  return {
    addLayer,
    updateLayer,
    removeLayer,
    duplicateLayer,
    moveLayerOrder
  };
};
