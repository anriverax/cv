import {
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshBasicNodeMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGPURenderer
} from "three/webgpu";
import {
  float,
  mix,
  normalView,
  positionLocal,
  smoothstep,
  step,
  texture,
  uniform,
  vec3
} from "three/tsl";
import { IconName, icons } from "@/data/icons";
import { photoBox, ring } from "./layout";

/*
 * Esferas de vidrio que orbitan alrededor de la foto. La foto es HTML; aqui solo existe
 * su silueta, invisible, que escribe profundidad para que las esferas pasen por detras.
 * Una unidad de la escena equivale a un 1% del cuadro, con el origen en su centro.
 */

export interface SceneHandle {
  dispose: () => void;
}

interface Callbacks {
  onReady: () => void;
  onStop: () => void;
}

const TINTS = {
  blue: { dark: "#1230a0", light: "#5b8dff", icon: "#ffffff" },
  violet: { dark: "#4a2fd0", light: "#a597ff", icon: "#ffffff" },
  aqua: { dark: "#0d9fb5", light: "#7df4f2", icon: "#0c1b4d" },
  sun: { dark: "#f09a12", light: "#ffe07a", icon: "#0c1b4d" },
  white: { dark: "#b9ccff", light: "#ffffff", icon: "#1b45d1" }
};

interface Bubble {
  icon?: IconName;
  radius: number;
  angle: number;
  /** Multiplicador del radio de la orbita. */
  reach: number;
  lift: number;
  tint: keyof typeof TINTS;
}

const BUBBLES: Bubble[] = [
  { icon: "code", radius: 7.6, angle: 2.5, reach: 1, lift: 0, tint: "blue" },
  { icon: "chart", radius: 5.6, angle: 3.4, reach: 1, lift: 5, tint: "white" },
  { icon: "cloud", radius: 5, angle: 4.2, reach: 0.98, lift: 8, tint: "violet" },
  { icon: "database", radius: 6.2, angle: 5.3, reach: 0.96, lift: 7, tint: "aqua" },
  { icon: "mail", radius: 5.2, angle: 6.1, reach: 1, lift: 2, tint: "sun" },
  { icon: "phone", radius: 6.8, angle: 0.7, reach: 1, lift: -2, tint: "violet" },
  { icon: "cart", radius: 5.4, angle: 1.6, reach: 0.95, lift: -5, tint: "white" },
  { radius: 1.7, angle: 2.95, reach: 1.06, lift: -9, tint: "aqua" },
  { radius: 2.2, angle: 3.7, reach: 1.02, lift: 14, tint: "blue" },
  { radius: 1.4, angle: 4.7, reach: 1, lift: 16, tint: "sun" },
  { radius: 1.9, angle: 5.85, reach: 1.05, lift: 12, tint: "white" },
  { radius: 1.6, angle: 0.1, reach: 1.06, lift: -10, tint: "aqua" },
  { radius: 2, angle: 1.05, reach: 1.04, lift: -8, tint: "blue" }
];

const ORBIT = { x: 41, y: 14, tilt: -0.2, centerY: 50 - ring.y - 6, depth: 30, speed: 0.13 };

function iconTexture(name: IconName, color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;
  const context = canvas.getContext("2d");
  if (context) {
    context.scale(8, 8);
    context.strokeStyle = color;
    context.lineWidth = 2.1;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.stroke(new Path2D(icons[name]));
  }
  const result = new CanvasTexture(canvas);
  result.colorSpace = SRGBColorSpace;
  result.generateMipmaps = true;
  return result;
}

/** Vidrio sin luces ni reflejos calculados: degradado, borde de Fresnel y dos brillos. */
function glass(tint: (typeof TINTS)["blue"]) {
  const material = new MeshBasicNodeMaterial();
  const facing = normalView.z.clamp(0, 1);
  const rim = facing.oneMinus().pow(2.4);
  const key = normalView.dot(vec3(-0.42, 0.68, 0.6).normalize());
  const bounce = normalView.dot(vec3(0.5, -0.75, 0.43).normalize());
  const body = mix(
    uniform(new Color(tint.dark)),
    uniform(new Color(tint.light)),
    normalView.y.mul(0.5).add(normalView.x.mul(-0.22)).add(0.5).clamp(0, 1)
  );

  material.colorNode = body
    .add(uniform(new Color("#3fe3ea")).mul(rim.mul(0.45)))
    .add(vec3(1).mul(smoothstep(0.9, 0.99, key).mul(0.75)))
    .add(uniform(new Color(tint.light)).mul(smoothstep(0.72, 1, bounce).mul(0.35)));
  return material;
}

