import React from 'react';
import { DesignState, Layer, LayerType } from '../types';

import { GlobalActions } from './controls/GlobalActions';
import { LayoutControls } from './controls/LayoutControls';
import { OverlayControls } from './controls/OverlayControls';
import { LayerEditor } from './controls/LayerEditor';
import { Move } from 'lucide-react';

interface ControlsProps {
  design: DesignState;
  updateDesign: (newDesign: DesignState) => void;
  addLayer: (type: LayerType) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  removeLayer: (id: string) => void;
  duplicateLayer: (id: string) => void;
  moveLayerOrder: (id: string, direction: 'up' | 'down') => void;
}

const Controls: React.FC<ControlsProps> = ({
  design,
  updateDesign,
  addLayer,
  updateLayer,
  removeLayer,
  duplicateLayer,
  moveLayerOrder
}) => {
  const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
  const selectedLayer = currentFrame ? currentFrame.layers.find(l => l.id === design.selectedLayerId) : undefined;

  return (
    <div className="w-full glass-panel border-l border-[#333] flex flex-col h-full overflow-y-auto font-control text-gray-300 shadow-2xl z-10 select-none">
      {/* Header */}
      <div className="p-6 border-b border-[#333]">
        <h1 className="text-2xl font-bold text-white tracking-widest uppercase mb-1">Director</h1>
        <p className="text-xs text-[#666] uppercase tracking-widest">Editing Terminal V.0.5.0</p>
      </div>



      <GlobalActions design={design} updateDesign={updateDesign} addLayer={addLayer} />

      <div className="flex-1 p-6">
        {!selectedLayer ? (
          <div className="text-center mt-4">
            <LayoutControls design={design} updateDesign={updateDesign} />

            <div className="opacity-40 my-8">
              <div className="mb-4 flex justify-center"><Move size={40} /></div>
              <p className="uppercase tracking-widest text-sm">Select an object of power</p>
            </div>

            <OverlayControls design={design} updateDesign={updateDesign} />
          </div>
        ) : (
          <LayerEditor
            design={design}
            selectedLayer={selectedLayer}
            updateLayer={updateLayer}
            removeLayer={removeLayer}
            duplicateLayer={duplicateLayer}
            moveLayerOrder={moveLayerOrder}
          />
        )}
      </div>

      <div className="p-4 border-t border-[#333] text-[10px] text-[#444] text-center font-data">
        FBC-819 [CLASSIFIED]
      </div>
    </div>
  );
};

export default Controls;