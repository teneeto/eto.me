"use client";

import { useEffect, useRef, type ReactNode } from "react";

const vertexShader = `#version 300 es
in vec2 aName;
in vec2 aBlock;
in vec3 aTone;
in vec3 aBlockTone;
in vec4 aSeed;

uniform vec2 uView;
uniform vec4 uName;
uniform vec2 uChart;
uniform float uIntro;
uniform float uTravel;
uniform float uTime;
uniform float uDensity;
uniform vec2 uGrain;
uniform float uHush;
uniform vec3 uPointer;

out vec3 vTone;
out float vAlpha;

float ease(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

void main() {
  // Each grain has its own moment. The name comes apart from the bottom up.
  float arrive = ease(clamp((uIntro - aSeed.x * 0.45) / 0.55, 0.0, 1.0));
  float leave = ease(clamp((uTravel - mix(1.0 - aName.y, aSeed.y, 0.35) * 0.42) / 0.58, 0.0, 1.0));

  vec2 home = uName.xy + aName * uName.zw;
  vec2 block = uChart + aBlock;

  float angle = aSeed.z * 6.2832;
  vec2 scatter = vec2(cos(angle), sin(angle)) * (0.15 + aSeed.w) * uView.y * 0.5;
  vec2 position = home + scatter * (1.0 - arrive);

  // Near the pointer, grains are pushed out of the letters. uPointer.z is how strongly.
  vec2 away = position - uPointer.xy;
  float reach = length(away);
  float push = (1.0 - smoothstep(0.0, 150.0, reach)) * uPointer.z * (1.0 - leave);
  position += away / max(reach, 1.0) * push * (12.0 + aSeed.w * 60.0);

  float flight = sin(leave * 3.14159);
  vec2 swirl = vec2(
    sin(home.y * 0.009 + uTime * 0.35 + aSeed.x * 4.0),
    cos(home.x * 0.008 + uTime * 0.3 + aSeed.y * 4.0)
  );
  position = mix(position, block, leave) + swirl * flight * (46.0 + aSeed.w * 120.0);

  gl_Position = vec4(position / uView * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  gl_PointSize = mix(uGrain.x, uGrain.y, leave) * uDensity * (1.0 - flight * 0.45);

  vTone = mix(aTone, aBlockTone, smoothstep(0.1, 0.7, leave));
  float assembling = 1.0 - smoothstep(0.86, 1.0, uIntro);
  float moving = max(max(assembling, smoothstep(0.0, 0.02, uTravel)), step(0.001, uPointer.z));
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

/**
 * Reads the name as a grid of grains. Each letter is drawn where the browser placed it, so the grains
 * line up with the real text in every browser. Positions are fractions of the element's box.
 */
function sampleText(element: HTMLElement, step: number) {
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const size = parseFloat(style.fontSize);
  const pad = size * 0.3;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil((box.width + pad * 2) / step);
  canvas.height = Math.ceil((box.height + pad * 2) / step);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const text = element.firstChild;
  if (!context || !(text instanceof Text)) return [];

  context.scale(1 / step, 1 / step);
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  context.textBaseline = "alphabetic";
  const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText("E");
  const range = document.createRange();
  for (let index = 0; index < text.length; index += 1) {
    range.setStart(text, index);
    range.setEnd(text, index + 1);
    const letter = range.getBoundingClientRect();
    const baseline = letter.top + (letter.height - ascent - descent) / 2 + ascent;
    context.fillText(text.data[index], letter.left - box.left + pad, baseline - box.top + pad);
  }

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const grains: { x: number; y: number }[] = [];
  for (let row = 0; row < canvas.height; row += 1) {
    for (let column = 0; column < canvas.width; column += 1) {
      if (data[(row * canvas.width + column) * 4 + 3] < 128) continue;
      grains.push({
        x: ((column + 0.5) * step - pad) / box.width,
        y: ((row + 0.5) * step - pad) / box.height,
      });
    }
  }
  return grains;
}

const parseColor = (value: string) =>
  (value.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map((n) => Number(n) / 255);

/**
 * Draws the name as fine grains that settle into the real text, then carries them down the page to form
 * the pull request chart. The name and the chart are ordinary HTML underneath, so the page is complete
 * without WebGL and for readers who prefer reduced motion.
 */
export function GrainField({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const field = root.current;
    const canvas = canvasRef.current;
    const name = field?.querySelector<HTMLElement>("[data-grain-name]");
    const chart = field?.querySelector<HTMLElement>("[data-grain-chart]");
    if (!field || !canvas || !name || !chart) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
    const program = gl && compile(gl);
    if (!gl || !program) return;

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      view: uniform("uView"),
      name: uniform("uName"),
      chart: uniform("uChart"),
      intro: uniform("uIntro"),
      travel: uniform("uTravel"),
      time: uniform("uTime"),
      density: uniform("uDensity"),
      grain: uniform("uGrain"),
      hush: uniform("uHush"),
      pointer: uniform("uPointer"),
    };
    const buffer = gl.createBuffer();
    let count = 0;
    let grain: [number, number] = [3, 2];
    let density = 1;
    let frame = 0;
    let started = 0;
    let disposed = false;
    const pointer = { x: 0, y: 0, inside: false, push: 0 };

    function build() {
      if (!gl || !program || !name || !chart || !canvas) return;
      density = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // Finer grains for smaller type, but never more than the GPU of a phone enjoys.
      const { width, height } = name.getBoundingClientRect();
      const step = Math.max(1.25, Math.sqrt((width * height) / 150000));
      const grains = sampleText(name, step).sort((a, b) => a.x - b.x + (Math.random() - 0.5) * 0.5);
      const ink = parseColor(getComputedStyle(name).color);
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
      grain = [step * 1.05, Math.sqrt(area / grains.length) * 1.5];
      count = grains.length;

      const values = new Float32Array(count * 14);
      grains.forEach(({ x, y }, index) => {
        const block = blocks[Math.floor((index / count) * blocks.length)];
        values.set(
          [
            x,
            y,
            block.x + Math.random() * block.width,
            block.y + Math.random() * block.height,
            ...ink,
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
        ["aName", 2],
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
      if (!gl || !name || !chart || !canvas || !field) return;
      frame = 0;
      started ||= now;
      const view = canvas.getBoundingClientRect();
      const home = name.getBoundingClientRect();
      const target = chart.getBoundingClientRect();
      const intro = Math.min((now - started) / 2100, 1);

      // The journey ends when the chart sits comfortably in view.
      const end = Math.max(1, scrollY + target.top + target.height / 2 - innerHeight * 0.58);
      const start = Math.min(end * 0.12, 90);
      const travel = Math.min(Math.max((scrollY - start) / (end - start), 0), 1);
      const goal = pointer.inside && intro === 1 && travel === 0 ? 1 : 0;
      pointer.push += (goal - pointer.push) * 0.12;
      if (Math.abs(goal - pointer.push) < 0.004) pointer.push = goal;
      field.style.setProperty("--name", travel > 0 || pointer.push > 0 ? "0" : "1");
      field.style.setProperty("--chart", String(Math.max(0, (travel - 0.95) / 0.05)));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform2f(uniforms.view, view.width, view.height);
      gl.uniform4f(uniforms.name, home.left - view.left, home.top - view.top, home.width, home.height);
      gl.uniform2f(uniforms.chart, target.left - view.left, target.top - view.top);
      gl.uniform1f(uniforms.intro, intro);
      gl.uniform1f(uniforms.travel, travel);
      gl.uniform1f(uniforms.time, now / 1000);
      gl.uniform1f(uniforms.density, density);
      gl.uniform2f(uniforms.grain, grain[0], grain[1]);
      gl.uniform1f(uniforms.hush, view.width < 1024 ? 0.3 : 0.5);
      gl.uniform3f(uniforms.pointer, pointer.x - view.left, pointer.y - view.top, pointer.push);
      gl.drawArrays(gl.POINTS, 0, count);

      // Rest once the name or the chart has settled.
      if (intro < 1 || pointer.push !== goal || (travel > 0 && travel < 1 && view.bottom > 0)) request();
    }

    function request() {
      if (!disposed) frame ||= requestAnimationFrame(draw);
    }

    function handlePointer(event: PointerEvent) {
      if (!name || event.pointerType === "touch" || scrollY > innerHeight) return;
      const box = name.getBoundingClientRect();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside =
        event.clientX > box.left - 60 &&
        event.clientX < box.right + 60 &&
        event.clientY > box.top - 60 &&
        event.clientY < box.bottom + 60;
      if (pointer.inside || pointer.push > 0) request();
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

    document.fonts.ready.then(
      () => {
        if (disposed) return;
        build();
        request();
        addEventListener("scroll", request, { passive: true });
        addEventListener("pointermove", handlePointer, { passive: true });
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
      removeEventListener("pointermove", handlePointer);
      removeEventListener("resize", rebuild);
      field.style.removeProperty("--name");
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
