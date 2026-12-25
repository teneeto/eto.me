"use client";

import { useEffect, useRef, type ReactNode } from "react";

const vertexShader = `#version 300 es
in vec2 aPortrait;
in vec2 aBlock;
in vec3 aTone;
in vec3 aBlockTone;
in vec4 aSeed;

uniform vec2 uView;
uniform vec4 uPortrait;
uniform vec2 uChart;
uniform float uIntro;
uniform float uTravel;
uniform float uTime;
uniform float uDensity;
uniform vec2 uGrain;
uniform float uHush;

out vec3 vTone;
out float vAlpha;

float ease(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

void main() {
  // Each grain has its own moment. The picture comes apart from the bottom up, so the face goes last.
  float arrive = ease(clamp((uIntro - aSeed.x * 0.45) / 0.55, 0.0, 1.0));
  float leave = ease(clamp((uTravel - mix(1.0 - aPortrait.y, aSeed.y, 0.35) * 0.42) / 0.58, 0.0, 1.0));

  vec2 portrait = uPortrait.xy + aPortrait * uPortrait.zw;
  vec2 block = uChart + aBlock;

  float angle = aSeed.z * 6.2832;
  vec2 scatter = vec2(cos(angle), sin(angle)) * (0.15 + aSeed.w) * uView.y * 0.5;
  vec2 position = portrait + scatter * (1.0 - arrive);

  float flight = sin(leave * 3.14159);
  vec2 swirl = vec2(
    sin(portrait.y * 0.009 + uTime * 0.35 + aSeed.x * 4.0),
    cos(portrait.x * 0.008 + uTime * 0.3 + aSeed.y * 4.0)
  );
  position = mix(position, block, leave) + swirl * flight * (46.0 + aSeed.w * 120.0);

  gl_Position = vec4(position / uView * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  gl_PointSize = mix(uGrain.x, uGrain.y, leave) * uDensity * (1.0 - flight * 0.45);

  vTone = mix(aTone, aBlockTone, smoothstep(0.1, 0.7, leave));
  float assembling = 1.0 - smoothstep(0.86, 1.0, uIntro);
  float moving = max(assembling, smoothstep(0.0, 0.02, uTravel));
  float landed = 1.0 - smoothstep(0.97, 1.0, uTravel);
  vAlpha = arrive * moving * landed * mix(1.0, uHush, flight);
}`;

const fragmentShader = `#version 300 es
precision mediump float;
in vec3 vTone;
in float vAlpha;
out vec4 color;
void main() {
  color = vec4(vTone * vAlpha, vAlpha);
}`;

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Reads the photograph as a grid of grains. Transparent parts are left out. */
function samplePhoto(photo: HTMLImageElement, columns: number) {
  const rows = Math.round((columns * photo.naturalHeight) / photo.naturalWidth);
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [];
  context.drawImage(photo, 0, 0, columns, rows);
  const { data } = context.getImageData(0, 0, columns, rows);
  const grains: { x: number; y: number; tone: number }[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = (row * columns + column) * 4;
      if (data[index + 3] < 150) continue;
      // The photograph fades to dark towards the bottom of its frame, so the grains do too.
      const fade = 1 - 0.75 * Math.max(0, (row / rows - 0.45) / 0.55);
      grains.push({ x: (column + 0.5) / columns, y: (row + 0.5) / rows, tone: (data[index] / 255) * fade });
    }
  }
  return grains;
}

