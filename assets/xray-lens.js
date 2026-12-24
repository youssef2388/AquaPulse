// Real-time 3D Thermal & Dissolved-Oxygen X-Ray Vision Lens (GitHub Web Live 3D)
// Zero GPU/CPU cost when OFF; toggled from Graphics Settings, World & Cam drawer, or key T in #live.
import {
  J as ShaderMaterial,
  N as Group,
  H as Mesh,
  R as InstancedMesh,
  I as BoxGeometry,
  ca as PlaneGeometry,
  X as CylinderGeometry,
  da as RingGeometry
} from "./chunk-T4JHROZJ.js";

const ADDITIVE = 2, DOUBLE = 2;

const VOL_VERT = `
  varying vec3 vW;
  varying vec3 vN;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const VOL_FRAG = `
  uniform float uTime, uTemp, uDo, uAerator;
  varying vec3 vW;
  varying vec3 vN;
  void main(){
    float h = clamp((vW.y - 0.04) / 1.06, 0.0, 1.0);
    vec3 V = normalize(cameraPosition - vW);
    float fres = pow(1.0 - abs(dot(normalize(vN), V)), 1.45);

    float heatNorm = clamp((uTemp - 23.0) / 9.5, 0.0, 1.0);
    float wave = sin(vW.x * 3.8 + uTime * 1.4) * cos(vW.z * 4.2 - uTime * 1.1) * 0.05;
    float surfBand = smoothstep(0.42 - heatNorm * 0.22, 0.96, h + wave);

    float hypox = clamp((6.5 - uDo) / 3.8, 0.0, 1.0);
    float midBand = (1.0 - smoothstep(0.14, 0.92, h)) * (0.48 + 0.52 * sin(vW.x * 2.8 - uTime * 1.1 + vW.z * 3.3) * 0.5 + 0.5);

    vec3 dAer = (vW - vec3(1.12, 0.94, 0.0)) * vec3(0.72, 1.02, 1.12);
    float swirl = sin(atan(dAer.z, dAer.x) * 3.0 - uTime * (2.6 + uAerator * 3.4) + vW.y * 7.5) * 0.18;
    float plume = clamp(exp(-dot(dAer, dAer) * 1.25) * (0.76 + 0.52 * uAerator + swirl), 0.0, 1.0);

    vec3 coolDeep  = vec3(0.04, 0.30, 0.68);
    vec3 oxyCyan   = vec3(0.14, 0.95, 1.00);
    vec3 oxyLime   = vec3(0.76, 0.98, 0.42);
    vec3 warmGold  = vec3(1.00, 0.64, 0.08);
    vec3 hotRed    = vec3(1.00, 0.12, 0.08);
    vec3 hypoxMag  = vec3(0.98, 0.10, 0.52);

    vec3 surfCol = mix(warmGold, hotRed, smoothstep(0.32, 0.85, heatNorm));
    vec3 baseCol = mix(coolDeep, hypoxMag, hypox * 0.94);
    vec3 col = mix(baseCol, surfCol, surfBand * (0.64 + 0.36 * heatNorm));

    vec3 aerCol = mix(oxyCyan, oxyLime, 0.38 + 0.38 * sin(uTime * 2.4 + vW.y * 8.0));
    col = mix(col, aerCol, plume * 0.90);

    float iso = smoothstep(0.92, 1.0, abs(sin(vW.y * 24.0 + wave * 12.0)));
    col += mix(vec3(0.28, 0.86, 0.96), warmGold, surfBand) * iso * 0.20;
    col += mix(oxyCyan, surfCol, surfBand) * fres * 0.42;

    col *= 0.68;
    float alpha = clamp(0.09 + fres * 0.26 + surfBand * (0.12 + heatNorm * 0.16) + hypox * midBand * 0.18 + plume * 0.18 + iso * 0.08, 0.0, 0.50);
    gl_FragColor = vec4(col, alpha);
  }
