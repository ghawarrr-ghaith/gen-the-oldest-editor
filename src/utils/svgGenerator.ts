import { Frame } from '../types';

export const generateSVG = (frame: Frame, width: number, height: number): string => {
    // 1. Background
    let svgContent = `<rect width="100%" height="100%" fill="${frame.backgroundColor}" />`;

    // Define Filters & Gradients
    const defs = `
      <defs>
        <filter id="blur-hiss" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
        </filter>
        <linearGradient id="grad-overlay" x1="0%" y1="100%" x2="0%" y2="0%">
             <stop offset="0%" style="stop-color:rgb(0,0,0);stop-opacity:0.5" />
             <stop offset="100%" style="stop-color:rgb(0,0,0);stop-opacity:0" />
        </linearGradient>
        <filter id="f-grayscale"><feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"/></filter>
        <filter id="f-sepia"><feColorMatrix type="matrix" values="0.39 0.76 0.18 0 0 0.34 0.68 0.16 0 0 0.27 0.53 0.13 0 0 0 0 0 1 0"/></filter>
        <filter id="f-invert"><feComponentTransfer><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer></filter>
        <filter id="f-cyber"><feColorMatrix type="hueRotate" values="180"/><feColorMatrix type="saturate" values="2"/><feComponentTransfer><feFuncR type="linear" slope="1.2" intercept="-0.1"/><feFuncG type="linear" slope="1.2" intercept="-0.1"/><feFuncB type="linear" slope="1.2" intercept="-0.1"/></feComponentTransfer></filter>
        <filter id="f-noir"><feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="1.5" intercept="-0.25"/><feFuncG type="linear" slope="1.5" intercept="-0.25"/><feFuncB type="linear" slope="1.5" intercept="-0.25"/></feComponentTransfer></filter>
        <filter id="f-vintage"><feColorMatrix type="matrix" values="0.39 0.76 0.18 0 0 0.34 0.68 0.16 0 0 0.27 0.53 0.13 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="0.8"/><feFuncG type="linear" slope="0.8"/><feFuncB type="linear" slope="0.8"/></feComponentTransfer></filter>
        <filter id="f-matrix"><feColorMatrix type="matrix" values="0.39 0.76 0.18 0 0 0.34 0.68 0.16 0 0 0.27 0.53 0.13 0 0 0 0 0 1 0"/><feColorMatrix type="hueRotate" values="50"/><feColorMatrix type="saturate" values="3"/></filter>
      </defs>
    `;

    // SCALE CALCULATION
    const previewWidth = 500;
    const scale = width / previewWidth;

    // 2. OVERLAYS GENERATION
    if (frame.overlayType === 'fbc') {
        const offset = 16 * scale; 
        const cornerSize = 16 * scale; 
        const strokeWidth = 2 * scale;
        const decorationColor = '#E32E2B'; 
        const headerY = 24 * scale; 
        
        svgContent += `<path d="M ${offset + cornerSize} ${offset} L ${offset} ${offset} L ${offset} ${offset + cornerSize}" fill="none" stroke="${decorationColor}" stroke-width="${strokeWidth}" opacity="0.5" />`;
        svgContent += `<path d="M ${width - offset - cornerSize} ${offset} L ${width - offset} ${offset} L ${width - offset} ${offset + cornerSize}" fill="none" stroke="${decorationColor}" stroke-width="${strokeWidth}" opacity="0.5" />`;
        svgContent += `<path d="M ${offset + cornerSize} ${height - offset} L ${offset} ${height - offset} L ${offset} ${height - offset - cornerSize}" fill="none" stroke="${decorationColor}" stroke-width="${strokeWidth}" opacity="0.5" />`;
        svgContent += `<path d="M ${width - offset - cornerSize} ${height - offset} L ${width - offset} ${height - offset} L ${width - offset} ${height - offset - cornerSize}" fill="none" stroke="${decorationColor}" stroke-width="${strokeWidth}" opacity="0.5" />`;

        const headerFontSize = 10 * scale;
        svgContent += `
            <text x="50%" y="${headerY}" fill="#6b7280" font-family="JetBrains Mono, monospace" font-size="${headerFontSize}" font-weight="bold" text-anchor="middle" dominant-baseline="hanging" letter-spacing="${0.3 * scale}em" opacity="1">FEDERAL BUREAU OF CONTROL</text>
        `;
    } else if (frame.overlayType === 'rec') {
        const p = 24 * scale; // padding
        // Red Dot + REC
        svgContent += `<circle cx="${p}" cy="${p}" r="${6 * scale}" fill="#E32E2B" />`;
        svgContent += `<text x="${p + (12 * scale)}" y="${p}" fill="white" font-family="JetBrains Mono, monospace" font-size="${12 * scale}" dominant-baseline="central" letter-spacing="0.1em">REC</text>`;
        // Battery
        svgContent += `<text x="${width - p}" y="${p}" fill="white" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="${12 * scale}" dominant-baseline="central" letter-spacing="0.1em">[BAT: ||||]</text>`;
        // Bottom Info
        svgContent += `<text x="${p}" y="${height - p}" fill="white" font-family="JetBrains Mono, monospace" font-size="${12 * scale}" dominant-baseline="baseline" letter-spacing="0.1em" opacity="0.7">ISO 800</text>`;
        svgContent += `<text x="${width - p}" y="${height - p}" fill="white" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="${14 * scale}" dominant-baseline="baseline" letter-spacing="0.1em">00:14:29:12</text>`;
        
        // Center Focus
        const cx = width / 2;
        const cy = height / 2;
        const cs = 30 * scale; // corner size
        const sl = 8 * scale; // bracket length
        svgContent += `<path d="M ${cx - cs} ${cy - cs + sl} L ${cx - cs} ${cy - cs} L ${cx - cs + sl} ${cy - cs}" fill="none" stroke="white" stroke-width="${2 * scale}" opacity="0.5" />`;
        svgContent += `<path d="M ${cx + cs - sl} ${cy - cs} L ${cx + cs} ${cy - cs} L ${cx + cs} ${cy - cs + sl}" fill="none" stroke="white" stroke-width="${2 * scale}" opacity="0.5" />`;
        svgContent += `<path d="M ${cx - cs} ${cy + cs - sl} L ${cx - cs} ${cy + cs} L ${cx - cs + sl} ${cy + cs}" fill="none" stroke="white" stroke-width="${2 * scale}" opacity="0.5" />`;
        svgContent += `<path d="M ${cx + cs} ${cy + cs - sl} L ${cx + cs} ${cy + cs} L ${cx + cs - sl} ${cy + cs}" fill="none" stroke="white" stroke-width="${2 * scale}" opacity="0.5" />`;

    } else if (frame.overlayType === 'terminal') {
        const p = 16 * scale;
        // Top Bar
        svgContent += `<rect x="0" y="0" width="${width}" height="${4 * scale}" fill="#00ff00" opacity="0.2" />`;
        svgContent += `<text x="${p}" y="${p * 2}" fill="#00ff00" font-family="JetBrains Mono, monospace" font-size="${10 * scale}" opacity="0.8">// ROOT_ACCESS_GRANTED</text>`;
        svgContent += `<text x="${width - p}" y="${p * 2}" fill="#00ff00" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="${10 * scale}" opacity="0.8">V.1.0.4</text>`;
        // Bottom Prompt
        svgContent += `<text x="${p}" y="${height - p}" fill="#00ff00" font-family="JetBrains Mono, monospace" font-size="${12 * scale}">>_</text>`;
    } else if (frame.overlayType === 'scope') {
        const cx = width / 2;
        const cy = height / 2;
        const color = 'rgba(255, 255, 255, 0.8)';
        
        svgContent += `<line x1="0" y1="${cy}" x2="${width}" y2="${cy}" stroke="${color}" stroke-width="${1 * scale}" opacity="0.3" />`;
        svgContent += `<line x1="${cx}" y1="0" x2="${cx}" y2="${height}" stroke="${color}" stroke-width="${1 * scale}" opacity="0.3" />`;
        svgContent += `<circle cx="${cx}" cy="${cy}" r="${100 * scale}" fill="none" stroke="${color}" stroke-width="${1 * scale}" opacity="0.3" />`;
        svgContent += `<circle cx="${cx}" cy="${cy}" r="${2 * scale}" fill="#E32E2B" />`;
        svgContent += `<text x="${width - (16 * scale)}" y="${height - (16 * scale)}" fill="white" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="${10 * scale}" letter-spacing="0.1em">RNG: 1450m</text>`;
    } else if (frame.overlayType === 'umbrella') {
        // Red bars
        svgContent += `<rect x="0" y="0" width="${width}" height="${32 * scale}" fill="#dc2626" fill-opacity="0.2" />`;
        svgContent += `<line x1="0" y1="${32*scale}" x2="${width}" y2="${32*scale}" stroke="#ef4444" stroke-width="1" stroke-opacity="0.5" />`;
        svgContent += `<rect x="0" y="${height - 32*scale}" width="${width}" height="${32 * scale}" fill="#dc2626" fill-opacity="0.2" />`;
        svgContent += `<line x1="0" y1="${height - 32*scale}" x2="${width}" y2="${height - 32*scale}" stroke="#ef4444" stroke-width="1" stroke-opacity="0.5" />`;
        
        // Text
        svgContent += `<text x="${16*scale}" y="${20*scale}" fill="#fee2e2" font-family="Oswald, sans-serif" font-size="${10*scale}" letter-spacing="0.1em">UMBRELLA CORP</text>`;
        svgContent += `<text x="${width/2}" y="${height - 12*scale}" fill="#fee2e2" font-family="JetBrains Mono, monospace" font-size="${8*scale}" text-anchor="middle" letter-spacing="0.2em">RESTRICTED ACCESS</text>`;

        // Corners
        const c = 32 * scale; // corner pos
        const s = 32 * scale; // size
        const color = "#ef4444";
        // Top Left
        svgContent += `<polyline points="${c},${c+s} ${c},${c} ${c+s},${c}" fill="none" stroke="${color}" stroke-width="2" transform="rotate(-45 ${c} ${c})"/>`;
        // Top Right
        svgContent += `<polyline points="${width-c-s},${c} ${width-c},${c} ${width-c},${c+s}" fill="none" stroke="${color}" stroke-width="2" transform="rotate(45 ${width-c} ${c})"/>`;
        // Bottom Left
        svgContent += `<polyline points="${c},${height-c-s} ${c},${height-c} ${c+s},${height-c}" fill="none" stroke="${color}" stroke-width="2" transform="rotate(45 ${c} ${height-c})"/>`;
        // Bottom Right
        svgContent += `<polyline points="${width-c-s},${height-c} ${width-c},${height-c} ${width-c},${height-c-s}" fill="none" stroke="${color}" stroke-width="2" transform="rotate(-45 ${width-c} ${height-c})"/>`;

    } else if (frame.overlayType === 'manuscript') {
        const border = 16 * scale;
        svgContent += `<rect x="${border}" y="${border}" width="${width - border*2}" height="${height - border*2}" fill="none" stroke="#111" stroke-width="${16*scale}" />`;
        svgContent += `<rect x="${border}" y="${border}" width="${width - border*2}" height="${height - border*2}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1" />`;
        svgContent += `<text x="${width/2}" y="${border + 30*scale}" fill="rgba(255,255,255,0.5)" font-family="JetBrains Mono, monospace" font-size="${10*scale}" text-anchor="middle" letter-spacing="0.1em">RETURN</text>`;
        svgContent += `<text x="${width/2}" y="${height - border - 20*scale}" fill="rgba(255,255,255,0.5)" font-family="JetBrains Mono, monospace" font-size="${10*scale}" text-anchor="middle" letter-spacing="0.1em">PAGE 1/1</text>`;
    } else if (frame.overlayType === 'cyber') {
         // Yellow rect
         svgContent += `<rect x="${16*scale}" y="${16*scale}" width="${128*scale}" height="${32*scale}" fill="#FCEE0A" transform="skewX(-12)" />`;
         svgContent += `<text x="${60*scale}" y="${38*scale}" fill="black" font-family="Oswald, sans-serif" font-weight="bold" font-size="${12*scale}" transform="skewX(-12)">NETWATCH</text>`;
         
         // Blue warning
         svgContent += `<rect x="${width - 160*scale}" y="${height - 48*scale}" width="${140*scale}" height="${24*scale}" fill="rgba(0,0,0,0.5)" stroke="#00F0FF" />`;
         svgContent += `<text x="${width - 90*scale}" y="${height - 32*scale}" fill="#00F0FF" font-family="JetBrains Mono, monospace" font-size="${10*scale}" text-anchor="middle" letter-spacing="0.1em">CONNECTION UNSTABLE</text>`;
         
         // Corners
         svgContent += `<polyline points="${width},0 ${width-96*scale},0 ${width},${96*scale}" fill="#FCEE0A" opacity="0.8" />`;
         svgContent += `<polyline points="0,${height} 0,${height-96*scale} ${96*scale},${height}" fill="#00F0FF" opacity="0.8" />`;

    } else if (frame.overlayType === 'chemical') {
        const s = 48 * scale; // box size
        const m = 16 * scale; // margin
        
        // Br
        svgContent += `<rect x="${m}" y="${m}" width="${s}" height="${s}" fill="rgba(26,71,42,0.2)" stroke="#1a472a" stroke-width="2" />`;
        svgContent += `<text x="${m + s/2}" y="${m + s/2}" fill="white" font-family="Oswald, sans-serif" font-weight="bold" font-size="${18*scale}" text-anchor="middle" dominant-baseline="central">Br</text>`;
        
        // Ba
        svgContent += `<rect x="${m + s + 8*scale}" y="${m}" width="${s}" height="${s}" fill="rgba(26,71,42,0.2)" stroke="#1a472a" stroke-width="2" />`;
        svgContent += `<text x="${m + s + 8*scale + s/2}" y="${m + s/2}" fill="white" font-family="Oswald, sans-serif" font-weight="bold" font-size="${18*scale}" text-anchor="middle" dominant-baseline="central">Ba</text>`;
        
        // Purity
        svgContent += `<text x="${width - m}" y="${height - m}" fill="#1a472a" font-family="Inter, sans-serif" font-weight="bold" font-size="${24*scale}" text-anchor="end" opacity="0.5" letter-spacing="-0.05em">99.1%</text>`;

    } else if (frame.overlayType === 'tactical') {
         svgContent += `<line x1="0" y1="${height/2}" x2="${16*scale}" y2="${height/2}" stroke="#ff4655" stroke-width="${16*scale}" />`;
         svgContent += `<line x1="${width}" y1="${height/2}" x2="${width - 16*scale}" y2="${height/2}" stroke="#ff4655" stroke-width="${16*scale}" />`;
         
         svgContent += `<line x1="0" y1="0" x2="0" y2="${height}" stroke="rgba(255, 70, 85, 0.3)" stroke-width="8" />`;
         svgContent += `<line x1="${width}" y1="0" x2="${width}" y2="${height}" stroke="rgba(255, 70, 85, 0.3)" stroke-width="8" />`;

         svgContent += `<text x="${32*scale}" y="${40*scale}" fill="rgba(255,255,255,0.8)" font-family="Oswald, sans-serif" font-size="${20*scale}" letter-spacing="-0.05em">MATCH FOUND</text>`;
         svgContent += `<text x="${32*scale}" y="${height - 32*scale}" fill="#ff4655" font-family="Oswald, sans-serif" font-weight="bold" font-size="${32*scale}" opacity="0.2">DEFY LIMITS</text>`;

    } else if (frame.overlayType === 'rpg') {
         const m = 16 * scale;
         svgContent += `<rect x="${m}" y="${m}" width="${width - m*2}" height="${height - m*2}" fill="rgba(30,58,138,0.1)" stroke="#1E3A8A" stroke-width="2" />`;
         
         // Top Label
         const labelW = 120 * scale;
         svgContent += `<rect x="${width/2 - labelW/2}" y="${m - 12*scale}" width="${labelW}" height="${24*scale}" fill="black" stroke="#1E3A8A" />`;
         svgContent += `<text x="${width/2}" y="${m + 4*scale}" fill="#60A5FA" font-family="Inter, sans-serif" font-weight="bold" font-size="${12*scale}" text-anchor="middle">SYSTEM ALERT</text>`;
         
         svgContent += `<text x="${m + 12*scale}" y="${height - m - 12*scale}" fill="rgba(255,255,255,0.7)" font-family="JetBrains Mono, monospace" font-size="${12*scale}">[!] PLAYER DETECTED</text>`;
    } else if (frame.overlayType === 'mythic') {
         // Gradients emulated with rects + opacity (basic SVG support)
         svgContent += `<rect x="0" y="0" width="${width}" height="${4*scale}" fill="#D4AF37" opacity="0.5" />`;
         svgContent += `<rect x="0" y="${height - 4*scale}" width="${width}" height="${4*scale}" fill="#D4AF37" opacity="0.5" />`;
         
         const c = 24 * scale; // corner inset
         const s = 32 * scale; // size
         const color = "#D4AF37";
         // TL
         svgContent += `<polyline points="${c},${c+s} ${c},${c} ${c+s},${c}" fill="none" stroke="${color}" stroke-width="2" />`;
         // TR
         svgContent += `<polyline points="${width-c-s},${c} ${width-c},${c} ${width-c},${c+s}" fill="none" stroke="${color}" stroke-width="2" />`;
         // BL
         svgContent += `<polyline points="${c},${height-c-s} ${c},${height-c} ${c+s},${height-c}" fill="none" stroke="${color}" stroke-width="2" />`;
         // BR
         svgContent += `<polyline points="${width-c-s},${height-c} ${width-c},${height-c} ${width-c},${height-c-s}" fill="none" stroke="${color}" stroke-width="2" />`;
         
         svgContent += `<text x="${width/2}" y="${height - 32*scale}" fill="#D4AF37" font-family="Oswald, sans-serif" font-size="${12*scale}" text-anchor="middle" letter-spacing="0.3em">OLYMPUS</text>`;
    } else if (frame.overlayType === 'radio') {
         // Bottom bar background
         svgContent += `<rect x="0" y="${height - 96*scale}" width="${width}" height="${96*scale}" fill="url(#grad-overlay)" opacity="0.2" />`;
         
         // Frequency Line
         svgContent += `<line x1="0" y1="${height - 96*scale}" x2="${width}" y2="${height - 96*scale}" stroke="rgba(34,197,94,0.3)" stroke-width="1" />`;
         
         // Bars
         const bars = [10, 40, 20, 60, 30, 80, 40, 20];
         let bx = 32 * scale;
         bars.forEach(h => {
             const barH = (h / 100) * 32 * scale;
             svgContent += `<rect x="${bx}" y="${height - 40*scale - barH}" width="${8*scale}" height="${barH}" fill="rgba(34,197,94,0.5)" />`;
             bx += 12 * scale;
         });
         
         svgContent += `<text x="${width - 32*scale}" y="${height - 40*scale}" fill="#22c55e" font-family="JetBrains Mono, monospace" font-size="${12*scale}" text-anchor="end">FREQ: 104.5</text>`;
    }

    // 3. Sort layers
    const sortedLayers = [...frame.layers].sort((a, b) => a.zIndex - b.zIndex);

    // 4. Iterate Layers
    sortedLayers.forEach(layer => {
        const cx = (layer.x / 100) * width;
        const cy = (layer.y / 100) * height;
        const rotation = layer.rotation || 0;
        const transform = rotation !== 0 ? `transform="rotate(${rotation}, ${cx}, ${cy})"` : '';
        const opacity = layer.opacity ?? 1;

        if (layer.type === 'text' && layer.content) {
            const fontFamily = layer.fontFamily === 'bureau' ? 'Oswald, sans-serif' :
                               layer.fontFamily === 'data' ? 'JetBrains Mono, monospace' :
                               'Inter, sans-serif';
            const fontWeight = layer.fontWeight === 'bold' ? '700' : '400';
            const fontSize = layer.fontSize || 24;
            const letterSpacing = layer.fontFamily === 'bureau' ? '-0.05em' : '0.1em';
            
            // Hiss Effect
            const finalColor = layer.isHiss ? '#E32E2B' : layer.color;
            const filter = layer.isHiss ? 'filter="url(#blur-hiss)"' : '';

            // Redacted Background (Estimated width for visual block)
            if (layer.isRedacted) {
                 const charWidthAvg = fontSize * 0.6; // Rough estimate for sans-serif
                 const estimatedW = layer.content.length * charWidthAvg;
                 const estimatedH = fontSize * 1.1;
                 // Draw black rect behind text
                 svgContent += `<rect x="${cx - estimatedW/2}" y="${cy - estimatedH/2}" width="${estimatedW}" height="${estimatedH}" fill="black" ${transform} />`;
            }

            // Glitch Effect (Ghost text offset)
            if (layer.isGlitch) {
                svgContent += `
                <text 
                    x="${cx + (2 * scale)}" 
                    y="${cy}" 
                    fill="#00FFFF" 
                    font-family="${fontFamily}" 
                    font-size="${fontSize}" 
                    font-weight="${fontWeight}"
                    text-anchor="middle" 
                    dominant-baseline="central"
                    opacity="0.5"
                    ${transform}
                    letter-spacing="${letterSpacing}"
                    style="mix-blend-mode: screen;"
                >${layer.content}</text>
            `;
            }

            // Main Text
            const textFill = layer.isRedacted ? 'transparent' : finalColor;

            svgContent += `
                <text 
                    x="${cx}" 
                    y="${cy}" 
                    fill="${textFill}" 
                    font-family="${fontFamily}" 
                    font-size="${fontSize}" 
                    font-weight="${fontWeight}"
                    text-anchor="middle" 
                    dominant-baseline="central"
                    opacity="${opacity}"
                    ${transform}
                    ${filter}
                    letter-spacing="${letterSpacing}"
                >${layer.content // Escape XML chars
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                }</text>
            `;
            
        } 
        else if (layer.type === 'shape') {
            const w = ((layer.width || 20) / 100) * width;
            const h = ((layer.height || 20) / 100) * height;
            const x = cx - w/2;
            const y = cy - h/2;
            const color = layer.color || '#000';
            const bgColor = layer.backgroundColor || 'transparent';
            const strokeWidth = 4;

            if (layer.shapeType === 'circle') {
                 svgContent += `<ellipse cx="${cx}" cy="${cy}" rx="${w/2}" ry="${h/2}" stroke="${color}" stroke-width="${strokeWidth}" fill="${bgColor}" opacity="${opacity}" ${transform} />`;
            } else if (layer.shapeType === 'triangle') {
                 const p1 = `${cx},${y}`; // Top
                 const p2 = `${x},${y+h}`; // Bottom Left
                 const p3 = `${x+w},${y+h}`; // Bottom Right
                 svgContent += `<polygon points="${p1} ${p2} ${p3}" fill="${color}" opacity="${opacity}" ${transform} />`;
            } else if (layer.shapeType === 'line') {
                 svgContent += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${opacity}" ${transform} />`;
            } else {
                 svgContent += `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${color}" stroke-width="${strokeWidth}" fill="${bgColor}" opacity="${opacity}" ${transform} />`;
            }
        }
        else if (layer.type === 'image' && layer.content) {
            const w = ((layer.width || 20) / 100) * width;
            const h = ((layer.height || 20) / 100) * height;
            const x = cx - w/2;
            const y = cy - h/2;

            // Resolve Filter ID
            let filterAttr = '';
            if (layer.imageFilter && layer.imageFilter !== 'none') {
                filterAttr = `filter="url(#f-${layer.imageFilter})"`;
            } else if (layer.isHiss) {
                // Keep hiss logic if no explicit filter (or combine, but simplicity first)
                // Actually hiss is complex css, let's just do blur-hiss here or ignore if filter present
                if (!filterAttr) filterAttr = `filter="url(#blur-hiss)"`;
            }
            
            // preserveAspectRatio="xMidYMid slice" replicates CSS object-cover
            svgContent += `<image href="${layer.content}" x="${x}" y="${y}" width="${w}" height="${h}" opacity="${opacity}" ${transform} preserveAspectRatio="xMidYMid slice" ${filterAttr} />`;
            
            // Add gradient overlay ONLY if no heavy filter is applied, to keep clarity
            if (!layer.imageFilter || layer.imageFilter === 'none') {
                 svgContent += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grad-overlay)" pointer-events="none" ${transform} />`;
            }
        }
    });

    return `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        ${defs}
        ${svgContent}
      </svg>
    `;
};
