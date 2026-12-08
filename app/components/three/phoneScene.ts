/*
  The featured app's three phones as real geometry. Loaded on demand by
  FeaturedPhones.tsx, so nothing here is in the page's first bundle.

  Three ideas carry the whole file:
  1. One world unit is one CSS pixel. The camera sits at the distance where
     that is true at z = 0, so each phone can be placed straight from the
     bounding box of the CSS phone it replaces.
  2. The screens are unlit (a screen makes its own light) and take their
     textures from the screenshots the page has already fetched.
  3. It draws only while something is moving. At rest there is no frame loop.
*/
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { tiltFor, type Pointer } from "./tilt";

export type PhoneSpec = {
  /** The CSS phone this one stands in for; its box sets size and position. */
  el: HTMLElement;
  /** The screenshot already loaded inside it. */
  img: HTMLImageElement;
  /** Roll in the plane of the screen, radians, counter-clockwise. */
  roll: number;
  /** Turn about the vertical axis, radians. Positive faces it to the right. */
  yaw: number;
  /** How far behind the centre phone it sits, in phone widths. */
  setback: number;
};

export type PhoneScene = {
  /** Pointer position over the panel, each axis -1 to 1. */
  setPointer: (x: number, y: number) => void;
  /** Re-read the CSS layout after the stage changes size. */
  resize: () => void;
  dispose: () => void;
};

type Options = {
  canvas: HTMLCanvasElement;
  phones: PhoneSpec[];
  /** Colour of the glass border around the screen. */
  bezel: string;
  /** Called if the browser takes the GL context away. */
  onContextLost: () => void;
};

/* Phone proportions, in phone widths. */
const HEIGHT = 2868 / 1320;
const THICKNESS = 0.105;
const CORNER = 0.18;
const EDGE = 0.014;
const BEZEL = 0.03;

const FOV = 28;
/** Higher is snappier. 6 settles in about half a second. */
const STIFFNESS = 6;
const SETTLED = 0.0005;

function roundedRect(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x + w, y + h - r);
  shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(x + r, y + h);
  shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + r);
  shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return shape;
}

/** The slab: an extruded rounded rectangle with a small chamfer. */
function bodyGeometry() {
  const geometry = new THREE.ExtrudeGeometry(
    roundedRect(1 - EDGE * 2, HEIGHT - EDGE * 2, CORNER - EDGE),
    {
      depth: THICKNESS - EDGE * 2,
      bevelEnabled: true,
      bevelThickness: EDGE,
      bevelSize: EDGE,
      bevelSegments: 4,
      curveSegments: 24,
    },
  );
  geometry.center();
  return geometry;
}

/** The screen: a flat rounded rectangle whose UVs span the whole image. */
function screenGeometry() {
  const w = 1 - BEZEL * 2;
  const h = HEIGHT - BEZEL * 2;
  const geometry = new THREE.ShapeGeometry(roundedRect(w, h, CORNER - BEZEL), 24);
  // ShapeGeometry writes raw x,y into uv. Rescale them to 0..1.
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  }
  uv.needsUpdate = true;
  return geometry;
}

/*
  A texture needs the image at its real pixel size. The <img> on the page
  reports its layout size instead (it is a responsive `fill` image), so load
  the URL the browser already picked into a detached image. It comes straight
  from the HTTP cache.
*/
async function pixels(img: HTMLImageElement) {
  if (!img.complete) {
    await new Promise<void>((resolve, reject) => {
      img.addEventListener("load", () => resolve(), { once: true });
      img.addEventListener("error", () => reject(new Error("screenshot failed to load")), { once: true });
    });
  }
  const copy = new Image();
  copy.decoding = "async";
  copy.src = img.currentSrc || img.src;
  await copy.decode();
  return copy;
}

