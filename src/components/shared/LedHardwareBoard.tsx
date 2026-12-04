import React, { useEffect, useMemo, useRef, useState } from 'react';

export type MatrixPatternId =
  | 'ruby-r'
  | '60-plus'
  | '5000'
  | '10000'
  | '52-muted'
  | '52-ruby'
  | 'letter-r'
  | 'letter-b'
  | 'letter-y'
  | 'service-ai'
  | 'service-arch'
  | 'service-velocity'
  | 'terminal-sdk'
  | 'info-website'
  | 'info-webapp'
  | 'info-crm'
  | 'info-ecommerce'
  | 'handshake'
  | 'heading-process'
  | 'heading-build'
  | 'heading-price'
  | 'heading-trust'
  | 'heading-faq'
  | 'heading-cta';

interface LedHardwareBoardProps {
  pattern: MatrixPatternId;
  modelCode?: string;
  caption?: string;
  tilt?: 'left' | 'right' | 'none';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  muted?: boolean;
  minimal?: boolean;
  frameless?: boolean;
  interactiveScan?: boolean;
  customPrice?: number;
  className?: string;
}

// Helper to draw crisp bitmap patterns onto a 21x15 or 19x19 LED grid
function generateBitmap(
  pattern: MatrixPatternId,
  rows: number,
  cols: number,
  displayNumber?: number,
  animFrame = 0
): number[][] {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));

  const setPixel = (r: number, c: number, val = 1) => {
    if (r >= 0 && r < rows && c >= 0 && c < cols) {
      grid[r][c] = val;
    }
  };

  const drawRect = (r0: number, c0: number, h: number, w: number, val = 1) => {
    for (let r = r0; r < r0 + h; r++) {
      for (let c = c0; c < c0 + w; c++) {
        setPixel(r, c, val);
      }
    }
  };

  // Digit glyphs (5x7 or 6x9 scaled)
  const DIGITS: Record<string, string[]> = {
    '6': [
      '011110',
      '110000',
      '110000',
      '111110',
      '110011',
      '110011',
      '110011',
      '011110',
    ],
    '0': [
      '011110',
      '110011',
      '110011',
      '110011',
      '110011',
      '110011',
      '110011',
      '011110',
    ],
    '5': [
      '111111',
      '110000',
      '110000',
      '111110',
      '000011',
      '000011',
      '110011',
      '011110',
    ],
    '2': [
      '011110',
      '110011',
      '000011',
      '000110',
      '001100',
      '011000',
      '110000',
      '111111',
    ],
    '+': [
      '00000',
      '00100',
      '00100',
      '11111',
      '00100',
      '00100',
      '00000',
      '00000',
    ],
  };

  const stampGlyph = (glyph: string[], rOffset: number, cOffset: number, val = 1) => {
    glyph.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(rOffset + r, cOffset + c, val);
      });
    });
  };

  if (pattern === 'ruby-r') {
    // 19x19 Exact Geometric Match to rubysoft.png 'R' + Interlocking Diamond
    const heroR = [
      '0000000000000000000',
      '0222222222000000000',
      '0222222222220000000',
      '0220000000222000000',
      '0220000000022200000',
      '0220022222002200000',
      '0220220000002200000',
      '0222200000002200000',
      '0222000000022200000',
      '0220220000222000000',
      '0220022002220000000',
      '0220002222222000000',
      '0220000220022200000',
      '0220000000002220000',
      '0220000000000222000',
      '0220000000000022200',
      '0220000000000002220',
      '0220000000000000222',
      '0000000000000000000',
    ];
    heroR.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(r, c, 1);
        if (ch === '2') setPixel(r, c, 2);
      });
    });
  } else if (pattern === '60-plus') {
    stampGlyph(DIGITS['6'], 3, 2, 2);
    stampGlyph(DIGITS['0'], 3, 9, 2);
    stampGlyph(DIGITS['+'], 3, 16, 1);
  } else if (pattern === '5000' || pattern === '10000') {
    const COMPACT_DIGITS: Record<string, string[]> = {
      '₹': ['11111', '00100', '11111', '00010', '01100', '00100', '00010'],
      '0': ['0110', '1001', '1001', '1001', '1001', '1001', '0110'],
      '1': ['010', '110', '010', '010', '010', '010', '111'],
      '2': ['1110', '0001', '0001', '0110', '1000', '1000', '1111'],
      '3': ['1110', '0001', '0001', '0110', '0001', '0001', '1110'],
      '4': ['1001', '1001', '1001', '1111', '0001', '0001', '0001'],
      '5': ['1111', '1000', '1000', '1110', '0001', '0001', '1110'],
      '6': ['0111', '1000', '1000', '1110', '1001', '1001', '0110'],
      '7': ['1111', '0001', '0010', '0010', '0100', '0100', '0100'],
      '8': ['0110', '1001', '1001', '0110', '1001', '1001', '0110'],
      '9': ['0110', '1001', '1001', '0111', '0001', '0001', '1110'],
      ',': ['0', '0', '0', '0', '0', '1', '1', '1'],
    };

    const val = displayNumber ?? (pattern === '10000' ? 10000 : 5000);
    const formatted =
      (pattern === '10000' ? '₹' : '') + val.toLocaleString('en-IN');
    let totalWidth = 0;
    for (let i = 0; i < formatted.length; i++) {
      const g = COMPACT_DIGITS[formatted[i]];
      if (g) totalWidth += g[0].length + (i < formatted.length - 1 ? 1 : 0);
    }

    let cCursor = Math.max(1, Math.floor((cols - totalWidth) / 2));
    for (let i = 0; i < formatted.length; i++) {
      const g = COMPACT_DIGITS[formatted[i]];
      if (g) {
        stampGlyph(g, 4, cCursor, 4);
        cCursor += g[0].length + 1;
      }
    }
  } else if (pattern === '52-muted') {
    stampGlyph(DIGITS['5'], 3, 4, 3); // 3 = muted slate LED
    stampGlyph(DIGITS['2'], 3, 12, 3);
  } else if (pattern === '52-ruby') {
    stampGlyph(DIGITS['5'], 3, 4, 2);
    stampGlyph(DIGITS['2'], 3, 12, 2);
  } else if (pattern === 'letter-r') {
    const R = [
      '11111110',
      '11000011',
      '11000011',
      '11000011',
      '11111110',
      '11001100',
      '11000110',
      '11000011',
      '11000011',
    ];
    stampGlyph(R, 3, 7, 2);
    drawRect(2, 18, 2, 2, 1);
  } else if (pattern === 'letter-b') {
    const B = [
      '11111110',
      '11000011',
      '11000011',
      '11000011',
      '11111110',
      '11000011',
      '11000011',
      '11000011',
      '11111110',
    ];
    stampGlyph(B, 3, 7, 2);
    drawRect(2, 18, 2, 2, 1);
  } else if (pattern === 'letter-y') {
    const Y = [
      '11000011',
      '11000011',
      '01100110',
      '00111100',
      '00011000',
      '00011000',
      '00011000',
      '00011000',
      '00011000',
    ];
    stampGlyph(Y, 3, 7, 2);
    drawRect(2, 18, 2, 2, 1);
  } else if (pattern === 'service-ai') {
    // Neural AI Core & Faceted Gem Matrix
    const aiIcon = [
      '00000111111100000',
      '00011100100111000',
      '00110001110001100',
      '01100111011100110',
      '01101100100110110',
      '11001001110010011',
      '01101100100110110',
      '01100111011100110',
      '00110001110001100',
      '00011100100111000',
      '00000111111100000',
    ];
    stampGlyph(aiIcon, 2, 3, 2);
    setPixel(7, 11, 1);
    setPixel(2, 2, 1);
    setPixel(2, 20, 1);
    setPixel(12, 2, 1);
    setPixel(12, 20, 1);
  } else if (pattern === 'service-arch') {
    // Layered Distributed Systems Stack
    const archIcon = [
      '00000001110000000',
      '00000111011100000',
      '00011100000111000',
      '01110001110001110',
      '00011100000111000',
      '01110111011101110',
      '00011100100111000',
      '01110111011101110',
      '00011100000111000',
      '00000111011100000',
      '00000001110000000',
    ];
    stampGlyph(archIcon, 2, 3, 2);
  } else if (pattern === 'service-velocity') {
    // High-Velocity Rocket / Precision Cursor Vector
    const rocketIcon = [
      '00000000001111100',
      '00000000111001100',
      '00000011100111100',
      '00001110011001100',
      '00111111100011000',
      '00001111110110000',
      '00011011111000000',
      '00110011011110000',
      '01100000000110000',
      '11000110000000000',
      '10001100000000000',
    ];
    stampGlyph(rocketIcon, 2, 3, 2);
  } else if (pattern === 'terminal-sdk') {
    // Terminal Prompt `>_` + Ruby Matrix Block
    const term = [
      '11000000000000000',
      '01110000000000000',
      '00011100000000000',
      '00000111000000000',
      '00011100000000000',
      '01110000000000000',
      '11000000011111111',
      '00000000011111111',
    ];
    stampGlyph(term, 4, 3, 2);
    // Blinking terminal cursor block
    if (animFrame % 2 === 0) {
      drawRect(10, 12, 2, 7, 1);
    }
  } else if (pattern === 'info-website') {
    // Browser / Globe Wireframe Infographic with animated content blocks & loading bar
    const browser = [
      '11111111111111111',
      '12020200000000001',
      '11111111111111111',
      '10000000000000001',
      '10222222002222201',
      '10222222002222201',
      '10000000002222201',
      '10111111000000001',
      '10111100002222201',
      '11111111111111111',
    ];
    browser.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(2 + r, 3 + c, 1);
        if (ch === '2') setPixel(2 + r, 3 + c, 2);
      });
    });
    const barStep = (animFrame % 8) + 1;
    for (let i = 0; i < barStep; i++) {
      setPixel(9, 5 + i, 2);
    }
    if (animFrame % 2 === 0) {
      setPixel(7, 6, 4);
      setPixel(7, 7, 4);
    }
  } else if (pattern === 'info-webapp') {
    // Interactive Nodes / App Portal Infographic with traveling data packet
    const webapp = [
      '00022200000222000',
      '00222220002222200',
      '00022200000222000',
      '00001000000010000',
      '00001111111110000',
      '00000000100000000',
      '00000022222000000',
      '00000222222200000',
      '00000222222200000',
      '00000022222000000',
    ];
    stampGlyph(webapp, 2, 3, 2);
    const packetCol = 7 + (animFrame % 9);
    setPixel(6, packetCol, 2);
    if (animFrame % 2 === 0) {
      setPixel(7, 11, 2);
    }
  } else if (pattern === 'info-crm') {
    // Rising Analytics & Dashboard Bars Infographic
    const crm = [
      '00000000000000222',
      '00000000000000222',
      '00000000002220222',
      '00000000002220222',
      '00000022202220222',
      '00000022202220222',
      '00222022202220222',
      '00222022202220222',
      '11111111111111111',
    ];
    stampGlyph(crm, 3, 3, 2);
    const activeBar = animFrame % 4;
    const barCols = [5, 9, 13, 17];
    const barTops = [9, 7, 5, 3];
    setPixel(barTops[activeBar] - 1, barCols[activeBar] + 1, 1);
  } else if (pattern === 'info-ecommerce') {
    // Shopping Cart / Storefront Infographic with rolling wheel & item pulse
    const cart = [
      '11100000000000000',
      '00110000000000000',
      '00011222222222220',
      '00001222222222220',
      '00001220220220220',
      '00001222222222200',
      '00001111111111000',
      '00000022000220000',
      '00000022000220000',
    ];
    stampGlyph(cart, 3, 3, 2);
    if (animFrame % 2 === 0) {
      setPixel(4, 11, 1);
      setPixel(4, 13, 1);
    }
  } else if (pattern === 'handshake') {
    // Crisp, unmistakable Handshake LED Pixel-Art
    const handshake = [
      '0000000000000000000',
      '0110000000000000110',
      '1111000000000001111',
      '1111100222220011111',
      '0111122222222211110',
      '0011222211122221100',
      '0000222122212220000',
      '0000022222222200000',
      '0000002220222000000',
      '0000000200020000000',
      '0000000000000000000',
    ];
    handshake.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(2 + r, 2 + c, 1);
        if (ch === '2') setPixel(2 + r, 2 + c, 2);
      });
    });
  } else if (pattern === 'heading-process') {
    // 3-step ascending signal bars + play arrow
    const icon = [
      '000000000000000',
      '000000000022000',
      '000000000022200',
      '000000000022220',
      '000001110022222',
      '000001110022220',
      '011101110022200',
      '011101110022000',
      '011101110000000',
      '011101110000000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(2 + r, 4 + c, 1);
        if (ch === '2') setPixel(2 + r, 4 + c, 2);
      });
    });
  } else if (pattern === 'heading-build') {
    // Code brackets </>
    const icon = [
      '000000002200000',
      '000110002200110',
      '001100022000011',
      '011000022000001',
      '110000220000001',
      '011000220000011',
      '001100220000110',
      '000110000011000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(3 + r, 4 + c, 1);
        if (ch === '2') setPixel(3 + r, 4 + c, 2);
      });
    });
  } else if (pattern === 'heading-price') {
    // Tilted Price Tag with top-right loop and $ inside
    const icon = [
      '00000000002222000',
      '00000000022002200',
      '00000011112000220',
      '00000110002200220',
      '00001100001122200',
      '00011002220110000',
      '00110022022011000',
      '01100002200001100',
      '01100022022001100',
      '00110002220011000',
      '00011000000110000',
      '00001100001100000',
      '00000110011000000',
      '00000011110000000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '1') setPixel(r, 3 + c, 1);
        if (ch === '2') setPixel(r, 3 + c, 2);
      });
    });
  } else if (pattern === 'heading-trust') {
    // Crisp Checkmark
    const icon = [
      '000000000000022',
      '000000000000222',
      '000000000002220',
      '000000000022200',
      '022000000222000',
      '022200002220000',
      '002220022200000',
      '000222222000000',
      '000022220000000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '2') setPixel(3 + r, 4 + c, 2);
      });
    });
  } else if (pattern === 'heading-faq') {
    // Question Mark ?
    const icon = [
      '000222222000',
      '002222222200',
      '022000002220',
      '000000022200',
      '000002220000',
      '000022200000',
      '000022200000',
      '000000000000',
      '000022200000',
      '000022200000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '2') setPixel(2 + r, 5 + c, 2);
      });
    });
  } else if (pattern === 'heading-cta') {
    // Diagonal Launch Arrow ↗
    const icon = [
      '000002222222',
      '000000002222',
      '000000022222',
      '000000222022',
      '000002220022',
      '000022200022',
      '000222000000',
      '002220000000',
      '022200000000',
    ];
    icon.forEach((line, r) => {
      line.split('').forEach((ch, c) => {
        if (ch === '2') setPixel(3 + r, 5 + c, 2);
      });
    });
  }

  return grid;
}

