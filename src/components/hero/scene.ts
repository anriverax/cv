import {
  BoxGeometry,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LineBasicNodeMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGPURenderer
} from "three/webgpu";
import { attribute, float, fract, mix, normalLocal, positionLocal, uniform, vec3 } from "three/tsl";

/*
 * Un "stack" literal: interfaz arriba, API en medio y datos abajo, con peticiones que
 * viajan entre capas. Toda la animacion ocurre en la GPU (TSL); la CPU solo actualiza
 * tres uniforms por cuadro.
 */

export interface SceneHandle {
  dispose: () => void;
}

interface Callbacks {
  onLabel: (index: number, xPercent: number, yPercent: number) => void;
  onReady: () => void;
  onStop: () => void;
}

type Vec3 = [number, number, number];

const LAYERS = [1.75, 0, -1.75];
const HALF = 1.6;
const COLORS = {
  slab: "#1b2f69",
  deep: "#2c4a9c",
  blue: "#5b82ea",
  pale: "#dbe5ff",
  coral: "#ff7d4d"
};

/** Aleatorio con semilla: la escena siempre coincide con la imagen fija. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function buildBoxes() {
  const position: number[] = [];
  const size: number[] = [];
  const color: number[] = [];
  const stretch: number[] = [];
  const random = seeded(11);

  const add = (at: Vec3, dimensions: Vec3, hex: string, stretches = 0) => {
    position.push(...at);
    size.push(...dimensions);
    color.push(...new Color(hex).toArray());
    stretch.push(stretches);
  };

  const [ui, api, data] = LAYERS;
  LAYERS.forEach((y) => add([0, y - 0.05, 0], [HALF * 2 + 0.3, 0.05, HALF * 2 + 0.3], COLORS.slab, -1));

  // Interfaz: una ventana con barra, menu lateral, grafico y tarjetas.
  add([0, ui, -1.4], [3.1, 0.09, 0.3], COLORS.pale);
  add([-1.25, ui, 0.2], [0.6, 0.07, 2.7], COLORS.deep);
  add([0.35, ui, -0.45], [2.4, 0.07, 1.3], COLORS.blue);
  add([-0.45, ui, 0.95], [0.8, 0.12, 1.2], COLORS.pale);
  add([0.45, ui, 0.95], [0.8, 0.18, 1.2], COLORS.coral);
  add([1.28, ui, 0.95], [0.6, 0.12, 1.2], COLORS.pale);

  // API: nodos de una red.
  for (let x = 0; x < 7; x += 1) {
    for (let z = 0; z < 7; z += 1) {
      const big = random() > 0.8;
      const side = big ? 0.24 : 0.11;
      add([(x - 3) * 0.5, api, (z - 3) * 0.5], [side, side, side], big ? COLORS.pale : COLORS.blue);
    }
  }

  // Datos: bloques cuya altura cambia.
  for (let x = 0; x < 8; x += 1) {
    for (let z = 0; z < 8; z += 1) {
      const pick = random();
      const hex = pick > 0.95 ? COLORS.coral : pick > 0.65 ? COLORS.blue : COLORS.deep;
      add([(x - 3.5) * 0.42, data, (z - 3.5) * 0.42], [0.32, 0.12 + random() * 0.5, 0.32], hex, 1);
    }
  }

  return { position, size, color, stretch };
}

function buildLinks() {
  const random = seeded(29);
  const points: number[] = [];
  const at = (index: number) => (index - 3) * 0.5;

  for (let x = 0; x < 7; x += 1) {
    for (let z = 0; z < 7; z += 1) {
      if (x < 6 && random() > 0.3) points.push(at(x), 0.05, at(z), at(x + 1), 0.05, at(z));
      if (z < 6 && random() > 0.3) points.push(at(x), 0.05, at(z), at(x), 0.05, at(z + 1));
    }
  }

  const columns: [number, number][] = [
    [0, 0],
    [6, 0],
    [0, 6],
    [6, 6],
    [3, 6],
    [6, 3],
    [3, 1],
    [1, 4],
    [5, 5]
  ].map(([x, z]) => [at(x), at(z)]);
  columns.forEach(([x, z]) => points.push(x, LAYERS[2], z, x, LAYERS[0] - 0.05, z));

  return { points, columns };
}

function instancedBox(attributes: Record<string, [number[], number]>, count: number) {
  const box = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const geometry = new InstancedBufferGeometry();
  geometry.index = box.index;
  geometry.setAttribute("position", box.getAttribute("position"));
  geometry.setAttribute("normal", box.getAttribute("normal"));
  Object.entries(attributes).forEach(([name, [values, itemSize]]) =>
    geometry.setAttribute(name, new InstancedBufferAttribute(new Float32Array(values), itemSize))
  );
  geometry.instanceCount = count;
  return geometry;
}

export async function createScene(host: HTMLElement, callbacks: Callbacks): Promise<SceneHandle> {
  const renderer = new WebGPURenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  // Si el navegador pierde la GPU, vuelve la imagen fija en lugar de un hueco.
  let lost = false;
  renderer.onDeviceLost = () => {
    lost = true;
    callbacks.onStop();
  };
  await renderer.init();
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const time = uniform(0);
  const cursor = uniform(new Vector2(0, 0));
  const active = uniform(0);

  // Onda lenta mas una elevacion alrededor del cursor.
  const wave = (x: ReturnType<typeof float>, z: ReturnType<typeof float>) =>
    x
      .mul(1.4)
      .add(time.mul(0.9))
      .sin()
      .mul(z.mul(1.2).add(time.mul(0.7)).cos());
  const lift = (x: ReturnType<typeof float>, z: ReturnType<typeof float>) => {
    const dx = x.sub(cursor.x);
    const dz = z.sub(cursor.y);
    return dx.mul(dx).add(dz.mul(dz)).mul(-2.2).exp().mul(active);
  };

  // Sombreado plano por cara: no hace falta ninguna luz.
  const faceShade = normalLocal.y
    .max(0)
    .add(normalLocal.x.abs().mul(0.62))
    .add(normalLocal.z.abs().mul(0.4));

  const boxes = buildBoxes();
  const boxGeometry = instancedBox(
    {
      iPosition: [boxes.position, 3],
      iSize: [boxes.size, 3],
      iColor: [boxes.color, 3],
      iStretch: [boxes.stretch, 1]
    },
    boxes.stretch.length
  );
  const iPosition = attribute("iPosition", "vec3");
  const iSize = attribute("iSize", "vec3");
  const iStretch = attribute("iStretch", "float");
  const boxWave = wave(iPosition.x, iPosition.z);
  const boxLift = lift(iPosition.x, iPosition.z);
  const stretches = iStretch.max(0); // los datos crecen
  const floats = iStretch.abs().oneMinus(); // interfaz y nodos se elevan; las bases no se mueven
  const boxMaterial = new MeshBasicNodeMaterial();
  const height = iSize.y.mul(stretches.mul(boxWave.mul(0.35).add(boxLift.mul(1.4))).add(1));
  boxMaterial.positionNode = vec3(
    positionLocal.x.mul(iSize.x).add(iPosition.x),
    positionLocal.y
      .mul(height)
      .add(iPosition.y)
      .add(floats.mul(boxWave.mul(0.035).add(0.05).add(boxLift.mul(0.3)))),
    positionLocal.z.mul(iSize.z).add(iPosition.z)
  );
  boxMaterial.colorNode = attribute("iColor", "vec3").mul(faceShade);
  const boxMesh = new Mesh(boxGeometry, boxMaterial);

  const links = buildLinks();
  const linkGeometry = new BufferGeometry();
  linkGeometry.setAttribute("position", new Float32BufferAttribute(links.points, 3));
  const linkMaterial = new LineBasicNodeMaterial({
    color: COLORS.blue,
    transparent: true,
    opacity: 0.55
  });
  const linkMesh = new LineSegments(linkGeometry, linkMaterial);

  // Peticiones: suben y bajan por las columnas.
  const pulses = { column: [] as number[], phase: [] as number[], direction: [] as number[] };
  const random = seeded(5);
  links.columns.forEach(([x, z], index) => {
    for (let copy = 0; copy < 2; copy += 1) {
      pulses.column.push(x, z);
      pulses.phase.push(random());
      pulses.direction.push(index % 2);
    }
  });
  const pulseGeometry = instancedBox(
    { iColumn: [pulses.column, 2], iPhase: [pulses.phase, 1], iDirection: [pulses.direction, 1] },
    pulses.phase.length
  );
  const iColumn = attribute("iColumn", "vec2");
  const progress = fract(time.mul(0.14).add(attribute("iPhase", "float")));
  const travel = mix(progress, progress.oneMinus(), attribute("iDirection", "float"));
  const pulseMaterial = new MeshBasicNodeMaterial();
  pulseMaterial.positionNode = vec3(
    positionLocal.x.mul(0.07).add(iColumn.x),
    positionLocal.y.mul(0.2).add(mix(float(LAYERS[2]), float(LAYERS[0] - 0.25), travel)),
    positionLocal.z.mul(0.07).add(iColumn.y)
  );
  pulseMaterial.colorNode = uniform(new Color(COLORS.coral)).mul(faceShade.mul(0.5).add(0.5));
  const pulseMesh = new Mesh(pulseGeometry, pulseMaterial);

  const group = new Group();
  group.position.x = -0.55; // deja sitio a las etiquetas
  [boxMesh, linkMesh, pulseMesh].forEach((mesh) => {
    mesh.frustumCulled = false;
    group.add(mesh);
  });
  const scene = new Scene();
  scene.add(group);

  const camera = new PerspectiveCamera(24, 1, 1, 40);
  camera.position.set(0, 8.2, 13.5);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  const resize = () => {
    const side = host.clientWidth;
    if (!side) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(side, side);
  };
  resize();

  // Cursor
  const raycaster = new Raycaster();
  const ground = new Plane(new Vector3(0, 1, 0), 0);
  const inverse = new Matrix4();
  const hit = new Vector3();
  const pointer = new Vector2();
  const target = new Vector2();
  let hovering = 0;
  let tilt = 0;

  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2
    );
    tilt = (event.clientX / window.innerWidth - 0.5) * 0.3;
    hovering = Math.abs(pointer.x) < 1 && Math.abs(pointer.y) < 1 ? 1 : 0;
    if (!hovering) return;
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.applyMatrix4(inverse.copy(group.matrixWorld).invert());
    if (raycaster.ray.intersectPlane(ground, hit)) target.set(hit.x, hit.z);
  };

  // Bucle
  const anchor = new Vector3();
  let previous = 0;
  let frames = 0;
  let measured = 0;
  let disposed = false;
  let running = false;

  const updateLabels = () =>
    LAYERS.forEach((y, index) => {
      anchor
        .set(HALF + 0.15, y, HALF + 0.15)
        .applyMatrix4(group.matrixWorld)
        .project(camera);
      callbacks.onLabel(index, (anchor.x + 1) * 50, (1 - anchor.y) * 50);
    });

  const frame = (now: number) => {
    const elapsed = previous ? now - previous : 16;
    const delta = Math.min(elapsed, 100) / 1000;
    previous = now;

    time.value += delta;
    const ease = 1 - Math.exp(-delta * 5);
    cursor.value.lerp(target, ease);
    active.value += (hovering - active.value) * ease;
    const angle = Math.PI / 4 + Math.sin(time.value * 0.25) * 0.08 + tilt;
    group.rotation.y = frames ? group.rotation.y + (angle - group.rotation.y) * ease : Math.PI / 4;
    group.updateMatrixWorld();
    updateLabels();
    void renderer.render(scene, camera);

    frames += 1;
    if (frames === 2 && !lost) callbacks.onReady();
    // Tras compilar los shaders se miden 40 cuadros; por debajo de ~22 fps vuelve la imagen fija.
    if (frames > 15 && frames <= 55) measured += elapsed;
    if (frames === 55 && measured / 40 > 45) callbacks.onStop();
  };

  let onScreen = true;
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
    [boxGeometry, linkGeometry, pulseGeometry].forEach((geometry) => geometry.dispose());
    [boxMaterial, linkMaterial, pulseMaterial].forEach((material) => material.dispose());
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
