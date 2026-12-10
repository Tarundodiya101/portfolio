import { createElement, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { CanvasTexture, SRGBColorSpace, type Group } from 'three';

type Pointer = { x: number; y: number };
type Palette = Record<'primary' | 'accent' | 'highlight' | 'card' | 'foreground' | 'muted' | 'hairline', string>;
type SceneSettings = { reduced: boolean; palette: Palette };
type PanelKind = 'editor' | 'terminal' | 'api';
type Vector = [number, number, number];

const tokenColor = (token: string, alpha = 1) => {
  const [hue, saturation, lightness] = token.trim().split(' ');
  return `hsla(${hue}, ${saturation}, ${lightness}, ${alpha})`;
};

const drawRoundedPanel = (context: CanvasRenderingContext2D, width: number, height: number, palette: Palette) => {
  context.clearRect(0, 0, width, height);
  context.beginPath();
  context.roundRect(5, 5, width - 10, height - 10, 30);
  context.fillStyle = tokenColor(palette.card, 0.96);
  context.fill();
  context.strokeStyle = tokenColor(palette.primary, 0.45);
  context.lineWidth = 3;
  context.stroke();

  context.save();
  context.clip();
  context.fillStyle = tokenColor(palette.hairline, 0.38);
  context.fillRect(5, 5, width - 10, 86);
  context.restore();

  [palette.primary, palette.highlight, palette.accent].forEach((color, index) => {
    context.beginPath();
    context.arc(42 + index * 34, 47, 8, 0, Math.PI * 2);
    context.fillStyle = tokenColor(color, 0.9);
    context.fill();
  });
};

const createPanelTexture = (kind: PanelKind, palette: Palette) => {
  const dimensions = kind === 'editor' ? [1200, 750] : kind === 'terminal' ? [1000, 480] : [900, 500];
  const [width, height] = dimensions;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return new CanvasTexture(canvas);

  drawRoundedPanel(context, width, height, palette);
  context.textBaseline = 'middle';
  context.font = '600 25px "JetBrains Mono", monospace';
  context.fillStyle = tokenColor(palette.muted);
  context.fillText(kind === 'editor' ? 'tarun.config.ts' : kind === 'terminal' ? 'terminal — zsh' : 'api/status.ts', 150, 48);

  if (kind === 'editor') {
    const lines: Array<Array<[string, string]>> = [
      [['const', 'primary'], [' developer ', 'foreground'], ['= {', 'muted']],
      [['  name', 'foreground'], [': ', 'muted'], ['"Tarun Dodiya"', 'accent'], [',', 'muted']],
      [['  role', 'foreground'], [': ', 'muted'], ['"Full Stack Engineer"', 'accent'], [',', 'muted']],
      [['  stack', 'foreground'], [': [', 'muted'], ['"Angular", "React", "NestJS"', 'accent'], ['],', 'muted']],
      [['  builds', 'foreground'], [': ', 'muted'], ['"useful web products"', 'accent'], [',', 'muted']],
      [['  available', 'foreground'], [': ', 'muted'], ['true', 'primary'], [',', 'muted']],
      [['};', 'muted']],
      [['export default', 'primary'], [' developer;', 'foreground']],
    ];
    context.font = '25px "JetBrains Mono", monospace';
    lines.forEach((segments, index) => {
      const y = 142 + index * 67;
      context.fillStyle = tokenColor(palette.muted, 0.5);
      context.fillText(String(index + 1).padStart(2, '0'), 44, y);
      let x = 118;
      segments.forEach(([text, color]) => {
        context.fillStyle = tokenColor(palette[color as keyof Palette]);
        context.fillText(text, x, y);
        x += context.measureText(text).width;
      });
    });
    context.fillStyle = tokenColor(palette.primary, 0.8);
    context.fillRect(118, 682, 13, 30);
  } else {
    const lines = kind === 'terminal'
      ? [
          ['$ pnpm run build', palette.foreground],
          ['✓ production build complete', palette.accent],
          ['✓ 13 projects ready', palette.accent],
          ['$ git commit -m "ship"', palette.foreground],
          ['→ deploying ideas to production', palette.primary],
        ]
      : [
          ['GET /api/developer', palette.muted],
          ['200 OK', palette.accent],
          ['{ "status": "available" }', palette.foreground],
          ['<AIIntegration />', palette.primary],
        ];
    context.font = kind === 'terminal' ? '26px "JetBrains Mono", monospace' : '29px "JetBrains Mono", monospace';
    lines.forEach(([text, color], index) => {
      context.fillStyle = tokenColor(color);
      context.fillText(text, 58, 137 + index * (kind === 'terminal' ? 62 : 76));
    });
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

const CodeWindow = ({ groupRef, texture, size, position, rotation, palette }: {
  groupRef: MutableRefObject<Group | null>;
  texture: CanvasTexture;
  size: [number, number];
  position: Vector;
  rotation: Vector;
  palette: Palette;
}) => createElement('group', { ref: groupRef, position, rotation },
  createElement('mesh', { position: [0.1, -0.1, -0.12] },
    createElement('planeGeometry', { args: [size[0] + 0.08, size[1] + 0.08] }),
    createElement('meshBasicMaterial', { color: tokenColor(palette.primary), transparent: true, opacity: 0.13 })),
  createElement('mesh', null,
    createElement('planeGeometry', { args: size }),
    createElement('meshBasicMaterial', { map: texture, transparent: true, toneMapped: false })),
);

const CodeWorkspace = ({ reduced, palette, pointer }: SceneSettings & { pointer: MutableRefObject<Pointer> }) => {
  const workspace = useRef<Group>(null);
  const editor = useRef<Group>(null);
  const terminal = useRef<Group>(null);
  const api = useRef<Group>(null);
  const textures = useMemo(() => ({
    editor: createPanelTexture('editor', palette),
    terminal: createPanelTexture('terminal', palette),
    api: createPanelTexture('api', palette),
  }), [palette]);

  useEffect(() => () => Object.values(textures).forEach(texture => texture.dispose()), [textures]);

  useFrame(({ clock, gl }) => {
    const time = reduced ? 0 : clock.getElapsedTime();
    if (workspace.current) {
      workspace.current.rotation.y += (-0.08 + pointer.current.x * 0.13 - workspace.current.rotation.y) * 0.04;
      workspace.current.rotation.x += (pointer.current.y * 0.07 - workspace.current.rotation.x) * 0.04;
    }
    if (editor.current) editor.current.position.y = 0.55 + Math.sin(time * 0.65) * 0.1;
    if (terminal.current) terminal.current.position.y = -1.35 + Math.sin(time * 0.8 + 1) * 0.12;
    if (api.current) api.current.position.y = 1.65 + Math.sin(time * 0.72 + 2) * 0.11;
    gl.domElement.dataset.sceneReady = 'true';
  });

  return createElement('group', { ref: workspace, position: [0, 0, 0] },
    createElement(CodeWindow, { groupRef: editor, texture: textures.editor, size: [4.9, 3.06], position: [0, 0.55, 0], rotation: [-0.04, -0.12, -0.025], palette }),
    createElement(CodeWindow, { groupRef: terminal, texture: textures.terminal, size: [3.65, 1.75], position: [0.9, -1.35, 0.9], rotation: [0.02, -0.22, 0.035], palette }),
    createElement(CodeWindow, { groupRef: api, texture: textures.api, size: [2.55, 1.42], position: [-1.75, 1.65, -0.65], rotation: [0.03, 0.16, -0.07], palette }),
  );
};

const BackgroundAnimation = () => {
  const [settings, setSettings] = useState<SceneSettings | null>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const css = getComputedStyle(document.documentElement);
      const palette = Object.fromEntries(
        Object.entries({ primary: '--primary', accent: '--accent', highlight: '--sculpture-highlight', card: '--card', foreground: '--foreground', muted: '--muted-foreground', hairline: '--hairline' })
          .map(([key, token]) => [key, css.getPropertyValue(token).trim()]),
      ) as Palette;
      setSettings({ reduced: media.matches, palette });
    };
    const handlePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    update();
    media.addEventListener('change', update);
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

  return <div className="site-background" aria-hidden="true">
    <div className="site-background__wash" />
    <div className="site-background__pointer" />
    <div className="site-background__sculpture">
      {settings && <Canvas dpr={1} camera={{ position: [0, 0, 8.4], fov: 45 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} frameloop={settings.reduced ? 'demand' : 'always'}>
        <CodeWorkspace {...settings} pointer={pointer} />
      </Canvas>}
    </div>
  </div>;
};

export default BackgroundAnimation;