export const LedHardwareBoard: React.FC<LedHardwareBoardProps> = ({
  pattern,
  modelCode = 'RBY-LM 48×48',
  caption,
  tilt = 'none',
  size = 'md',
  muted = false,
  minimal = false,
  frameless = false,
  customPrice,
  className = '',
}) => {
  const [pulseSeed, setPulseSeed] = useState(0);
  const framelessRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frameless || !framelessRef.current) return;
    const el = framelessRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPulseSeed((s) => s + 1);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [frameless]);
  const [animatedPrice, setAnimatedPrice] = useState(5000);
  const [animFrame, setAnimFrame] = useState(0);

  useEffect(() => {
    if (!pattern.startsWith('info-') && pattern !== 'terminal-sdk') return;
    const id = setInterval(() => {
      setAnimFrame((f) => (f + 1) % 24);
    }, 420);
    return () => clearInterval(id);
  }, [pattern]);

  useEffect(() => {
    if (pattern !== '5000') return;
    let rafId: number;
    const duration = 2000;
    const startVal = 5000;
    const endVal = 9999;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth countdown curve
      const eased = 1 - Math.pow(1 - t, 2.2);
      const current = Math.round(startVal - (startVal - endVal) * eased);
      setAnimatedPrice(t >= 1 ? endVal : current);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    setAnimatedPrice(startVal);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [pattern, pulseSeed]);

  const isHero = size === 'hero';
  const isSmall = size === 'sm';
  const rows = isHero ? 19 : 15;
  const cols = isHero
    ? 19
    : pattern === '10000'
    ? 33
    : pattern === '5000'
    ? 29
    : 23;

  const grid = useMemo(
    () =>
      generateBitmap(
        pattern,
        rows,
        cols,
        customPrice ?? (pattern === '5000' ? animatedPrice : undefined),
        animFrame
      ),
    [pattern, rows, cols, customPrice, animatedPrice, animFrame]
  );

  const tiltTransform =
    tilt === 'left'
      ? 'perspective(1100px) rotateY(10deg) rotateX(4deg) rotateZ(-1.5deg)'
      : tilt === 'right'
      ? 'perspective(1100px) rotateY(-10deg) rotateX(4deg) rotateZ(1.5deg)'
      : 'none';

  // Hero logo mark (or frameless icon) is pure dot-matrix on light background without a card
  if (isHero || frameless) {
    const svgWidth = isHero ? 204 : isSmall ? 220 : 260;
    const svgHeight = isHero ? 204 : isSmall ? 146 : 172;
    return (
      <div
        ref={frameless ? framelessRef : undefined}
        className={`relative inline-flex items-center justify-center select-none group cursor-pointer ${className}`}
        onClick={() => setPulseSeed((s) => s + 1)}
        title="Click to pulse RubySoft LED Matrix"
      >
        {/* Ambient ruby halo behind hero matrix */}
        <div
          className={`absolute rounded-full bg-[#DB0F27]/12 blur-3xl opacity-85 group-hover:opacity-100 transition-opacity duration-500 ${
            isHero ? '-inset-8' : '-inset-4'
          }`}
        />
        <svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${cols * 10} ${rows * 10}`}
          className="relative z-10 overflow-visible"
        >
          {grid.map((row, r) =>
            row.map((val, c) => {
              const cx = c * 10 + 5;
              const cy = r * 10 + 5;
              const delay = ((r + c) * 22 + ((r * 7) % 80)) / 1000;
              const isRuby = val === 2;
              const isCharcoal = val === 1;

              return (
                <circle
                  key={`${pulseSeed}-${r}-${c}`}
                  cx={cx}
                  cy={cy}
                  r={val > 0 ? 3.55 : 1.25}
                  className={val > 0 ? 'animate-led-pour led-dot-active' : ''}
                  style={{
                    animationDelay: val > 0 ? `${delay}s, ${1.1 + c * 0.06}s` : undefined,
                    fill: isRuby
                      ? '#DB0F27'
                      : isCharcoal
                      ? '#242124'
                      : 'rgba(36, 33, 36, 0.14)',
                    filter: isRuby
                      ? 'drop-shadow(0 0 6px rgba(219, 15, 39, 0.55))'
                      : isCharcoal
                      ? 'drop-shadow(0 1px 2px rgba(36, 33, 36, 0.22))'
                      : 'none',
                  }}
                />
              );
            })
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`hardware-bezel relative rounded-[20px] ${
        isSmall ? 'p-3 sm:p-3.5' : 'p-4 sm:p-5'
      } select-none group ${className}`}
      style={{
        transform: tiltTransform,
      }}
      onClick={() => setPulseSeed((s) => s + 1)}
    >
      {/* Top screw / subtle engineering notch */}
      {isSmall || minimal ? (
        caption ? (
          <div className="flex items-center mb-2.5 px-1">
            <span className="font-mono text-[11px] sm:text-xs text-[#242124] font-medium tracking-tight">
              {caption}
            </span>
          </div>
        ) : null
      ) : (
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#242124]/25" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#5D575D]">
              {modelCode}
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#5D575D]">
            {muted ? 'IDLE // 00Hz' : 'LIVE // 60Hz'}
          </span>
        </div>
      )}

      {/* Recessed Light Ceramic LED Matrix Screen */}
      <div
        className={`relative rounded-xl bg-[#FAF8F9] border border-[#242124]/10 ${
          isSmall ? 'p-2 sm:p-2.5' : 'p-3 sm:p-4'
        } overflow-hidden shadow-inner`}
      >
        <svg
          viewBox={`0 0 ${cols * 10} ${rows * 10}`}
          className="w-full h-auto block overflow-visible"
        >
          {grid.map((row, r) =>
            row.map((val, c) => {
              const cx = c * 10 + 5;
              const cy = r * 10 + 5;
              const diagDelay = (r + c) * 20;
              const isRuby = val === 2;
              const isAccentCharcoal = val === 1;
              const isMutedActive = val === 3;
              const isGreen = val === 4;

              let fill = 'rgba(36, 33, 36, 0.11)';
              let filter = 'none';

              if (isRuby) {
                fill = '#DB0F27';
                filter = 'drop-shadow(0 0 5px rgba(219, 15, 39, 0.55))';
              } else if (isGreen) {
                fill = '#16A34A';
                filter = 'drop-shadow(0 0 5px rgba(22, 163, 74, 0.55))';
              } else if (isAccentCharcoal) {
                fill = '#242124';
                filter = 'drop-shadow(0 1px 2px rgba(36, 33, 36, 0.25))';
              } else if (isMutedActive) {
                fill = '#9E969E';
              }

              return (
                <circle
                  key={`${pulseSeed}-${pattern}-${r}-${c}`}
                  cx={cx}
                  cy={cy}
                  r={val > 0 ? 3.1 : 1.4}
                  className={isRuby || isGreen ? 'led-dot-active' : ''}
                  style={{
                    fill,
                    filter,
                    animationDelay: `${c * 65}ms`,
                    transition: `fill 0.28s ease ${diagDelay}ms, r 0.28s ease ${diagDelay}ms`,
                  }}
                />
              );
            })
          )}
        </svg>
      </div>

      {/* Bottom Hardware Control Strip (hidden on compact small or minimal card) */}
      {!isSmall && !minimal && (
        <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-2 h-2 rounded-full ${
                muted
                  ? 'bg-[#242124]/25'
                  : 'bg-[#DB0F27] hardware-status-led'
              }`}
            />
            <span className="font-mono text-[11px] sm:text-xs text-[#242124] font-medium tracking-tight">
              {caption || modelCode}
            </span>
          </div>

          {/* 4 Physical Light Ceramic Hardware Buttons */}
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((btn) => (
              <button
                key={btn}
                type="button"
                aria-label={`Matrix preset ${btn + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPulseSeed((s) => s + 1);
                }}
                className="w-4 h-2.5 rounded-[3px] bg-[#E6E2E5] border border-[#242124]/15 hover:bg-[#DB0F27] hover:border-[#DB0F27] active:translate-y-0.5 transition-all duration-150 shadow-2xs"
              />
            ))}
          </div>
        </div>
      )}

      {/* Soft Ruby Under-Glow Reflection Beneath Bezel */}
      {!muted && (
        <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-[#DB0F27]/20 blur-xl rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </div>
  );
};
