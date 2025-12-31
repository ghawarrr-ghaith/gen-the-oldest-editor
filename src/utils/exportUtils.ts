import html2canvas from 'html2canvas';

export const handleExport = async (): Promise<void> => {
  const element = document.getElementById('canvas-export-target');
  if (!element) return;
  
  try {
    // Small delay to ensure render cycle is complete if needed
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const canvas = await html2canvas(element, { 
      scale: 2, 
      useCORS: true, 
      backgroundColor: null,
      logging: false
    });
    
    const link = document.createElement('a');
    link.download = `FBC_ARCHIVE_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error("Export Protocol Failed:", err);
    alert("EXPORT FAILED. CHECK CONSOLE.");
  }
};

export const handleCopyToFigma = async (svgString: string): Promise<boolean> => {
  try {
    // Write text/plain to clipboard. Figma detects SVG markup in text and pastes it as layers.
    await navigator.clipboard.writeText(svgString);
    return true;
  } catch (err) {
    console.error("Figma Copy Failed:", err);
    alert("CLIPBOARD ERROR: COULD NOT GENERATE VECTORS");
    return false;
  }
};