`;

const SURF_VERT = `
  uniform float uTime;
  varying vec3 vW;
  varying vec2 vUv;
  void main(){
    vUv = uv;
    vec3 p = position;
    p.z += sin(p.x * 4.5 + uTime * 2.0) * 0.008 + cos(p.y * 5.2 - uTime * 1.7) * 0.006;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SURF_FRAG = `
  uniform float uTime, uTemp, uDo, uAerator;
  varying vec3 vW;
  varying vec2 vUv;
  void main(){
    float heatNorm = clamp((uTemp - 23.0) / 9.5, 0.0, 1.0);
    float dAer = length(vW.xz - vec2(1.12, 0.0));
    float wake = exp(-dAer * dAer * 1.38) * (0.82 + 0.45 * uAerator);
    float ring = sin(dAer * 16.0 - uTime * (4.0 + uAerator * 3.5)) * 0.5 + 0.5;
    float hotWave = sin(vW.x * 3.2 - uTime * 0.8) * cos(vW.z * 3.8 + uTime * 0.6) * 0.5 + 0.5;

    vec3 warm = mix(vec3(1.00, 0.62, 0.08), vec3(1.0, 0.12, 0.08), smoothstep(0.28, 0.80, heatNorm));
    vec3 cool = mix(vec3(0.14, 0.94, 1.00), vec3(0.78, 0.98, 0.44), ring * 0.58);
    vec3 col = mix(warm * (0.82 + 0.30 * hotWave), cool, clamp(wake, 0.0, 1.0));

    float contour = smoothstep(0.92, 1.0, abs(sin((dAer * 4.2 + hotWave * 0.6) * 3.14159)));
    col += vec3(0.82, 0.96, 1.0) * contour * 0.24;
    col *= 0.72;

    float edge = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x) * smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
    float alpha = (0.20 + heatNorm * 0.20 + wake * 0.22 + contour * 0.10) * edge;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.54));
  }
`;

const VORTEX_VERT = `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const VORTEX_FRAG = `
  uniform float uTime, uAerator;
  varying vec2 vUv;
  void main(){
    float spin = uTime * (2.6 + uAerator * 4.2);
    float helix1 = sin(vUv.x * 18.85 - vUv.y * 12.0 - spin) * 0.5 + 0.5;
    float helix2 = sin(vUv.x * 31.41 + vUv.y * 8.0 - spin * 1.4) * 0.5 + 0.5;
    float fadeY = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
    vec3 col = mix(vec3(0.14, 0.88, 0.96), vec3(0.70, 0.94, 0.42), helix1) * 0.72;
    float alpha = fadeY * (0.10 + 0.32 * pow(helix1, 2.0) + 0.12 * helix2) * (0.60 + 0.40 * uAerator);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.52));
  }
