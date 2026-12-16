import { useEffect, useRef } from 'react';

const trackCount = 24;
const pointCount = 80;
const fullTurn = Math.PI * 2;

function orbitPoint(track, progress, time) {
  const angle = progress * fullTurn - .7 + time * .19;
  const ring = track / (trackCount - 1);
  const radius = .15 + ring * .85 + Math.sin(angle * 3 + ring * 7 - time * .8) * (.018 + ring * .01);
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius * (.6 + ring * .14);
  return [x - y * .36, y + x * .26];
}

function wavePoint(track, progress, time) {
  const band = track / (trackCount - 1);
  const x = progress * 2 - 1;
  const wave = Math.sin(progress * 7.5 + band * 3 - time * 1.2) * .3;
  const echo = Math.sin(progress * 13 - band * 2 + time * .55) * .066;
  return [x * 1.04 + (band - .5) * .21, (band - .5) * 1.08 + wave + echo + x * .12];
}

function paperPoint(track, progress, time) {
  const rows = trackCount / 3;
  const sheet = Math.floor(track / rows);
  const row = (track % rows) / (rows - 1) - .5;
  const along = progress - .5;
  const ripple = Math.sin(progress * 5.9 + row * 2 + time * .86 + sheet * .55) * .11;
  return [along * 1.66 + row * .6, along * .52 + row * .29 + (sheet - 1) * .4 + ripple];
}

const scenes = [orbitPoint, wavePoint, paperPoint];

function samplePoint(track, progress, { weights, time }) {
  let x = 0;
  let y = 0;

  for (let scene = 0; scene < scenes.length; scene += 1) {
    if (weights[scene] < .002) continue;
    const [sceneX, sceneY] = scenes[scene](track, progress, time);
    x += sceneX * weights[scene];
    y += sceneY * weights[scene];
  }

  return [x, y];
}

function drawScene(context, width, height, frame) {
  const scale = Math.min(width * .426, height * .65);
  const centerX = width / 2 + frame.x * 11;
  const centerY = height / 2 + frame.y * 8;
  context.clearRect(0, 0, width, height);

  const tracks = Array.from({ length: trackCount }, (_, track) =>
    Array.from({ length: pointCount + 1 }, (_, point) => {
      const [x, y] = samplePoint(track, point / pointCount, frame);
      return [centerX + x * scale, centerY + y * scale];
    }),
  );

  // Join the edge curves of each sheet so the contours read as a stack of paper.
  const paperWeight = frame.weights[2];
  if (paperWeight > .02) {
    const rows = trackCount / 3;
    for (let sheet = 2; sheet >= 0; sheet -= 1) {
      const edge = tracks[sheet * rows];
      const otherEdge = tracks[(sheet + 1) * rows - 1];
      context.beginPath();
      context.moveTo(...edge[0]);
      for (const point of edge) context.lineTo(...point);
      for (let index = otherEdge.length - 1; index >= 0; index -= 1) context.lineTo(...otherEdge[index]);
      context.closePath();
      context.fillStyle = sheet === 1 ? `rgba(39, 78, 255, ${paperWeight * .36})` : `rgba(93, 133, 255, ${paperWeight * .11})`;
      context.fill();
    }
  }

  const ink = context.createLinearGradient(0, height * .84, width, height * .12);
  ink.addColorStop(0, '#3759ff');
  ink.addColorStop(.45, '#91bbff');
  ink.addColorStop(.72, '#f0f4ff');
  ink.addColorStop(1, '#4569ff');
  context.strokeStyle = ink;

  for (const [track, points] of tracks.entries()) {
    const accent = track % 6 === 0 || track === trackCount - 1;
    context.globalAlpha = accent ? .88 : .34 + (track / trackCount) * .18;
    context.lineWidth = accent ? 1.45 : .75;
    context.beginPath();
    context.moveTo(...points[0]);
    for (const point of points) context.lineTo(...point);
    context.stroke();
  }

  for (const [index, track] of [2, 6, 9, 13, 18, 22].entries()) {
    const position = (.11 + index * .137 + frame.time * (.061 + index * .006)) % 1;
    const pointIndex = Math.round(position * pointCount);
    const points = tracks[track];
    const [x, y] = points[pointIndex];
    const glow = context.createRadialGradient(x, y, 0, x, y, 11);
    glow.addColorStop(0, '#94b7ffbf');
    glow.addColorStop(1, '#557eff00');

    context.globalAlpha = 1;
    context.fillStyle = glow;
    context.fillRect(x - 11, y - 11, 22, 22);
    context.strokeStyle = ink;
    context.globalAlpha = .62;
    context.lineWidth = 2.1;
    context.beginPath();
    const trailStart = Math.max(0, pointIndex - 5);
    context.moveTo(...points[trailStart]);
    for (let point = trailStart + 1; point <= pointIndex; point += 1) context.lineTo(...points[point]);
    context.stroke();
    context.globalAlpha = 1;
    context.fillStyle = '#f5f8ff';
    context.beginPath();
    context.arc(x, y, 2.35, 0, fullTurn);
    context.fill();
  }
}

export default function ResearchMotion({ scene, duration }) {
  const canvasRef = useRef(null);
  const sceneFrame = useRef({ weights: [1, 0, 0], time: 0, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const frame = sceneFrame.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrame;
    let sceneElapsed = 0;
    let isVisible = !window.IntersectionObserver;
    let pointerX = 0;
    let pointerY = 0;

    function paint() {
      if (width && height) drawScene(context, width, height, frame);
    }

    function tick(now) {
      const elapsed = lastFrame === undefined ? 0 : Math.min((now - lastFrame) / 1000, .05);
      lastFrame = now;
      frame.time += elapsed;
      sceneElapsed += elapsed;
      const easing = 1 - Math.exp(-elapsed * 5);
      frame.weights = frame.weights.map((weight, index) => weight + ((index === scene ? 1 : 0) - weight) * easing);
      frame.x += (pointerX - frame.x) * easing;
      frame.y += (pointerY - frame.y) * easing;
      paint();
      if (sceneElapsed < duration) frameId = window.requestAnimationFrame(tick);
    }

    function updatePlayback() {
      window.cancelAnimationFrame(frameId);
      lastFrame = undefined;

      if (reducedMotion.matches) {
        frame.weights = scenes.map((_, index) => Number(index === scene));
        frame.x = 0;
        frame.y = 0;
        paint();
      } else if (isVisible && !document.hidden && sceneElapsed < duration) {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const density = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      paint();
    }

    function movePointer(event) {
      if (event.pointerType !== 'mouse') return;
      const bounds = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
      pointerY = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    }

    function centerPointer() {
      pointerX = 0;
      pointerY = 0;
    }

    const resizeObserver = window.ResizeObserver && new ResizeObserver(resize);
    const visibilityObserver = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      updatePlayback();
    });
    resize();
    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener('resize', resize);
    visibilityObserver?.observe(canvas);
    reducedMotion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    canvas.addEventListener('pointermove', movePointer);
    canvas.addEventListener('pointerleave', centerPointer);
    updatePlayback();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      visibilityObserver?.disconnect();
      reducedMotion.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
      canvas.removeEventListener('pointermove', movePointer);
      canvas.removeEventListener('pointerleave', centerPointer);
    };
  }, [scene, duration]);

  return <canvas className="research-motion-canvas" ref={canvasRef} aria-hidden="true" />;
}
