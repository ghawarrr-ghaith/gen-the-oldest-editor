import React from 'react';
import { Type, Square, Image as ImageIcon, Grid } from 'lucide-react';
import { DesignState, Layer, LayerType, Frame } from '../../types';

interface GlobalActionsProps {
    design: DesignState;
    updateDesign: (newDesign: DesignState) => void;
    addLayer: (type: LayerType) => void;
}

export const GlobalActions: React.FC<GlobalActionsProps> = ({ design, updateDesign, addLayer }) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newLayer: Layer = {
                    id: Date.now().toString(),
                    type: 'image',
                    x: 50,
                    y: 50,
                    width: 80,
                    height: 80,
                    content: reader.result as string,
                    zIndex: (currentFrame?.layers.length || 0) + 1,
                    color: 'transparent',
                };

                if (currentFrame) {
                    const updatedFrame = {
                        ...currentFrame,
                        layers: [...currentFrame.layers, newLayer]
                    };
                    updateDesign({
                        ...design,
                        frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f),
                        selectedLayerId: newLayer.id
                    });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const getButtonClass = (isActive: boolean = false) => `
    flex flex-col items-center justify-center p-2 rounded border transition-all duration-200 cursor-pointer
    ${isActive
            ? 'bg-[#E32E2B] border-[#E32E2B] text-white shadow-[0_0_10px_rgba(227,46,43,0.4)]'
            : 'bg-[#222] border-[#444] text-gray-400 hover:bg-[#333] hover:text-white hover:border-gray-500'
        }
  `;

    return (
        <div className="p-4 grid grid-cols-4 gap-2 border-b border-[#333]">
            <button
                onClick={() => addLayer('text')}
                className={getButtonClass(false)}
                title="Add Text"
            >
                <Type size={18} className="mb-1" />
            </button>
            <button
                onClick={() => addLayer('shape')}
                className={getButtonClass(false)}
                title="Add Shape"
            >
                <Square size={18} className="mb-1" />
            </button>
            <label className={getButtonClass(false)} title="Upload Image">
                <ImageIcon size={18} className="mb-1" />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
            <button
                onClick={() => updateDesign({ ...design, gridEnabled: !design.gridEnabled })}
                className={getButtonClass(design.gridEnabled)}
                title="Toggle Grid"
            >
                <Grid size={18} className="mb-1" />
            </button>
        </div>
    );
};
