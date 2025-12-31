import React from 'react';
import { Layer, ImageFilter } from '../../types';

interface LayerRendererProps {
    layer: Layer;
    isSelected: boolean;
    isDragging: boolean;
    onMouseDown: (e: React.MouseEvent, layer: Layer) => void;
}

export const LayerRenderer: React.FC<LayerRendererProps> = ({
    layer, isSelected, isDragging, onMouseDown
}) => {

    const getFontFamily = (font: string | undefined) => {
        switch (font) {
            case 'bureau': return 'font-bureau tracking-tighter';
            case 'data': return 'font-data tracking-tight';
            default: return 'font-control tracking-widest';
        }
    };

    const getImageFilterClass = (filter: ImageFilter | undefined) => {
        switch (filter) {
            case 'grayscale': return 'grayscale';
            case 'sepia': return 'sepia';
            case 'invert': return 'invert';
            case 'cyber': return 'contrast-125 saturate-200 hue-rotate-180';
            case 'noir': return 'grayscale contrast-150 brightness-75';
            case 'vintage': return 'sepia-[.5] contrast-75 brightness-110';
            case 'matrix': return 'sepia-[1] hue-rotate-[50deg] saturate-[3] contrast-125';
            default: return '';
        }
    };

    const baseStyle: React.CSSProperties = {
        position: 'absolute',
        left: `${layer.x}%`,
        top: `${layer.y}%`,
        transform: `translate(-50%, -50%) rotate(${layer.rotation || 0}deg)`,
        zIndex: layer.zIndex,
        color: layer.color,
        opacity: layer.opacity ?? 1,
        cursor: isDragging ? 'grabbing' : 'grab',
        width: layer.width ? `${layer.width}%` : 'auto',
        height: layer.height ? `${layer.height}%` : 'auto',
    };

    // Selection Indicator
    const SelectionBox = () => (
        <div className="absolute -inset-2 pointer-events-none" data-html2canvas-ignore="true">
            {/* Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#E32E2B]" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#E32E2B]" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#E32E2B]" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#E32E2B]" />
            {/* Info Tag */}
            <div className="absolute -top-6 left-0 bg-[#E32E2B] text-white text-[8px] px-1 font-data whitespace-nowrap z-50">
                POS: {Math.round(layer.x)}, {Math.round(layer.y)}
            </div>
        </div>
    );

    if (layer.type === 'text') {
        return (
            <div
                style={{
                    ...baseStyle,
                    fontSize: `${layer.fontSize}px`,
                    fontWeight: layer.fontWeight === 'bold' ? 700 : 400,
                    whiteSpace: 'pre-wrap',
                    textAlign: 'center',
                }}
                className={`${getFontFamily(layer.fontFamily)} ${layer.isRedacted ? 'bg-black text-transparent select-none' : ''} ${layer.isHiss ? 'blur-[1px] text-[#E32E2B]' : ''} uppercase select-none`}
                onMouseDown={(e) => onMouseDown(e, layer)}
            >
                {isSelected && <SelectionBox />}
                {layer.content}
                {layer.isRedacted && <div className="absolute inset-0 bg-black pointer-events-none" />}
                {layer.isGlitch && (
                    <div className="absolute inset-0 text-cyan-400 opacity-50 translate-x-[2px] mix-blend-screen pointer-events-none" aria-hidden="true">
                        {layer.content}
                    </div>
                )}
            </div>
        );
    }

    if (layer.type === 'shape') {
        return (
            <div
                style={baseStyle}
                onMouseDown={(e) => onMouseDown(e, layer)}
                className="flex items-center justify-center select-none"
            >
                {isSelected && <SelectionBox />}
                {layer.shapeType === 'circle' && (
                    <div className="w-full h-full rounded-full border-[4px]" style={{ borderColor: layer.color, backgroundColor: layer.backgroundColor }}></div>
                )}
                {layer.shapeType === 'rectangle' && (
                    <div className="w-full h-full border-[4px]" style={{ borderColor: layer.color, backgroundColor: layer.backgroundColor }}></div>
                )}
                {layer.shapeType === 'line' && (
                    <div className="w-full h-[4px]" style={{ backgroundColor: layer.color }}></div>
                )}
                {layer.shapeType === 'triangle' && (
                    <div
                        style={{
                            width: 0,
                            height: 0,
                            borderLeft: '50px solid transparent',
                            borderRight: '50px solid transparent',
                            borderTop: `100px solid ${layer.color}`
                        }}
                    />
                )}
            </div>
        );
    }

    if (layer.type === 'image' && layer.content) {
        return (
            <div
                style={{ ...baseStyle, overflow: 'visible' }} // overflow visible for selection box
                onMouseDown={(e) => onMouseDown(e, layer)}
            >
                {isSelected && <SelectionBox />}
                <div className="w-full h-full overflow-hidden relative">
                    <img
                        src={layer.content}
                        alt="Layer"
                        className={`w-full h-full object-cover transition-all ${layer.isHiss ? 'contrast-150 saturate-0 sepia-[.8] hue-rotate-[-50deg]' : ''} ${getImageFilterClass(layer.imageFilter)}`}
                        draggable={false}
                        crossOrigin="anonymous"
                    />
                    {/* Overlay gradient for that moody look - removed if filter active to see filter better */}
                    {!layer.imageFilter || layer.imageFilter === 'none' ? (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                    ) : null}
                </div>
            </div>
        );
    }

    return null;
};
