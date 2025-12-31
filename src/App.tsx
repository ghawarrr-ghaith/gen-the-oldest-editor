import React, { useState, useEffect } from 'react';
import { DesignState } from './types';
import { CONTROL_RED } from './constants';
import Canvas from './components/Canvas';
import Controls from './components/Controls';
import { useLayerManagement } from './hooks/useLayerManagement';
import { useFrameManagement } from './hooks/useFrameManagement';
import { generateSVG } from './utils/svgGenerator';
import { handleExport, handleCopyToFigma } from './utils/exportUtils';
import { AlertDialog } from './components/common/AlertDialog';
import { Download, Trash2, FilePlus, ChevronLeft, ChevronRight, FileMinus, Figma } from 'lucide-react';

const App: React.FC = () => {
    const initialFrameId = 'frame-1';

    // Initial state with the "Control" theme demo
    const [design, setDesign] = useState<DesignState>({
        frames: [
            {
                id: initialFrameId,
                backgroundColor: '#F0F0F0',
                overlayType: 'fbc',
                layers: [
                    {
                        id: '1',
                        type: 'text',
                        x: 50,
                        y: 40,
                        content: 'CONTROL',
                        fontSize: 64,
                        fontFamily: 'control',
                        fontWeight: 'bold',
                        color: CONTROL_RED,
                        zIndex: 1,
                        isHiss: false,
                        isRedacted: false
                    },
                    {
                        id: '2',
                        type: 'text',
                        x: 50,
                        y: 70,
                        content: 'THE OLDEST HOUSE',
                        fontSize: 24,
                        fontFamily: 'bureau',
                        color: 'black',
                        zIndex: 2
                    }
                ]
            }
        ],
        currentFrameId: initialFrameId,
        selectedLayerId: '1',
        canvasWidth: 1080,
        canvasHeight: 1080,
        gridEnabled: false,
        grainEnabled: false,
    });

    const [isCopying, setIsCopying] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Dialog States
    const [showPurgeDialog, setShowPurgeDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showWipeDialog, setShowWipeDialog] = useState(false);

    // Use custom hooks for state management
    const { addLayer, updateLayer, removeLayer, duplicateLayer, moveLayerOrder } = useLayerManagement(design, setDesign);
    const { nextFrame, prevFrame, addFrame, deleteCurrentFrame, resetCurrentFrame } = useFrameManagement(design, setDesign);

    // Handlers
    const handleNewProjectRequest = () => setShowPurgeDialog(true);

    const confirmPurge = () => {
        const newFrameId = `frame-${Date.now()}`;
        setDesign({
            frames: [{ id: newFrameId, backgroundColor: '#FFFFFF', layers: [], overlayType: 'none' }],
            currentFrameId: newFrameId,
            selectedLayerId: null,
            canvasWidth: 1080,
            canvasHeight: 1080,
            gridEnabled: false,
            grainEnabled: false
        });
        setShowPurgeDialog(false);
    };

    const handleDropSlideRequest = () => {
        if (design.frames.length <= 1) {
            setShowWipeDialog(true);
        } else {
            setShowDeleteDialog(true);
        }
    };

    const confirmDelete = () => {
        deleteCurrentFrame();
        setShowDeleteDialog(false);
    };

    const confirmWipe = () => {
        resetCurrentFrame();
        setShowWipeDialog(false);
    };

    const handleCopyToFigmaWrapper = async () => {
        const currentFrame = design.frames.find(f => f.id === design.currentFrameId);
        if (!currentFrame) return;

        setIsCopying(true);
        try {
            const svgString = generateSVG(currentFrame, design.canvasWidth, design.canvasHeight);
            await handleCopyToFigma(svgString);
            setTimeout(() => setIsCopying(false), 2000);
        } catch (err) {
            setIsCopying(false);
        }
    };

    const handleLayerSelection = (id: string) => {
        setDesign({ ...design, selectedLayerId: id });
    };

    const handleLayerPositionUpdate = (id: string, x: number, y: number) => {
        updateLayer(id, { x, y });
    };

    // Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Delete' || e.key === 'Backspace') {
                const activeTag = document.activeElement?.tagName;
                if (activeTag === 'TEXTAREA' || activeTag === 'INPUT') return;

                if (design.selectedLayerId) {
                    removeLayer(design.selectedLayerId);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [design.selectedLayerId, design.currentFrameId]);

    const currentFrameIndex = design.frames.findIndex(f => f.id === design.currentFrameId);

    return (
        <div className="flex h-screen w-screen overflow-hidden font-control text-white relative">
            {/* Sidebar Controls - Desktop Fixed / Mobile Drawer */}
            <div
                className={`fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out shadow-2xl bg-[#0a0a0a] border-r border-[#222]
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="h-full w-80 overflow-y-auto">
                    <Controls
                        design={design}
                        updateDesign={setDesign}
                        addLayer={addLayer}
                        updateLayer={updateLayer}
                        removeLayer={removeLayer}
                        duplicateLayer={duplicateLayer}
                        moveLayerOrder={moveLayerOrder}
                    />
                </div>
            </div>

            {/* Mobile Sidebar Backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Main Canvas Area */}
            <div className="flex-1 flex flex-col relative min-w-0">
                {/* Top Bar: Navigation & Export */}
                <div
                    className="h-16 border-b border-[#333] glass-panel flex items-center px-4 md:px-8 z-10 relative"
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    {/* Left Section: Identity & Structural Actions */}
                    <div className="flex items-center gap-2 md:gap-8 flex-1 min-w-0">
                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="lg:hidden p-2 text-[#555] hover:text-white transition-colors"
                            title="Toggle Controls"
                        >
                            {isSidebarOpen ? <ChevronLeft size={24} /> : <div className="flex flex-col gap-1 w-5"><span className="h-0.5 bg-current w-full"></span><span className="h-0.5 bg-current w-2/3"></span><span className="h-0.5 bg-current w-full"></span></div>}
                        </button>

                        <div className="hidden sm:flex flex-col border-l-2 border-[#E32E2B] pl-3 md:pl-4 py-1">
                            <h2 className="text-[9px] md:text-[10px] font-bureau uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#E32E2B] mb-0.5 truncate">Terminal: OA-819</h2>
                            <div className="flex items-center gap-2">
                                <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-[7px] md:text-[8px] font-data text-[#444] uppercase tracking-widest truncate">Clearance: Level 5</span>
                            </div>
                        </div>

                        {/* Icon Actions Group - Visible on all screens, but compact on mobile */}
                        <div className="flex items-center gap-1 bg-[#0a0a0a] p-1 rounded-sm border border-[#222]">
                            <button
                                onClick={handleNewProjectRequest}
                                className="p-1.5 md:p-2 text-[#555] hover:text-[#E32E2B] hover:bg-[#E32E2B]/5 rounded-sm transition-all"
                                title="Purge System (Clear All)"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="w-px h-4 bg-[#222]"></div>
                            <button
                                onClick={addFrame}
                                className="p-1.5 md:p-2 text-[#555] hover:text-white hover:bg-[#222] rounded-sm transition-all"
                                title="Append (New Slide)"
                            >
                                <FilePlus size={16} />
                            </button>
                            <button
                                onClick={handleDropSlideRequest}
                                className="p-1.5 md:p-2 text-[#555] hover:text-red-500 hover:bg-red-950/10 rounded-sm transition-all"
                                title="Expunge (Delete Slide)"
                            >
                                <FileMinus size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Center Section: Slide Navigator */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-shrink-0">
                        <div className="flex items-center gap-0.5 md:gap-1 bg-[#0a0a0a] p-1 rounded-sm border border-[#222] shadow-xl">
                            <button
                                onClick={prevFrame}
                                disabled={currentFrameIndex === 0}
                                className="p-1 md:p-1.5 text-[#555] hover:text-white disabled:opacity-20 hover:bg-[#222] rounded-sm transition-all"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <div className="flex flex-col items-center justify-center min-w-[60px] md:min-w-[80px] border-x border-[#222] px-2 md:px-3 py-0.5">
                                <span className="text-[7px] md:text-[8px] font-data text-[#444] uppercase tracking-tighter">Archive</span>
                                <span className="text-[10px] md:text-[12px] font-data text-white select-none tracking-widest font-bold">
                                    {String(currentFrameIndex + 1).padStart(2, '0')}<span className="text-[#333] mx-1">/</span>{String(design.frames.length).padStart(2, '0')}
                                </span>
                            </div>
                            <button
                                onClick={nextFrame}
                                disabled={currentFrameIndex === design.frames.length - 1}
                                className="p-1 md:p-1.5 text-[#555] hover:text-white disabled:opacity-20 hover:bg-[#222] rounded-sm transition-all"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Right Section: Export Actions */}
                    <div className="flex items-center gap-2 md:gap-4 flex-1 justify-end">
                        <button
                            onClick={handleCopyToFigmaWrapper}
                            disabled={isCopying}
                            className={`flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 rounded-sm text-[8px] md:text-[9px] uppercase tracking-[0.1em] md:tracking-[0.2em] transition-all font-bold border ${isCopying
                                ? 'bg-purple-900/40 border-purple-500 text-purple-400'
                                : 'bg-[#1a1a1a] border-[#222] text-[#666] hover:text-white hover:border-[#444] hover:bg-[#222]'
                                }`}
                            title="Copy Editable Vectors for Figma"
                        >
                            <Figma size={14} />
                            <span className="hidden md:inline font-bureau">{isCopying ? 'Synced' : 'To Figma'}</span>
                        </button>

                        <button
                            onClick={handleExport}
                            className="flex items-center gap-2 bg-[#E32E2B] text-white px-3 md:px-6 py-2 md:py-2.5 rounded-sm text-[8px] md:text-[9px] uppercase tracking-[0.2em] md:tracking-[0.3em] hover:bg-red-600 shadow-[0_4px_20_rgba(227,46,43,0.4)] hover:shadow-[0_4px_25px_rgba(227,46,43,0.6)] transition-all font-bold border border-red-500/50"
                        >
                            <Download size={14} />
                            <span className="hidden md:inline font-bureau">Dispatch</span>
                        </button>
                    </div>
                </div>

                {/* Canvas Wrapper */}
                <div className="flex-1 overflow-hidden relative bg-[#0a0a0a]">
                    <Canvas
                        design={design}
                        onSelectLayer={handleLayerSelection}
                        onUpdateLayerPosition={handleLayerPositionUpdate}
                    />
                </div>
            </div>

            {/* Dialogs */}
            <AlertDialog
                isOpen={showPurgeDialog}
                title="PURGE SYSTEM?"
                message="WARNING: ALL DATA WILL BE ERASED. THIS ACTION CANNOT BE UNDONE."
                confirmLabel="PURGE ALL"
                onConfirm={confirmPurge}
                onCancel={() => setShowPurgeDialog(false)}
                isDanger
            />

            <AlertDialog
                isOpen={showDeleteDialog}
                title="EXPUNGE SLIDE?"
                message="THIS ENTITY WILL BE PERMANENTLY REMOVED FROM THE ARCHIVE."
                confirmLabel="EXPUNGE"
                onConfirm={confirmDelete}
                onCancel={() => setShowDeleteDialog(false)}
                isDanger
            />

            <AlertDialog
                isOpen={showWipeDialog}
                title="WIPE CONTENT?"
                message="CANNOT EXPUNGE LAST SLIDE. WIPE ALL DATA INSTEAD?"
                confirmLabel="WIPE DATA"
                onConfirm={confirmWipe}
                onCancel={() => setShowWipeDialog(false)}
                isDanger
            />
        </div>
    );
};

export default App;
