/**
 * Real-time WebGL sculpted character rig with:
 * - Premultiplied ImageData texture uploads + interior-masked 5-tap sharpness
 * - Vertical Z-axis head/neck turntable rotation (+-15 deg cap, collarbone welded at 0 deg)
 * - 2nd-order overshoot-free damped harmonic springs
 * - Unified 3.8s asymmetric breathing group
 * - Independent per-eye screen-space tracking with tanh falloff & elliptical socket clamping
 * - Curved-lid human blink (70ms close / 12ms touch / 145ms lift) + DOM/static fallbacks
 */
(function (global) {
  "use strict";

  const ASSET_VERSION = "20261212b";
  const CANVAS_W = 3840;
  const CANVAS_H = 2160;
  const BREATH_PERIOD = 3.8;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Failed to load " + src));
      img.src = src + "?v=" + ASSET_VERSION;
    });
  }

  function imageToImageData(img, targetW, targetH) {
    const c = document.createElement("canvas");
    c.width = targetW;
    c.height = targetH;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return ctx.getImageData(0, 0, targetW, targetH);
  }

  // Vertex Shader: sculpted 3D facial/neck relief + collarbone-welded vertical Z-axis turntable
  const VERTEX_SHADER = `
    precision highp float;
    attribute vec2 a_uv;
    varying vec2 v_uv;

    uniform float u_yawRad;
    uniform float u_pitchRad;
    uniform float u_layerType; // 0 = neck (0->85% twist), 1 = eye/lid (100% twist, recessed), 2 = head (100% twist)
    uniform vec2 u_uvOffset;

    const float W = 3840.0;
    const float H = 2160.0;
    const float CX = 1920.0;
    const float PY_PIVOT = 992.25; // 230 * 3.375 + 216
    const float FOCAL = 2.8 * 3840.0;

    float smoothstep_f(float e0, float e1, float x) {
      float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    // Approximate polynomial collar bottom matching build_assets.py
    float collarY(float px) {
      float nx = (px - CX) / 480.0;
      return 1555.0 - 185.0 * clamp(nx * nx, 0.0, 1.0);
    }

    void main() {
      vec2 srcUv = a_uv - u_uvOffset;
      float px = a_uv.x * W;
      float py = a_uv.y * H;

      // Broad, smooth facial depth relief (no sharp pinched nose spike)
      float dxH = (px - CX) / 499.5;
      float dyH = (py - 924.75) / 590.6;
      float r2H = dxH * dxH + dyH * dyH;
      float zCranium = sqrt(max(0.0, 1.0 - 0.72 * r2H)) * 0.26;

      float bDx = (px - CX) / 286.9;
      float bDy = (py - 695.25) / 87.75;
      float zBrow = 0.055 * exp(-0.5 * (bDx * bDx + bDy * bDy));

      float mDx = (px - CX) / 243.0;
      float mDy = (py - 1066.5) / 270.0;
      float zMuzzle = 0.145 * exp(-0.5 * (mDx * mDx + mDy * mDy));

      float cLDx = (px - (CX - 236.25)) / 185.6;
      float cRDx = (px - (CX + 236.25)) / 185.6;
      float cDy = (py - 1042.9) / 202.5;
      float zCheek = 0.045 * (exp(-0.5 * (cLDx * cLDx + cDy * cDy)) + exp(-0.5 * (cRDx * cRDx + cDy * cDy)));

      // Compact rear cranium/neck depth clamping (zEdge) so side edges remain crisp
      float zEdgeClamp = 1.0 - smoothstep_f(0.82, 1.25, r2H);
      float zHead = clamp((zCranium + zBrow + zMuzzle + zCheek) * mix(0.35, 1.0, zEdgeClamp), 0.0, 0.44);

      float nDx = (px - CX) / 489.4;
      float zNeck = 0.22 * sqrt(max(0.0, 1.0 - 0.75 * nDx * nDx)) * mix(0.4, 1.0, 1.0 - smoothstep_f(0.75, 1.15, nDx * nDx));

      float zNorm = zHead;
      float twist = 1.0;

      if (u_layerType < 0.5) {
        // Neck welded at 0 deg on collarbone, ramping smoothly to 0.85
        float cy = collarY(px);
        float yTop = min(cy - 110.0, 1194.75);
        twist = smoothstep_f(cy - 10.0, yTop, py) * 0.85;
        zNorm = zNeck;
      } else if (u_layerType < 1.5) {
        // Recessed eye/eyelid plane behind head rim
        zNorm = max(0.0, zHead - 0.015);
      }

      float yaw = u_yawRad * twist;
      float pitch = u_pitchRad * twist;
      float zPx = zNorm * (W * 0.38);

      // Vertical Z-axis turntable rotation
      float x0 = px - CX;
      float y0 = py - PY_PIVOT;

      float cY = cos(yaw);
      float sY = sin(yaw);
      float x1 = x0 * cY + zPx * sY;
      float z1 = -x0 * sY + zPx * cY;

      // Subtle pitch around X axis
      float cP = cos(pitch);
      float sP = sin(pitch);
      float y2 = y0 * cP - z1 * sP;
      float z2 = y0 * sP + z1 * cP;

      float persp = FOCAL / max(FOCAL - z2, FOCAL * 0.5);
      float projX = (CX + x1 * persp) / W;
      float projY = (PY_PIVOT + y2 * persp) / H;

      // Convert top-left image coords to WebGL clip space
      vec2 clip = vec2(projX * 2.0 - 1.0, 1.0 - projY * 2.0);
      gl_Position = vec4(clip, 0.0, 1.0);
      v_uv = srcUv;
    }
  `;

  // Fragment Shader: premultiplied alpha + interior-masked 5-tap sharpness + curved-lid sweep clip
  const FRAGMENT_SHADER = `
    precision highp float;
    varying vec2 v_uv;

    uniform sampler2D u_tex;
    uniform vec2 u_texel;
    uniform float u_opacity;
    uniform float u_sharpness;
    uniform float u_lidMode;      // 0 = normal, 1 = curved upper lid sweep clip
    uniform float u_lidSweepNorm; // normalized Y bottom edge of curved lid in [0..1]
    uniform float u_lidCurveAmp;  // downward arch curvature
    uniform float u_lidCenterX;   // normalized X center of eye socket
    uniform float u_lidHalfW;     // normalized half-width of eye socket

    void main() {
      if (v_uv.x < 0.0 || v_uv.x > 1.0 || v_uv.y < 0.0 || v_uv.y > 1.0) {
        discard;
      }

      vec4 center = texture2D(u_tex, v_uv);
      if (center.a <= 0.001) {
        discard;
      }

      // Curved-lid sweep clip (avoids translucent ghost fade by clipping cleanly along curved lid rim)
      if (u_lidMode > 0.5) {
        float nx = (v_uv.x - u_lidCenterX) / max(u_lidHalfW, 0.001);
        float arch = u_lidCurveAmp * (1.0 - clamp(nx * nx, 0.0, 1.0));
        float cutY = u_lidSweepNorm + arch;
        float lidMask = 1.0 - smoothstep(cutY - 0.0012, cutY + 0.0012, v_uv.y);
        center *= lidMask;
        if (center.a <= 0.001) {
          discard;
        }
      }

      // Interior-masked 5-tap fragment sharpness pass (zero edge haloing)
      if (u_sharpness > 0.001) {
        vec4 n = texture2D(u_tex, v_uv + vec2(0.0, -u_texel.y));
        vec4 s = texture2D(u_tex, v_uv + vec2(0.0, u_texel.y));
        vec4 e = texture2D(u_tex, v_uv + vec2(u_texel.x, 0.0));
        vec4 w = texture2D(u_tex, v_uv + vec2(-u_texel.x, 0.0));
        float minNeighborA = min(min(n.a, s.a), min(e.a, w.a));
        float interior = smoothstep(0.90, 0.99, center.a) * smoothstep(0.84, 0.96, minNeighborA);
        vec3 avg = 0.25 * (n.rgb + s.rgb + e.rgb + w.rgb);
        center.rgb = clamp(center.rgb + interior * u_sharpness * (center.rgb - avg), 0.0, center.a);
      }

      gl_FragColor = center * u_opacity;
    }
  `;

  function compileShader(gl, type, source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error("Shader compile error: " + info);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error("Program link error: " + gl.getProgramInfoLog(prog));
    }
    return prog;
  }

  function buildGridMesh(nx, ny) {
    // Subdivided full-canvas UV mesh with extra vertex density across head/neck region
    const cols = nx + 1;
    const rows = ny + 1;
    const uvs = new Float32Array(cols * rows * 2);
    let ptr = 0;
    for (let j = 0; j < rows; j++) {
      const ty = j / ny;
      // Concentrate rows cleanly across y=[0.05..0.78] (head, ears, eyes, neck)
      const v = ty < 0.06 ? ty : ty > 0.86 ? ty : 0.06 + ((ty - 0.06) / 0.80) * 0.80;
      for (let i = 0; i < cols; i++) {
        const tx = i / nx;
        uvs[ptr++] = tx;
        uvs[ptr++] = v;
      }
    }
    const indices = new Uint16Array(nx * ny * 6);
    let idx = 0;
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const a = j * cols + i;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        indices[idx++] = a;
        indices[idx++] = c;
        indices[idx++] = b;
        indices[idx++] = b;
        indices[idx++] = c;
        indices[idx++] = d;
      }
    }
    return { uvs, indices, count: indices.length };
  }

  class BearCharacterRig {
    constructor(options) {
      this.stageEl = options.stageEl;
      this.breathEl = options.breathEl;
      this.canvasEl = options.canvasEl;
      this.domFallbackEl = options.domFallbackEl;
      this.errorFallbackEl = options.errorFallbackEl;
      this.bodyImgEl = options.bodyImgEl;
      this.onProgress = typeof options.onProgress === "function" ? options.onProgress : null;
      this.onReady = typeof options.onReady === "function" ? options.onReady : null;

      this.manifest = null;
      this.mode = "init"; // "webgl" | "dom" | "static"
      this.destroyed = false;
      this.rafId = 0;
      this.lastTime = 0;

      // Cached stage & viewport metrics (updated solely in ResizeObserver / resize)
      this.stageRect = { left: 0, top: 0, width: 1280, height: 720 };
      this.vw = global.innerWidth || 1280;
      this.vh = global.innerHeight || 720;

      // Reduced motion check
      this.mqlReduced = global.matchMedia ? global.matchMedia("(prefers-reduced-motion: reduce)") : null;
      this.reducedMotion = Boolean(this.mqlReduced && this.mqlReduced.matches);

      // Pointer & interaction state
      this.pointerNorm = { x: 0.5, y: 0.42 }; // normalized viewport
      this.pointerScreen = { x: this.vw * 0.5, y: this.vh * 0.42 };
      this.lastPointerScreen = { x: this.vw * 0.5, y: this.vh * 0.42 };
      this.lastActiveTime = performance.now();
      this.pointerInside = false;
      this.idleMix = 1.0; // 0 = active tracking, 1 = calm idle

      // 2nd-order overshoot-free damped springs for head yaw/pitch
      this.yawDeg = 0;
      this.yawVel = 0;
      this.pitchDeg = 0;
      this.pitchVel = 0;

      // Independent per-eye offsets in 4K pixels
      this.eyeLeft = { x: 0, y: 0 };
      this.eyeRight = { x: 0, y: 0 };

      // Breathing state
      this.breathPhase = 0;

      // Curved-lid blink state machine
      this.blinkState = "open"; // "open" | "closing" | "hold" | "opening"
      this.blinkTimer = 0;
      this.blinkProgress = 0; // 0 = open, 1 = fully closed
      this.nextBlinkDelay = 3.2;
      this.pendingDoubleBlink = false;

      // Idle ambient glance target
      this.idleGlance = { x: 0, y: 0, timer: 2.0 };

      // WebGL resources
      this.gl = null;
      this.program = null;
      this.textures = {};
      this.meshBuffers = null;

      this._bindHandlers();
    }

    _bindHandlers() {
      this._onPointerMove = (e) => {
        if (this.destroyed) return;
        const x = e.clientX;
        const y = e.clientY;
        const jump = Math.hypot(x - this.lastPointerScreen.x, y - this.lastPointerScreen.y);
        if (this.pointerInside && jump > this.vw * 0.28 && this.blinkState === "open") {
          this.triggerBlink(false);
        }
        this.lastPointerScreen.x = x;
        this.lastPointerScreen.y = y;
        this.pointerScreen.x = x;
        this.pointerScreen.y = y;
        this.pointerNorm.x = clamp(x / Math.max(1, this.vw), 0, 1);
        this.pointerNorm.y = clamp(y / Math.max(1, this.vh), 0, 1);
        this.pointerInside = true;
        this.lastActiveTime = performance.now();
      };

      this._onPointerLeave = () => {
        this.pointerInside = false;
      };

      this._onStageTap = () => {
        if (this.destroyed || this.reducedMotion) return;
        this.lastActiveTime = performance.now();
        this.triggerBlink(false);
      };

      this._onVisibilityChange = () => {
        if (document.hidden) {
          this._stopLoop();
        } else if (!this.destroyed && !this.reducedMotion) {
          this.lastTime = performance.now();
          this._startLoop();
        }
      };

      this._onReducedMotionChange = (e) => {
        this.reducedMotion = e.matches;
        if (this.reducedMotion) {
          this._stopLoop();
          this._resetNeutralPose();
        } else {
          this.lastTime = performance.now();
          this._startLoop();
        }
      };

      this._onResize = () => this._updateCachedRect();
      this._onPageHide = () => this.destroy();
    }

    _updateCachedRect() {
      if (!this.stageEl) return;
      const r = this.stageEl.getBoundingClientRect();
      this.stageRect = { left: r.left, top: r.top, width: r.width || 1, height: r.height || 1 };
      this.vw = global.innerWidth || 1280;
      this.vh = global.innerHeight || 720;

      if (this.mode === "webgl" && this.gl && this.canvasEl) {
        const dpr = Math.min(global.devicePixelRatio || 1, 2);
        const w = Math.max(2, Math.round(this.stageRect.width * dpr));
        const h = Math.max(2, Math.round(this.stageRect.height * dpr));
        if (this.canvasEl.width !== w || this.canvasEl.height !== h) {
          this.canvasEl.width = w;
          this.canvasEl.height = h;
          this.gl.viewport(0, 0, w, h);
        }
      }
    }

    async init() {
      this._updateCachedRect();

      if (typeof ResizeObserver !== "undefined") {
        this._ro = new ResizeObserver(() => this._updateCachedRect());
        this._ro.observe(this.stageEl);
      }
      global.addEventListener("resize", this._onResize, { passive: true });
      global.addEventListener("pointermove", this._onPointerMove, { passive: true });
      global.addEventListener("pointerdown", this._onPointerMove, { passive: true });
      document.addEventListener("mouseleave", this._onPointerLeave, { passive: true });
      global.addEventListener("blur", this._onPointerLeave, { passive: true });
      this.stageEl.addEventListener("click", this._onStageTap);
      document.addEventListener("visibilitychange", this._onVisibilityChange);
      global.addEventListener("pagehide", this._onPageHide);
      if (this.mqlReduced && this.mqlReduced.addEventListener) {
        this.mqlReduced.addEventListener("change", this._onReducedMotionChange);
      }

      if (this.bodyImgEl) {
        this._onBodyError = () => this._activateStaticFallback();
        this.bodyImgEl.addEventListener("error", this._onBodyError);
      }

      const emitProgress = (ratio) => {
        if (this.onProgress) this.onProgress(clamp(ratio, 0, 1));
      };

      try {
        const resp = await fetch("bear_assets/asset_manifest.json?v=" + ASSET_VERSION);
        if (!resp.ok) throw new Error("Manifest HTTP " + resp.status);
        this.manifest = await resp.json();
        emitProgress(0.08);
      } catch (err) {
        console.warn("Manifest load failed, switching to static fallback:", err);
        this._activateStaticFallback();
        emitProgress(1);
        if (this.onReady) this.onReady();
        return;
      }

      const webglOk = await this._initWebGL(emitProgress);
      if (!webglOk) {
        this._activateDomFallback();
        emitProgress(1);
      }

      if (this.reducedMotion) {
        this._resetNeutralPose();
      } else {
        this.lastTime = performance.now();
        this._startLoop();
      }

      emitProgress(1);
      if (this.onReady) this.onReady();
    }

    async _initWebGL(emitProgress) {
      if (!this.canvasEl) return false;
      const gl =
        this.canvasEl.getContext("webgl", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }) ||
        this.canvasEl.getContext("experimental-webgl", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
        });

      if (!gl) return false;

      try {
        this.gl = gl;
        this.program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
        gl.useProgram(this.program);

        // Choose crisp texture upload size based on device & GPU MAX_TEXTURE_SIZE
        const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048;
        const isSmallViewport = this.vw <= 768;
        const texW = Math.min(maxTex, isSmallViewport ? 1920 : 2560);
        const texH = Math.round((texW * 9) / 16);

        const layerFiles = {
          neck: "bear_assets/character_neck.png",
          eyeLBase: "bear_assets/eye_left_base.png",
          eyeRBase: "bear_assets/eye_right_base.png",
          irisL: "bear_assets/iris_left.png",
          irisR: "bear_assets/iris_right.png",
          lidLUpper: "bear_assets/eyelid_left_upper.png",
          lidRUpper: "bear_assets/eyelid_right_upper.png",
          blinkL: "bear_assets/blink_left.png",
          blinkR: "bear_assets/blink_right.png",
          head: "bear_assets/character_head.png",
        };

        const entries = Object.entries(layerFiles);
        let loadedCount = 0;
        const images = await Promise.all(
          entries.map(([, src]) =>
            loadImage(src).then((img) => {
              loadedCount += 1;
              if (emitProgress) {
                emitProgress(0.08 + (loadedCount / entries.length) * 0.78);
              }
              return img;
            })
          )
        );

        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        entries.forEach(([key], i) => {
          const imgData = imageToImageData(images[i], texW, texH);
          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgData);
          this.textures[key] = tex;
        });
        if (emitProgress) emitProgress(0.96);

        this.texelSize = [1 / texW, 1 / texH];

        const mesh = buildGridMesh(88, 88);
        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.uvs, gl.STATIC_DRAW);

        const ibo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

        const locUv = gl.getAttribLocation(this.program, "a_uv");
        gl.enableVertexAttribArray(locUv);
        gl.vertexAttribPointer(locUv, 2, gl.FLOAT, false, 0, 0);

        this.meshBuffers = { vbo, ibo, count: mesh.count };
        this.uniforms = {
          u_yawRad: gl.getUniformLocation(this.program, "u_yawRad"),
          u_pitchRad: gl.getUniformLocation(this.program, "u_pitchRad"),
          u_layerType: gl.getUniformLocation(this.program, "u_layerType"),
          u_uvOffset: gl.getUniformLocation(this.program, "u_uvOffset"),
          u_tex: gl.getUniformLocation(this.program, "u_tex"),
          u_texel: gl.getUniformLocation(this.program, "u_texel"),
          u_opacity: gl.getUniformLocation(this.program, "u_opacity"),
          u_sharpness: gl.getUniformLocation(this.program, "u_sharpness"),
          u_lidMode: gl.getUniformLocation(this.program, "u_lidMode"),
          u_lidSweepNorm: gl.getUniformLocation(this.program, "u_lidSweepNorm"),
          u_lidCurveAmp: gl.getUniformLocation(this.program, "u_lidCurveAmp"),
          u_lidCenterX: gl.getUniformLocation(this.program, "u_lidCenterX"),
          u_lidHalfW: gl.getUniformLocation(this.program, "u_lidHalfW"),
        };

        this.mode = "webgl";
        if (this.domFallbackEl) this.domFallbackEl.classList.add("is-hidden");
        this._updateCachedRect();
        this._renderWebGL();
        return true;
      } catch (err) {
        console.warn("WebGL init failed, falling back to DOM rig:", err);
        this.gl = null;
        return false;
      }
    }

    _activateDomFallback() {
      this.mode = "dom";
      if (this.canvasEl) this.canvasEl.style.display = "none";
      if (this.domFallbackEl) {
        this.domFallbackEl.classList.remove("is-hidden");
        this.domEls = {
          neck: this.domFallbackEl.querySelector(".rig-neck"),
          head: this.domFallbackEl.querySelector(".rig-head"),
          irisL: this.domFallbackEl.querySelector(".rig-iris-left"),
          irisR: this.domFallbackEl.querySelector(".rig-iris-right"),
          lidLUpper: this.domFallbackEl.querySelector(".rig-lid-left-upper"),
          lidRUpper: this.domFallbackEl.querySelector(".rig-lid-right-upper"),
          blinkL: this.domFallbackEl.querySelector(".rig-blink-left"),
          blinkR: this.domFallbackEl.querySelector(".rig-blink-right"),
        };
      }
    }

    _activateStaticFallback() {
      this.mode = "static";
      if (this.canvasEl) this.canvasEl.style.display = "none";
      if (this.bodyImgEl) this.bodyImgEl.style.display = "none";
      if (this.domFallbackEl) this.domFallbackEl.classList.add("is-hidden");
      if (this.errorFallbackEl) this.errorFallbackEl.style.display = "block";
    }

    triggerBlink(allowDouble) {
      if (this.blinkState !== "open") return;
      this.blinkState = "closing";
      this.blinkTimer = 0;
      if (allowDouble && Math.random() < 0.18) {
        this.pendingDoubleBlink = true;
      }
    }

    /** Public greeting pulse (subtle glance + blink) */
    greet() {
      if (this.reducedMotion) return;
      this.lastActiveTime = performance.now();
      this.triggerBlink(true);
    }

    _updateBlink(dt) {
      // 70ms fast close -> 12ms bottom touch -> 145ms ease-out lift
      if (this.blinkState === "open") {
        this.blinkProgress = 0;
        this.nextBlinkDelay -= dt;
        if (this.nextBlinkDelay <= 0) {
          this.triggerBlink(true);
          this.nextBlinkDelay = 2.8 + Math.random() * 3.0;
        }
      } else if (this.blinkState === "closing") {
        this.blinkTimer += dt;
        const t = clamp(this.blinkTimer / 0.070, 0, 1);
        this.blinkProgress = t * t; // fast accelerating close
        if (t >= 1) {
          this.blinkState = "hold";
          this.blinkTimer = 0;
          this.blinkProgress = 1;
        }
      } else if (this.blinkState === "hold") {
        this.blinkTimer += dt;
        this.blinkProgress = 1;
        if (this.blinkTimer >= 0.012) {
          this.blinkState = "opening";
          this.blinkTimer = 0;
        }
      } else if (this.blinkState === "opening") {
        this.blinkTimer += dt;
        const t = clamp(this.blinkTimer / 0.145, 0, 1);
        this.blinkProgress = 1 - (1 - Math.pow(1 - t, 3));
        if (t >= 1) {
          this.blinkState = "open";
          this.blinkProgress = 0;
          if (this.pendingDoubleBlink) {
            this.pendingDoubleBlink = false;
            this.nextBlinkDelay = 0.13;
          }
        }
      }
    }

    _computeEyeTarget(eyeKey, idleOffset) {
      const eyeMeta = this.manifest.eyes[eyeKey];
      const rest = eyeMeta.restIrisCenter;
      const bounds = eyeMeta.travelBounds;

      // Map restIrisCenter (4K) into cached screen space
      const eyeScreenX = this.stageRect.left + (rest.x / CANVAS_W) * this.stageRect.width;
      const eyeScreenY = this.stageRect.top + (rest.y / CANVAS_H) * this.stageRect.height;

      const activeDx = this.pointerScreen.x - eyeScreenX;
      const activeDy = this.pointerScreen.y - eyeScreenY;
      const dist = Math.hypot(activeDx, activeDy);
      const scaleDist = Math.max(220, this.vw * 0.48);
      const falloff = dist > 1e-4 ? Math.tanh(dist / scaleDist) : 0;
      const dirX = dist > 1e-4 ? activeDx / dist : 0;
      const dirY = dist > 1e-4 ? activeDy / dist : 0;

      const actX = dirX * falloff * (dirX >= 0 ? bounds.maxX : Math.abs(bounds.minX));
      const actY = dirY * falloff * (dirY >= 0 ? bounds.maxY : Math.abs(bounds.minY));

      const rawX = lerp(actX, idleOffset.x * bounds.rx * 0.55, this.idleMix);
      const rawY = lerp(actY, idleOffset.y * bounds.ry * 0.45, this.idleMix);

      // Strict elliptical socket clamp
      const nx = rawX / Math.max(1, rawX >= 0 ? bounds.maxX : Math.abs(bounds.minX));
      const ny = rawY / Math.max(1, rawY >= 0 ? bounds.maxY : Math.abs(bounds.minY));
      const mag = Math.hypot(nx, ny);
      if (mag > 1.0) {
        return { x: rawX / mag, y: rawY / mag };
      }
      return { x: rawX, y: rawY };
    }

    _step(now) {
      if (this.destroyed || this.reducedMotion) return;
      const dt = clamp((now - this.lastTime) * 0.001, 0.001, 0.04);
      this.lastTime = now;

      // Active vs Idle transition (2.6s stillness or leave/blur)
      const sinceActive = (now - this.lastActiveTime) * 0.001;
      const wantIdle = !this.pointerInside || sinceActive > 2.6;
      const idleRate = wantIdle ? 2.4 : 8.5;
      this.idleMix = lerp(this.idleMix, wantIdle ? 1 : 0, 1 - Math.exp(-idleRate * dt));

      // Idle ambient sway & occasional calm glance
      this.idleGlance.timer -= dt;
      if (this.idleGlance.timer <= 0) {
        this.idleGlance.x = (Math.random() * 2 - 1) * 0.65;
        this.idleGlance.y = (Math.random() * 2 - 1) * 0.4;
        this.idleGlance.timer = 2.0 + Math.random() * 2.5;
      }

      const tSec = now * 0.001;
      const idleYaw = Math.sin(tSec * 0.55) * 2.2 + this.idleGlance.x * 1.4;
      const idlePitch = Math.sin(tSec * 0.37 + 1.1) * 0.9;

      // Active head target from pointer relative to character head center
      const headCenterX = this.stageRect.left + this.stageRect.width * 0.5;
      const headCenterY = this.stageRect.top + this.stageRect.height * 0.39;
      const normX = clamp((this.pointerScreen.x - headCenterX) / Math.max(180, this.vw * 0.42), -1, 1);
      const normY = clamp((this.pointerScreen.y - headCenterY) / Math.max(180, this.vh * 0.42), -1, 1);

      // Pure vertical Z-axis yaw capped at +-15 deg, pitch +-4.5 deg
      const targetYaw = clamp(lerp(normX * 15.0, idleYaw, this.idleMix), -15.0, 15.0);
      const targetPitch = clamp(lerp(-normY * 4.5, idlePitch, this.idleMix), -4.5, 4.5);

      // 2nd-order overshoot-free critically damped springs (zeta ~ 1.06)
      const stiffness = 78.0;
      const damping = 18.8; // > 2*sqrt(78) = 17.66 -> zero overshoot
      const yawAcc = stiffness * (targetYaw - this.yawDeg) - damping * this.yawVel;
      this.yawVel += yawAcc * dt;
      this.yawDeg += this.yawVel * dt;

      const pitchAcc = stiffness * (targetPitch - this.pitchDeg) - damping * this.pitchVel;
      this.pitchVel += pitchAcc * dt;
      this.pitchDeg += this.pitchVel * dt;

      // Independent per-eye tracking (exponential lerp: ~16.5 active, ~6.2 idle)
      if (this.manifest && this.manifest.eyes) {
        const eyeRate = lerp(16.5, 6.2, this.idleMix);
        const alpha = 1 - Math.exp(-eyeRate * dt);
        const tL = this._computeEyeTarget("left", this.idleGlance);
        const tR = this._computeEyeTarget("right", this.idleGlance);
        this.eyeLeft.x = lerp(this.eyeLeft.x, tL.x, alpha);
        this.eyeLeft.y = lerp(this.eyeLeft.y, tL.y, alpha);
        this.eyeRight.x = lerp(this.eyeRight.x, tR.x, alpha);
        this.eyeRight.y = lerp(this.eyeRight.y, tR.y, alpha);
      }

      // Unified 3.8s asymmetric breathing cycle
      this.breathPhase = (this.breathPhase + dt / BREATH_PERIOD) % 1.0;
      let breathWave = 0;
      if (this.breathPhase < 0.40) {
        breathWave = 0.5 - 0.5 * Math.cos((Math.PI * this.breathPhase) / 0.40);
      } else if (this.breathPhase < 0.48) {
        breathWave = 1.0;
      } else {
        breathWave = 0.5 + 0.5 * Math.cos((Math.PI * (this.breathPhase - 0.48)) / 0.52);
      }
      if (this.breathEl) {
        const sx = (1 + 0.0065 * breathWave).toFixed(5);
        const sy = (1 + 0.0115 * breathWave).toFixed(5);
        const ty = (-2.2 * breathWave).toFixed(2);
        this.breathEl.style.transform = `translate3d(0, ${ty}px, 0) scale(${sx}, ${sy})`;
      }

      // Curved-lid blink
      this._updateBlink(dt);

      // Render active mode
      if (this.mode === "webgl") {
        this._renderWebGL();
      } else if (this.mode === "dom") {
        this._renderDom();
      }

      this.rafId = global.requestAnimationFrame((t) => this._step(t));
    }

    _drawLayer(texKey, layerType, uvOffsetX, uvOffsetY, opacity, sharpness, lidOpts) {
      const gl = this.gl;
      const u = this.uniforms;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.textures[texKey]);
      gl.uniform1i(u.u_tex, 0);
      gl.uniform1f(u.u_layerType, layerType);
      gl.uniform2f(u.u_uvOffset, uvOffsetX, uvOffsetY);
      gl.uniform1f(u.u_opacity, opacity);
      gl.uniform1f(u.u_sharpness, sharpness);

      if (lidOpts) {
        gl.uniform1f(u.u_lidMode, 1.0);
        gl.uniform1f(u.u_lidSweepNorm, lidOpts.sweepNorm);
        gl.uniform1f(u.u_lidCurveAmp, lidOpts.curveAmp);
        gl.uniform1f(u.u_lidCenterX, lidOpts.centerX);
        gl.uniform1f(u.u_lidHalfW, lidOpts.halfW);
      } else {
        gl.uniform1f(u.u_lidMode, 0.0);
      }

      gl.drawElements(gl.TRIANGLES, this.meshBuffers.count, gl.UNSIGNED_SHORT, 0);
    }

    _renderWebGL() {
      const gl = this.gl;
      if (!gl || !this.manifest) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const u = this.uniforms;
      gl.uniform1f(u.u_yawRad, (this.yawDeg * Math.PI) / 180);
      gl.uniform1f(u.u_pitchRad, (this.pitchDeg * Math.PI) / 180);
      gl.uniform2f(u.u_texel, this.texelSize[0], this.texelSize[1]);

      // 1. Neck (0 -> 85% collarbone-welded vertical Z-axis twist)
      this._drawLayer("neck", 0.0, 0, 0, 1.0, 0.16, null);

      // 2. Sclera bases (recessed behind head aperture)
      this._drawLayer("eyeLBase", 1.0, 0, 0, 1.0, 0.08, null);
      this._drawLayer("eyeRBase", 1.0, 0, 0, 1.0, 0.08, null);

      // 3. Independent 360-degree irises
      this._drawLayer("irisL", 1.0, this.eyeLeft.x / CANVAS_W, this.eyeLeft.y / CANVAS_H, 1.0, 0.12, null);
      this._drawLayer("irisR", 1.0, this.eyeRight.x / CANVAS_W, this.eyeRight.y / CANVAS_H, 1.0, 0.12, null);

      // 4. Curved-lid upper sweep + full blink closure (zero translucent ghost fade)
      const bp = this.blinkProgress;
      if (bp > 0.005) {
        const sweepShiftPx = lerp(-16.0, 0.0, bp);
        const eyes = this.manifest.eyes;

        ["left", "right"].forEach((side) => {
          const eye = eyes[side];
          const box = eye.socketBoundingBox;
          const poly = eye.lashCreasePolygon;
          const midY = poly[Math.floor(poly.length / 2)][1];
          const edgeY = (poly[0][1] + poly[poly.length - 1][1]) * 0.5;
          const curveAmp = (midY - edgeY) / CANVAS_H;

          const startY = (box.y - 24) / CANVAS_H;
          const endY = (midY + 24) / CANVAS_H;
          const sweepNorm = lerp(startY, endY, Math.min(1.0, bp * 1.15));

          const upperKey = side === "left" ? "lidLUpper" : "lidRUpper";
          const blinkKey = side === "left" ? "blinkL" : "blinkR";

          this._drawLayer(upperKey, 1.0, 0, sweepShiftPx / CANVAS_H, 1.0, 0.1, {
            sweepNorm,
            curveAmp,
            centerX: eye.socketCenter.x / CANVAS_W,
            halfW: (box.width * 0.55) / CANVAS_W,
          });

          if (bp >= 0.82) {
            const fullAlpha = clamp((bp - 0.82) / 0.18, 0, 1);
            this._drawLayer(blinkKey, 1.0, 0, 0, fullAlpha, 0.1, null);
          }
        });
      }

      // 5. Head (clean transparent eye-socket apertures, 100% twist)
      this._drawLayer("head", 2.0, 0, 0, 1.0, 0.22, null);
    }

    _renderDom() {
      if (!this.domEls || !this.manifest) return;
      const d = this.domEls;
      const bp = this.blinkProgress;

      if (d.neck) {
        d.neck.style.transform = `perspective(1200px) rotateY(${(this.yawDeg * 0.55).toFixed(2)}deg)`;
      }
      if (d.head) {
        d.head.style.transform = `perspective(1200px) rotateY(${this.yawDeg.toFixed(2)}deg) rotateX(${this.pitchDeg.toFixed(2)}deg)`;
      }
      if (d.irisL) {
        d.irisL.style.transform = `translate3d(${((this.eyeLeft.x / CANVAS_W) * 100).toFixed(3)}%, ${((this.eyeLeft.y / CANVAS_H) * 100).toFixed(3)}%, 0)`;
      }
      if (d.irisR) {
        d.irisR.style.transform = `translate3d(${((this.eyeRight.x / CANVAS_W) * 100).toFixed(3)}%, ${((this.eyeRight.y / CANVAS_H) * 100).toFixed(3)}%, 0)`;
      }

      // Curved clip-path polygon upper-lid sweep in DOM fallback
      [["left", d.lidLUpper, d.blinkL], ["right", d.lidRUpper, d.blinkR]].forEach(([side, upEl, blEl]) => {
        const eye = this.manifest.eyes[side];
        const box = eye.socketBoundingBox;
        const poly = eye.lashCreasePolygon;
        if (upEl) {
          if (bp > 0.005) {
            const yOffsetPx = lerp(-16, 0, bp);
            const topPct = (((box.y - 40) / CANVAS_H) * 100).toFixed(2);
            const leftPct = (((box.x - 40) / CANVAS_W) * 100).toFixed(2);
            const rightPct = (((box.x + box.width + 40) / CANVAS_W) * 100).toFixed(2);
            const curvePts = poly
              .map(([px, py]) => {
                const startY = box.y - 10;
                const curY = lerp(startY, py + 12, Math.min(1, bp * 1.12));
                return `${((px / CANVAS_W) * 100).toFixed(2)}% ${((curY / CANVAS_H) * 100).toFixed(2)}%`;
              })
              .reverse()
              .join(", ");
            upEl.style.opacity = "1";
            upEl.style.transform = `translate3d(0, ${yOffsetPx.toFixed(2)}px, 0)`;
            upEl.style.clipPath = `polygon(${leftPct}% ${topPct}%, ${rightPct}% ${topPct}%, ${curvePts})`;
          } else {
            upEl.style.opacity = "0";
          }
        }
        if (blEl) {
          blEl.style.opacity = bp >= 0.84 ? ((bp - 0.84) / 0.16).toFixed(3) : "0";
        }
      });
    }

    _resetNeutralPose() {
      this.yawDeg = 0;
      this.pitchDeg = 0;
      this.eyeLeft = { x: 0, y: 0 };
      this.eyeRight = { x: 0, y: 0 };
      this.blinkProgress = 0;
      if (this.breathEl) this.breathEl.style.transform = "none";
      if (this.mode === "webgl") this._renderWebGL();
      else if (this.mode === "dom") this._renderDom();
    }

    _startLoop() {
      if (this.rafId || this.destroyed || this.reducedMotion) return;
      this.rafId = global.requestAnimationFrame((t) => this._step(t));
    }

    _stopLoop() {
      if (this.rafId) {
        global.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }

    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      this._stopLoop();
      if (this._ro) this._ro.disconnect();
      global.removeEventListener("resize", this._onResize);
      global.removeEventListener("pointermove", this._onPointerMove);
      global.removeEventListener("pointerdown", this._onPointerMove);
      document.removeEventListener("mouseleave", this._onPointerLeave);
      global.removeEventListener("blur", this._onPointerLeave);
      if (this.stageEl) this.stageEl.removeEventListener("click", this._onStageTap);
      if (this.bodyImgEl && this._onBodyError) {
        this.bodyImgEl.removeEventListener("error", this._onBodyError);
      }
      document.removeEventListener("visibilitychange", this._onVisibilityChange);
      global.removeEventListener("pagehide", this._onPageHide);
      if (this.mqlReduced && this.mqlReduced.removeEventListener) {
        this.mqlReduced.removeEventListener("change", this._onReducedMotionChange);
      }
      if (this.gl) {
        Object.values(this.textures).forEach((tex) => this.gl.deleteTexture(tex));
        if (this.meshBuffers) {
          this.gl.deleteBuffer(this.meshBuffers.vbo);
          this.gl.deleteBuffer(this.meshBuffers.ibo);
        }
        if (this.program) this.gl.deleteProgram(this.program);
      }
    }
  }

  global.BearCharacterRig = BearCharacterRig;
})(window);
