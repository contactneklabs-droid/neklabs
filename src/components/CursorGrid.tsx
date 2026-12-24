import { useEffect, useRef } from 'react';
import './CursorGrid.css';

export interface CursorGridProps {
  cellSize?: number;
  color?: string;
  gridColor?: string;
  highlight?: 'area' | 'cell';
  gridStyle?: 'lines' | 'dots';
  radius?: number;
  holdTime?: number;
  fadeDuration?: number;
  fillOpacity?: number;
  gridOpacity?: number;
  spotlight?: number;
  lineWidth?: number;
  clickPulse?: boolean;
  pulseSpeed?: number;
  ambient?: number;
  edgeFade?: number;
  intro?: boolean;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [255, 255, 255];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function CursorGrid({
  cellSize = 60,
  color = '#FFFFFF',
  gridColor = '#FFFFFF',
  highlight = 'area',
  gridStyle = 'lines',
  radius = 140,
  holdTime = 400,
  fadeDuration = 800,
  fillOpacity = 0.04,
  gridOpacity = 0.045,
  spotlight = 0.45,
  lineWidth = 1,
  clickPulse = true,
  pulseSpeed = 600,
  ambient = 0,
  edgeFade = 0.25,
  intro = true,
  className = '',
}: CursorGridProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: none), (pointer: coarse)').matches;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });

    // Graceful fallback: retain plain black hero background if WebGL2 is unavailable
    if (!gl) return;

    const vertexSource = `#version 300 es
      in vec2 a_pos;
      out vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragmentSource = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;

      uniform vec2 u_res;
      uniform float u_cellSize;
      uniform vec3 u_color;
      uniform vec3 u_gridColor;
      uniform float u_fillOpacity;
      uniform float u_gridOpacity;
      uniform float u_spotlight;
      uniform float u_lineWidth;
      uniform float u_edgeFade;
      uniform vec2 u_mouse;
      uniform float u_mouseActive;
      uniform float u_radius;
      uniform float u_intro;
      uniform int u_gridStyle;
      uniform int u_highlight;
      uniform sampler2D u_trailTex;
      uniform vec2 u_gridDim;

      void main() {
        vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
        vec2 cell = floor(px / u_cellSize);
        vec2 local = mod(px, u_cellSize);

        // Edge fade vignette
        vec2 edgeDist = min(v_uv, 1.0 - v_uv);
        float edgeMask = 1.0;
        if (u_edgeFade > 0.0) {
          edgeMask = smoothstep(0.0, u_edgeFade, edgeDist.x) * smoothstep(0.0, u_edgeFade, edgeDist.y);
        }

        // Grid lines or dots
        float gridMask = 0.0;
        if (u_gridStyle == 0) {
          float lx = step(local.x, u_lineWidth);
          float ly = step(local.y, u_lineWidth);
          gridMask = max(lx, ly);
        } else {
          float d = length(local - vec2(u_lineWidth * 0.5));
          gridMask = 1.0 - smoothstep(u_lineWidth * 0.5, u_lineWidth * 1.2, d);
        }

        // Cell highlight from trail texture
        vec2 trailUv = (cell + 0.5) / max(u_gridDim, vec2(1.0));
        float cellEnergy = texture(u_trailTex, trailUv).r;

        // Spotlight around cursor
        float spot = 0.0;
        if (u_mouseActive > 0.001) {
          float dist = distance(px, u_mouse);
          if (u_highlight == 0) {
            spot = smoothstep(u_radius, 0.0, dist);
          } else {
            vec2 cellCenter = (cell + 0.5) * u_cellSize;
            spot = smoothstep(u_radius, 0.0, distance(cellCenter, u_mouse));
          }
        }

        float combinedGrid = u_gridOpacity + spot * u_spotlight * 0.14 + cellEnergy * 0.08;
        float fill = cellEnergy * u_fillOpacity + spot * u_fillOpacity * u_spotlight;

        vec3 col = u_gridColor * gridMask * combinedGrid + u_color * fill;
        float alpha = clamp((gridMask * combinedGrid + fill) * edgeMask * u_intro, 0.0, 1.0);

        outColor = vec4(col, alpha);
      }
    `;

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const trailTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, trailTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const [r, g, b] = hexToRgb(color);
    const [gr, gg, gb] = hexToRgb(gridColor);

    let width = 0;
    let height = 0;
    let cols = 1;
    let rows = 1;
    let trailData = new Uint8Array(1);
    let cellTimestamps = new Float32Array(1);