export async function createScene(host: HTMLElement, callbacks: Callbacks): Promise<SceneHandle> {
  const renderer = new WebGPURenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  // Si el navegador pierde la GPU, vuelve la imagen fija en lugar de un hueco.
  let lost = false;
  renderer.onDeviceLost = () => {
    lost = true;
    callbacks.onStop();
  };
  const [photo] = await Promise.all([
    new TextureLoader().loadAsync("/img/anibal.webp"),
    renderer.init()
  ]);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new OrthographicCamera(-50, 50, 50, -50, 0.1, 200);
  camera.position.z = 100;

  const disposables: { dispose: () => void }[] = [photo];

  // Silueta de la foto: solo profundidad, recortada por el anillo igual que en el HTML.
  const silhouette = new MeshBasicNodeMaterial();
  silhouette.colorWrite = false;
  silhouette.alphaTest = 0.5;
  const centerX = photoBox.x + photoBox.width / 2 - 50;
  const centerY = 50 - (photoBox.y + photoBox.height / 2);
  const x = positionLocal.x.add(centerX - (ring.x - 50));
  const y = positionLocal.y.add(centerY - (50 - ring.y));
  const insideRing = step(x.mul(x).add(y.mul(y)), float((ring.radius - 1) ** 2));
  silhouette.opacityNode = texture(photo).a.mul(insideRing.max(step(0, y)));
  const silhouetteGeometry = new PlaneGeometry(photoBox.width, photoBox.height);
  const silhouetteMesh = new Mesh(silhouetteGeometry, silhouette);
  silhouetteMesh.position.set(centerX, centerY, 0);
  silhouetteMesh.renderOrder = -1;
  scene.add(silhouetteMesh);
  disposables.push(silhouetteGeometry, silhouette);

  const sphere = new SphereGeometry(1, 48, 32);
  const decal = new PlaneGeometry(1.12, 1.12);
  disposables.push(sphere, decal);

  const bubbles = BUBBLES.map((data) => {
    const tint = TINTS[data.tint];
    const group = new Group();
    const material = glass(tint);
    group.add(new Mesh(sphere, material));
    disposables.push(material);

    if (data.icon) {
      const map = iconTexture(data.icon, tint.icon);
      const iconMaterial = new MeshBasicNodeMaterial({ map, transparent: true, depthWrite: false });
      const icon = new Mesh(decal, iconMaterial);
      icon.position.z = 1.02;
      group.add(icon);
      disposables.push(map, iconMaterial);
    }
    scene.add(group);
    return { data, group, push: new Vector2() };
  });

  const resize = () => {
    const side = host.clientWidth;
    if (!side) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(side, side);
  };
  resize();

  const cursor = new Vector2(999, 999);
  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    cursor.set(
      ((event.clientX - rect.left) / rect.width) * 100 - 50,
      50 - ((event.clientY - rect.top) / rect.height) * 100
    );
  };

  let time = 0;
  let previous = 0;
  let frames = 0;
  let measured = 0;
  const away = new Vector2();

  const place = (delta: number) => {
    const ease = 1 - Math.exp(-delta * 5);
    const cos = Math.cos(ORBIT.tilt);
    const sin = Math.sin(ORBIT.tilt);

    bubbles.forEach(({ data, group, push }, index) => {
      const angle = data.angle + time * ORBIT.speed;
      // Angulo 0 a la derecha; seno positivo = delante de la foto y mas abajo.
      const front = Math.sin(angle);
      const px = Math.cos(angle) * ORBIT.x * data.reach;
      const py = -front * ORBIT.y * data.reach + data.lift + Math.sin(time * 0.9 + index * 1.7) * 1.1;
      const baseX = px * cos - py * sin;
      const baseY = px * sin + py * cos + ORBIT.centerY;

      // Las esferas se apartan del cursor.
      away.set(baseX, baseY).sub(cursor);
      const distance = away.length() || 1;
      const force = Math.max(0, 1 - distance / 24) * 8;
      push.lerp(away.multiplyScalar(force / distance), ease);

      const scale = data.radius * (1 + front * 0.14);
      const limit = 49.5 - scale;
      group.position.set(
        Math.max(-limit, Math.min(limit, baseX + push.x)),
        Math.max(-limit, Math.min(limit, baseY + push.y)),
        front * ORBIT.depth - (data.icon ? 0 : 12)
      );
      group.scale.setScalar(scale);
    });
  };

  const frame = (now: number) => {
    const elapsed = previous ? now - previous : 16;
    const delta = Math.min(elapsed, 100) / 1000;
    previous = now;
    time += delta;
    place(delta);
    void renderer.render(scene, camera);

    frames += 1;
    if (frames === 2 && !lost) callbacks.onReady();
    // Tras compilar los shaders se miden 40 cuadros; por debajo de ~22 fps vuelve la imagen fija.
    if (frames > 15 && frames <= 55) measured += elapsed;
    if (frames === 55 && measured / 40 > 45) callbacks.onStop();
  };

  let onScreen = true;
  let running = false;
  let disposed = false;
  const updateLoop = () => {
    const shouldRun = onScreen && !document.hidden && !disposed;
    if (shouldRun === running) return;
    running = shouldRun;
    previous = 0;
    void renderer.setAnimationLoop(shouldRun ? frame : null);
  };

  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateLoop();
  });
  const resizing = new ResizeObserver(resize);

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    updateLoop();
    visibility.disconnect();
    resizing.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("visibilitychange", updateLoop);
    disposables.forEach((item) => item.dispose());
    void renderer.dispose();
    renderer.domElement.remove();
  };

  visibility.observe(host);
  resizing.observe(host);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", updateLoop);
  updateLoop();

  return { dispose };
}
