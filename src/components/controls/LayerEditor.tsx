import React, { useState } from 'react';
import {
    Trash2, Copy, Move, AlignLeft, AlignCenter, AlignRight, AlignStartVertical,
    Activity, AlignEndVertical, EyeOff, Zap, Wand2, ArrowUp, ArrowDown,
    Slash, CircleDashed, Aperture, Droplet, Moon, Sun, Ghost
} from 'lucide-react';
import { Layer, DesignState, ImageFilter, LayerType } from '../../types';
import { CONTROL_RED } from '../../constants';


interface LayerEditorProps {
    design: DesignState;
    selectedLayer: Layer;
    updateLayer: (id: string, updates: Partial<Layer>) => void;
    removeLayer: (id: string) => void;
    duplicateLayer: (id: string) => void;
    moveLayerOrder: (id: string, direction: 'up' | 'down') => void;
}

export const LayerEditor: React.FC<LayerEditorProps> = ({
    design, selectedLayer, updateLayer, removeLayer, duplicateLayer, moveLayerOrder
}) => {
    // useState removed




    const alignSelected = (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => {
        let updates = {};
        switch (alignment) {
            case 'left': updates = { x: 0 }; break;
            case 'center': updates = { x: 50 }; break;
            case 'right': updates = { x: 100 }; break;
            case 'top': updates = { y: 0 }; break;
            case 'middle': updates = { y: 50 }; break;
            case 'bottom': updates = { y: 100 }; break;
        }
        updateLayer(selectedLayer.id, updates);
    };

    return (
        <div className="flex-1 space-y-4 md:space-y-8 p-4 md:p-0">
            {/* Header for selected layer */}
            <div className="flex items-center justify-between pb-3 md:pb-4 border-b border-[#333]">
                <span className="text-xs font-bold uppercase bg-[#333] px-2 py-1 rounded text-white tracking-wider flex items-center gap-2">
                    {selectedLayer.type} ID: {selectedLayer.id.slice(-4)}
                </span>
                <div className="flex gap-1">
                    <button onClick={() => duplicateLayer(selectedLayer.id)} className="icon-btn" title="Duplicate"><Copy size={16} /></button>
                    <div className="w-px h-6 bg-[#333] mx-1"></div>
                    <button onClick={() => moveLayerOrder(selectedLayer.id, 'up')} className="icon-btn" title="Bring Forward"><ArrowUp size={16} /></button>
                    <button onClick={() => moveLayerOrder(selectedLayer.id, 'down')} className="icon-btn" title="Send Backward"><ArrowDown size={16} /></button>
                    <div className="w-px h-6 bg-[#333] mx-1"></div>
                    <button onClick={() => removeLayer(selectedLayer.id)} className="icon-btn text-red-500 hover:bg-red-900/50" title="Delete"><Trash2 size={16} /></button>
                </div>
            </div>

            <style>{`.icon-btn { padding: 0.375rem; border-radius: 0.25rem; color: #888; transition: all 0.2s; } .icon-btn:hover { background-color: #333; color: white; }`}</style>

            {/* Position & Alignment */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666] flex items-center gap-2"><Move size={12} /> Coordinates</h3>
                    {/* Alignment Tools */}
                    <div className="flex bg-[#222] rounded border border-[#333]">
                        <button onClick={() => alignSelected('left')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Left"><AlignLeft size={12} /></button>
                        <button onClick={() => alignSelected('center')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Center"><AlignCenter size={12} /></button>
                        <button onClick={() => alignSelected('right')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Right"><AlignRight size={12} /></button>
                        <div className="w-px bg-[#333] mx-0.5"></div>
                        <button onClick={() => alignSelected('top')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Top"><AlignStartVertical size={12} /></button>
                        <button onClick={() => alignSelected('middle')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Middle"><Activity size={12} className="rotate-90" /></button>
                        <button onClick={() => alignSelected('bottom')} className="p-1 hover:bg-[#333] hover:text-white text-[#666]" title="Align Bottom"><AlignEndVertical size={12} /></button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] uppercase text-[#888] block mb-1">X Axis</label>
                        <input type="range" min="0" max="100" value={selectedLayer.x} onChange={(e) => updateLayer(selectedLayer.id, { x: parseInt(e.target.value) })} className="w-full accent-[#E32E2B]" />
                    </div>
                    <div>
                        <label className="text-[10px] uppercase text-[#888] block mb-1">Y Axis</label>
                        <input type="range" min="0" max="100" value={selectedLayer.y} onChange={(e) => updateLayer(selectedLayer.id, { y: parseInt(e.target.value) })} className="w-full accent-[#E32E2B]" />
                    </div>
                </div>
            </div>

            {/* Image Filters Section */}
            {selectedLayer.type === 'image' && (
                <div className="space-y-4 pt-4 border-t border-[#333]">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666]">Visual Filters</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                            { id: 'none', icon: <Slash size={14} />, label: 'None' },
                            { id: 'grayscale', icon: <CircleDashed size={14} />, label: 'Mono' },
                            { id: 'sepia', icon: <Aperture size={14} />, label: 'Sepia' },
                            { id: 'invert', icon: <Droplet size={14} />, label: 'Neg' },
                            { id: 'cyber', icon: <Zap size={14} />, label: 'Cyber' },
                            { id: 'noir', icon: <Moon size={14} />, label: 'Noir' },
                            { id: 'vintage', icon: <Sun size={14} />, label: 'Aged' },
                            { id: 'matrix', icon: <Ghost size={14} />, label: 'Code' },
                        ].map((f) => (
                            <button
                                key={f.id}
                                onClick={() => updateLayer(selectedLayer.id, { imageFilter: f.id as ImageFilter })}
                                className={`flex flex-col items-center justify-center p-2 rounded border text-[9px] uppercase transition-all
                               ${selectedLayer.imageFilter === f.id || (!selectedLayer.imageFilter && f.id === 'none')
                                        ? 'bg-[#E32E2B] border-[#E32E2B] text-white'
                                        : 'bg-[#222] border-[#444] text-[#888] hover:bg-[#333]'
                                    }`}
                            >
                                {f.icon}
                                <span className="mt-1">{f.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Text Specific Controls */}
            {selectedLayer.type === 'text' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666]">Content Protocol</h3>
                    <textarea
                        value={selectedLayer.content}
                        onChange={(e) => updateLayer(selectedLayer.id, { content: e.target.value })}
                        className="w-full bg-[#111] border border-[#333] p-2 text-white text-sm font-data focus:border-[#E32E2B] outline-none min-h-[80px]"
                    />



                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666] mt-4">Typography</h3>
                    <div className="grid grid-cols-3 gap-2">
                        {['control', 'bureau', 'data'].map(font => (
                            <button
                                key={font}
                                onClick={() => updateLayer(selectedLayer.id, { fontFamily: font as any })}
                                className={`p-2 text-[10px] uppercase border ${selectedLayer.fontFamily === font ? 'border-[#E32E2B] text-white' : 'border-[#333] text-[#666]'} hover:bg-[#222]`}
                            >
                                {font}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2 items-center">
                        <label className="text-[10px] uppercase text-[#888]">Size</label>
                        <input
                            type="range" min="12" max="200"
                            value={selectedLayer.fontSize || 24}
                            onChange={(e) => updateLayer(selectedLayer.id, { fontSize: parseInt(e.target.value) })}
                            className="flex-1 accent-[#E32E2B]"
                        />
                    </div>

                    {/* Effects */}
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666] mt-4">Paranatural Effects</h3>
                    <div className="flex flex-col gap-2">
                        <button
                            onClick={() => updateLayer(selectedLayer.id, { isRedacted: !selectedLayer.isRedacted })}
                            className={`flex items-center gap-2 p-2 border text-[10px] uppercase transition-colors ${selectedLayer.isRedacted ? 'bg-black border-white text-white' : 'border-[#333] hover:bg-[#222]'}`}
                        >
                            <EyeOff size={14} /> Redacted
                        </button>
                        <button
                            onClick={() => updateLayer(selectedLayer.id, { isHiss: !selectedLayer.isHiss })}
                            className={`flex items-center gap-2 p-2 border text-[10px] uppercase transition-colors ${selectedLayer.isHiss ? 'bg-[#E32E2B]/20 border-[#E32E2B] text-[#E32E2B]' : 'border-[#333] hover:bg-[#222]'}`}
                        >
                            <Activity size={14} /> Hiss Resonance
                        </button>
                        <button
                            onClick={() => updateLayer(selectedLayer.id, { isGlitch: !selectedLayer.isGlitch })}
                            className={`flex items-center gap-2 p-2 border text-[10px] uppercase transition-colors ${selectedLayer.isGlitch ? 'bg-cyan-900/20 border-cyan-500 text-cyan-500' : 'border-[#333] hover:bg-[#222]'}`}
                        >
                            <Zap size={14} /> Astral Glitch
                        </button>
                    </div>
                </div>
            )}

            {/* Shape Controls */}
            {selectedLayer.type === 'shape' && (
                <div className="space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666]">Geometry</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['rectangle', 'circle', 'line', 'triangle'].map(s => (
                            <button
                                key={s}
                                onClick={() => updateLayer(selectedLayer.id, { shapeType: s as any })}
                                className={`p-2 border flex justify-center ${selectedLayer.shapeType === s ? 'border-[#E32E2B] bg-[#222]' : 'border-[#333]'}`}
                            >
                                <div className={`w-4 h-4 bg-current ${s === 'circle' ? 'rounded-full' : ''}`} />
                            </button>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] uppercase text-[#888]">Dimensions</label>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                placeholder="W"
                                value={selectedLayer.width}
                                onChange={(e) => updateLayer(selectedLayer.id, { width: parseInt(e.target.value) })}
                                className="w-1/2 bg-[#111] border border-[#333] p-1 text-xs text-white"
                            />
                            <input
                                type="number"
                                placeholder="H"
                                value={selectedLayer.height}
                                onChange={(e) => updateLayer(selectedLayer.id, { height: parseInt(e.target.value) })}
                                className="w-1/2 bg-[#111] border border-[#333] p-1 text-xs text-white"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Shared Style Controls (Color) */}
            <div className="space-y-4 pt-4 border-t border-[#333]">
                <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#666]">Spectrum</h3>
                <div className="flex gap-2">
                    {[CONTROL_RED, '#FFFFFF', '#000000', '#F5E050'].map(c => (
                        <button
                            key={c}
                            onClick={() => updateLayer(selectedLayer.id, { color: c })}
                            className="w-8 h-8 border border-[#444] rounded-sm hover:scale-110 transition-transform"
                            style={{ backgroundColor: c }}
                        />
                    ))}
                    <input
                        type="color"
                        value={selectedLayer.color}
                        onChange={(e) => updateLayer(selectedLayer.id, { color: e.target.value })}
                        className="w-8 h-8 p-0 bg-transparent border border-[#444] rounded-sm cursor-pointer"
                    />
                </div>
                <div className="flex gap-2 items-center">
                    <label className="text-[10px] uppercase text-[#888]">Rotate</label>
                    <input
                        type="range" min="0" max="360"
                        value={selectedLayer.rotation || 0}
                        onChange={(e) => updateLayer(selectedLayer.id, { rotation: parseInt(e.target.value) })}
                        className="flex-1 accent-[#E32E2B]"
                    />
                </div>
                <div className="flex gap-2 items-center">
                    <label className="text-[10px] uppercase text-[#888]">Opacity</label>
                    <input
                        type="range" min="0" max="1" step="0.1"
                        value={selectedLayer.opacity !== undefined ? selectedLayer.opacity : 1}
                        onChange={(e) => updateLayer(selectedLayer.id, { opacity: parseFloat(e.target.value) })}
                        className="flex-1 accent-[#E32E2B]"
                    />
                </div>
            </div>
        </div>
    );
};
