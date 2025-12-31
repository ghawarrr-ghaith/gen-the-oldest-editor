import { Dispatch, SetStateAction } from 'react';
import { DesignState, Frame } from '../types';

export interface FrameManagementReturn {
  nextFrame: () => void;
  prevFrame: () => void;
  addFrame: () => void;
  deleteCurrentFrame: () => void;
  resetCurrentFrame: () => void;
}

export const useFrameManagement = (
  design: DesignState,
  setDesign: Dispatch<SetStateAction<DesignState>>
): FrameManagementReturn => {
  
  const nextFrame = () => {
      const idx = design.frames.findIndex(f => f.id === design.currentFrameId);
      if (idx < design.frames.length - 1) {
          setDesign({ ...design, currentFrameId: design.frames[idx + 1].id, selectedLayerId: null });
      }
  };
  
  const prevFrame = () => {
      const idx = design.frames.findIndex(f => f.id === design.currentFrameId);
      if (idx > 0) {
          setDesign({ ...design, currentFrameId: design.frames[idx - 1].id, selectedLayerId: null });
      }
  };
    const deleteCurrentFrame = () => {
    // Guard: Prevent deletion if only 1 slide remains
    if (design.frames.length <= 1) return;
    
    setDesign(prev => {
        const currentIndex = prev.frames.findIndex(f => f.id === prev.currentFrameId);
        if (currentIndex === -1) return prev;

        const newFrames = [...prev.frames];
        newFrames.splice(currentIndex, 1);

        let newIndex = currentIndex;
        if (newIndex >= newFrames.length) {
            newIndex = newFrames.length - 1;
        }

        return {
            ...prev,
            frames: newFrames,
            currentFrameId: newFrames[newIndex].id,
            selectedLayerId: null
        };
    });
  };

  const resetCurrentFrame = () => {
      setDesign(prev => {
         const current = prev.frames.find(f => f.id === prev.currentFrameId);
         if (!current) return prev;
         
         return {
             ...prev,
             frames: prev.frames.map(f => f.id === prev.currentFrameId ? {
                 ...f,
                 layers: [],
                 backgroundColor: '#FFFFFF',
                 overlayType: 'none'
             } : f),
             selectedLayerId: null
         };
      });
  };
  
  const addFrame = () => {
      const newFrameId = `frame-${Date.now()}`;
      const newFrame: Frame = {
          id: newFrameId,
          backgroundColor: '#FFFFFF',
          layers: [],
          overlayType: 'none'
      };
      
      setDesign(prev => ({
          ...prev,
          frames: [...prev.frames, newFrame],
          currentFrameId: newFrameId,
          selectedLayerId: null
      }));
  };

  return {
    nextFrame,
    prevFrame,
    addFrame,
    deleteCurrentFrame,
    resetCurrentFrame
  };
};
