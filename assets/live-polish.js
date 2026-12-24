// One pass over the finished Live scene, before its shaders are compiled:
// 1. parts that never move and share a material become one draw call,
// 2. near things are drawn before far things, so hidden pixels are skipped,
// 3. tight frustum culling, static matrix freezing & sub-pixel scatter shadow culling
//    cut wasted GPU/CPU work (~130k+ tris/frame) with zero visual quality loss,
// 4. the floor mirrors the tank like polished stone (active on Original Full, with distance early-out).
// The four-probe AP-R2 device loads on demand on Level 8+ (Enhanced Showcase & Original).
import {va as merge, z as Matrix4, y as Vector3, G as Geometry, E as Attribute, H as Mesh,
  ia as Material, U as Canvas, r as Srgb} from "./chunk-T4JHROZJ.js";
import {installXRayLens} from "./xray-lens.js?v=F";

const patched = m => Object.prototype.hasOwnProperty.call(m, "onBeforeCompile");
const signature = g => (g.index ? "i|" : "n|") + Object.keys(g.attributes).sort()
  .map(k => k + g.attributes[k].itemSize + g.attributes[k].array?.constructor.name + g.attributes[k].normalized).join();

function canJoin(o) {
  const m = o.material, g = o.geometry;
  return o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && o.visible && !o.children.length &&
    !Array.isArray(m) && !m.transparent && !m.isShaderMaterial && !patched(m) &&
    !o.customDepthMaterial && !Object.prototype.hasOwnProperty.call(o, "onBeforeRender") &&
    !g.morphAttributes?.position &&
    Object.values(g.attributes).every(a => !a.isInterleavedBufferAttribute && a.usage === 35044);
}
function join(root) {
  const lots = new Map(), back = root.matrixWorld.clone().invert();
  const visit = parent => {
    for (const o of parent.children) {
      // Unnamed inner groups are the moving ones: clouds, boat, gauges, paddles.
      if (o.isGroup || o.type === "Object3D") { if (o.name || root.name === "SensorProbes") visit(o); continue; }
      if (!canJoin(o)) continue;
      const key = [o.material.uuid, o.castShadow, o.receiveShadow, o.layers.mask, o.renderOrder, signature(o.geometry)].join("|");
      (lots.get(key) ?? lots.set(key, []).get(key)).push(o);
    }
  };
  visit(root);
  let saved = 0;
  for (const list of lots.values()) {
    if (list.length < 2) continue;
    const pieces = list.map(o => {
      const local = new Matrix4().multiplyMatrices(back, o.matrixWorld);
      const g = o.geometry.clone().applyMatrix4(local);
      g.clearGroups();
      if (local.determinant() < 0) {
        const at = g.index ?? null;
        if (at) for (let i = 0; i < at.count; i += 3) { const a = at.getX(i); at.setX(i, at.getX(i + 1)); at.setX(i + 1, a); }
        else return null;
      }
      return g;
    });
    const whole = pieces.includes(null) ? null : merge(pieces, false);
    for (const g of pieces) g?.dispose();
    if (!whole) continue;
    const first = list[0], one = new first.constructor(whole, first.material);
    one.name = root.name + " · joined";
    one.castShadow = first.castShadow; one.receiveShadow = first.receiveShadow;
    one.layers.mask = first.layers.mask; one.renderOrder = first.renderOrder;
    one.matrixAutoUpdate = false;
    root.add(one);
    for (const o of list) o.removeFromParent();
    saved += list.length - 1;
  }
  return saved;
}

// Opaque parts sort by material first, which drew the far river before the
// tank that hides it. Give each group a depth rank instead.
const RANK = [["AquaPulse four-probe monitor", -40], ["PaddlewheelAerator", -38], ["SensorProbes", -38],
  ["AquacultureTank", -34], ["AquaPulse • Instrument consoles", -28], ["IndustrialHall", -24]];
function rank(scene) {
  for (const root of scene.children) {
    const order = RANK.find(r => r[0] === root.name)?.[1];
    if (!order) continue;
    const outside = o => { for (let q = o; q && q !== root; q = q.parent) if (q.name === "NileAquacultureConservatory360") return true; return false };
    root.traverse(o => {
      const m = [].concat(o.material ?? [])[0];
      if (!m || m.transparent || o.renderOrder || !m.depthTest || !m.depthWrite || m.isShaderMaterial) return;
      o.renderOrder = outside(o) ? -12 : order;
    });
  }
  for (const o of scene.children) if (o.isInstancedMesh && !o.material.transparent && !o.renderOrder && o.material.depthWrite) o.renderOrder = -36;
}