`;

const FISH_VERT = `
  varying vec3 vN;
  varying vec3 vV;
  void main(){
    vec3 expPos = position + normal * 0.015;
    vec4 mv = vec4(expPos, 1.0);
    #ifdef USE_INSTANCING
      mv = instanceMatrix * mv;
    #endif
    vec4 wp = modelMatrix * mv;
    vec3 wn = normal;
    #ifdef USE_INSTANCING
      wn = mat3(instanceMatrix) * wn;
    #endif
    vN = normalize(mat3(modelMatrix) * wn);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FISH_FRAG = `
  uniform float uTime, uTemp, uDo;
  varying vec3 vN;
  varying vec3 vV;
  void main(){
    float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.4);
    float stress = clamp(max((uTemp - 27.6) / 5.5, (5.8 - uDo) / 3.4), 0.0, 1.0);
    float pulse = 0.80 + 0.20 * sin(uTime * (3.2 + stress * 5.2));
    vec3 calm = vec3(0.24, 0.98, 0.92);
    vec3 warn = vec3(1.00, 0.70, 0.14);
    vec3 crit = vec3(1.00, 0.14, 0.44);
    vec3 col = stress < 0.5 ? mix(calm, warn, stress * 2.0) : mix(warn, crit, (stress - 0.5) * 2.0);
    float alpha = (0.28 + fres * 0.86) * pulse * (0.72 + 0.28 * stress);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`;

export function installXRayLens(scene, layer = 1) {
  const wasOn = !!window.__aqXRay?.on;
  window.__aqXRay?.dispose?.();

  const group = new Group();
  group.name = "AquaPulseThermalXRay";
  group.visible = false;

  const uniforms = {
    uTime: { value: 0 },
    uTemp: { value: 26.8 },
    uDo: { value: 7.0 },
    uAerator: { value: 0.45 }
  };

  const volGeo = new BoxGeometry(3.17, 1.05, 1.57);
  const volMat = new ShaderMaterial({
    uniforms, vertexShader: VOL_VERT, fragmentShader: VOL_FRAG,
    transparent: true, depthWrite: false, side: DOUBLE, blending: ADDITIVE
  });
  const volMesh = new Mesh(volGeo, volMat);
  volMesh.position.set(0, 0.565, 0);
  volMesh.renderOrder = 30;
  volMesh.layers.set(layer);
  group.add(volMesh);

  const surfGeo = new PlaneGeometry(3.16, 1.56, 36, 18);
  const surfMat = new ShaderMaterial({
    uniforms, vertexShader: SURF_VERT, fragmentShader: SURF_FRAG,
    transparent: true, depthWrite: false, side: DOUBLE, blending: ADDITIVE
  });
  const surfMesh = new Mesh(surfGeo, surfMat);
  surfMesh.rotation.x = -Math.PI / 2;
  surfMesh.position.set(0, 1.095, 0);
  surfMesh.renderOrder = 32;
  surfMesh.layers.set(layer);
  group.add(surfMesh);

  const vortGeo = new CylinderGeometry(0.44, 0.13, 0.78, 28, 1, true);
  const vortMat = new ShaderMaterial({
    uniforms, vertexShader: VORTEX_VERT, fragmentShader: VORTEX_FRAG,
    transparent: true, depthWrite: false, side: DOUBLE, blending: ADDITIVE
  });
  const vortMesh = new Mesh(vortGeo, vortMat);
  vortMesh.position.set(1.12, 0.70, 0);
  vortMesh.renderOrder = 33;
  vortMesh.layers.set(layer);
  group.add(vortMesh);

  const ringGeos = [];
  const ringMeshes = [0, 1].map(i => {
    const rg = new RingGeometry(0.18 + i * 0.20, 0.25 + i * 0.22, 32);
    ringGeos.push(rg);
    const rm = new Mesh(rg, vortMat);
    rm.rotation.x = -Math.PI / 2;
    rm.position.set(1.12, 1.06 - i * 0.22, 0);
    rm.renderOrder = 33;
    rm.layers.set(layer);
    group.add(rm);
    return rm;
  });

  let fishSource = null, fishAura = null, fishMat = null;
  scene.traverse(o => {
    if (!fishSource && o.isInstancedMesh && o.count === 24) fishSource = o;
  });
  if (fishSource) {
    fishMat = new ShaderMaterial({
      uniforms, vertexShader: FISH_VERT, fragmentShader: FISH_FRAG,
      transparent: true, depthWrite: false, blending: ADDITIVE
    });
    fishAura = new InstancedMesh(fishSource.geometry, fishMat, fishSource.count);
    fishAura.frustumCulled = false;
    fishAura.renderOrder = 34;
    fishAura.layers.set(layer);
    group.add(fishAura);
  }

  // Keep on overlay layer (1 on Original PBR, 0 on single-pass mobile renderer) & detached while OFF
  // so env captures and main-pass shaders never see any X-Ray color when disabled.
  group.layers.set(layer);

  let legend = document.getElementById("aq-xray-legend");
  if (!legend) {
    legend = document.createElement("div");
    legend.id = "aq-xray-legend";
    legend.hidden = true;
    legend.innerHTML = `
      <span class="xr-title"><i class="xr-dot"></i>Thermal &amp; O₂ X-Ray</span>
      <span class="xr-bar">O₂ Plume <i class="xr-grad"></i> Heat / Hypoxia</span>
      <span class="xr-vals" id="aq-xray-vals">26.8 °C · 7.0 mg/L</span>
      <button type="button" class="xr-x" title="Exit X-Ray (T)" aria-label="Exit X-Ray">×</button>
    `;
    document.body.append(legend);
  }
  legend.querySelector(".xr-x").onclick = () => api.set(false);

  let on = false, raf = 0, t0 = performance.now();
  function syncUI() {
    if (on) document.documentElement.dataset.xray = "on";
    else delete document.documentElement.dataset.xray;
    legend.hidden = !on || (document.documentElement.dataset.view || "live") !== "live";
    document.querySelectorAll("#xray-toggle,.aq-xray-drawer-btn").forEach(b => b.setAttribute("aria-pressed", String(on)));
  }

  function tick(now) {
    if (!on) { raf = 0; return; }
    if ((document.documentElement.dataset.view || "live") !== "live") {
      legend.hidden = true;
      raf = requestAnimationFrame(tick);
      return;
    }
    legend.hidden = false;
    const sec = (now - t0) * 0.001;
    uniforms.uTime.value = sec;
    const st = window.__AQUAPULSE__?.getState?.();
    const s = st?.sensors;
    const rawT = Number(s?.temperature);
    const rawO = Number(s?.dissolved_oxygen ?? s?.dissolvedOxygen);
    const temp = Number.isFinite(rawT) ? rawT : 26.8;
    const oxy = Number.isFinite(rawO) ? rawO : 7.0;
    const pidOn = st?.pid?.mode === "running";
    uniforms.uTemp.value += (temp - uniforms.uTemp.value) * 0.14;
    uniforms.uDo.value += (oxy - uniforms.uDo.value) * 0.14;
    const targetAer = pidOn ? 1.0 : oxy < 5.5 ? 0.78 : 0.42;
    uniforms.uAerator.value += (targetAer - uniforms.uAerator.value) * 0.10;

    ringMeshes.forEach((rm, idx) => {
      const p = (sec * (0.55 + uniforms.uAerator.value * 0.65) + idx * 0.5) % 1;
      const sc = 0.65 + p * 1.15;
      rm.scale.set(sc, sc, 1);
    });

    if (fishSource && fishAura && fishSource.instanceMatrix?.array) {
      if (fishAura.geometry !== fishSource.geometry) fishAura.geometry = fishSource.geometry;
      fishAura.instanceMatrix.array.set(fishSource.instanceMatrix.array);
      fishAura.instanceMatrix.needsUpdate = true;
      fishAura.position.copy(fishSource.position);
      fishAura.quaternion.copy(fishSource.quaternion);
      fishAura.scale.copy(fishSource.scale);
    }

    const vEl = document.getElementById("aq-xray-vals");
    if (vEl) vEl.textContent = `${temp.toFixed(1)} °C · ${oxy.toFixed(2)} mg/L`;
    raf = requestAnimationFrame(tick);
  }

  let disposed = false;
  const api = {
    get on() { return on; },
    set(next) {
      if (disposed) return false;
      const val = !!next;
      if (val === on) return on;
      on = val;
      group.visible = on;
      if (on) {
        if (group.parent !== scene) scene.add(group);
      } else {
        group.removeFromParent();
      }
      syncUI();
      if (on) {
        t0 = performance.now();
        if (!raf) raf = requestAnimationFrame(tick);
      } else if (raf) {
        cancelAnimationFrame(raf); raf = 0;
      }
      window.dispatchEvent(new CustomEvent("aq:xray", { detail: on }));
      return on;
    },
    toggle() { return api.set(!on); },
    dispose() {
      if (disposed) return;
      disposed = true;
      on = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      group.removeFromParent();
      volGeo.dispose(); volMat.dispose();
      surfGeo.dispose(); surfMat.dispose();
      vortGeo.dispose(); vortMat.dispose();
      for (const rg of ringGeos) rg.dispose();
      fishMat?.dispose();
      if (window.__aqXRay === api) delete window.__aqXRay;
    }
  };

  window.__aqXRay = api;

  if (!window.__aqXRayKeyBound) {
    window.__aqXRayKeyBound = true;
    window.addEventListener("keydown", e => {
      if (e.code !== "KeyT" || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if ((document.documentElement.dataset.view || "live") !== "live") return;
      if (e.target?.isContentEditable || e.target?.closest?.("input:not([type=range]),textarea,select,#nabda-chat")) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      window.__aqXRay?.toggle();
    }, true);
    window.addEventListener("hashchange", () => {
      const active = !!window.__aqXRay?.on;
      legend.hidden = !active || (document.documentElement.dataset.view || "live") !== "live";
    });
  }
  if (wasOn) api.set(true);
  else syncUI();
  return api;
}
