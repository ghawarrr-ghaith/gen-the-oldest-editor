export type LayerType = 'text' | 'shape' | 'image' | 'overlay';
export type OverlayType = 'none' | 'fbc' | 'rec' | 'terminal' | 'scope' | 'umbrella' | 'manuscript' | 'cyber' | 'chemical' | 'tactical' | 'rpg' | 'mythic' | 'radio';
export type ImageFilter = 'none' | 'grayscale' | 'sepia' | 'invert' | 'cyber' | 'noir' | 'vintage' | 'matrix';

export interface Layer {
  id: string;
  type: LayerType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string; // Text content or image URL
  
  // Style properties
  fontSize?: number;
  fontFamily?: 'control' | 'bureau' | 'data';
  fontWeight?: 'normal' | 'bold';
  color: string;
  backgroundColor?: string;
  opacity?: number;
  rotation?: number;
  
  // Special Control-themed effects
  isRedacted?: boolean; // Adds black bars
  isHiss?: boolean; // Adds red distortion/blur
  isGlitch?: boolean; // Adds chromatic aberration effect
  imageFilter?: ImageFilter; // CSS Filters
  shapeType?: 'rectangle' | 'circle' | 'triangle' | 'line';
  zIndex: number;
}

export interface Frame {
  id: string;
  layers: Layer[];
  backgroundColor: string;
  overlayType: OverlayType; // Replaced showDecorations
}

export interface DesignState {
  frames: Frame[];
  currentFrameId: string;
  selectedLayerId: string | null;
  canvasWidth: number;
  canvasHeight: number;
  gridEnabled: boolean;
  grainEnabled: boolean;
}
