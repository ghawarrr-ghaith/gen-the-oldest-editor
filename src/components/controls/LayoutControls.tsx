import React from 'react';
import { LayoutTemplate, FileText, Cpu, FlaskConical, Crosshair, ArrowUpCircle, Crown, Radio, Triangle, Aperture } from 'lucide-react';
import { DesignState, Layer } from '../../types';

interface LayoutControlsProps {
    design: DesignState;
    updateDesign: (newDesign: DesignState) => void;
}

export const LayoutControls: React.FC<LayoutControlsProps> = ({ design, updateDesign }) => {
    const currentFrame = design.frames.find(f => f.id === design.currentFrameId);

    const applyLayout = (type: string) => {
        if (!currentFrame) return;

        let newLayers: Layer[] = [];
        const timestamp = Date.now().toString();

        switch (type) {
            // --- FBC ORIGINALS ---
            case 'surveillance':
                newLayers = [
                    { id: `${timestamp}-1`, type: 'image', x: 25, y: 25, width: 48, height: 48, zIndex: 1, color: 'transparent', content: 'https://placehold.co/400x400/1a1a1a/333?text=NO+SIGNAL' },
                    { id: `${timestamp}-2`, type: 'image', x: 75, y: 25, width: 48, height: 48, zIndex: 1, color: 'transparent', content: 'https://placehold.co/400x400/1a1a1a/333?text=CAM+2' },
                    { id: `${timestamp}-3`, type: 'image', x: 25, y: 75, width: 48, height: 48, zIndex: 1, color: 'transparent', content: 'https://placehold.co/400x400/1a1a1a/333?text=CAM+3' },
                    { id: `${timestamp}-4`, type: 'image', x: 75, y: 75, width: 48, height: 48, zIndex: 1, color: 'transparent', content: 'https://placehold.co/400x400/1a1a1a/333?text=CAM+4' },
                    { id: `${timestamp}-5`, type: 'text', x: 50, y: 50, fontSize: 12, color: 'red', zIndex: 2, content: 'REC •', fontFamily: 'data' }
                ];
                break;
            case 'cinematic':
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'image', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: 'transparent', content: 'https://placehold.co/800x800/222/555?text=CINEMA+SCOPE' },
                    { id: `${timestamp}-top`, type: 'shape', x: 50, y: 10, width: 100, height: 20, zIndex: 2, color: 'black', shapeType: 'rectangle', backgroundColor: 'black' },
                    { id: `${timestamp}-bot`, type: 'shape', x: 50, y: 90, width: 100, height: 20, zIndex: 2, color: 'black', shapeType: 'rectangle', backgroundColor: 'black' },
                    { id: `${timestamp}-sub`, type: 'text', x: 50, y: 88, fontSize: 16, color: '#ffd700', zIndex: 3, content: '"The Hiss has breached the sector."', fontFamily: 'control', fontWeight: 'normal' }
                ];
                break;
            case 'dossier':
                newLayers = [
                    { id: `${timestamp}-img`, type: 'image', x: 25, y: 50, width: 45, height: 80, zIndex: 1, color: 'transparent', content: 'https://placehold.co/400x800/222/555?text=SUBJECT' },
                    { id: `${timestamp}-line`, type: 'shape', x: 50, y: 50, width: 0.5, height: 90, zIndex: 1, color: '#333', shapeType: 'line' },
                    { id: `${timestamp}-h1`, type: 'text', x: 75, y: 20, fontSize: 32, color: 'black', zIndex: 1, content: 'TOP SECRET', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-body`, type: 'text', x: 75, y: 45, fontSize: 12, color: '#444', zIndex: 1, content: 'CASE: 815-A\nSTATUS: ACTIVE\n\nSubject demonstrates para-utilitarian capabilities.', fontFamily: 'data', width: 40 }
                ];
                break;
            case 'evidence':
                newLayers = [
                    { id: `${timestamp}-card`, type: 'shape', x: 50, y: 50, width: 80, height: 90, zIndex: 0, color: '#f0f0f0', shapeType: 'rectangle', backgroundColor: '#fff' },
                    { id: `${timestamp}-img`, type: 'image', x: 50, y: 40, width: 70, height: 60, zIndex: 1, color: 'transparent', content: 'https://placehold.co/600x500/111/444?text=EVIDENCE' },
                    { id: `${timestamp}-lbl`, type: 'text', x: 50, y: 80, fontSize: 24, color: '#E32E2B', zIndex: 1, content: 'EXHIBIT A', fontFamily: 'control' }
                ];
                break;

            // --- EXTERNAL PROTOCOLS ---
            case 'umbrella': // Resident Evil
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#f8f8f8', shapeType: 'rectangle', backgroundColor: '#f8f8f8' },
                    { id: `${timestamp}-logo`, type: 'shape', x: 50, y: 40, width: 30, height: 30, zIndex: 1, color: '#E32E2B', shapeType: 'circle', rotation: 0 },
                    { id: `${timestamp}-corp`, type: 'text', x: 50, y: 70, fontSize: 32, color: '#000', zIndex: 2, content: 'UMBRELLA\nCORPORATION', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-warning`, type: 'text', x: 50, y: 88, fontSize: 14, color: '#E32E2B', zIndex: 2, content: 'BIOHAZARD PROTOCOL ACTIVE', fontFamily: 'data', fontWeight: 'bold' },
                    { id: `${timestamp}-id`, type: 'text', x: 85, y: 10, fontSize: 10, color: '#888', zIndex: 2, content: 'R-7392-B', fontFamily: 'data' }
                ];
                break;
            case 'alanwake': // Alan Wake
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#050505', shapeType: 'rectangle', backgroundColor: '#050505' },
                    { id: `${timestamp}-page`, type: 'shape', x: 50, y: 50, width: 70, height: 85, zIndex: 1, color: '#fff9e6', shapeType: 'rectangle', backgroundColor: '#fff9e6', opacity: 0.95 },
                    { id: `${timestamp}-text`, type: 'text', x: 50, y: 50, fontSize: 13, color: '#1a1a1a', zIndex: 2, content: 'The darkness was not just an absence of light. It was a presence. A hungry, shifting thing that wanted to get in. I could hear its voice, a low rumble beneath the floorboards, whispering secrets I didn\'t want to know.', fontFamily: 'data', width: 55 },
                    { id: `${timestamp}-header`, type: 'text', x: 50, y: 22, fontSize: 14, color: '#000', zIndex: 2, content: 'DEPARTURE', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-footer`, type: 'text', x: 80, y: 85, fontSize: 12, color: '#000', zIndex: 2, content: 'Page 37', fontFamily: 'data' }
                ];
                break;
            case 'cyberpunk': // Cyberpunk 2077
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#FCEE0A', shapeType: 'rectangle', backgroundColor: '#FCEE0A' },
                    { id: `${timestamp}-stripe`, type: 'shape', x: 50, y: 50, width: 100, height: 30, zIndex: 1, color: 'black', shapeType: 'rectangle', backgroundColor: 'black' },
                    { id: `${timestamp}-h1`, type: 'text', x: 50, y: 50, fontSize: 56, color: '#00F0FF', zIndex: 2, content: 'CYBERPUNK', fontFamily: 'bureau', isGlitch: true, fontWeight: 'bold' },
                    { id: `${timestamp}-sub`, type: 'text', x: 85, y: 92, fontSize: 10, color: 'black', zIndex: 2, content: 'EDGERUNNER_OS_V4.1', fontFamily: 'data' },
                    { id: `${timestamp}-warn`, type: 'text', x: 15, y: 15, fontSize: 12, color: 'black', zIndex: 2, content: 'CONNECTION INTERRUPTED', fontFamily: 'data', rotation: -90 }
                ];
                break;
            case 'breakingbad': // Breaking Bad
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#0d2b18', shapeType: 'rectangle', backgroundColor: '#0d2b18' },
                    { id: `${timestamp}-box`, type: 'shape', x: 40, y: 50, width: 35, height: 35, zIndex: 1, color: '#ffffff', shapeType: 'rectangle', backgroundColor: '#33cc33', opacity: 0.8 },
                    { id: `${timestamp}-br`, type: 'text', x: 40, y: 48, fontSize: 58, color: 'white', zIndex: 2, content: 'Br', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-77`, type: 'text', x: 30, y: 38, fontSize: 12, color: 'white', zIndex: 2, content: '35', fontFamily: 'data' },
                    { id: `${timestamp}-bad`, type: 'text', x: 74, y: 50, fontSize: 58, color: 'white', zIndex: 2, content: 'eaking', fontFamily: 'bureau', fontWeight: 'bold', opacity: 0.9 }
                ];
                break;
            case 'valorant': // Valorant
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#0f1923', shapeType: 'rectangle', backgroundColor: '#0f1923' },
                    { id: `${timestamp}-slash`, type: 'shape', x: 85, y: 15, width: 100, height: 2, zIndex: 1, color: '#ff4655', shapeType: 'line', rotation: 45 },
                    { id: `${timestamp}-main`, type: 'text', x: 50, y: 50, fontSize: 84, color: '#ece8e1', zIndex: 2, content: 'V', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-sub`, type: 'text', x: 50, y: 85, fontSize: 12, color: '#ff4655', zIndex: 3, content: 'RADIANT PROTOCOL', fontFamily: 'control', fontWeight: 'bold' },
                    { id: `${timestamp}-coord`, type: 'text', x: 90, y: 90, fontSize: 8, color: '#666', zIndex: 2, content: '39.9N 116.4E', fontFamily: 'data' }
                ];
                break;
            case 'solo': // Solo Leveling
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#000814', shapeType: 'rectangle', backgroundColor: '#000814' },
                    { id: `${timestamp}-win`, type: 'shape', x: 50, y: 50, width: 85, height: 45, zIndex: 1, color: '#00B4D8', shapeType: 'rectangle', backgroundColor: '#0077B6', opacity: 0.8 },
                    { id: `${timestamp}-head`, type: 'text', x: 50, y: 38, fontSize: 18, color: '#90E0EF', zIndex: 2, content: '[ QUEST RECEIVED ]', fontFamily: 'control', fontWeight: 'bold' },
                    { id: `${timestamp}-body`, type: 'text', x: 50, y: 55, fontSize: 28, color: 'white', zIndex: 3, content: 'LEVEL UP', fontFamily: 'control', isGlitch: true },
                    { id: `${timestamp}-stats`, type: 'text', x: 50, y: 88, fontSize: 10, color: '#90E0EF', zIndex: 2, content: 'STRENGTH: 99+ | AGILITY: 99+', fontFamily: 'data' }
                ];
                break;
            case 'hades': // Hades
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#020000', shapeType: 'rectangle', backgroundColor: '#020000' },
                    { id: `${timestamp}-seal`, type: 'shape', x: 50, y: 50, width: 85, height: 85, zIndex: 1, color: '#cc3300', shapeType: 'circle', opacity: 0.1 },
                    { id: `${timestamp}-boon`, type: 'text', x: 50, y: 45, fontSize: 42, color: '#ffd700', zIndex: 2, content: 'ARTEMIS', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-msg`, type: 'text', x: 50, y: 65, fontSize: 16, color: '#ffa500', zIndex: 2, content: '+30% Critical Strike Chance', fontFamily: 'control', fontWeight: 'normal' },
                    { id: `${timestamp}-greek`, type: 'text', x: 50, y: 85, fontSize: 14, color: '#8b0000', zIndex: 2, content: 'Ω Θ Σ Ψ Φ', fontFamily: 'bureau' }
                ];
                break;
            case 'vaulttec': // Fallout
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#004A99', shapeType: 'rectangle', backgroundColor: '#004A99' },
                    { id: `${timestamp}-circle`, type: 'shape', x: 50, y: 45, width: 50, height: 50, zIndex: 1, color: '#FFD700', shapeType: 'circle', opacity: 0.8 },
                    { id: `${timestamp}-111`, type: 'text', x: 50, y: 45, fontSize: 48, color: '#004A99', zIndex: 2, content: '111', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-vault`, type: 'text', x: 50, y: 80, fontSize: 24, color: '#FFD700', zIndex: 2, content: 'VAULT-TEC', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-msg`, type: 'text', x: 50, y: 92, fontSize: 10, color: '#FFD700', zIndex: 2, content: 'A BETTER FUTURE, UNDERGROUND', fontFamily: 'data' }
                ];
                break;
            case 'aperture': // Portal
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#ffffff', shapeType: 'rectangle', backgroundColor: '#ffffff' },
                    { id: `${timestamp}-logo`, type: 'shape', x: 50, y: 35, width: 30, height: 30, zIndex: 1, color: '#666', shapeType: 'circle' },
                    { id: `${timestamp}-text`, type: 'text', x: 50, y: 65, fontSize: 28, color: '#333', zIndex: 2, content: 'aperture', fontFamily: 'control', fontWeight: 'bold' },
                    { id: `${timestamp}-sub`, type: 'text', x: 50, y: 78, fontSize: 14, color: '#666', zIndex: 2, content: 'science', fontFamily: 'control' },
                    { id: `${timestamp}-cake`, type: 'text', x: 50, y: 92, fontSize: 10, color: '#E32E2B', zIndex: 2, content: 'THE CAKE IS A LIE', fontFamily: 'data', isRedacted: true }
                ];
                break;
            case 'weyland': // Alien
                newLayers = [
                    { id: `${timestamp}-bg`, type: 'shape', x: 50, y: 50, width: 100, height: 100, zIndex: 0, color: '#0a0a0a', shapeType: 'rectangle', backgroundColor: '#0a0a0a' },
                    { id: `${timestamp}-line`, type: 'shape', x: 50, y: 80, width: 80, height: 1, zIndex: 1, color: '#DAA520', shapeType: 'line' },
                    { id: `${timestamp}-corp`, type: 'text', x: 50, y: 45, fontSize: 32, color: '#DAA520', zIndex: 2, content: 'WEYLAND-YUTANI', fontFamily: 'bureau', fontWeight: 'bold' },
                    { id: `${timestamp}-sub`, type: 'text', x: 50, y: 60, fontSize: 14, color: '#888', zIndex: 2, content: 'BUILDING BETTER WORLDS', fontFamily: 'control' },
                    { id: `${timestamp}-order`, type: 'text', x: 50, y: 92, fontSize: 10, color: '#DAA520', zIndex: 2, content: 'SPECIAL ORDER 937', fontFamily: 'data', isHiss: true }
                ];
                break;
        }

        const updatedFrame = { ...currentFrame, layers: newLayers };
        updateDesign({
            ...design,
            frames: design.frames.map(f => f.id === currentFrame.id ? updatedFrame : f),
            selectedLayerId: newLayers[0]?.id || null
        });
    };

    return (
        <div className="mb-10">
            <div className="flex items-center justify-between mb-4 border-b border-[#333] pb-2">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-[#888]">Layout Protocols</h3>
                <span className="text-[8px] text-[#444] font-data">FBC-INT-092</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-8">
                <button onClick={() => applyLayout('surveillance')} className="p-4 bg-[#111] border border-[#2a2a2a] hover:border-[#E32E2B] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#E32E2B]/5 -mr-4 -mt-4 rotate-45 group-hover:bg-[#E32E2B]/10 transition-colors"></div>
                    <LayoutTemplate size={24} className="text-[#444] group-hover:text-white mb-2 mx-auto" />
                    <span className="text-[9px] uppercase tracking-widest text-[#666] group-hover:text-white font-bold block text-center">Surveillance</span>
                </button>
                <button onClick={() => applyLayout('cinematic')} className="p-4 bg-[#111] border border-[#2a2a2a] hover:border-[#E32E2B] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#E32E2B]/5 -mr-4 -mt-4 rotate-45 group-hover:bg-[#E32E2B]/10 transition-colors"></div>
                    <div className="w-8 h-5 border-y-4 border-[#444] group-hover:border-white mb-2 mx-auto"></div>
                    <span className="text-[9px] uppercase tracking-widest text-[#666] group-hover:text-white font-bold block text-center">Cinematic</span>
                </button>
                <button onClick={() => applyLayout('dossier')} className="p-4 bg-[#111] border border-[#2a2a2a] hover:border-[#E32E2B] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#E32E2B]/5 -mr-4 -mt-4 rotate-45 group-hover:bg-[#E32E2B]/10 transition-colors"></div>
                    <div className="flex gap-1 justify-center mb-2">
                        <div className="w-2 h-5 bg-[#333] group-hover:bg-[#666]"></div>
                        <div className="w-5 h-5 bg-[#444] group-hover:bg-white"></div>
                    </div>
                    <span className="text-[9px] uppercase tracking-widest text-[#666] group-hover:text-white font-bold block text-center">Dossier</span>
                </button>
                <button onClick={() => applyLayout('evidence')} className="p-4 bg-[#111] border border-[#2a2a2a] hover:border-[#E32E2B] group transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#E32E2B]/5 -mr-4 -mt-4 rotate-45 group-hover:bg-[#E32E2B]/10 transition-colors"></div>
                    <div className="w-6 h-7 bg-[#eee] border border-[#444] group-hover:border-white mb-2 mx-auto"></div>
                    <span className="text-[9px] uppercase tracking-widest text-[#666] group-hover:text-white font-bold block text-center">Evidence</span>
                </button>
            </div>

            <div className="flex items-center justify-between mb-4 border-b border-[#333] pb-2">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-[#888]">External Archives</h3>
                <span className="text-[8px] text-[#444] font-data">PRTL-664</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {[
                    { id: 'umbrella', name: 'Umbrella', icon: <Triangle size={14} className="rotate-180" />, color: 'hover:border-red-600', text: 'hover:text-red-500' },
                    { id: 'alanwake', name: 'Bright Falls', icon: <FileText size={14} />, color: 'hover:border-white', text: 'hover:text-white' },
                    { id: 'cyberpunk', name: 'Night City', icon: <Cpu size={14} />, color: 'hover:border-yellow-400', text: 'hover:text-yellow-400' },
                    { id: 'breakingbad', name: 'Blue Sky', icon: <FlaskConical size={14} />, color: 'hover:border-green-500', text: 'hover:text-green-500' },
                    { id: 'valorant', name: 'Kingdom', icon: <Crosshair size={14} />, color: 'hover:border-[#ff4655]', text: 'hover:text-[#ff4655]' },
                    { id: 'solo', name: 'Gate', icon: <ArrowUpCircle size={14} />, color: 'hover:border-blue-400', text: 'hover:text-blue-400' },
                    { id: 'hades', name: 'Boon', icon: <Crown size={14} />, color: 'hover:border-amber-400', text: 'hover:text-amber-400' },
                    { id: 'vaulttec', name: 'Vault 111', icon: <Triangle size={14} />, color: 'hover:border-blue-500', text: 'hover:text-blue-400' },
                    { id: 'aperture', name: 'Aperture', icon: <Aperture size={14} />, color: 'hover:border-orange-500', text: 'hover:text-orange-400' },
                    { id: 'weyland', name: 'W-Yutani', icon: <Radio size={14} />, color: 'hover:border-cyan-500', text: 'hover:text-cyan-400' },
                ].map((archive) => (
                    <button
                        key={archive.id}
                        onClick={() => applyLayout(archive.id)}
                        className={`p-2.5 bg-[#0f0f0f] border border-[#222] ${archive.color} ${archive.text} flex items-center gap-2 group transition-all rounded-sm min-w-0`}
                    >
                        <div className="opacity-40 group-hover:opacity-100 transition-opacity flex-shrink-0">
                            {archive.icon}
                        </div>
                        <span className="text-[9px] uppercase tracking-wider font-bold truncate">
                            {archive.name}
                        </span>
                    </button>
                ))}
            </div>

            <div className="mt-8 p-4 bg-[#E32E2B]/5 border border-[#E32E2B]/20 rounded">
                <p className="text-[10px] text-[#E32E2B] leading-relaxed uppercase tracking-widest font-bold">
                    System Alert: Protocol overwrite will cause significant reality deviation. Proceed with caution.
                </p>
                <div className="mt-2 flex justify-between items-center text-[8px] text-[#E32E2B]/60 font-data uppercase">
                    <span>Integrity: 84%</span>
                    <span>Hiss Level: Alpha</span>
                </div>
            </div>
        </div>
    );
};
