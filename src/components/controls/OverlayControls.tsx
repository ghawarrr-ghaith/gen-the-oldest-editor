import React from 'react';
import {
    Slash, Triangle, Video, Terminal, CircleDashed, FileText, Cpu, FlaskConical,
    Crosshair, ArrowUpCircle, Crown, Radio
} from 'lucide-react';
import { DesignState, OverlayType } from '../../types';

interface OverlayControlsProps {
    design: DesignState;
    updateDesign: (newDesign: DesignState) => void;
}

export const OverlayControls: React.FC<OverlayControlsProps> = ({ design, updateDesign }) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);

    const handleOverlayChange = (type: OverlayType) => {
        if (!currentFrame) return;
        const updatedFrame = { ...currentFrame, overlayType: type };
        updateDesign({
            ...design,
            frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f)
        });
    };

    const handleBackgroundColorChange = (color: string) => {
        if (!currentFrame) return;
        const updatedFrame = { ...currentFrame, backgroundColor: color };
        updateDesign({
            ...design,
            frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f)
        });
    }

    return (
        <div className="mt-8 pt-8 border-t border-[#333]">
            <div className="flex justify-between items-center mb-2">
                <p className="text-[10px] uppercase text-[#666]">System Overlay</p>
            </div>
            <div className="grid grid-cols-4 gap-1 mb-4">
                {/* Row 1 */}
                <button onClick={() => handleOverlayChange('none')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'none' ? 'border-white text-white' : 'border-[#333] text-[#666]'}`} title="None"><Slash size={14} /></button>
                <button onClick={() => handleOverlayChange('fbc')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'fbc' ? 'border-[#E32E2B] text-[#E32E2B]' : 'border-[#333] text-[#666]'}`} title="FBC"><Triangle size={14} className="rotate-180" /></button>
                <button onClick={() => handleOverlayChange('rec')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'rec' ? 'border-red-500 text-red-500' : 'border-[#333] text-[#666]'}`} title="Record"><Video size={14} /></button>
                <button onClick={() => handleOverlayChange('terminal')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'terminal' ? 'border-green-500 text-green-500' : 'border-[#333] text-[#666]'}`} title="Terminal"><Terminal size={14} /></button>

                {/* Row 2 */}
                <button onClick={() => handleOverlayChange('scope')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'scope' ? 'border-white text-white' : 'border-[#333] text-[#666]'}`} title="Scope"><CircleDashed size={14} /></button>
                <button onClick={() => handleOverlayChange('umbrella')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'umbrella' ? 'border-red-500 text-red-500' : 'border-[#333] text-[#666]'}`} title="Biohazard"><Triangle size={14} /></button>
                <button onClick={() => handleOverlayChange('manuscript')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'manuscript' ? 'border-white text-white' : 'border-[#333] text-[#666]'}`} title="Manuscript"><FileText size={14} /></button>
                <button onClick={() => handleOverlayChange('cyber')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'cyber' ? 'border-yellow-400 text-yellow-400' : 'border-[#333] text-[#666]'}`} title="Cyber"><Cpu size={14} /></button>

                {/* Row 3 */}
                <button onClick={() => handleOverlayChange('chemical')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'chemical' ? 'border-green-500 text-green-500' : 'border-[#333] text-[#666]'}`} title="Chemical"><FlaskConical size={14} /></button>
                <button onClick={() => handleOverlayChange('tactical')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'tactical' ? 'border-[#ff4655] text-[#ff4655]' : 'border-[#333] text-[#666]'}`} title="Tactical"><Crosshair size={14} /></button>
                <button onClick={() => handleOverlayChange('rpg')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'rpg' ? 'border-blue-500 text-blue-500' : 'border-[#333] text-[#666]'}`} title="System"><ArrowUpCircle size={14} /></button>
                <button onClick={() => handleOverlayChange('mythic')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'mythic' ? 'border-amber-400 text-amber-400' : 'border-[#333] text-[#666]'}`} title="Mythic"><Crown size={14} /></button>

                {/* Row 4 */}
                <button onClick={() => handleOverlayChange('radio')} className={`p-2 border rounded flex justify-center items-center hover:bg-[#222] ${currentFrame?.overlayType === 'radio' ? 'border-green-400 text-green-400' : 'border-[#333] text-[#666]'}`} title="Radio"><Radio size={14} /></button>
            </div>

            <div className="flex justify-between items-center mb-2">
                <p className="text-[10px] uppercase text-[#666]">Canvas Material</p>
            </div>
            <input type="color" value={currentFrame?.backgroundColor || '#F0F0F0'} onChange={(e) => handleBackgroundColorChange(e.target.value)} className="w-full h-8 p-0 bg-transparent border border-[#444] rounded-sm cursor-pointer" />
        </div>
    );
};