export async function createPhoneScene({
  canvas,
  phones,
  bezel,
  onContextLost,
}: Options): Promise<PhoneScene> {
  const images = await Promise.all(phones.map((p) => pixels(p.img)));

  // Throws when WebGL is unavailable; the caller keeps the CSS phones.
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 10);

  // Soft studio reflections for the metal frame, baked once from a tiny room.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-0.5, 0.9, 1);
  scene.add(key);

  const body = bodyGeometry();
  const screen = screenGeometry();
  const glass = new THREE.MeshStandardMaterial({ color: bezel, roughness: 0.25, metalness: 0 });
  // The frame is the bezel colour lifted toward grey, so its edge catches light.
  const metal = new THREE.MeshStandardMaterial({
    color: new THREE.Color(bezel).lerp(new THREE.Color(0x8a90a0), 0.3),
    roughness: 0.35,
    metalness: 0.9,
  });

  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const textures: THREE.Texture[] = [];
  const screens: THREE.MeshBasicMaterial[] = [];

  // Everything hangs off one rig, so a single rotation tilts the whole fan.
  const rig = new THREE.Group();
  scene.add(rig);

  const models = phones.map((spec, i) => {
    const texture = new THREE.Texture(images[i]);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = anisotropy;
    texture.needsUpdate = true;
    textures.push(texture);

    const lit = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    screens.push(lit);

    const phone = new THREE.Group();
    // ExtrudeGeometry groups: 0 is the front and back caps, 1 is the sides.
    phone.add(new THREE.Mesh(body, [glass, metal]));
    const face = new THREE.Mesh(screen, lit);
    face.position.z = THICKNESS / 2 + 0.002;
    phone.add(face);
    rig.add(phone);
    return { spec, phone };
  });

  function layout() {
    const box = canvas.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    renderer.setSize(box.width, box.height, false);

    // The distance at which the view is exactly box.height units tall at z = 0.
    const distance = box.height / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    camera.aspect = box.width / box.height;
    camera.position.set(0, 0, distance);
    camera.near = distance / 10;
    camera.far = distance * 4;
    camera.updateProjectionMatrix();

    for (const { spec, phone } of models) {
      const r = spec.el.getBoundingClientRect();
      const width = spec.el.offsetWidth;
      phone.position.set(
        r.left + r.width / 2 - (box.left + box.width / 2),
        -(r.top + r.height / 2 - (box.top + box.height / 2)),
        -spec.setback * width,
      );
      phone.scale.setScalar(width);
      phone.rotation.set(0, spec.yaw, spec.roll);
    }
  }

  const target: Pointer = { x: 0, y: 0 };
  const current: Pointer = { x: 0, y: 0 };
  let raf = 0;
  let last = 0;

  function frame(now: number) {
    raf = 0;
    // Clamped, because the first frame after a rest sees a long gap.
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    // Exponential approach: the same feel at 60Hz and 120Hz.
    const k = 1 - Math.exp(-dt * STIFFNESS);
    current.x += (target.x - current.x) * k;
    current.y += (target.y - current.y) * k;

    const tilt = tiltFor(current);
    rig.rotation.set(tilt.rotX, tilt.rotY, 0);
    renderer.render(scene, camera);

    const moving =
      Math.abs(target.x - current.x) > SETTLED || Math.abs(target.y - current.y) > SETTLED;
    if (moving) invalidate();
  }

  function invalidate() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  const lost = (event: Event) => {
    event.preventDefault();
    onContextLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  layout();
  // Draw once now, so the caller can swap the CSS phones out without a gap.
  frame(performance.now());

  return {
    setPointer(x, y) {
      target.x = THREE.MathUtils.clamp(x, -1, 1);
      target.y = THREE.MathUtils.clamp(y, -1, 1);
      invalidate();
    },
    resize() {
      layout();
      invalidate();
    },
    dispose() {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", lost);
      body.dispose();
      screen.dispose();
      glass.dispose();
      metal.dispose();
      screens.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      environment.dispose();
      renderer.dispose();
    },
  };
}
