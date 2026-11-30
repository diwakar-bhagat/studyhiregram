"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [94510], {
        94510: (e, n, t) => {
            t.r(n), t.d(n, {
                SARA_FRAME_HALF_HEIGHT: () => l.Ev,
                SaraScene: () => c
            });
            var o = t(95155),
                a = t(12115),
                i = t(85339),
                r = t(87548),
                l = t(48453);
            let s = {
                rotationSpeed: .025,
                noiseAmplitude: .1,
                breathAmp: .11,
                breathSpeed: 1.5,
                loopDuration: 15,
                baseOpacity: .95
            };

            function c(e) {
                let {
                    panX: n,
                    panY: t,
                    zoom: c,
                    glow: u,
                    twin: p,
                    jump: v,
                    className: d,
                    particleCount: f = 16e4,
                    pointSize: m = 14,
                    maxPixelRatio: x = 2,
                    antialias: y = !0
                } = e, h = (0, a.useRef)(null), [g, z] = (0, a.useState)(!1), w = (0, a.useRef)({
                    panX: n,
                    panY: t,
                    zoom: c,
                    glow: u,
                    twin: p,
                    jump: v
                });
                return w.current = {
                    panX: n,
                    panY: t,
                    zoom: c,
                    glow: u,
                    twin: p,
                    jump: v
                }, (0, a.useEffect)(() => {
                    var e, n;
                    let t, o = h.current;
                    if (!o) return;
                    let a = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                        c = new i.Z58,
                        u = l.$i * Math.PI / 180,
                        p = new i.ubm(l.$i, 1, .1, 100);
                    try {
                        t = new r.JeP({
                            antialias: y,
                            alpha: !0,
                            powerPreference: "high-performance"
                        })
                    } catch (e) {
                        console.warn("SaraScene: WebGL unavailable — static fallback.", e), z(!0);
                        return
                    }
                    z(!1);
                    let v = Math.min(window.devicePixelRatio || 1, x);
                    t.setPixelRatio(v), t.setClearColor(0, 0), o.appendChild(t.domElement), t.domElement.style.display = "block", t.domElement.style.width = "100%", t.domElement.style.height = "100%";
                    let d = e => {
                        e.preventDefault(), z(!0)
                    };
                    t.domElement.addEventListener("webglcontextlost", d);
                    let g = new Float32Array(3 * f),
                        b = new Float32Array(f),
                        S = new Float32Array(f),
                        A = new Float32Array(f),
                        E = Math.PI * (1 + Math.sqrt(5));
                    for (let e = 0; e < f; e++) {
                        let n = Math.acos(1 - e / f * 2),
                            t = E * e,
                            o = 43758.5453 * Math.sin(12.9898 * e),
                            a = (o - Math.floor(o) - .5) * .06,
                            i = l.Zz + a,
                            r = Math.sin(n);
                        g[3 * e] = i * r * Math.cos(t), g[3 * e + 1] = i * r * Math.sin(t), g[3 * e + 2] = i * Math.cos(n), b[e] = .5;
                        let s = 43758.5453 * Math.sin(78.233 * e + 1.7);
                        S[e] = +(s - Math.floor(s) < .12);
                        let c = 43758.5453 * Math.sin(39.346 * e + 4.1),
                            u = c - Math.floor(c);
                        A[e] = u < .15 ? 2.2 + 6 * u : .85 + .4 * u
                    }
                    let N = new i.LoY;
                    N.setAttribute("position", new i.THS(g, 3)), N.setAttribute("aLayer", new i.THS(b, 1)), N.setAttribute("aTint", new i.THS(S, 1)), N.setAttribute("aSize", new i.THS(A, 1));
                    let F = {
                            uTime: {
                                value: 0
                            },
                            uLoopDuration: {
                                value: s.loopDuration
                            },
                            uNoiseFreq: {
                                value: .6
                            },
                            uNoiseAmp: {
                                value: s.noiseAmplitude
                            },
                            uSize: {
                                value: m
                            },
                            uPixelRatio: {
                                value: v
                            },
                            uRotationSpeed: {
                                value: s.rotationSpeed
                            },
                            uLayerRotSpread: {
                                value: 0
                            },
                            uBreathAmp: {
                                value: s.breathAmp
                            },
                            uBreathSpeed: {
                                value: s.breathSpeed
                            },
                            uAmpPulse: {
                                value: 0
                            },
                            uAmpPulseSpeed: {
                                value: 1
                            },
                            uColor: {
                                value: new i.Q1f("#ffffff")
                            },
                            uColorAccent: {
                                value: new i.Q1f("#ffffff")
                            },
                            uOpacity: {
                                value: s.baseOpacity
                            },
                            uNear: {
                                value: 1
                            },
                            uFar: {
                                value: 100
                            }
                        },
                        M = new i.BKk({
                            uniforms: F,
                            vertexShader: '\n  uniform float uTime;\n  uniform float uLoopDuration;\n  uniform float uNoiseFreq;\n  uniform float uNoiseAmp;\n  uniform float uSize;\n  uniform float uPixelRatio;\n  uniform float uRotationSpeed;\n  uniform float uBreathAmp;\n  uniform float uBreathSpeed;\n  uniform float uAmpPulse;\n  uniform float uAmpPulseSpeed;\n  uniform float uLayerRotSpread;\n\n  attribute float aLayer; // 0..1 across concentric shells (0.5 when single layer)\n  attribute float aTint;  // 0 = base white, 1 = cool accent (a few % of points)\n  attribute float aSize;  // per-point size multiplier (a few % are big, soft "bokeh")\n\n  varying float vDepth;\n  varying float vDensity;\n  varying float vTint;\n  varying float vSize;\n\n  const float LAYER_NOISE_OFFSET = 9.0;\n\n  // --- Simplex 3D noise (Ashima Arts / Stefan Gustavson) ---\n  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }\n  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }\n\n  float snoise(vec3 v) {\n    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);\n    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);\n    vec3 i = floor(v + dot(v, C.yyy));\n    vec3 x0 = v - i + dot(i, C.xxx);\n    vec3 g = step(x0.yzx, x0.xyz);\n    vec3 l = 1.0 - g;\n    vec3 i1 = min(g.xyz, l.zxy);\n    vec3 i2 = max(g.xyz, l.zxy);\n    vec3 x1 = x0 - i1 + 1.0 * C.xxx;\n    vec3 x2 = x0 - i2 + 2.0 * C.xxx;\n    vec3 x3 = x0 - D.yyy;\n    i = mod(i, 289.0);\n    vec4 p = permute(permute(permute(\n      i.z + vec4(0.0, i1.z, i2.z, 1.0))\n      + i.y + vec4(0.0, i1.y, i2.y, 1.0))\n      + i.x + vec4(0.0, i1.x, i2.x, 1.0));\n    float n_ = 1.0 / 7.0;\n    vec3 ns = n_ * D.wyz - D.xzx;\n    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);\n    vec4 x_ = floor(j * ns.z);\n    vec4 y_ = floor(j - 7.0 * x_);\n    vec4 x = x_ * ns.x + ns.yyyy;\n    vec4 y = y_ * ns.x + ns.yyyy;\n    vec4 h = 1.0 - abs(x) - abs(y);\n    vec4 b0 = vec4(x.xy, y.xy);\n    vec4 b1 = vec4(x.zw, y.zw);\n    vec4 s0 = floor(b0) * 2.0 + 1.0;\n    vec4 s1 = floor(b1) * 2.0 + 1.0;\n    vec4 sh = -step(h, vec4(0.0));\n    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;\n    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;\n    vec3 p0 = vec3(a0.xy, h.x);\n    vec3 p1 = vec3(a0.zw, h.y);\n    vec3 p2 = vec3(a1.xy, h.z);\n    vec3 p3 = vec3(a1.zw, h.w);\n    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));\n    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;\n    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);\n    m = m * m;\n    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));\n  }\n\n  vec3 snoiseVec3(vec3 x) {\n    float s = snoise(x);\n    float s1 = snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 5.2));\n    float s2 = snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4));\n    return vec3(s, s1, s2);\n  }\n\n  // Two phase-offset noise fields blended on a circle -> seamless loop.\n  vec3 loopedNoise(vec3 p) {\n    float angle = (uTime / uLoopDuration) * 6.28318530718;\n    vec3 a = snoiseVec3(p);\n    vec3 b = snoiseVec3(p + vec3(41.13, 82.23, 113.75));\n    return a * cos(angle) + b * sin(angle);\n  }\n\n  // Curl of the looped field (finite differences) -> divergence-free flow.\n  vec3 curlNoise(vec3 p) {\n    const float e = 0.01;\n    vec3 dx = vec3(e, 0.0, 0.0);\n    vec3 dy = vec3(0.0, e, 0.0);\n    vec3 dz = vec3(0.0, 0.0, e);\n    vec3 px0 = loopedNoise(p - dx); vec3 px1 = loopedNoise(p + dx);\n    vec3 py0 = loopedNoise(p - dy); vec3 py1 = loopedNoise(p + dy);\n    vec3 pz0 = loopedNoise(p - dz); vec3 pz1 = loopedNoise(p + dz);\n    float x = (py1.z - py0.z) - (pz1.y - pz0.y);\n    float y = (pz1.x - pz0.x) - (px1.z - px0.z);\n    float z = (px1.y - px0.y) - (py1.x - py0.x);\n    return vec3(x, y, z) / (2.0 * e);\n  }\n\n  mat3 rotationY(float a) {\n    float s = sin(a);\n    float c = cos(a);\n    return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);\n  }\n\n  void main() {\n    float layerSigned = aLayer - 0.5;\n    vec3 noiseInput = position * uNoiseFreq + vec3(layerSigned * LAYER_NOISE_OFFSET);\n\n    float pulse = sin(uTime * uAmpPulseSpeed) * 0.65\n      + sin(uTime * uAmpPulseSpeed * 1.7 + 1.3) * 0.35;\n    float amp = uNoiseAmp * (1.0 + uAmpPulse * pulse);\n    vec3 disp = curlNoise(noiseInput) * amp;\n    vec3 pos = position + disp;\n\n    // Breathing: a slow scale pulse (the "deep slow breaths" of the listening state).\n    pos *= 1.0 + uBreathAmp * sin(uTime * uBreathSpeed);\n\n    float rotSpeed = uRotationSpeed * (1.0 + uLayerRotSpread * layerSigned * 2.0);\n    pos = rotationY(uTime * rotSpeed) * pos;\n\n    vec4 mv = modelViewMatrix * vec4(pos, 1.0);\n    gl_Position = projectionMatrix * mv;\n    gl_PointSize = uSize * uPixelRatio * aSize * (1.0 / -mv.z);\n\n    vDepth = -mv.z;\n    vDensity = length(disp);\n    vTint = aTint;\n    vSize = aSize;\n  }\n',
                            fragmentShader: '\n  precision highp float;\n\n  uniform vec3 uColor;\n  uniform vec3 uColorAccent;\n  uniform float uOpacity;\n  uniform float uNear;\n  uniform float uFar;\n\n  varying float vDepth;\n  varying float vDensity;\n  varying float vTint;\n  varying float vSize;\n\n  void main() {\n    float d = length(gl_PointCoord - 0.5);\n    if (d > 0.5) discard;\n\n    // Larger points get a softer, wider falloff and a dimmer peak -> they read\n    // as out-of-focus "bokeh" in the foreground, giving the cloud lens-like depth.\n    float big = clamp((vSize - 1.0) / 2.0, 0.0, 1.0);\n    float falloff = mix(7.5, 3.2, big);\n    float sprite = exp(-d * falloff);\n\n    float depthFade = clamp((uFar - vDepth) / (uFar - uNear), 0.0, 1.0);\n    depthFade = 0.22 + 0.78 * depthFade;\n\n    float densityBoost = 0.42 + 0.58 * smoothstep(0.04, 0.85, vDensity);\n\n    // A few percent of points carry a faint cool tint -> volumetric depth.\n    vec3 col = mix(uColor, uColorAccent, vTint);\n\n    float alpha = sprite * depthFade * densityBoost * uOpacity * mix(1.0, 0.55, big);\n    gl_FragColor = vec4(col, alpha);\n  }\n',
                            transparent: !0,
                            depthTest: !1,
                            depthWrite: !1,
                            blending: i.EZo
                        }),
                        T = new i.ONl(N, M);
                    c.add(T);
                    let C = 10,
                        L = 1,
                        _ = () => {
                            let e = o.clientWidth,
                                n = o.clientHeight;
                            if (0 === e || 0 === n) return;
                            L = Math.min(e, n), t.setSize(e, n, !1);
                            let a = e / n;
                            p.aspect = a;
                            let i = u / 2,
                                r = Math.atan(Math.tan(i) * a),
                                s = Math.min(i, r);
                            C = l.Zz * l.gL / Math.tan(s)
                        };
                    _();
                    let D = new ResizeObserver(_);
                    D.observe(o);
                    let P = w.current.panX.get(),
                        R = w.current.panY.get(),
                        k = w.current.zoom.get(),
                        O = w.current.glow.get(),
                        j = null != (n = null == (e = w.current.jump) ? void 0 : e.get()) ? n : 0,
                        I = P,
                        B = 0,
                        H = 0,
                        Y = 0,
                        q = 0,
                        Z = e => {
                            B = (e.clientX / window.innerWidth - .5) * 2, H = (e.clientY / window.innerHeight - .5) * 2
                        };
                    a || window.addEventListener("pointermove", Z, {
                        passive: !0
                    });
                    let V = new i.zD7,
                        W = 0,
                        G = !0,
                        X = () => {
                            G && ((() => {
                                var e, n, o, i;
                                a || (F.uTime.value = V.getElapsedTime());
                                let r = w.current.panX.get(),
                                    u = w.current.panY.get(),
                                    v = w.current.zoom.get(),
                                    d = w.current.glow.get(),
                                    f = null != (o = null == (e = w.current.jump) ? void 0 : e.get()) ? o : 0;
                                f !== j && (j = f, P += r - I), I = r;
                                let m = l.ss;
                                if (P += (r - P) * m, R += (u - R) * m, k += (v - k) * m, O += (d - O) * m, Y += (B - Y) * .05, q += (H - q) * .05, O < .003 && d < .003) return;
                                let x = C * k;
                                p.position.set(P - .22 * Y, R + .22 * q, x), p.lookAt(P, R, 0);
                                let y = Math.max(.1, x - 2.5 * l.Zz - 1.2),
                                    h = x + 2.5 * l.Zz + 2;
                                p.near = y, p.far = h, p.updateProjectionMatrix(), F.uNear.value = y, F.uFar.value = h, F.uOpacity.value = s.baseOpacity * O, t.render(c, p);
                                let g = null != (i = null == (n = w.current.twin) ? void 0 : n.get()) ? i : 0;
                                if (g) {
                                    let e = 2 * g * l.Ev * k / L;
                                    p.position.x -= e, p.lookAt(P - e, R, 0), t.autoClear = !1, t.render(c, p), t.autoClear = !0
                                }
                            })(), W = requestAnimationFrame(X))
                        };
                    X();
                    let Q = !0,
                        $ = () => {
                            let e = !document.hidden && Q;
                            e && !G ? (G = !0, V.getDelta(), X()) : !e && G && (G = !1, cancelAnimationFrame(W))
                        },
                        J = () => $();
                    document.addEventListener("visibilitychange", J);
                    let K = new IntersectionObserver(e => {
                        var n, t;
                        Q = null == (t = null == (n = e[0]) ? void 0 : n.isIntersecting) || t, $()
                    }, {
                        threshold: 0
                    });
                    return K.observe(o), () => {
                        G = !1, cancelAnimationFrame(W), document.removeEventListener("visibilitychange", J), window.removeEventListener("pointermove", Z), t.domElement.removeEventListener("webglcontextlost", d), K.disconnect(), D.disconnect(), N.dispose(), M.dispose(), t.dispose(), t.forceContextLoss(), t.domElement.parentNode === o && o.removeChild(t.domElement)
                    }
                }, [f, m, x, y]), (0, o.jsx)("div", {
                    ref: h,
                    className: d,
                    children: g && (0, o.jsx)("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                        children: (0, o.jsx)("div", {
                            className: "h-1/2 w-1/2 rounded-full opacity-70 blur-2xl",
                            style: {
                                background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.35) 35%, rgba(255,255,255,0) 70%)"
                            }
                        })
                    })
                })
            }
        }
    }
]);