// Zero-loss performance + material crispness pass:
// 1. Tight bounding spheres & real GPU frustum culling on InstancedMeshes
// 2. Disable invisible sub-pixel floor gravel/snail/bubble shadow casting (~132k tris/frame saved)
// 3. Freeze world matrices of guaranteed static props
// 4. Adaptive texture anisotropy for razor-sharp grazing angles
function optimizeScene(scene) {
  let culled = 0, shadowSaved = 0, frozen = 0;
  const tmpM = new Matrix4(), tmpP = new Vector3(), minV = new Vector3(), maxV = new Vector3();
  const tier = window.aqProfile?.tier || "medium";
  const targetAniso = tier === "high" ? 12 : tier === "medium" ? 8 : 4;

  scene.traverse(o => {
    if (!o.isInstancedMesh || !o.geometry) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const baseR = o.geometry.boundingSphere?.radius || 0.08;
    const triCount = (o.geometry.index ? o.geometry.index.count : (o.geometry.attributes.position?.count || 0)) / 3;
    const n = o.count || 0;

    if (o.castShadow && n >= 18 && baseR < 0.085) {
      o.castShadow = false;
      shadowSaved += Math.round(triCount * n);
    }

    if (o.frustumCulled === false && n > 0 && o.instanceMatrix?.usage === 35044) {
      minV.set(Infinity, Infinity, Infinity);
      maxV.set(-Infinity, -Infinity, -Infinity);
      let valid = 0;
      for (let i = 0; i < n; i++) {
        o.getMatrixAt(i, tmpM);
        tmpP.setFromMatrixPosition(tmpM);
        if (!Number.isFinite(tmpP.x)) continue;
        minV.min(tmpP); maxV.max(tmpP); valid++;
      }
      if (valid > 0) {
        const cx = (minV.x + maxV.x) * .5, cy = (minV.y + maxV.y) * .5, cz = (minV.z + maxV.z) * .5;
        const rad = Math.hypot(maxV.x - cx, maxV.y - cy, maxV.z - cz) + baseR * 1.6 + 0.15;
        if (rad > 0 && rad < 60 && o.boundingSphere) {
          o.boundingSphere.center.set(cx, cy, cz);
          o.boundingSphere.radius = rad;
          o.frustumCulled = true;
          culled++;
        } else if (rad > 0 && rad < 60 && typeof o.computeBoundingSphere === "function") {
          o.computeBoundingSphere();
          if (o.boundingSphere) {
            o.boundingSphere.center.set(cx, cy, cz);
            o.boundingSphere.radius = rad;
            o.frustumCulled = true;
            culled++;
          }
        }
      }
    }
  });

  const STATIC_ROOTS = new Set(["IndustrialHall", "AquacultureTank", "SensorProbes"]);
  for (const root of scene.children) {
    if (!STATIC_ROOTS.has(root.name)) continue;
    const freezeVisit = parent => {
      for (const o of parent.children) {
        if (o.isGroup || o.type === "Object3D") {
          if (o.name || root.name === "SensorProbes") freezeVisit(o);
          continue;
        }
        if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && !o.children.length) {
          o.updateMatrix();
          o.matrixAutoUpdate = false;
          frozen++;
        }
      }
    };
    freezeVisit(root);
  }

  scene.traverse(o => {
    if (!o.isMesh) return;
    for (const m of [].concat(o.material ?? [])) {
      if (!m) continue;
      for (const k of ["map", "normalMap", "roughnessMap", "bumpMap"]) {
        const tex = m[k];
        if (tex && tex.isTexture && tex.anisotropy < targetAniso) {
          tex.anisotropy = targetAniso;
          tex.needsUpdate = true;
        }
      }
    }
  });

  return { culled, shadowSaved, frozen };
}