    const mouse = { x: -9999, y: -9999, active: 0 };
    const pulses: Array<{ x: number; y: number; start: number }> = [];
    let isInView = true;
    let rafId = 0;
    let running = false;
    const startTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      cols = Math.max(1, Math.ceil(width / cellSize));
      rows = Math.max(1, Math.ceil(height / cellSize));
      trailData = new Uint8Array(cols * rows);
      cellTimestamps = new Float32Array(cols * rows);
    };

    const scheduleFrame = () => {
      if (!running && isInView) {
        running = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      if (!isInView) {
        running = false;
        return;
      }

      let needsMore = false;

      // Intro fade-in
      const introProgress =
        intro && !prefersReduced ? Math.min(1, (now - startTime) / 700) : 1;
      if (introProgress < 1) needsMore = true;

      // Update active cells from cursor
      if (!isTouch && !prefersReduced && mouse.active > 0) {
        const cx = Math.floor(mouse.x / cellSize);
        const cy = Math.floor(mouse.y / cellSize);
        const cellRadius = Math.ceil(radius / cellSize);
        for (let dy = -cellRadius; dy <= cellRadius; dy++) {
          for (let dx = -cellRadius; dx <= cellRadius; dx++) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
            const centerPxX = (nx + 0.5) * cellSize;
            const centerPxY = (ny + 0.5) * cellSize;
            if (Math.hypot(centerPxX - mouse.x, centerPxY - mouse.y) <= radius) {
              cellTimestamps[ny * cols + nx] = now;
            }
          }
        }
      }

      // Update click pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        const age = now - pulse.start;
        const maxDist = Math.hypot(width, height);
        const currentR = (age / pulseSpeed) * 420;
        if (currentR > maxDist + cellSize * 2) {
          pulses.splice(p, 1);
          continue;
        }
        needsMore = true;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const d = Math.hypot((x + 0.5) * cellSize - pulse.x, (y + 0.5) * cellSize - pulse.y);
            if (Math.abs(d - currentR) < cellSize * 0.9) {
              cellTimestamps[y * cols + x] = now;
            }
          }
        }
      }

      // Compute trail texture values
      const totalLife = holdTime + fadeDuration;
      for (let i = 0; i < cols * rows; i++) {
        const ts = cellTimestamps[i];
        if (ts <= 0) {
          trailData[i] = Math.round(ambient * 255);
          continue;
        }
        const elapsed = now - ts;
        if (elapsed < holdTime) {
          trailData[i] = 255;
          needsMore = true;
        } else if (elapsed < totalLife) {
          const t = 1 - (elapsed - holdTime) / fadeDuration;
          trailData[i] = Math.round(Math.max(ambient, t) * 255);
          needsMore = true;
        } else {
          cellTimestamps[i] = 0;
          trailData[i] = Math.round(ambient * 255);
        }
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, trailTex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.R8,
        cols,
        rows,
        0,
        gl.RED,
        gl.UNSIGNED_BYTE,
        trailData
      );

      gl.uniform2f(gl.getUniformLocation(program, 'u_res'), width, height);
      gl.uniform1f(gl.getUniformLocation(program, 'u_cellSize'), cellSize);
      gl.uniform3f(gl.getUniformLocation(program, 'u_color'), r / 255, g / 255, b / 255);
      gl.uniform3f(gl.getUniformLocation(program, 'u_gridColor'), gr / 255, gg / 255, gb / 255);
      gl.uniform1f(gl.getUniformLocation(program, 'u_fillOpacity'), fillOpacity);
      gl.uniform1f(gl.getUniformLocation(program, 'u_gridOpacity'), gridOpacity);
      gl.uniform1f(gl.getUniformLocation(program, 'u_spotlight'), spotlight);
      gl.uniform1f(gl.getUniformLocation(program, 'u_lineWidth'), lineWidth);
      gl.uniform1f(gl.getUniformLocation(program, 'u_edgeFade'), edgeFade);
      gl.uniform2f(gl.getUniformLocation(program, 'u_mouse'), mouse.x, mouse.y);
      gl.uniform1f(gl.getUniformLocation(program, 'u_mouseActive'), mouse.active);
      gl.uniform1f(gl.getUniformLocation(program, 'u_radius'), radius);
      gl.uniform1f(gl.getUniformLocation(program, 'u_intro'), introProgress);
      gl.uniform1i(gl.getUniformLocation(program, 'u_gridStyle'), gridStyle === 'lines' ? 0 : 1);
      gl.uniform1i(gl.getUniformLocation(program, 'u_highlight'), highlight === 'area' ? 0 : 1);
      gl.uniform1i(gl.getUniformLocation(program, 'u_trailTex'), 0);
      gl.uniform2f(gl.getUniformLocation(program, 'u_gridDim'), cols, rows);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (needsMore || mouse.active > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouch || prefersReduced) return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = 1;
        scheduleFrame();
      } else if (mouse.active > 0) {
        mouse.active = 0;
        scheduleFrame();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!clickPulse || isTouch || prefersReduced) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pulses.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          start: performance.now(),
        });
        scheduleFrame();
      }
    };

    resize();
    scheduleFrame();

    const ro = new ResizeObserver(() => {
      resize();
      scheduleFrame();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView) scheduleFrame();
      },
      { threshold: 0 }
    );
    io.observe(container);

    if (!isTouch && !prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      gl.deleteTexture(trailTex);
      gl.deleteBuffer(vbo);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [
    cellSize,
    color,
    gridColor,
    highlight,
    gridStyle,
    radius,
    holdTime,
    fadeDuration,
    fillOpacity,
    gridOpacity,
    spotlight,
    lineWidth,
    clickPulse,
    pulseSpeed,
    ambient,
    edgeFade,
    intro,
  ]);

  return (
    <div ref={containerRef} className={`cursor-grid${className ? ` ${className}` : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-grid__canvas" />
    </div>
  );
}

export default CursorGrid;
