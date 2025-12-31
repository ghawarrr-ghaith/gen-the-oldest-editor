import React from 'react';
import { OverlayType } from '../../types';

interface OverlayRendererProps {
    type: OverlayType;
}

export const OverlayRenderer: React.FC<OverlayRendererProps> = ({ type }) => {
    switch (type) {
        case 'fbc':
            return (
                <>
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-current opacity-50 z-50 pointer-events-none text-[#E32E2B]" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-current opacity-50 z-50 pointer-events-none text-[#E32E2B]" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-current opacity-50 z-50 pointer-events-none text-[#E32E2B]" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-current opacity-50 z-50 pointer-events-none text-[#E32E2B]" />
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] font-bold text-gray-500 font-data uppercase z-0 pointer-events-none">
                        Federal Bureau of Control
                    </div>
                </>
            );
        case 'rec':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 p-6 flex flex-col justify-between font-data text-white">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#E32E2B] animate-pulse"></div>
                            <span className="text-xs tracking-widest">REC</span>
                        </div>
                        <div className="text-xs tracking-widest">[BAT: ||||]</div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-white/20 opacity-50">
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white"></div>
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white"></div>
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white"></div>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className="text-[10px] opacity-70">ISO 800  F/2.8</span>
                        <span className="text-sm">00:14:29:12</span>
                    </div>
                </div>
            );
        case 'terminal':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 p-4 font-data text-[#00ff00] mix-blend-screen bg-black/10">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#00ff00]/20"></div>
                    <div className="flex justify-between text-[10px] uppercase opacity-80 mb-2">
                        <span>// ROOT_ACCESS_GRANTED</span>
                        <span>V.1.0.4</span>
                    </div>
                    <div className="absolute bottom-4 left-4 flex gap-1 items-center">
                        <span className="text-xs">{'>'}</span>
                        <span className="w-2 h-4 bg-[#00ff00] animate-pulse"></span>
                    </div>
                </div>
            );
        case 'scope':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 text-white/80">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-white/30"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/30"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/20 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[#E32E2B] rounded-full"></div>
                    <div className="absolute top-1/2 left-[10%] h-2 w-px bg-white"></div>
                    <div className="absolute top-1/2 right-[10%] h-2 w-px bg-white"></div>
                    <div className="absolute top-[10%] left-1/2 w-2 h-px bg-white"></div>
                    <div className="absolute bottom-[10%] left-1/2 w-2 h-px bg-white"></div>
                    <div className="absolute bottom-4 right-4 text-[10px] font-data tracking-widest">RNG: 1450m</div>
                </div>
            );
        case 'umbrella':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 text-white mix-blend-overlay">
                    <div className="absolute top-0 left-0 w-full h-8 bg-red-600/20 backdrop-blur-sm border-b border-red-500/50 flex items-center justify-between px-4">
                        <span className="text-[10px] font-bureau tracking-widest text-red-100">UMBRELLA CORP</span>
                        <span className="text-[10px] font-data text-red-100 animate-pulse">BIOHAZARD</span>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-8 bg-red-600/20 backdrop-blur-sm border-t border-red-500/50 flex items-center justify-center px-4">
                        <span className="text-[8px] font-data tracking-[0.2em] text-red-100">RESTRICTED ACCESS</span>
                    </div>
                    {/* Octagon Corners */}
                    <div className="absolute top-12 left-4 w-8 h-8 border-l-2 border-t-2 border-red-500 -rotate-45"></div>
                    <div className="absolute top-12 right-4 w-8 h-8 border-r-2 border-t-2 border-red-500 rotate-45"></div>
                    <div className="absolute bottom-12 left-4 w-8 h-8 border-l-2 border-b-2 border-red-500 rotate-45"></div>
                    <div className="absolute bottom-12 right-4 w-8 h-8 border-r-2 border-b-2 border-red-500 -rotate-45"></div>
                </div>
            );
        case 'manuscript':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 p-8 border-[16px] border-[#111] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
                    <div className="w-full h-full border border-white/20 flex flex-col justify-between p-4">
                        <div className="text-center font-data text-[10px] text-white/50 tracking-widest">RETURN</div>
                        <div className="text-center font-data text-[10px] text-white/50 tracking-widest">PAGE 1/1</div>
                    </div>
                </div>
            );
        case 'cyber':
            return (
                <div className="absolute inset-0 pointer-events-none z-50">
                    <div className="absolute top-4 left-4 w-32 h-8 bg-[#FCEE0A] flex items-center justify-center text-black font-bureau font-bold text-xs -skew-x-12 border-2 border-black">NETWATCH</div>
                    <div className="absolute bottom-8 right-8 text-[#00F0FF] font-data text-xs tracking-widest border border-[#00F0FF] px-2 py-1 bg-black/50">CONNECTION UNSTABLE</div>
                    <div className="absolute top-0 right-0 w-24 h-24 border-r-4 border-t-4 border-[#FCEE0A] opacity-80"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 border-l-4 border-b-4 border-[#00F0FF] opacity-80"></div>
                </div>
            );
        case 'chemical':
            return (
                <div className="absolute inset-0 pointer-events-none z-50">
                    <div className="absolute top-4 left-4 w-12 h-12 border-2 border-[#1a472a] bg-[#1a472a]/20 flex items-center justify-center text-white font-bureau font-bold text-lg">Br</div>
                    <div className="absolute top-4 left-16 w-12 h-12 border-2 border-[#1a472a] bg-[#1a472a]/20 flex items-center justify-center text-white font-bureau font-bold text-lg">Ba</div>
                    <div className="absolute bottom-4 right-4 text-[#1a472a] font-control font-bold text-2xl tracking-tighter mix-blend-difference opacity-50">99.1%</div>
                </div>
            );
        case 'tactical':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 border-x-4 border-[#ff4655]/30">
                    <div className="absolute top-1/2 left-0 w-4 h-16 bg-[#ff4655]"></div>
                    <div className="absolute top-1/2 right-0 w-4 h-16 bg-[#ff4655]"></div>
                    <div className="absolute top-8 left-8 text-white/80 font-bureau text-xl tracking-tighter">MATCH FOUND</div>
                    <div className="absolute bottom-8 left-8 text-[#ff4655] font-bureau text-4xl font-bold opacity-20">DEFY LIMITS</div>
                </div>
            );
        case 'rpg':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 p-4">
                    <div className="w-full h-full border-2 border-[#1E3A8A] bg-[#1E3A8A]/10 relative shadow-[0_0_20px_rgba(30,58,138,0.3)]">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#000] px-4 text-[#60A5FA] font-control font-bold text-sm border border-[#1E3A8A]">SYSTEM ALERT</div>
                        <div className="absolute bottom-4 left-4 text-white/70 font-data text-xs">[!] PLAYER DETECTED</div>
                    </div>
                </div>
            );
        case 'mythic':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 p-6">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
                    <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]"></div>
                    <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]"></div>
                    <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]"></div>
                    <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]"></div>
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#D4AF37] font-bureau tracking-[0.3em] text-xs">OLYMPUS</div>
                </div>
            );
        case 'radio':
            return (
                <div className="absolute inset-0 pointer-events-none z-50 flex flex-col justify-end pb-8 bg-[linear-gradient(transparent_95%,rgba(0,255,0,0.1)_100%)] bg-[length:100%_4px]">
                    <div className="w-full h-24 border-t border-green-500/30 flex items-end justify-between px-8 pb-2">
                        <div className="flex gap-1 h-8 items-end">
                            {[10, 40, 20, 60, 30, 80, 40, 20].map((h, i) => (
                                <div key={i} style={{ height: `${h}%` }} className="w-2 bg-green-500/50"></div>
                            ))}
                        </div>
                        <div className="text-green-500 font-data text-xs">FREQ: 104.5</div>
                    </div>
                </div>
            );
        default:
            return null;
    }
};