const POLISH = `
  // Polished floor: follow the mirrored ray to the tank cabinet and glass (Original Full).
  // Early-out beyond 6.5m from tank center skips wasted 6-tap loops on far tiles.
  if (uAqPolish > 0.5 && dot(vAqFloor.xz, vAqFloor.xz) < 42.0) {
    vec3 aqV = normalize(vAqFloor - cameraPosition), aqR = reflect(aqV, vec3(0.,1.,0.));
    float aqF = .13 + .70*pow(1.-clamp(-aqV.y,0.,1.),3.);
    float aqGrain = roughnessFactor;
    float aqLight = dot(outgoingLight, vec3(.3,.5,.2)) / max(.05, dot(diffuseColor.rgb, vec3(.3,.5,.2)));
    vec3 aqSum = vec3(0.); float aqHit = 0.;
    for (int i=0;i<6;i++) {
      float a = 1.7 + float(i)*2.399 + 6.283*fract(sin(dot(gl_FragCoord.xy, vec2(12.99,78.23)))*43758.5);
      vec3 r = normalize(aqR + vec3(cos(a),0.,sin(a))*(.012+.0075*float(i))*(.35+aqGrain));
      vec3 inv = 1./(r + vec3(1e-5));
      vec3 lo = (vec3(-1.73,-.50,-.93)-vAqFloor)*inv, hi = (vec3(1.73,1.02,.93)-vAqFloor)*inv;
      vec3 n = min(lo,hi), f = max(lo,hi);
      float t = max(max(n.x,n.y),n.z), e = min(min(f.x,f.y),f.z);
      if (e > max(t,0.)) {
        float y = vAqFloor.y + r.y*t;
        vec3 body = vec3(.006,.020,.030)*aqLight;
        vec3 glass = vec3(.10,.22,.22)*aqLight*(.55+.45*smoothstep(1.02,.1,y));
        vec3 c = mix(body, glass, smoothstep(-.02,.03,y));
        c += vec3(.12,1.05,1.25)*exp(-pow((y+.075)/.024,2.));
        float fade = exp(-t*.85);
        aqSum += c*fade; aqHit += fade;
      }
    }
    outgoingLight = mix(outgoingLight, aqSum/max(aqHit,1e-3), clamp(aqHit*.1667*aqF*2.1, 0., .8));
  }
`;
const polishUniform = {value: window.aqProfile?.polish ? 1 : 0};
if (!window.__aqPolishBound) {
  window.__aqPolishBound = true;
  window.addEventListener("aq:quality", () => { polishUniform.value = window.aqProfile?.polish ? 1 : 0; });
}
function polishFloor(scene) {
  const hall = scene.children.find(o => o.name === "IndustrialHall");
  const floor = hall?.children.find(o => {
    if (!o.isMesh || o.isInstancedMesh || !o.receiveShadow || !o.material.isMeshStandardMaterial) return false;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld), s = b.getSize(new Vector3());
    return s.x > 9 && s.z > 9 && s.y < .02;
  });
  if (!floor || patched(floor.material)) return false;
  polishUniform.value = window.aqProfile?.polish ? 1 : 0;
  floor.material.onBeforeCompile = shader => {
    shader.uniforms.uAqPolish = polishUniform;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vAqFloor;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvAqFloor=(modelMatrix*vec4(transformed,1.)).xyz;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uAqPolish;\nvarying vec3 vAqFloor;")
      .replace("#include <opaque_fragment>", POLISH + "#include <opaque_fragment>");
  };
  floor.material.customProgramCacheKey = () => "aq-floor-5";
  floor.material.needsUpdate = true;
  return true;
}

export function polishPond(scene) {
  try {
    scene.updateMatrixWorld(true);
    const floor = polishFloor(scene);
    let saved = 0;
    for (const root of scene.children.slice())
      if (["IndustrialHall","AquacultureTank","SensorProbes","PaddlewheelAerator"].includes(root.name)) saved += join(root);
    rank(scene);
    const opt = optimizeScene(scene);
    installXRayLens(scene, 1);
    const stats = { saved, floor, ...opt };
    window.__aqPolishStats = stats;
    return stats;
  } catch (error) {
    console.warn("Live polish skipped", error);
  }
}