const parseColor = (value: string) =>
  (value.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map((n) => Number(n) / 255);

/**
 * Draws the portrait as fine grains that settle into the photograph, then carries them down the page
 * to form the pull request chart. The photograph and the chart are ordinary HTML underneath, so the
 * page is complete without WebGL and for readers who prefer reduced motion.
 */
export function GrainField({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const field = root.current;
    const canvas = canvasRef.current;
    const photo = field?.querySelector<HTMLImageElement>("[data-grain-photo]");
    const chart = field?.querySelector<HTMLElement>("[data-grain-chart]");
    if (!field || !canvas || !photo || !chart) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
    const program = gl && compile(gl);
    if (!gl || !program) return;

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      view: uniform("uView"),
      portrait: uniform("uPortrait"),
      chart: uniform("uChart"),
      intro: uniform("uIntro"),
      travel: uniform("uTravel"),
      time: uniform("uTime"),
      density: uniform("uDensity"),
      grain: uniform("uGrain"),
      hush: uniform("uHush"),
    };
    const buffer = gl.createBuffer();
    let count = 0;
    let grain: [number, number] = [3, 2];
    let density = 1;
    let frame = 0;
    let started = 0;
    let disposed = false;

    function build() {
      if (!gl || !program || !photo || !chart || !canvas) return;
      density = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const width = photo.getBoundingClientRect().width;
      const columns = Math.min(420, Math.round(width / 1.6));
      const grains = samplePhoto(photo, columns).sort((a, b) => a.x - b.x + (Math.random() - 0.5) * 0.5);
      const origin = chart.getBoundingClientRect();
      const blocks = [...chart.querySelectorAll<HTMLElement>("[data-grain-block]")].map((block) => {
        const box = block.getBoundingClientRect();
        return {
          x: box.left - origin.left,
          y: box.top - origin.top,
          width: box.width,
          height: box.height,
          color: parseColor(getComputedStyle(block).backgroundColor),
        };
      });
      if (!blocks.length || !grains.length) return;

      const area = blocks[0].width * blocks[0].height * blocks.length;
      grain = [(width / columns) * 1.05, Math.sqrt(area / grains.length) * 1.5];
      count = grains.length;

      const values = new Float32Array(count * 14);
      grains.forEach(({ x, y, tone }, index) => {
        const block = blocks[Math.floor((index / count) * blocks.length)];
        values.set(
          [
            x,
            y,
            block.x + Math.random() * block.width,
            block.y + Math.random() * block.height,
            tone,
            tone * 0.985,
            tone * 0.96,
            ...block.color,
            Math.random(),
            Math.random(),
            Math.random(),
            Math.random(),
          ],
          index * 14,
        );
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
      let offset = 0;
      for (const [name, size] of [
        ["aPortrait", 2],
        ["aBlock", 2],
        ["aTone", 3],
        ["aBlockTone", 3],
        ["aSeed", 4],
      ] as const) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 56, offset);
        offset += size * 4;
      }
    }

    function draw(now: number) {
      if (!gl || !photo || !chart || !canvas || !field) return;
      frame = 0;
      started ||= now;
      const view = canvas.getBoundingClientRect();
      const portrait = photo.getBoundingClientRect();
      const target = chart.getBoundingClientRect();
      const intro = Math.min((now - started) / 2100, 1);

      // The journey ends when the chart sits comfortably in view.
      const end = Math.max(1, scrollY + target.top + target.height / 2 - innerHeight * 0.58);
      const start = Math.min(end * 0.12, 90);
      const travel = Math.min(Math.max((scrollY - start) / (end - start), 0), 1);
      field.style.setProperty("--photo", String(1 - Math.min(travel / 0.03, 1)));
      field.style.setProperty("--chart", String(Math.max(0, (travel - 0.95) / 0.05)));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform2f(uniforms.view, view.width, view.height);
      gl.uniform4f(
        uniforms.portrait,
        portrait.left - view.left,
        portrait.top - view.top,
        portrait.width,
        portrait.height,
      );
      gl.uniform2f(uniforms.chart, target.left - view.left, target.top - view.top);
      gl.uniform1f(uniforms.intro, intro);
      gl.uniform1f(uniforms.travel, travel);
      gl.uniform1f(uniforms.time, now / 1000);
      gl.uniform1f(uniforms.density, density);
      gl.uniform2f(uniforms.grain, grain[0], grain[1]);
      gl.uniform1f(uniforms.hush, view.width < 1024 ? 0.3 : 0.5);
      gl.drawArrays(gl.POINTS, 0, count);

      // Rest once the picture or the chart has settled.
      if (intro < 1 || (travel > 0 && travel < 1 && view.bottom > 0)) request();
    }

    function request() {
      if (!disposed) frame ||= requestAnimationFrame(draw);
    }

    let resizeTimer = 0;
    function rebuild() {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        request();
      }, 150);
    }

    const themeWatcher = new MutationObserver(rebuild);

    photo.decode().then(
      () => {
        if (disposed) return;
        build();
        request();
        addEventListener("scroll", request, { passive: true });
        addEventListener("resize", rebuild);
        themeWatcher.observe(document.documentElement, { attributeFilter: ["data-theme"] });
      },
      () => {},
    );

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      themeWatcher.disconnect();
      removeEventListener("scroll", request);
      removeEventListener("resize", rebuild);
      field.style.removeProperty("--photo");
      field.style.removeProperty("--chart");
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-16 z-[1] block h-[calc(100lvh-4rem)] w-full"
      />
      {children}
    </div>
  );
}
