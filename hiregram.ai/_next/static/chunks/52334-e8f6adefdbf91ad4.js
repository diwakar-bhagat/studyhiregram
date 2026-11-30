"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [52334], {
        8752: (e, t, r) => {
            r.d(t, {
                D: () => a
            });
            var n = r(60013);
            let a = e => (t, r, a) => (a.setState = (e, r, ...a) => t("function" == typeof e ? (0, n.jM)(e) : e, r, ...a), e(a.setState, r, a))
        },
        25959: (e, t, r) => {
            r.d(t, {
                v: () => o
            });
            var n = r(12115);
            let a = e => {
                    let t, r = new Set,
                        n = (e, n) => {
                            let a = "function" == typeof e ? e(t) : e;
                            if (!Object.is(a, t)) {
                                let e = t;
                                t = (null != n ? n : "object" != typeof a || null === a) ? a : Object.assign({}, t, a), r.forEach(r => r(t, e))
                            }
                        },
                        a = () => t,
                        i = {
                            setState: n,
                            getState: a,
                            getInitialState: () => o,
                            subscribe: e => (r.add(e), () => r.delete(e))
                        },
                        o = t = e(n, a, i);
                    return i
                },
                i = e => {
                    let t = (e => e ? a(e) : a)(e),
                        r = e => (function(e, t = e => e) {
                            let r = n.useSyncExternalStore(e.subscribe, n.useCallback(() => t(e.getState()), [e, t]), n.useCallback(() => t(e.getInitialState()), [e, t]));
                            return n.useDebugValue(r), r
                        })(t, e);
                    return Object.assign(r, t), r
                },
                o = e => e ? i(e) : i
        },
        50535: (e, t, r) => {
            r.d(t, {
                KV: () => z
            });
            var n = r(95155),
                a = r(12115);

            function i(e) {
                return e - Math.floor(e)
            }

            function o(e, t) {
                let r = Math.floor(e),
                    n = Math.floor(t),
                    a = e - r,
                    i = t - n;
                a = a * a * (3 - 2 * a), i = i * i * (3 - 2 * i);
                let o = s(r, n),
                    l = s(r + 1, n),
                    u = s(r, n + 1);
                return o + (l - o) * a + (u - o) * i + (o - l - u + s(r + 1, n + 1)) * a * i
            }

            function s(e, t) {
                let r = 43758.5453 * Math.sin(12.9898 * e + 78.233 * t);
                return r - Math.floor(r)
            }

            function l(e, t) {
                let r = 1 - 2 * (e + .5) / t,
                    n = Math.sqrt(1 - r * r),
                    a = Math.PI * (3 - Math.sqrt(5)) * e;
                return [n * Math.cos(a), r, n * Math.sin(a)]
            }

            function u(e, t, r, n, a) {
                let i = Math.sin(t),
                    o = Math.cos(t),
                    s = Math.sin(e),
                    l = Math.cos(e);
                return (e, t, u) => {
                    let c = -e * s + u * l;
                    return [r + (e * l + u * s) * a, n - (t * o - c * i) * a, t * i + c * o]
                }
            }

            function c(e, t, r = .3) {
                let n = [];
                for (let t of e)(t.a ? ? 1) < .02 || (t.r = Math.max(r, t.r), n.push(t));
                return n.sort((e, t) => e.z - t.z), {
                    dots: n,
                    lines: t.filter(e => (e.a ? ? 1) >= .02)
                }
            }

            function h(e, t) {
                return (e / 300) ** t
            }

            function f(e) {
                let t = e.length,
                    r = [],
                    n = 0;
                for (let a = 0; a < t; a++) {
                    let i = e[a],
                        o = e[(a + 1) % t],
                        s = Math.hypot(o[0] - i[0], o[1] - i[1]);
                    r.push(s), n += s
                }
                return a => {
                    let i = a * n,
                        o = 0;
                    for (; i > r[o] && o < t - 1;) i -= r[o], o++;
                    let s = e[o],
                        l = e[(o + 1) % t],
                        u = r[o] ? Math.min(1, i / r[o]) : 0;
                    return [s[0] + (l[0] - s[0]) * u, s[1] + (l[1] - s[1]) * u]
                }
            }
            let p = [e => {
                    let t = -Math.PI / 2 + 2 * e * Math.PI;
                    return [.24 * Math.cos(t), .24 * Math.sin(t)]
                }, f([
                    [0, -.26],
                    [.24, .16],
                    [-.24, .16]
                ]), f([
                    [0, -.2],
                    [.2, -.2],
                    [.2, .2],
                    [-.2, .2],
                    [-.2, -.2]
                ])],
                d = (e, t, r) => {
                    let n = e / 2 * .78,
                        a = r.spin ? ? 1,
                        i = u(.1 * t * a, .3, e / 2, e / 2, 1),
                        o = h(e, r.rsPow ? ? .6),
                        s = [],
                        f = r.ghostN ? ? 150;
                    for (let e = 0; e < f; e++) {
                        let t = l(e, f),
                            [r, a, u] = i(t[0] * n, t[1] * n, t[2] * n),
                            c = (u / n + 1) / 2;
                        s.push({
                            x: r,
                            y: a,
                            z: u,
                            r: .8 * o,
                            white: .78,
                            a: .1 + .22 * c
                        })
                    }
                    let p = .24 * t * a,
                        d = r.faceOn ? -.3 : .55 + .3 * Math.sin(.18 * t) * a,
                        _ = Math.cos(p),
                        M = Math.sin(p),
                        g = -M * Math.sin(d),
                        y = Math.cos(d),
                        m = _ * Math.sin(d),
                        b = 0 * m - M * y,
                        v = M * g - _ * m,
                        w = _ * y - 0 * g,
                        P = .23 * (r.wobMul ? ? 1),
                        S = r.faceOn ? n / (1 + .85 * P) : n,
                        z = r.lanes ? ? 5,
                        x = r.segs ? ? 88,
                        k = Math.max(1, Math.round(z * (r.bandMul ? ? 1)));
                    for (let e = 0; e < k; e++) {
                        let a = (e - (k - 1) / 2) * .075,
                            l = Math.abs(e - (k - 1) / 2) / Math.max(1, (k - 1) / 2);
                        for (let u = 0; u < x; u++) {
                            let c = u / x * 2 * Math.PI,
                                h = (.16 * Math.sin(3 * c - 1.7 * t + .22 * e) + .07 * Math.sin(5 * c + 1.1 * t)) * (r.wobMul ? ? 1),
                                f = r.faceOn ? 1 + h : 1,
                                p = r.faceOn ? a : a + h,
                                d = _ * Math.cos(c) + g * Math.sin(c) + b * p,
                                P = 0 * Math.cos(c) + y * Math.sin(c) + v * p,
                                z = M * Math.cos(c) + m * Math.sin(c) + w * p,
                                k = Math.sqrt(d * d + P * P + z * z),
                                I = S * f,
                                [D, R, O] = i(d / k * I, P / k * I, z / k * I),
                                N = (O / n + 1) / 2;
                            s.push({
                                x: D,
                                y: R,
                                z: O,
                                r: ((r.rBase ? ? 1.1) + (r.rDepth ? ? 1.7) * N) * (1 - .25 * l) * o,
                                white: .52 - .44 * N + .18 * l,
                                a: .4 + .6 * N
                            })
                        }
                    }
                    return c(s, [], r.rMin)
                },
                _ = Object.fromEntries(Object.entries({
                    orbits: (e, t, r) => {
                        let n = e / 2 * .82,
                            a = u(.12 * t, .3, e / 2, e / 2, 1),
                            i = h(e, r.rsPow ? ? .6),
                            o = [],
                            l = r.orbitN ? ? 12,
                            f = r.ghostN ? ? 40,
                            p = r.particles ? ? 3;
                        for (let e = 0; e < l; e++) {
                            let l = s(e, 1.7),
                                u = s(e, 5.2),
                                c = s(e, 8.9),
                                h = n * (.45 + .52 * l),
                                d = 2 * l * Math.PI,
                                _ = Math.acos(2 * u - 1),
                                M = Math.sin(_) * Math.cos(d),
                                g = Math.cos(_),
                                y = Math.sin(_) * Math.sin(d),
                                m = -g,
                                b = M,
                                v = Math.max(1e-6, Math.sqrt(m * m + b * b));
                            m /= v;
                            let w = 0 * g - y * (b /= v),
                                P = y * m - 0 * M,
                                S = M * b - g * m,
                                z = (.25 + .55 * c) * (c > .5 ? 1 : -1);
                            for (let e = 0; e < f; e++) {
                                let t = e / f * 2 * Math.PI,
                                    [n, s, l] = a((m * Math.cos(t) + w * Math.sin(t)) * h, (b * Math.cos(t) + P * Math.sin(t)) * h, (0 * Math.cos(t) + S * Math.sin(t)) * h),
                                    u = (l / h + 1) / 2;
                                o.push({
                                    x: n,
                                    y: s,
                                    z: l,
                                    r: (r.ghostR ? ? .9) * i,
                                    white: .72,
                                    a: (r.ghostA ? ? .5) * (.4 + .6 * u)
                                })
                            }
                            for (let e = 0; e < p; e++) {
                                let n = t * z + e / p * 2 * Math.PI + 6 * u,
                                    [s, l, c] = a((m * Math.cos(n) + w * Math.sin(n)) * h, (b * Math.cos(n) + P * Math.sin(n)) * h, (0 * Math.cos(n) + S * Math.sin(n)) * h),
                                    f = (c / h + 1) / 2;
                                o.push({
                                    x: s,
                                    y: l,
                                    z: c,
                                    r: ((r.partR ? ? 1.2) + (r.partRDepth ? ? 1.6) * f) * i,
                                    white: .3 - .22 * f
                                })
                            }
                        }
                        return c(o, [], r.rMin)
                    },
                    globe: (e, t, r) => {
                        let n = .4 + .06 * Math.sin(.35 * t),
                            a = u(.5 * t, n, e / 2, e / 2, e / 2 * .82),
                            i = t * (.5 + 1.2 * (r.scanMul ? ? 1)),
                            o = h(e, r.rsPow ? ? .6),
                            s = r.dimBase ? ? 1,
                            l = [],
                            f = r.latRings ? ? 17,
                            p = r.lonDensity ? ? 44;
                        for (let e = 0; e <= f; e++) {
                            let n = -Math.PI / 2 + e / f * Math.PI,
                                u = Math.cos(n),
                                c = Math.sin(n),
                                h = Math.max(1, Math.round(Math.abs(u) * p));
                            for (let e = 0; e < h; e++) {
                                let n = e / h * 2 * Math.PI,
                                    [f, p, d] = a(u * Math.cos(n), c, u * Math.sin(n)),
                                    _ = (d + 1) / 2,
                                    M = function(e, t) {
                                        return Math.atan2(Math.sin(e - t), Math.cos(e - t))
                                    }(n + .5 * t, i),
                                    g = Math.exp(-(M * M) / .18) * Math.max(0, d);
                                l.push({
                                    x: f,
                                    y: p,
                                    z: d,
                                    r: ((r.rBase ? ? .6) + (r.rDepth ? ? 1.7) * _ + (r.rBoost ? ? 1) * g) * o,
                                    white: (r.inkFar ? ? .62) - (r.inkSpan ? ? .54) * _,
                                    a: s + (1 - s) * Math.min(1, g)
                                })
                            }
                        }
                        return c(l, [], r.rMin)
                    },
                    rubik: (e, t, r) => {
                        let n = u(.55 * t, .35 + .1 * Math.sin(.9 * t), e / 2, e / 2, e / 2 * .82),
                            a = h(e, r.rsPow ? ? .6),
                            i = r.moveCount ? ? 14,
                            o = function(e) {
                                let t = [];
                                for (let r = 0; r < e; r++) {
                                    let e = Math.min(2, Math.floor(3 * s(r, 2.3))),
                                        n = -1 + .5 * Math.min(3, Math.floor(4 * s(r, 5.9))),
                                        a = .5 > s(r, 7.7) ? 1 : -1;
                                    t.push({
                                        axis: e,
                                        lo: n,
                                        hi: n + .5,
                                        ang: a * Math.PI / 2
                                    })
                                }
                                return t
                            }(i),
                            l = function(e, t, r, n) {
                                let a = e % (2 * t * .42 + 1.2),
                                    i = Array(t).fill(0),
                                    o = -1;
                                if (a < 2 * t * .42) {
                                    let e = Math.floor(a / r),
                                        n = 1 - (1 - Math.min(1, (a - e * r) / r / .7)) ** 3;
                                    if (e < t) {
                                        for (let t = 0; t < e; t++) i[t] = 1;
                                        i[e] = n, o = e
                                    } else {
                                        let r = 2 * t - 1 - e;
                                        for (let e = 0; e < r; e++) i[e] = 1;
                                        i[r] = 1 - n, o = r
                                    }
                                }
                                return {
                                    amount: i,
                                    active: o
                                }
                            }(t, i, .42, 0),
                            f = [],
                            p = r.latRings ? ? 15,
                            d = r.lonDensity ? ? 40;
                        for (let e = 0; e <= p; e++) {
                            let t = -Math.PI / 2 + e / p * Math.PI,
                                i = Math.cos(t),
                                s = Math.sin(t),
                                u = Math.max(1, Math.round(Math.abs(i) * d));
                            for (let e = 0; e < u; e++) {
                                let t = e / u * 2 * Math.PI,
                                    [c, h, p, d] = function(e, t, r) {
                                        let [n, a, i] = e, o = !1;
                                        for (let e = 0; e < t.length; e++) {
                                            if (r.amount[e] <= 0) continue;
                                            let s = t[e],
                                                l = 0 === s.axis ? n : 1 === s.axis ? a : i;
                                            if (l < s.lo || l >= s.hi) continue;
                                            e === r.active && (o = !0);
                                            let u = s.ang * r.amount[e],
                                                c = Math.cos(u),
                                                h = Math.sin(u);
                                            if (0 === s.axis) {
                                                let e = a * c - i * h;
                                                i = a * h + i * c, a = e
                                            } else if (1 === s.axis) {
                                                let e = n * c + i * h;
                                                i = -n * h + i * c, n = e
                                            } else {
                                                let e = n * c - a * h;
                                                a = n * h + a * c, n = e
                                            }
                                        }
                                        return [n, a, i, o]
                                    }([i * Math.cos(t), s, i * Math.sin(t)], o, l),
                                    [_, M, g] = n(c, h, p),
                                    y = (g + 1) / 2;
                                f.push({
                                    x: _,
                                    y: M,
                                    z: g,
                                    r: ((r.rBase ? ? .6) + (r.rDepth ? ? 1.7) * y + (d ? r.rActive ? ? .3 : 0)) * a,
                                    white: (r.inkFar ? ? .62) - (r.inkSpan ? ? .54) * y - .14 * !!d
                                })
                            }
                        }
                        return c(f, [], r.rMin)
                    },
                    wave: (e, t, r) => {
                        let n = e / 2 * .874,
                            a = u(.18 * t, .38, e / 2, e / 2, 1),
                            i = h(e, r.rsPow ? ? .6),
                            o = [],
                            s = r.rings ? ? 15,
                            l = r.lonDensity ? ? 40;
                        for (let e = 0; e <= s; e++) {
                            let u = -Math.PI / 2 + e / s * Math.PI,
                                c = Math.cos(u),
                                h = Math.sin(u),
                                f = .62 * Math.sin(2.1 * t - .52 * e) + .38 * Math.sin(1.27 * t + .83 * e),
                                p = n * (.88 + .105 * f),
                                d = Math.max(1, Math.round(Math.abs(c) * l));
                            for (let e = 0; e < d; e++) {
                                let t = e / d * 2 * Math.PI,
                                    [s, l, u] = a(c * Math.cos(t) * p, h * p, c * Math.sin(t) * p),
                                    _ = (u / n + 1) / 2,
                                    M = Math.max(0, f);
                                o.push({
                                    x: s,
                                    y: l,
                                    z: u,
                                    r: ((r.rBase ? ? .6) + (r.rDepth ? ? 1.7) * _) * (1 + .4 * M) * i,
                                    white: .66 - .56 * _ - .1 * M
                                })
                            }
                        }
                        return c(o, [], r.rMin)
                    },
                    web: (e, t, r) => {
                        let n = e / 2 * .8 * (r.spread ? ? 1),
                            a = u(.12 * t, .32, e / 2, e / 2, n),
                            f = h(e, r.rsPow ? ? .6),
                            p = r.nodeN ? ? 30,
                            d = r.thr ? ? .72,
                            _ = r.nodeR ? ? 1.4,
                            M = r.nodeRDepth ? ? 1.8,
                            g = [];
                        for (let e = 0; e < p; e++) {
                            let r = l(e, p),
                                n = r[0] + .3 * (o(.31 * e + 9, .24 * t) - .5) * 2,
                                a = r[1] + .3 * (o(.53 * e + 27, .21 * t) - .5) * 2,
                                i = r[2] + .3 * (o(.77 * e + 55, .27 * t) - .5) * 2,
                                s = Math.sqrt(n * n + a * a + i * i);
                            g.push([n / s, a / s, i / s])
                        }
                        let y = [],
                            m = [];
                        for (let e = 0; e < p; e++)
                            for (let t = e + 1; t < p; t++) {
                                let n = g[e][0] - g[t][0],
                                    i = g[e][1] - g[t][1],
                                    o = g[e][2] - g[t][2],
                                    s = Math.sqrt(n * n + i * i + o * o);
                                if (s >= d) continue;
                                let [l, u, c] = a(g[e][0], g[e][1], g[e][2]), [h, p, _] = a(g[t][0], g[t][1], g[t][2]), M = ((c + _) / 2 + 1) / 2;
                                y.push({
                                    x1: l,
                                    y1: u,
                                    x2: h,
                                    y2: p,
                                    white: .42,
                                    a: (1 - s / d) * (.3 + .55 * M),
                                    w: Math.max(.6, (r.lineW ? ? .8) * f)
                                })
                            }
                        for (let e = 0; e < p; e++) {
                            let [r, n, i] = a(g[e][0], g[e][1], g[e][2]), o = (i + 1) / 2, s = 1 + .25 * Math.sin(1.4 * t + 2.7 * e);
                            m.push({
                                x: r,
                                y: n,
                                z: i,
                                r: (_ + M * o) * s * f,
                                white: .55 - .45 * o
                            })
                        }
                        let b = r.signals ? ? 5;
                        for (let e = 0; e < b; e++) {
                            var v, w, P;
                            let r = Math.floor(.55 * t + 7.31 * e),
                                n = Math.floor(s(r, 3.1 * e + 1.7) * p),
                                o = Math.floor(s(r, 5.7 * e + 4.2) * p);
                            if (n === o) continue;
                            let l = i(.55 * t + 7.31 * e),
                                u = (v = g[n][0], v + (g[o][0] - v) * l),
                                c = (w = g[n][1], w + (g[o][1] - w) * l),
                                h = (P = g[n][2], P + (g[o][2] - P) * l),
                                d = Math.max(1e-6, Math.sqrt(u * u + c * c + h * h)),
                                [y, b, S] = a(u / d, c / d, h / d),
                                z = (S + 1) / 2;
                            m.push({
                                x: y,
                                y: b,
                                z: S,
                                r: (1.5 * _ + M * z) * f,
                                white: .05,
                                a: .5 + .5 * z
                            })
                        }
                        return c(m, y, r.rMin)
                    },
                    braid: (e, t, r) => {
                        let n = e / 2 * .76,
                            a = u(.4 * t, .3, e / 2, e / 2, 1),
                            o = h(e, r.rsPow ? ? .6),
                            s = [],
                            f = r.ghostN ? ? 150;
                        for (let e = 0; e < f; e++) {
                            let t = l(e, f),
                                [r, i, u] = a(t[0] * n, t[1] * n, t[2] * n),
                                c = (u / n + 1) / 2;
                            s.push({
                                x: r,
                                y: i,
                                z: u,
                                r: .8 * o,
                                white: .78,
                                a: .1 + .22 * c
                            })
                        }
                        let p = r.strandN ? ? 52,
                            d = r.turns ? ? 3;
                        for (let e = 0; e < 3; e++) {
                            let l = e / 3 * 2 * Math.PI;
                            for (let e = 0; e < p; e++) {
                                let u = (2 * i(e / p + .045 * t) - 1) * .96,
                                    c = Math.sqrt(Math.max(0, 1 - u * u)),
                                    h = Math.min(1, (1 - Math.abs(u)) / .1),
                                    f = u * Math.PI * d + l,
                                    _ = 1 + .075 * Math.sin(u * Math.PI * d * 2 + 2 * l + .8 * t),
                                    M = c * n * _,
                                    [g, y, m] = a(Math.cos(f) * M, u * n * _, Math.sin(f) * M),
                                    b = (m / n + 1) / 2;
                                s.push({
                                    x: g,
                                    y: y,
                                    z: m,
                                    r: ((r.rBase ? ? 1.2) + (r.rDepth ? ? 1.8) * b) * o,
                                    white: .55 - .45 * b,
                                    a: h * (.45 + .55 * b)
                                })
                            }
                        }
                        return c(s, [], r.rMin)
                    },
                    ribbon: d,
                    ring: d,
                    morph: (e, t, r) => {
                        var n;
                        let a = p.length,
                            i = t % (2.3 * a),
                            o = Math.floor(i / 2.3),
                            s = i - 2.3 * o,
                            l = s > 1.4 ? (n = (s - 1.4) / .9) * n * (3 - 2 * n) : 0,
                            u = r.spread ? ? 1,
                            h = p[o],
                            f = p[(o + 1) % a],
                            d = [];
                        for (let e = 0; e < 160; e++) {
                            let t = e / 160,
                                r = h(t),
                                n = f(t);
                            d.push([(r[0] + (n[0] - r[0]) * l) * u, (r[1] + (n[1] - r[1]) * l) * u])
                        }
                        let _ = [],
                            M = 0;
                        for (let e = 0; e < 160; e++) {
                            let t = d[e],
                                r = d[(e + 1) % 160],
                                n = Math.hypot(r[0] - t[0], r[1] - t[1]);
                            _.push(n), M += n
                        }
                        let g = Math.max(6, Math.round(34 * (r.iconD ? ? 1))),
                            y = (r.rDot ? ? .021) * 1.35 * u,
                            m = 1 + .02 * Math.sin(3.1 * s),
                            b = [],
                            v = e / 2,
                            w = 0,
                            P = 0;
                        for (let t = 0; t < g; t++) {
                            let r = t / g * M;
                            for (; P + _[w] < r && w < 159;) P += _[w], w++;
                            let n = d[w],
                                a = d[(w + 1) % 160],
                                i = _[w] ? Math.min(1, (r - P) / _[w]) : 0,
                                o = (n[0] + (a[0] - n[0]) * i) * m,
                                s = (n[1] + (a[1] - n[1]) * i) * m;
                            b.push({
                                x: v + o * e,
                                y: v + s * e,
                                z: 0,
                                r: Math.max(.35, y * e),
                                white: .1
                            })
                        }
                        return c(b, [], r.rMin)
                    }
                }).map(([e, t]) => [e, (e, r, n, a, i) => (function(e, t, r) {
                    t.lines.length && function(e, t, r) {
                            for (let n of t) {
                                let t = n.a ? ? 1,
                                    a = Math.min(1, Math.max(0, n.white)),
                                    i = Math.round((r ? 1 - a : a) * 255);
                                e.strokeStyle = `rgba(${i},${i},${i},${t})`, e.lineWidth = n.w, e.beginPath(), e.moveTo(n.x1, n.y1), e.lineTo(n.x2, n.y2), e.stroke()
                            }
                        }(e, t.lines, r),
                        function(e, t, r, n = .3) {
                            for (let n of t) {
                                let t = n.a ? ? 1,
                                    a = Math.min(1, Math.max(0, n.white)),
                                    i = Math.round((r ? 1 - a : a) * 255);
                                e.fillStyle = `rgba(${i},${i},${i},${t})`, e.beginPath(), e.arc(n.x, n.y, n.r, 0, 2 * Math.PI), e.fill()
                            }
                        }(e, t.dots, r)
                })(e, t(r, n, i), a)])),
                M = [
                    ["latRings", "lonDensity"],
                    ["rings", "lonDensity"],
                    ["lanes", "segs"]
                ],
                g = ["orbitN", "ghostN", "nodeN", "strandN", "signals"],
                y = ["iconD"],
                m = ["rBase", "rDepth", "rActive", "rDot", "ghostR", "partR", "partRDepth", "nodeR", "nodeRDepth"],
                b = {
                    globe: {
                        latRings: 17,
                        lonDensity: 44,
                        rBase: .6,
                        rDepth: 1.7,
                        rBoost: 1,
                        inkFar: .62,
                        inkSpan: .54,
                        rsPow: .6,
                        rMin: .3
                    },
                    orbits: {
                        orbitN: 12,
                        ghostN: 40,
                        ghostR: .9,
                        ghostA: .5,
                        particles: 3,
                        partR: 1.2,
                        partRDepth: 1.6,
                        rsPow: .6,
                        rMin: .3
                    },
                    rubik: {
                        latRings: 15,
                        lonDensity: 40,
                        moveCount: 14,
                        rBase: .6,
                        rDepth: 1.7,
                        rActive: .3,
                        inkFar: .62,
                        inkSpan: .54,
                        rsPow: .6,
                        rMin: .3
                    },
                    wave: {
                        rings: 15,
                        lonDensity: 40,
                        rBase: .6,
                        rDepth: 1.7,
                        rsPow: .6,
                        rMin: .3
                    },
                    web: {
                        nodeN: 30,
                        thr: .72,
                        signals: 5,
                        nodeR: 1.4,
                        nodeRDepth: 1.8,
                        lineW: .8,
                        rsPow: .6,
                        rMin: .3
                    },
                    braid: {
                        strandN: 52,
                        turns: 3,
                        ghostN: 150,
                        rBase: 1.2,
                        rDepth: 1.8,
                        rsPow: .6,
                        rMin: .3
                    },
                    ribbon: {
                        lanes: 5,
                        segs: 88,
                        ghostN: 150,
                        rBase: 1.1,
                        rDepth: 1.7,
                        rsPow: .6,
                        rMin: .3
                    },
                    ring: {
                        lanes: 5,
                        segs: 88,
                        ghostN: 0,
                        faceOn: 1,
                        rBase: 1.1,
                        rDepth: 1.7,
                        rsPow: .6,
                        rMin: .3
                    },
                    morph: {
                        rDot: .021,
                        iconD: 1,
                        rMin: .25
                    }
                },
                v = {
                    working: "orbits",
                    searching: "globe",
                    solving: "rubik",
                    listening: "wave",
                    connecting: "web",
                    weaving: "braid",
                    composing: "ribbon",
                    breathing: "ring",
                    shaping: "morph"
                },
                w = {
                    orbits: {
                        64: {
                            speed: 1.885,
                            count: 1,
                            size: 1
                        },
                        20: {
                            speed: 3.9,
                            count: .238,
                            size: 2.4
                        }
                    },
                    globe: {
                        64: {
                            speed: 2.015,
                            count: .42,
                            size: 1.15,
                            extra: {
                                scanMul: 4.08,
                                dimBase: .45
                            }
                        },
                        20: {
                            speed: 2.665,
                            count: .105,
                            size: 1.75,
                            extra: {
                                scanMul: 4.335,
                                dimBase: .45
                            }
                        }
                    },
                    rubik: {
                        64: {
                            speed: 1.82,
                            count: .35,
                            size: 1.05
                        },
                        20: {
                            speed: 1.95,
                            count: .088,
                            size: 1.9
                        }
                    },
                    wave: {
                        64: {
                            speed: 4.388,
                            count: .341,
                            size: 1
                        },
                        20: {
                            speed: 3.998,
                            count: .105,
                            size: 1.6
                        }
                    },
                    web: {
                        64: {
                            speed: 3.315,
                            count: 1.35,
                            size: .95
                        },
                        20: {
                            speed: 6.63,
                            count: .25,
                            size: 1.52
                        }
                    },
                    braid: {
                        64: {
                            speed: 1.625,
                            count: .5,
                            size: 1
                        },
                        20: {
                            speed: 2.75,
                            count: .1125,
                            size: 1.36
                        }
                    },
                    ribbon: {
                        64: {
                            speed: 2.34,
                            count: .25,
                            size: .85,
                            extra: {
                                spin: 0,
                                bandMul: 3.9,
                                wobMul: 1
                            }
                        },
                        20: {
                            speed: 3.12,
                            count: .051,
                            size: 1.073,
                            extra: {
                                spin: 0,
                                bandMul: 4.94,
                                wobMul: 1
                            }
                        }
                    },
                    ring: {
                        64: {
                            speed: 3.24,
                            count: .25,
                            size: .956,
                            extra: {
                                spin: 0,
                                bandMul: 3.627,
                                wobMul: .368
                            }
                        },
                        20: {
                            speed: 3.78,
                            count: .028,
                            size: 1.622,
                            extra: {
                                spin: 0,
                                bandMul: 3.968,
                                wobMul: .565
                            }
                        }
                    },
                    morph: {
                        64: {
                            speed: 2.405,
                            count: .702,
                            size: .395,
                            extra: {
                                spread: 1.45
                            }
                        },
                        20: {
                            speed: 2.08,
                            count: .53,
                            size: 1.011,
                            extra: {
                                spread: 1.45
                            }
                        }
                    }
                },
                P = new Map,
                S = {
                    working: "Working…",
                    searching: "Searching…",
                    solving: "Solving…",
                    listening: "Listening…",
                    connecting: "Connecting…",
                    weaving: "Weaving…",
                    composing: "Composing…",
                    breathing: "Thinking…",
                    shaping: "Shaping…"
                };

            function z({
                state: e = "working",
                size: t = 64,
                theme: r = "auto",
                speed: i = 1,
                paused: o = !1,
                style: s,
                "aria-label": l,
                ...u
            }) {
                let c = (0, a.useRef)(null),
                    h = function(e, t) {
                        let [r, n] = (0, a.useState)(!0);
                        return (0, a.useEffect)(() => {
                            if ("dark" === e) return void n(!0);
                            if ("light" === e) return void n(!1);
                            let r = () => {
                                n(function(e) {
                                    let t = e;
                                    for (; t;) {
                                        let e = t.getAttribute("data-theme");
                                        if ("dark" === e) return !0;
                                        if ("light" === e) return !1;
                                        if (t.classList.contains("dark")) return !0;
                                        if (t.classList.contains("light")) return !1;
                                        t = t.parentElement
                                    }
                                    return null
                                }(t.current) ? ? (typeof matchMedia > "u" || matchMedia("(prefers-color-scheme: dark)").matches))
                            };
                            r();
                            let a = "u" > typeof matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null,
                                i = () => r();
                            null == a || a.addEventListener("change", i);
                            let o = null;
                            return "u" > typeof MutationObserver && t.current && (o = new MutationObserver(r)).observe(document.documentElement, {
                                attributes: !0,
                                attributeFilter: ["class", "data-theme"],
                                subtree: !0
                            }), () => {
                                null == a || a.removeEventListener("change", i), null == o || o.disconnect()
                            }
                        }, [e, t]), r
                    }(r, c),
                    f = function() {
                        let [e, t] = (0, a.useState)(!1);
                        return (0, a.useEffect)(() => {
                            if (typeof matchMedia > "u") return;
                            let e = matchMedia("(prefers-reduced-motion: reduce)");
                            t(e.matches);
                            let r = e => t(e.matches);
                            return e.addEventListener("change", r), () => e.removeEventListener("change", r)
                        }, []), e
                    }();
                return (0, a.useEffect)(() => {
                    let r = c.current;
                    if (!r) return;
                    let n = Math.min(2, "u" > typeof devicePixelRatio && devicePixelRatio || 1);
                    r.width = Math.round(t * n), r.height = Math.round(t * n);
                    let a = r.getContext("2d");
                    if (!a) return;
                    let {
                        mode: s,
                        speed: l,
                        opts: u
                    } = function(e, t) {
                        let r = `${e}-${t}`,
                            n = P.get(r);
                        if (n) return n;
                        let a = v[e],
                            i = w[a][t],
                            o = { ...b[a]
                            };
                        1 !== i.count && (o = function(e, t) {
                            let r = { ...e
                                },
                                n = new Set,
                                a = Math.sqrt(t);
                            for (let [e, t] of M) {
                                let i = r[e],
                                    o = r[t];
                                null == i || null == o || n.has(e) || n.has(t) || (r[e] = Math.max(2, Math.round(i * a)), r[t] = Math.max(2, Math.round(o * a)), n.add(e), n.add(t))
                            }
                            for (let e of g) {
                                let a = r[e];
                                null == a || 0 === a || n.has(e) || (r[e] = Math.max(1, Math.round(a * t)))
                            }
                            for (let e of y) {
                                let n = r[e];
                                null != n && (r[e] = Math.max(.02, n * t))
                            }
                            return r
                        }(o, i.count)), 1 !== i.size && (o = function(e, t) {
                            let r = { ...e
                            };
                            for (let e of m) {
                                let n = r[e];
                                null != n && (r[e] = n * t)
                            }
                            return r.rSizeMul = (r.rSizeMul ? ? 1) * t, r
                        }(o, i.size)), i.extra && (o = { ...o,
                            ...i.extra
                        });
                        let s = {
                            mode: a,
                            speed: i.speed,
                            opts: o
                        };
                        return P.set(r, s), s
                    }(e, t), p = _[s], d = l * i, S = e => {
                        a.setTransform(n, 0, 0, n, 0, 0), a.clearRect(0, 0, t, t), p(a, t, e, h, u)
                    };
                    if (f) return void S(.6);
                    let z = 0,
                        x = !1,
                        k = () => {
                            S(performance.now() / 1e3 * d), x && (z = requestAnimationFrame(k))
                        },
                        I = () => {
                            x || o || (x = !0, z = requestAnimationFrame(k))
                        },
                        D = () => {
                            x = !1, cancelAnimationFrame(z)
                        };
                    S(performance.now() / 1e3 * d);
                    let R = !0,
                        O = "u" > typeof IntersectionObserver ? new IntersectionObserver(([e]) => {
                            (R = e.isIntersecting) && "hidden" !== document.visibilityState ? I() : D()
                        }) : null;
                    null == O || O.observe(r);
                    let N = () => {
                        "hidden" === document.visibilityState ? D() : R && I()
                    };
                    return document.addEventListener("visibilitychange", N), O || I(), () => {
                        D(), null == O || O.disconnect(), document.removeEventListener("visibilitychange", N)
                    }
                }, [e, t, h, i, o, f]), (0, n.jsx)("canvas", {
                    ref: c,
                    role: "img",
                    "aria-label": l ? ? S[e],
                    style: {
                        width: t,
                        height: t,
                        display: "block",
                        ...s
                    },
                    ...u
                })
            }
        },
        60013: (e, t, r) => {
            r.d(t, {
                YT: () => eu,
                jM: () => ef,
                vI: () => ep
            });
            var n, a = Symbol.for("immer-nothing"),
                i = Symbol.for("immer-draftable"),
                o = Symbol.for("immer-state");

            function s(e) {
                throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)
            }
            var l = Object,
                u = l.getPrototypeOf,
                c = "constructor",
                h = "prototype",
                f = "configurable",
                p = "enumerable",
                d = "writable",
                _ = "value",
                M = e => !!e && !!e[o];

            function g(e) {
                return !!e && (b(e) || x(e) || !!e[i] || !!e[c] ? .[i] || k(e) || I(e))
            }
            var y = l[h][c].toString(),
                m = new WeakMap;

            function b(e) {
                if (!e || !D(e)) return !1;
                let t = u(e);
                if (null === t || t === l[h]) return !0;
                let r = l.hasOwnProperty.call(t, c) && t[c];
                if (r === Object) return !0;
                if (!R(r)) return !1;
                let n = m.get(r);
                return void 0 === n && (n = Function.toString.call(r), m.set(r, n)), n === y
            }

            function v(e, t, r = !0) {
                0 === w(e) ? (r ? Reflect.ownKeys(e) : l.keys(e)).forEach(r => {
                    t(r, e[r], e)
                }) : e.forEach((r, n) => t(n, r, e))
            }

            function w(e) {
                let t = e[o];
                return t ? t.type_ : x(e) ? 1 : k(e) ? 2 : 3 * !!I(e)
            }
            var P = (e, t, r = w(e)) => 2 === r ? e.has(t) : l[h].hasOwnProperty.call(e, t),
                S = (e, t, r = w(e)) => 2 === r ? e.get(t) : e[t],
                z = (e, t, r, n = w(e)) => {
                    2 === n ? e.set(t, r) : 3 === n ? e.add(r) : e[t] = r
                },
                x = Array.isArray,
                k = e => e instanceof Map,
                I = e => e instanceof Set,
                D = e => "object" == typeof e,
                R = e => "function" == typeof e,
                O = e => e.modified_ ? e.copy_ : e.base_;

            function N(e, t) {
                if (k(e)) return new Map(e);
                if (I(e)) return new Set(e);
                if (x(e)) return Array[h].slice.call(e);
                let r = b(e);
                if (!0 !== t && ("class_only" !== t || r)) {
                    let t = u(e);
                    if (null !== t && r) return { ...e
                    };
                    let n = l.create(t);
                    return l.assign(n, e)
                } {
                    let t = l.getOwnPropertyDescriptors(e);
                    delete t[o];
                    let r = Reflect.ownKeys(t);
                    for (let n = 0; n < r.length; n++) {
                        let a = r[n],
                            i = t[a];
                        !1 === i[d] && (i[d] = !0, i[f] = !0), (i.get || i.set) && (t[a] = {
                            [f]: !0,
                            [d]: !0,
                            [p]: i[p],
                            [_]: e[a]
                        })
                    }
                    return l.create(u(e), t)
                }
            }

            function E(e, t = !1) {
                return A(e) || M(e) || !g(e) || (w(e) > 1 && l.defineProperties(e, {
                    set: F,
                    add: F,
                    clear: F,
                    delete: F
                }), l.freeze(e), t && v(e, (e, t) => {
                    E(t, !0)
                }, !1)), e
            }
            var F = {
                [_]: function() {
                    s(2)
                }
            };

            function A(e) {
                return !(null !== e && D(e)) || l.isFrozen(e)
            }
            var C = "MapSet",
                B = "Patches",
                j = "ArrayMethods",
                L = {};

            function $(e) {
                let t = L[e];
                return t || s(0, e), t
            }
            var q = e => !!L[e];

            function W(e, t) {
                t && (e.patchPlugin_ = $(B), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t)
            }

            function U(e) {
                K(e), e.drafts_.forEach(H), e.drafts_ = null
            }

            function K(e) {
                e === n && (n = e.parent_)
            }
            var T = e => n = {
                drafts_: [],
                parent_: n,
                immer_: e,
                canAutoFreeze_: !0,
                unfinalizedDrafts_: 0,
                handledSet_: new Set,
                processedForPatches_: new Set,
                mapSetPlugin_: q(C) ? $(C) : void 0,
                arrayMethodsPlugin_: q(j) ? $(j) : void 0
            };

            function H(e) {
                let t = e[o];
                0 === t.type_ || 1 === t.type_ ? t.revoke_() : t.revoked_ = !0
            }

            function J(e, t) {
                t.unfinalizedDrafts_ = t.drafts_.length;
                let r = t.drafts_[0];
                if (void 0 !== e && e !== r) {
                    r[o].modified_ && (U(t), s(4)), g(e) && (e = V(t, e));
                    let {
                        patchPlugin_: n
                    } = t;
                    n && n.generateReplacementPatches_(r[o].base_, e, t)
                } else e = V(t, r);
                return function(e, t, r = !1) {
                    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && E(t, r)
                }(t, e, !0), U(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== a ? e : void 0
            }

            function V(e, t) {
                if (A(t)) return t;
                let r = t[o];
                if (!r) return ee(t, e.handledSet_, e);
                if (!Y(r, e)) return t;
                if (!r.modified_) return r.base_;
                if (!r.finalized_) {
                    let {
                        callbacks_: t
                    } = r;
                    if (t)
                        for (; t.length > 0;) t.pop()(e);
                    Q(r, e)
                }
                return r.copy_
            }

            function X(e) {
                e.finalized_ = !0, e.scope_.unfinalizedDrafts_--
            }
            var Y = (e, t) => e.scope_ === t,
                Z = [];

            function G(e, t, r, n) {
                let a = e.copy_ || e.base_,
                    i = e.type_;
                if (void 0 !== n && S(a, n, i) === t) return void z(a, n, r, i);
                if (!e.draftLocations_) {
                    let t = e.draftLocations_ = new Map;
                    v(a, (e, r) => {
                        if (M(r)) {
                            let n = t.get(r) || [];
                            n.push(e), t.set(r, n)
                        }
                    })
                }
                for (let n of e.draftLocations_.get(t) ? ? Z) z(a, n, r, i)
            }

            function Q(e, t) {
                if (e.modified_ && !e.finalized_ && (3 === e.type_ || 1 === e.type_ && e.allIndicesReassigned_ || (e.assigned_ ? .size ? ? 0) > 0)) {
                    let {
                        patchPlugin_: r
                    } = t;
                    if (r) {
                        let n = r.getPath(e);
                        n && r.generatePatches_(e, n, t)
                    }
                    X(e)
                }
            }

            function ee(e, t, r) {
                return !r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1 || M(e) || t.has(e) || !g(e) || A(e) || (t.add(e), v(e, (n, a) => {
                    if (M(a)) {
                        let t = a[o];
                        Y(t, r) && (z(e, n, O(t), e.type_), X(t))
                    } else g(a) && ee(a, t, r)
                })), e
            }
            var et = {
                    get(e, t) {
                        if (t === o) return e;
                        let r = e.scope_.arrayMethodsPlugin_,
                            n = 1 === e.type_ && "string" == typeof t;
                        if (n && r ? .isArrayOperationMethod(t)) return r.createMethodInterceptor(e, t);
                        let a = e.copy_ || e.base_;
                        if (!P(a, t, e.type_)) {
                            var i, s, l, u = e,
                                c = a,
                                h = t;
                            let r = ea(c, h);
                            return r ? _ in r ? r[_] : r.get ? .call(u.draft_) : void 0
                        }
                        let f = a[t];
                        if (e.finalized_ || !g(f) || n && e.operationMethod && r ? .isMutatingArrayMethod(e.operationMethod) && function(e) {
                                let t = +e;
                                return Number.isInteger(t) && String(t) === e
                            }(t)) return f;
                        if (f === en(e.base_, t) || (i = e, s = t, l = f, !(1 !== i.type_ || !i.allIndicesReassigned_ || i.assigned_ ? .get(s)) && g(l) && !l[o] && i.baseRefs_.has(l))) {
                            eo(e);
                            let r = 1 === e.type_ ? +t : t,
                                n = el(e.scope_, f, e, r);
                            return e.copy_[r] = n
                        }
                        return f
                    },
                    has: (e, t) => t in (e => e.copy_ || e.base_)(e),
                    ownKeys: e => Reflect.ownKeys((e => e.copy_ || e.base_)(e)),
                    set(e, t, r) {
                        let n = ea(e.copy_ || e.base_, t);
                        if (n ? .set) return n.set.call(e.draft_, r), !0;
                        if (!e.modified_) {
                            let n = en(e.copy_ || e.base_, t),
                                a = n ? .[o];
                            if (a && a.base_ === r) return e.copy_[t] = r, e.assigned_.set(t, !1), !0;
                            if ((r === n ? 0 !== r || 1 / r == 1 / n : r != r && n != n) && (void 0 !== r || P(e.base_, t, e.type_))) return !0;
                            eo(e), ei(e)
                        }
                        if (e.copy_[t] === r && (void 0 !== r || P(e.copy_, t, e.type_)) || Number.isNaN(r) && Number.isNaN(e.copy_[t])) return !0;
                        e.copy_[t] = r, e.assigned_.set(t, !0);
                        let {
                            scope_: a
                        } = e;
                        if (M(r)) {
                            let n = r[o];
                            Y(n, a) && n.callbacks_.push(function() {
                                eo(e), G(e, r, O(n), t)
                            })
                        } else g(r) && e.callbacks_.push(function() {
                            let n = e.copy_ || e.base_;
                            3 === e.type_ ? n.has(r) && ee(r, a.handledSet_, a) : S(n, t, e.type_) === r && a.drafts_.length > 1 && (e.assigned_.get(t) ? ? !1) === !0 && e.copy_ && ee(S(e.copy_, t, e.type_), a.handledSet_, a)
                        });
                        return !0
                    },
                    deleteProperty: (e, t) => (eo(e), void 0 !== en(e.base_, t) || t in e.base_ ? (e.assigned_.set(t, !1), ei(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0),
                    getOwnPropertyDescriptor(e, t) {
                        let r = e.copy_ || e.base_,
                            n = Reflect.getOwnPropertyDescriptor(r, t);
                        return n ? {
                            [d]: !0,
                            [f]: 1 !== e.type_ || "length" !== t,
                            [p]: n[p],
                            [_]: r[t]
                        } : n
                    },
                    defineProperty() {
                        s(11)
                    },
                    getPrototypeOf: e => u(e.base_),
                    setPrototypeOf() {
                        s(12)
                    }
                },
                er = {};
            for (let e in et) {
                let t = et[e];
                er[e] = function() {
                    let e = arguments;
                    return e[0] = e[0][0], t.apply(this, e)
                }
            }

            function en(e, t) {
                let r = e[o];
                return (r ? r.copy_ || r.base_ : e)[t]
            }

            function ea(e, t) {
                if (!(t in e)) return;
                let r = u(e);
                for (; r;) {
                    let e = Object.getOwnPropertyDescriptor(r, t);
                    if (e) return e;
                    r = u(r)
                }
            }

            function ei(e) {
                !e.modified_ && (e.modified_ = !0, e.parent_ && ei(e.parent_))
            }

            function eo(e) {
                e.copy_ || (e.assigned_ = new Map, e.copy_ = N(e.base_, e.scope_.immer_.useStrictShallowCopy_))
            }
            er.deleteProperty = function(e, t) {
                return er.set.call(this, e, t, void 0)
            }, er.set = function(e, t, r) {
                return et.set.call(this, e[0], t, r, e[0])
            };
            var es = class {
                constructor(e) {
                    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, r) => {
                        let n;
                        if (R(e) && !R(t)) {
                            let r = t;
                            t = e;
                            let n = this;
                            return function(e = r, ...a) {
                                return n.produce(e, e => t.call(this, e, ...a))
                            }
                        }
                        if (R(t) || s(6), void 0 === r || R(r) || s(7), g(e)) {
                            let a = T(this),
                                i = el(a, e, void 0),
                                o = !0;
                            try {
                                n = t(i), o = !1
                            } finally {
                                o ? U(a) : K(a)
                            }
                            return W(a, r), J(n, a)
                        }
                        if (e && D(e)) s(1, e);
                        else {
                            if (void 0 === (n = t(e)) && (n = e), n === a && (n = void 0), this.autoFreeze_ && E(n, !0), r) {
                                let t = [],
                                    a = [];
                                $(B).generateReplacementPatches_(e, n, {
                                    patches_: t,
                                    inversePatches_: a
                                }), r(t, a)
                            }
                            return n
                        }
                    }, this.produceWithPatches = (e, t) => {
                        let r, n;
                        return R(e) ? (t, ...r) => this.produceWithPatches(t, t => e(t, ...r)) : [this.produce(e, t, (e, t) => {
                            r = e, n = t
                        }), r, n]
                    }, "boolean" == typeof e ? .autoFreeze && this.setAutoFreeze(e.autoFreeze), "boolean" == typeof e ? .useStrictShallowCopy && this.setUseStrictShallowCopy(e.useStrictShallowCopy), "boolean" == typeof e ? .useStrictIteration && this.setUseStrictIteration(e.useStrictIteration)
                }
                createDraft(e) {
                    var t;
                    g(e) || s(8), M(e) && (M(t = e) || s(10, t), e = function e(t) {
                        let r;
                        if (!g(t) || A(t)) return t;
                        let n = t[o],
                            a = !0;
                        if (n) {
                            if (!n.modified_) return n.base_;
                            n.finalized_ = !0, r = N(t, n.scope_.immer_.useStrictShallowCopy_), a = n.scope_.immer_.shouldUseStrictIteration()
                        } else r = N(t, !0);
                        return v(r, (t, n) => {
                            z(r, t, e(n))
                        }, a), n && (n.finalized_ = !1), r
                    }(t));
                    let r = T(this),
                        n = el(r, e, void 0);
                    return n[o].isManual_ = !0, K(r), n
                }
                finishDraft(e, t) {
                    let r = e && e[o];
                    r && r.isManual_ || s(9);
                    let {
                        scope_: n
                    } = r;
                    return W(n, t), J(void 0, n)
                }
                setAutoFreeze(e) {
                    this.autoFreeze_ = e
                }
                setUseStrictShallowCopy(e) {
                    this.useStrictShallowCopy_ = e
                }
                setUseStrictIteration(e) {
                    this.useStrictIteration_ = e
                }
                shouldUseStrictIteration() {
                    return this.useStrictIteration_
                }
                applyPatches(e, t) {
                    let r;
                    for (r = t.length - 1; r >= 0; r--) {
                        let n = t[r];
                        if (0 === n.path.length && "replace" === n.op) {
                            e = n.value;
                            break
                        }
                    }
                    r > -1 && (t = t.slice(r + 1));
                    let n = $(B).applyPatches_;
                    return M(e) ? n(e, t) : this.produce(e, e => n(e, t))
                }
            };

            function el(e, t, r, a) {
                let [i, o] = k(t) ? $(C).proxyMap_(t, r) : I(t) ? $(C).proxySet_(t, r) : function(e, t) {
                    let r = x(e),
                        a = {
                            type_: +!!r,
                            scope_: t ? t.scope_ : n,
                            modified_: !1,
                            finalized_: !1,
                            assigned_: void 0,
                            parent_: t,
                            base_: e,
                            draft_: null,
                            copy_: null,
                            revoke_: null,
                            isManual_: !1,
                            callbacks_: void 0
                        },
                        i = a,
                        o = et;
                    r && (i = [a], o = er);
                    let {
                        revoke: s,
                        proxy: l
                    } = Proxy.revocable(i, o);
                    return a.draft_ = l, a.revoke_ = s, [l, a]
                }(t, r);
                if ((r ? .scope_ ? ? n).drafts_.push(i), o.callbacks_ = r ? .callbacks_ ? ? [], o.key_ = a, r && void 0 !== a) r.callbacks_.push(function(e) {
                    if (!o || !Y(o, e)) return;
                    e.mapSetPlugin_ ? .fixSetContents(o);
                    let t = O(o);
                    G(r, o.draft_ ? ? o, t, a), Q(o, e)
                });
                else o.callbacks_.push(function(e) {
                    e.mapSetPlugin_ ? .fixSetContents(o);
                    let {
                        patchPlugin_: t
                    } = e;
                    o.modified_ && t && t.generatePatches_(o, [], e)
                });
                return i
            }

            function eu() {
                let e = "replace",
                    t = "remove";

                function r(e) {
                    if (!g(e)) return e;
                    if (x(e)) return e.map(r);
                    if (k(e)) return new Map(Array.from(e.entries()).map(([e, t]) => [e, r(t)]));
                    if (I(e)) return new Set(Array.from(e).map(r));
                    let t = Object.create(u(e));
                    for (let n in e) t[n] = r(e[n]);
                    return P(e, i) && (t[i] = e[i]), t
                }

                function n(e) {
                    return M(e) ? r(e) : e
                }
                L[B] || (L[B] = {
                    applyPatches_: function(n, a) {
                        return a.forEach(a => {
                            let {
                                path: i,
                                op: o
                            } = a, l = n;
                            for (let e = 0; e < i.length - 1; e++) {
                                let t = w(l),
                                    r = i[e];
                                "string" != typeof r && "number" != typeof r && (r = "" + r), (0 === t || 1 === t) && ("__proto__" === r || r === c) && s(19), R(l) && r === h && s(19), null !== (l = S(l, r)) && D(l) || s(18, i.join("/"))
                            }
                            let u = w(l),
                                f = r(a.value),
                                p = i[i.length - 1];
                            switch (o) {
                                case e:
                                    switch (u) {
                                        case 2:
                                            return l.set(p, f);
                                        case 3:
                                            s(16);
                                        default:
                                            return l[p] = f
                                    }
                                case "add":
                                    switch (u) {
                                        case 1:
                                            return "-" === p ? l.push(f) : l.splice(p, 0, f);
                                        case 2:
                                            return l.set(p, f);
                                        case 3:
                                            return l.add(f);
                                        default:
                                            return l[p] = f
                                    }
                                case t:
                                    switch (u) {
                                        case 1:
                                            return l.splice(p, 1);
                                        case 2:
                                            return l.delete(p);
                                        case 3:
                                            return l.delete(a.value);
                                        default:
                                            return delete l[p]
                                    }
                                default:
                                    s(17, o)
                            }
                        }), n
                    },
                    generatePatches_: function(r, a, i) {
                        if (r.scope_.processedForPatches_.has(r)) return;
                        r.scope_.processedForPatches_.add(r);
                        let {
                            patches_: s,
                            inversePatches_: l
                        } = i;
                        switch (r.type_) {
                            case 0:
                            case 2:
                                var u = r,
                                    c = a,
                                    h = s,
                                    f = l;
                                let {
                                    base_: p,
                                    copy_: d,
                                    type_: _
                                } = u;
                                v(u.assigned_, (r, a) => {
                                    let i = S(p, r, _),
                                        o = S(d, r, _),
                                        s = a ? P(p, r) ? e : "add" : t;
                                    if (i === o && s === e) return;
                                    let l = c.concat(r);
                                    h.push(s === t ? {
                                        op: s,
                                        path: l
                                    } : {
                                        op: s,
                                        path: l,
                                        value: n(o)
                                    }), f.push("add" === s ? {
                                        op: t,
                                        path: l
                                    } : s === t ? {
                                        op: "add",
                                        path: l,
                                        value: n(i)
                                    } : {
                                        op: e,
                                        path: l,
                                        value: n(i)
                                    })
                                });
                                return;
                            case 1:
                                return function(r, a, i, s) {
                                    let {
                                        base_: l,
                                        assigned_: u
                                    } = r, c = r.copy_;
                                    c.length < l.length && ([l, c] = [c, l], [i, s] = [s, i]);
                                    let h = !0 === r.allIndicesReassigned_;
                                    for (let t = 0; t < l.length; t++) {
                                        let r = c[t],
                                            f = l[t];
                                        if ((h || u ? .get(t.toString())) && r !== f) {
                                            let l = r ? .[o];
                                            if (l && l.modified_) continue;
                                            let u = a.concat([t]);
                                            i.push({
                                                op: e,
                                                path: u,
                                                value: n(r)
                                            }), s.push({
                                                op: e,
                                                path: u,
                                                value: n(f)
                                            })
                                        }
                                    }
                                    for (let e = l.length; e < c.length; e++) {
                                        let t = a.concat([e]);
                                        i.push({
                                            op: "add",
                                            path: t,
                                            value: n(c[e])
                                        })
                                    }
                                    for (let e = c.length - 1; l.length <= e; --e) {
                                        let r = a.concat([e]);
                                        s.push({
                                            op: t,
                                            path: r
                                        })
                                    }
                                }(r, a, s, l);
                            case 3:
                                return function(e, r, n, a) {
                                    let {
                                        base_: i,
                                        copy_: o
                                    } = e, s = 0;
                                    i.forEach(e => {
                                        if (!o.has(e)) {
                                            let i = r.concat([s]);
                                            n.push({
                                                op: t,
                                                path: i,
                                                value: e
                                            }), a.unshift({
                                                op: "add",
                                                path: i,
                                                value: e
                                            })
                                        }
                                        s++
                                    }), s = 0, o.forEach(e => {
                                        if (!i.has(e)) {
                                            let i = r.concat([s]);
                                            n.push({
                                                op: "add",
                                                path: i,
                                                value: e
                                            }), a.unshift({
                                                op: t,
                                                path: i,
                                                value: e
                                            })
                                        }
                                        s++
                                    })
                                }(r, a, s, l)
                        }
                    },
                    generateReplacementPatches_: function(t, r, n) {
                        let {
                            patches_: i,
                            inversePatches_: o
                        } = n;
                        i.push({
                            op: e,
                            path: [],
                            value: r === a ? void 0 : r
                        }), o.push({
                            op: e,
                            path: [],
                            value: t
                        })
                    },
                    getPath: function e(t, r = []) {
                        if (void 0 !== t.key_) {
                            var n;
                            let e, a = t.parent_.copy_ ? ? t.parent_.base_,
                                i = D(n = S(a, t.key_)) ? n ? .[o] : null,
                                s = S(a, t.key_);
                            if (void 0 === s || s !== t.draft_ && s !== t.base_ && s !== t.copy_ || null != i && i.base_ !== t.base_) return null;
                            let l = 3 === t.parent_.type_;
                            if (e = l ? Array.from(t.parent_.drafts_.keys()).indexOf(t.key_) : t.key_, !(l && a.size > e || P(a, e))) return null;
                            r.push(e)
                        }
                        if (t.parent_) return e(t.parent_, r);
                        r.reverse();
                        try {
                            var a = t.copy_,
                                i = r;
                            let e = a;
                            for (let t = 0; t < i.length - 1; t++)
                                if (!D(e = S(e, i[t])) || null === e) throw Error(`Cannot resolve path at '${i.join("/")}'`)
                        } catch (e) {
                            return null
                        }
                        return r
                    }
                })
            }
            var ec = globalThis.Iterator;
            ec ? .from;
            var eh = new es,
                ef = eh.produce,
                ep = eh.produceWithPatches.bind(eh)
        },
        89863: (e, t, r) => {
            r.d(t, {
                Zr: () => a
            });
            let n = e => t => {
                    try {
                        let r = e(t);
                        if (r instanceof Promise) return r;
                        return {
                            then: e => n(e)(r),
                            catch (e) {
                                return this
                            }
                        }
                    } catch (e) {
                        return {
                            then(e) {
                                return this
                            },
                            catch: t => n(t)(e)
                        }
                    }
                },
                a = (e, t) => (r, a, i) => {
                    let o, s = {
                            storage: function(e, t) {
                                let r;
                                try {
                                    r = e()
                                } catch (e) {
                                    return
                                }
                                return {
                                    getItem: e => {
                                        var t;
                                        let n = e => null === e ? null : JSON.parse(e, void 0),
                                            a = null != (t = r.getItem(e)) ? t : null;
                                        return a instanceof Promise ? a.then(n) : n(a)
                                    },
                                    setItem: (e, t) => r.setItem(e, JSON.stringify(t, void 0)),
                                    removeItem: e => r.removeItem(e)
                                }
                            }(() => window.localStorage),
                            partialize: e => e,
                            version: 0,
                            merge: (e, t) => ({ ...t,
                                ...e
                            }),
                            ...t
                        },
                        l = !1,
                        u = 0,
                        c = new Set,
                        h = new Set,
                        f = s.storage;
                    if (!f) return e((...e) => {
                        console.warn(`[zustand persist middleware] Unable to update item '${s.name}', the given storage is currently unavailable.`), r(...e)
                    }, a, i);
                    let p = () => {
                            let e = s.partialize({ ...a()
                            });
                            return f.setItem(s.name, {
                                state: e,
                                version: s.version
                            })
                        },
                        d = i.setState;
                    i.setState = (e, t) => (d(e, t), p());
                    let _ = e((...e) => (r(...e), p()), a, i);
                    i.getInitialState = () => _;
                    let M = () => {
                        var e, t;
                        if (!f) return;
                        let i = ++u;
                        l = !1, c.forEach(e => {
                            var t;
                            return e(null != (t = a()) ? t : _)
                        });
                        let d = (null == (t = s.onRehydrateStorage) ? void 0 : t.call(s, null != (e = a()) ? e : _)) || void 0;
                        return n(f.getItem.bind(f))(s.name).then(e => {
                            if (e)
                                if ("number" != typeof e.version || e.version === s.version) return [!1, e.state];
                                else {
                                    if (s.migrate) {
                                        let t = s.migrate(e.state, e.version);
                                        return t instanceof Promise ? t.then(e => [!0, e]) : [!0, t]
                                    }
                                    console.error("State loaded from storage couldn't be migrated since no migrate function was provided")
                                }
                            return [!1, void 0]
                        }).then(e => {
                            var t;
                            if (i !== u) return;
                            let [n, l] = e;
                            if (r(o = s.merge(l, null != (t = a()) ? t : _), !0), n) return p()
                        }).then(() => {
                            i === u && (null == d || d(a(), void 0), o = a(), l = !0, h.forEach(e => e(o)))
                        }).catch(e => {
                            i === u && (null == d || d(void 0, e))
                        })
                    };
                    return i.persist = {
                        setOptions: e => {
                            s = { ...s,
                                ...e
                            }, e.storage && (f = e.storage)
                        },
                        clearStorage: () => {
                            ++u, null == f || f.removeItem(s.name)
                        },
                        getOptions: () => s,
                        rehydrate: () => M(),
                        hasHydrated: () => l,
                        onHydrate: e => (c.add(e), () => {
                            c.delete(e)
                        }),
                        onFinishHydration: e => (h.add(e), () => {
                            h.delete(e)
                        })
                    }, s.skipHydration || M(), o || _
                }
        }
    }
]);