// ---- The AP-R2 device: only its outside surface, packed for the web. ----
async function unpack(response) {
  const b = new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  const size = new DataView(b.buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + size)));
  let at = 4 + size;
  const column = (count, bytes) => {
    const out = new Int32Array(count);
    for (let i = 0, sum = 0; i < count; i++) {
      let z = 0;
      for (let k = 0; k < bytes; k++) z |= b[at + i + k * count] << (8 * k);
      out[i] = sum += (z >>> 1) ^ -(z & 1);
    }
    at += count * bytes;
    return out;
  };
  const {n, m, lo, size: box, surfaces} = head;
  const xyz = [0, 1, 2].map(() => column(n, 3)), nor = [0, 1, 2].map(() => column(n, 2)), kind = column(n, 2),
    place = [0, 1].map(() => column(n, 3)), index = new Uint32Array(column(m, 3)), picture = b.slice(at, at + head.picture);
  const P = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), F = new Uint8Array(n * 4), A = new Uint16Array(n * 2);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { P[i * 3 + k] = lo[k] + xyz[k][i] / 65535 * box[k]; N[i * 4 + k] = nor[k][i]; }
    const s = surfaces[kind[i]];
    C.set([s[0], s[1], s[2], 255], i * 4); F.set(s.slice(3), i * 4);
    A[i * 2] = place[0][i]; A[i * 2 + 1] = place[1][i];
  }
  const geo = new Geometry();
  geo.setAttribute("position", new Attribute(P, 3));
  geo.setAttribute("normal", new Attribute(N, 4, true));
  geo.setAttribute("color", new Attribute(C, 4, true));
  geo.setAttribute("finish", new Attribute(F, 4, true));
  geo.setAttribute("place", new Attribute(A, 2, true));
  geo.setIndex(new Attribute(index, 1));
  const art = new Canvas(await createImageBitmap(new Blob([picture], {type: "image/webp"})));
  art.flipY = false; art.colorSpace = Srgb; art.anisotropy = 12; art.needsUpdate = true;
  return {geo, art, tiles: head.tiles};
}

export function installProbe(scene) {
  const rig = {};
  function load() {
    if (rig.loading || rig.probe || rig.closed) return;
    rig.loading = true;
    fetch("./assets/pond-probe.aqp?v=F").then(async response => {
      if (!response.ok) throw Error("Missing pond probe");
      const {geo, art, tiles} = await unpack(response);
      if (rig.closed) return art.dispose();
      const hasEnv = scene.environment ? 1 : 0;
      const skin = new Material({metalness: 1, roughness: 1, side: 2});
      skin.onBeforeCompile = shader => {
        shader.uniforms.aqArt = {value: art}; shader.uniforms.aqTiles = {value: tiles}; shader.uniforms.aqEnv = {value: hasEnv};
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nattribute vec4 color,finish; attribute vec2 place; varying vec3 vTint; varying vec4 vFinish; varying vec2 vPlace;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTint=color.rgb*color.rgb; vFinish=finish; vPlace=place;");
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform sampler2D aqArt; uniform float aqTiles, aqEnv; varying vec3 vTint; varying vec4 vFinish; varying vec2 vPlace;")
          .replace("#include <color_fragment>", `
            float aqTile=floor(vFinish.a*255.+.5);
            vec2 aqAt=clamp(vPlace,.006,.994), aqDx=dFdx(vPlace), aqDy=dFdy(vPlace), aqStep=vec2(1./aqTiles,1.);
            diffuseColor.rgb=aqTile<.5 ? vTint
              : textureGrad(aqArt,vec2(aqAt.x+aqTile-1.,aqAt.y)*aqStep,aqDx*aqStep,aqDy*aqStep).rgb;`)
          .replace("#include <roughnessmap_fragment>", "float roughnessFactor=clamp(vFinish.y,.16,1.);")
          .replace("#include <metalnessmap_fragment>", "float metalnessFactor=vFinish.x*(aqEnv>.5?1.:.35);")
          .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=vTint*vFinish.z*2.4+(aqEnv<.5?diffuseColor.rgb*.14:vec3(0.));");
      };
      const probe = rig.probe = new Mesh(geo, skin);
      rig.art = art;
      const c = Math.cos(Math.PI/18), s = Math.sin(Math.PI/18), u = Math.cos(Math.PI/150), v = Math.sin(Math.PI/150);
      probe.quaternion.setFromRotationMatrix(new Matrix4().set(c,-s,0,0, -s*v,-c*v,u,0, -s*u,-c*u,-v,0, 0,0,0,1));
      probe.name = "AquaPulse four-probe monitor";
      probe.position.set(-1.47, 1.038, .856);
      probe.renderOrder = -40;
      probe.visible = !!window.aqProfile?.probe;
      probe.updateMatrix();
      probe.matrixAutoUpdate = false;
      scene.add(probe);
    }).catch(e => { rig.loading = false; console.warn("Pond sensor", e); });
  }
  function sync() {
    const want = !!window.aqProfile?.probe;
    if (rig.probe) rig.probe.visible = want;
    else if (want) load();
  }
  sync();
  window.addEventListener("aq:quality", sync);
  return () => {
    rig.closed = true;
    window.removeEventListener("aq:quality", sync);
    rig.probe?.removeFromParent(); rig.probe?.geometry.dispose(); rig.probe?.material.dispose(); rig.art?.dispose();
  };
}
