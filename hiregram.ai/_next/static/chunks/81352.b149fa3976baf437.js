"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [81352], {
        81352: (t, e, n) => {
            n.r(e), n.d(e, {
                default: () => k
            });
            var r = n(95155),
                l = n(12115),
                a = n(64830),
                i = n(52085),
                s = n(29934),
                o = n(5277),
                u = n(16736);
            let h = (t, e) => ({
                x: e.x + t.x * e.s,
                y: e.y + t.y * e.s,
                w: t.w * e.s,
                h: t.h * e.s
            });
            var c = n(89763),
                x = n(96427),
                p = n(19376);
            let f = t => 2.12 * t.font * .8 + 44;

            function m(t, e) {
                let [n] = s.T.report, r = e.length;
                if (!r || t < n + .8) return {
                    phase: "intro",
                    i: 0,
                    t: (0, a.aJ)(t, n, n + .8)
                };
                let l = t - n - .8;
                for (let t = 0; t < r; t++) {
                    var i;
                    let n = e[t].trail ? .3 * (null != (i = e[t].weight) ? i : 1) : 0,
                        a = .28 * (t < r - 1);
                    if (l < .22) return {
                        phase: "move",
                        i: t,
                        t: l / .22
                    };
                    if (l < .52) return {
                        phase: "in",
                        i: t,
                        t: (l - .22) / .3
                    };
                    if (l < .67) return {
                        phase: "hold",
                        i: t,
                        t: (l - .22 - .3) / .15
                    };
                    if (l < .67 + n) return {
                        phase: "through",
                        i: t,
                        t: (l - .22 - .3 - .15) / n
                    };
                    if (l < .67 + n + a) return {
                        phase: "out",
                        i: t,
                        t: (l - .22 - .3 - .15 - n) / a
                    };
                    l -= .67 + n + a
                }
                return {
                    phase: "hold",
                    i: r - 1,
                    t: 1
                }
            }

            function d(t) {
                let e = t.boxL.x - 56,
                    n = t.W - e,
                    r = .5 * t.M,
                    l = (n - 56 - r) / (x.AC - 64),
                    i = {
                        x: 56,
                        w: (0, a.qE)(.22 * t.W, 250, 360)
                    },
                    s = {
                        x: i.x + i.w + 56,
                        y: t.top - 64 + f(t),
                        w: 0,
                        h: t.bottom - (t.top - 64) - f(t)
                    };
                return s.w = n - t.M - s.x, {
                    x: e,
                    w: n,
                    h: t.H,
                    s: l,
                    x0: 56 - 32 * l,
                    top: t.contentTop - 24 * l,
                    contentTop: t.contentTop,
                    bottom: t.bottom,
                    right: r,
                    cap: i,
                    area: s,
                    most: (0, a.qE)(1.75 * t.H / 900, 1.5, 2.2)
                }
            }

            function g(t, e, n) {
                let r = Math.min(t.top, t.bottom - (e - 24) * t.s);
                return {
                    s: t.s,
                    x: t.x0,
                    y: (0, a.Cc)(t.top, r, n)
                }
            }

            function y(t, e, n) {
                if (!e) return g(t, n, 1);
                let r = .45 * t.h - (e.y + e.h / 2) * t.s;
                return {
                    s: t.s,
                    x: t.x0,
                    y: (0, a.qE)(r, Math.min(t.top, t.h - n * t.s), t.top)
                }
            }

            function b(t, e) {
                let {
                    area: n
                } = e, r = t.w > 6 * t.h, l = Math.min(n.w / t.w, n.h / t.h, e.most), i = n.x + (n.w - t.w * l) / 2, s = r ? (0, a.qE)(.42 * e.h - t.h * l / 2, n.y, n.y + n.h - t.h * l) : n.y + (n.h - t.h * l) * .42;
                return {
                    s: l,
                    x: i - t.x * l,
                    y: s - t.y * l
                }
            }

            function v(t, e, n, r) {
                if (r <= 0) return t;
                if (r >= 1) return e;
                let l = t.s * (e.s / t.s) ** r,
                    i = n.x + n.w / 2,
                    s = n.y + n.h / 2;
                return {
                    s: l,
                    x: (0, a.Cc)(t.x + i * t.s, e.x + i * e.s, r) - i * l,
                    y: (0, a.Cc)(t.y + s * t.s, e.y + s * e.s, r) - s * l
                }
            }
            let w = function(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = (0, a.Cc)(t.area.y, t.contentTop - 8, e);
                return "linear-gradient(to right, transparent, #000 ".concat(56, "px, #000 calc(100% - ").concat(t.right, "px), transparent), ") + "linear-gradient(to bottom, transparent ".concat(Math.round(n - 24), "px, #000 ").concat(Math.round(n), "px, #000 calc(100% - 64px), transparent)")
            };

            function k(t) {
                let {
                    sheet: e
                } = t, {
                    p: n,
                    geo: f
                } = (0, s.ar)(), {
                    dimBlur: k
                } = (0, i.b)().settings, M = (0, l.useRef)(null), C = (0, l.useRef)(null), R = (0, l.useRef)(null), S = (0, l.useRef)(null), j = (0, l.useRef)(null), A = (0, i.nV)("reportNote"), E = (0, l.useRef)({
                    i: -1,
                    el: null,
                    tabs: null
                }), J = (0, l.useRef)(null), N = (0, l.useRef)(""), [T, W] = (0, l.useState)(-1), {
                    parts: q
                } = e, H = (0, l.useCallback)(t => {
                    var n, r, l;
                    let a = null != (r = e.boxes.current.get(t)) ? r : null;
                    return a ? (null == (n = q[t]) ? void 0 : n.kind) === "tabs" && E.current.i === t && E.current.tabs ? [E.current.tabs] : [a, ...null != (l = e.trails.current.get(t)) ? l : []] : []
                }, [e, q]), I = (0, l.useCallback)((t, n) => {
                    var r, l, i;
                    let s, o, u, h = m(t, q),
                        {
                            phase: c,
                            i: x,
                            t: p
                        } = h,
                        f = e.height.current,
                        d = H(x),
                        w = null != (l = d[0]) ? l : null,
                        k = null != (i = d[d.length - 1]) ? i : null,
                        M = function(t, e) {
                            let n = e - 1;
                            if (n < 1) return {
                                a: 0,
                                b: 0,
                                k: 0
                            };
                            let r = 1 === n ? 1 : .4;
                            if (t < r) return {
                                a: 0,
                                b: 1,
                                k: t / r
                            };
                            let l = (1 - r) / (n - 1),
                                i = Math.min(n - 2, Math.floor((t - r) / l));
                            return {
                                a: 1 + i,
                                b: 2 + i,
                                k: (0, a.qE)((t - r - i * l) / l)
                            }
                        }("through" === c ? p : 0, d.length),
                        C = w ? "out" === c ? k : "through" === c ? (s = d[M.a], o = d[M.b], u = M.k, {
                            x: (0, a.Cc)(s.x, o.x, u),
                            y: (0, a.Cc)(s.y, o.y, u),
                            w: (0, a.Cc)(s.w, o.w, u),
                            h: (0, a.Cc)(s.h, o.h, u)
                        }) : w : null,
                        R = x > 0 ? H(x - 1) : [],
                        S = R.length ? y(n, R[R.length - 1], f) : y(n, null, f),
                        j = y(n, C, f);
                    if ("intro" !== c && C)
                        if (0 === x && ("move" === c || "in" === c)) j = v(S, b(C, n), C, (0, a.Rl)("move" === c ? .22 * p / .52 : (.22 + .3 * p) / .52));
                        else if ("move" === c) {
                        let t, e;
                        t = y(n, C, f), e = (0, a.Rl)(p), j = {
                            s: (0, a.Cc)(S.s, t.s, e),
                            x: (0, a.Cc)(S.x, t.x, e),
                            y: (0, a.Cc)(S.y, t.y, e)
                        }
                    } else "in" === c ? j = v(y(n, C, f), b(C, n), C, (0, a.Rl)(p)) : "hold" === c || "through" === c ? j = b(C, n) : "out" === c && (j = v(y(n, C, f), b(C, n), C, 1 - (0, a.Rl)(p)));
                    else j = g(n, f, "intro" === c ? p : 1);
                    let A = "move" === c ? (0, a.aJ)(p, .45, 1) : +("in" === c || "hold" === c || "through" === c || "out" === c),
                        E = "out" === c ? 1 - (0, a.aJ)(p, 0, .5) : +(A > 0),
                        J = C ? "in" === c ? (0, a.Rl)((0, a.aJ)(p, .15, 1)) : "hold" === c || "through" === c ? 1 : "out" === c ? 1 - (0, a.Rl)((0, a.aJ)(p, 0, .6)) : 0 : 0,
                        N = C ? "in" === c ? (0, a.aJ)(p, .45, .8) : "hold" === c || "through" === c ? 1 : "out" === c ? 1 - (0, a.aJ)(p, .4, .75) : 0 : 0,
                        T = "hold" === c || "through" === c || "in" === c && p > .6 || "out" === c && p < .4 || (null == (r = q[x]) ? void 0 : r.kind) === "tabs" && A >= 1 && E > .5;
                    return {
                        step: h,
                        cam: j,
                        b: C,
                        drawn: A,
                        line: E,
                        dim: J,
                        said: N,
                        glowing: T
                    }
                }, [q, e, H]), L = (0, l.useCallback)(t => {
                    var n, r, l;
                    let i = e.ref.current;
                    if (!i) return;
                    let u = d(f),
                        c = M.current,
                        p = w(u, 1 - (0, a.aJ)(t, ...s.T.lineOut)),
                        g = (0, a.Rl)((0, a.aJ)(t, s.T.lineOut[1] - .05, s.T.lineOut[1] + .2));
                    (0, o.WU)(j.current, g, "translateY(".concat((1 - g) * 12, "px)"), {
                        blur: 6
                    }), c && p !== N.current && (N.current = p, c.style.maskImage = c.style.webkitMaskImage = p);
                    let y = m(t, q).i,
                        b = E.current;
                    if (b.i !== y) {
                        null == (l = b.el) || l.removeAttribute("data-home-lit");
                        let t = q[y];
                        b.i = y, b.el = t ? (0, x.XG)(i, t) : null, b.tabs = (null == t ? void 0 : t.kind) === "tabs" ? function(t) {
                            if (!t.length) return null;
                            let e = Math.min(...t.map(t => t.x)),
                                n = Math.min(...t.map(t => t.y));
                            return {
                                x: e,
                                y: n,
                                w: Math.max(...t.map(t => t.x + t.w)) - e,
                                h: Math.max(...t.map(t => t.y + t.h)) - n
                            }
                        }((0, x.WG)(i).map(t => (0, x.L7)(i, t))) : null
                    }
                    let {
                        step: v,
                        cam: k,
                        b: A,
                        drawn: T,
                        line: H,
                        dim: L,
                        said: _,
                        glowing: G
                    } = I(t, u);
                    q.length && e.setFocus(v.i), W(_ > 0 ? v.i : -1), i.style.transform = "translate(".concat(k.x, "px, ").concat(k.y, "px) scale(").concat(k.s, ")"), null == (n = b.el) || n.toggleAttribute("data-home-lit", G);
                    let O = (null == (r = q[v.i]) ? void 0 : r.kind) === "code" && ("in" === v.phase && v.t > .7 || "hold" === v.phase || "out" === v.phase && v.t < .5) ? (0, x.x5)(b.el) : null;
                    O !== J.current && ((0, x.$3)(J.current, !1), (0, x.$3)(O, !0), J.current = O);
                    let z = C.current;
                    if (z && (z.style.opacity = A && L > 0 ? String(L) : "0", A)) {
                        let t = h(A, k),
                            e = 10 * k.s;
                        z.style.backgroundImage = "radial-gradient(".concat(t.w / 2 + .55 * u.w, "px ").concat(t.h / 2 + .55 * u.h, "px at ").concat(t.x + t.w / 2, "px ").concat(t.y + t.h / 2, "px, rgb(0 0 0 / ").concat(.74, "), rgb(0 0 0 / ").concat(.9, "))"), z.style.maskPosition = "0 0, ".concat(t.x - e, "px ").concat(t.y - e, "px"), z.style.maskSize = "100% 100%, ".concat(Math.max(0, t.w + 2 * e), "px ").concat(Math.max(0, t.h + 2 * e), "px")
                    }
                    let F = R.current;
                    if (F && (F.style.opacity = A ? String(H) : "0", A)) {
                        let t = h(A, k),
                            e = 10 * k.s;
                        F.setAttribute("x", String(t.x - e)), F.setAttribute("y", String(t.y - e)), F.setAttribute("width", String(Math.max(0, t.w + 2 * e))), F.setAttribute("height", String(Math.max(0, t.h + 2 * e))), F.setAttribute("rx", String(14 * k.s)), F.style.strokeDashoffset = String(1 - T)
                    }
                    let U = S.current;
                    U && (U.style.opacity = String(_), U.style.visibility = _ < .01 ? "hidden" : "visible")
                }, [f, q, I, e]);
                (0, s.HK)(L, s.T.turn2[0] - .15), (0, l.useEffect)(() => {
                    e.onMeasure.current = () => {
                        E.current.i = -1, L(n.get())
                    }
                }, [e, L, n]), (0, l.useEffect)(() => () => {
                    var t;
                    return null == (t = E.current.el) ? void 0 : t.removeAttribute("data-home-lit")
                }, []);
                let _ = d(f);
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsxs)("div", {
                        ref: M,
                        className: "absolute overflow-clip",
                        style: {
                            left: _.x,
                            top: 0,
                            width: _.w,
                            height: _.h,
                            maskImage: w(_),
                            WebkitMaskImage: w(_),
                            maskComposite: "intersect",
                            WebkitMaskComposite: "source-in"
                        },
                        children: [(0, r.jsx)(p.EA, {
                            sheet: e
                        }), (0, r.jsx)("div", {
                            ref: C,
                            "aria-hidden": !0,
                            "data-blur": k || void 0,
                            className: "hg-home-report-dim pointer-events-none absolute inset-0 opacity-0"
                        }), (0, r.jsx)("svg", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
                            children: (0, r.jsx)("rect", {
                                ref: R,
                                pathLength: 1,
                                className: "hg-home-report-ring"
                            })
                        })]
                    }), (0, r.jsx)("p", {
                        ref: j,
                        className: "absolute inset-x-0 m-0 text-center font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)]",
                        style: {
                            top: f.top - 64,
                            fontSize: .8 * f.font,
                            opacity: 0,
                            visibility: "hidden"
                        },
                        children: (0, r.jsx)(u.UG, {
                            line: A
                        })
                    }), (0, r.jsx)("div", {
                        ref: S,
                        className: "absolute -translate-y-1/2",
                        style: {
                            left: f.boxL.x,
                            top: .42 * f.H,
                            width: _.cap.w,
                            opacity: 0,
                            visibility: "hidden"
                        },
                        children: (0, r.jsx)(c.H, {
                            parts: q,
                            index: T,
                            tabs: e.tabs
                        })
                    })]
                })
            }
        }
    }
]);