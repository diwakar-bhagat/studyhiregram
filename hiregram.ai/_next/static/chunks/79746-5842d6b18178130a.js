"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [79746], {
        79746: (t, e, o) => {
            o.d(e, {
                c: () => i,
                u: () => s
            });
            var r = o(95155),
                n = o(12115),
                a = o(61306),
                c = o(26497);
            let s = (0, n.createContext)(!1);

            function i(t) {
                let {
                    categories: e,
                    size: o = 340,
                    activeTab: i = "technical",
                    onCategoryClick: l,
                    empty: x = !1
                } = t, [d, p] = (0, n.useState)(null), h = (0, n.useContext)(s), [u, y] = (0, n.useState)(0), f = (0, n.useRef)(i), g = (0, n.useId)().replace(/[^a-zA-Z0-9]/g, ""), m = (0, n.useMemo)(() => e.filter(t => t.type === i), [e, i]);
                (0, n.useEffect)(() => {
                    f.current !== i && (f.current = i, y(t => t + 1), p(null))
                }, [i]);
                let j = o / 2,
                    M = o + 128,
                    b = o + 36,
                    C = m.length,
                    v = x || C < 3,
                    k = 2 * Math.PI / C,
                    G = -Math.PI / 2,
                    w = (0, n.useCallback)((t, e) => ({
                        x: j + e * Math.cos(t),
                        y: j + e * Math.sin(t)
                    }), [j]),
                    A = (0, n.useMemo)(() => m.map(t => Math.min(Math.max(t.score / 5, 0), 1)), [m]),
                    O = (0, n.useMemo)(() => A.map((t, e) => w(G + e * k, 120 * t)), [A, 120, k, G, w]),
                    N = (0, n.useMemo)(() => {
                        if (O.length < 2) return "";
                        let t = function(t, e, o) {
                                let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .4,
                                    n = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2)) || .001,
                                    a = Math.sqrt(Math.pow(o.x - e.x, 2) + Math.pow(o.y - e.y, 2)) || .001,
                                    c = r * n / (n + a),
                                    s = r * a / (n + a),
                                    i = e.x - c * (o.x - t.x),
                                    l = e.y - c * (o.y - t.y);
                                return [{
                                    x: i,
                                    y: l
                                }, {
                                    x: e.x + s * (o.x - t.x),
                                    y: e.y + s * (o.y - t.y)
                                }]
                            },
                            e = "M ".concat(O[0].x, " ").concat(O[0].y),
                            o = [...O, O[0], O[1]];
                        for (let r = 0; r < O.length; r++) {
                            let n = o[0 === r ? o.length - 3 : r - 1],
                                a = o[r],
                                c = o[r + 1],
                                s = o[r + 2],
                                [i, l] = t(n, a, c),
                                [x, d] = t(a, c, s);
                            e += " C ".concat(l.x, " ").concat(l.y, ", ").concat(x.x, " ").concat(x.y, ", ").concat(c.x, " ").concat(c.y)
                        }
                        return e + " Z"
                    }, [O]),
                    z = (0, n.useMemo)(() => {
                        if (C < 2) return "";
                        let t = "M ".concat(j, " ").concat(j);
                        for (let e = 0; e < C; e++) t += " C ".concat(j, " ").concat(j, ", ").concat(j, " ").concat(j, ", ").concat(j, " ").concat(j);
                        return t + " Z"
                    }, [j, C]),
                    I = (0, n.useMemo)(() => Array.from({
                        length: 5
                    }, (t, e) => {
                        let o = (e + 1) / 5 * 120;
                        return "M ".concat(j + o, " ").concat(j, " A ").concat(o, " ").concat(o, " 0 1 0 ").concat(j - o, " ").concat(j, " A ").concat(o, " ").concat(o, " 0 1 0 ").concat(j + o, " ").concat(j)
                    }), [5, 120, j]),
                    B = (0, n.useMemo)(() => Array.from({
                        length: C
                    }, (t, e) => {
                        let o = w(G + e * k, 120);
                        return {
                            x1: j,
                            y1: j,
                            x2: o.x,
                            y2: o.y
                        }
                    }), [C, 120, k, G, j, w]),
                    P = (0, n.useMemo)(() => {
                        let t = o + 64 - 6;
                        return m.map((e, o) => {
                            let r = w(G + o * k, 142),
                                n = "middle";
                            r.x < j - 10 ? n = "end" : r.x > j + 10 && (n = "start");
                            let a = Math.floor(("start" === n ? t - r.x : "end" === n ? r.x - -58 : 2 * Math.min(r.x - -58, t - r.x)) / 7),
                                c = "middle" === n ? Math.min(a, 14) : a,
                                s = function(t, e) {
                                    let o = t.split(" ").filter(Boolean);
                                    if (0 === o.length) return [t];
                                    let r = Math.max(1, Math.floor(e)),
                                        n = [],
                                        a = "";
                                    for (let t of o) "" === a ? a = t : a.length + 1 + t.length <= r ? a = "".concat(a, " ").concat(t) : (n.push(a), a = t);
                                    return a && n.push(a), n
                                }(e.name, c),
                                i = r.y < j - 30 ? "top" : r.y > j + 30 ? "bottom" : "side";
                            return { ...e,
                                ...r,
                                textAnchor: n,
                                region: i,
                                lines: s
                            }
                        })
                    }, [m, 120, k, G, j, o, w, 64]);
                if (0 === m.length) return null;
                let {
                    gradientId: W,
                    strokeColor: E
                } = (() => {
                    switch (i) {
                        case "dsa":
                            return {
                                gradientId: "dsaGradient-".concat(g),
                                strokeColor: "rgb(245, 158, 11)"
                            };
                        case "technical":
                        default:
                            return {
                                gradientId: "techGradient-".concat(g),
                                strokeColor: "rgb(59, 130, 246)"
                            };
                        case "communication":
                            return {
                                gradientId: "commGradient-".concat(g),
                                strokeColor: "rgb(16, 185, 129)"
                            };
                        case "code_review":
                            return {
                                gradientId: "codeReviewGradient-".concat(g),
                                strokeColor: "rgb(139, 92, 246)"
                            };
                        case "guesstimate":
                            return {
                                gradientId: "guesstimateGradient-".concat(g),
                                strokeColor: "rgb(6, 182, 212)"
                            };
                        case "puzzles":
                            return {
                                gradientId: "puzzlesGradient-".concat(g),
                                strokeColor: "rgb(249, 115, 22)"
                            }
                    }
                })(), S = "glow-".concat(g), _ = "rgb(var(--hg-fg-ch, 255 255 255))";
                return (0, r.jsx)("div", {
                    className: "relative overflow-visible",
                    children: (0, r.jsxs)("svg", {
                        width: M,
                        height: b,
                        viewBox: "".concat(-64, " ").concat(-18, " ").concat(M, " ").concat(b),
                        className: "mx-auto h-auto max-w-full overflow-visible",
                        style: {
                            overflow: "visible"
                        },
                        children: [(0, r.jsxs)("defs", {
                            children: [(0, r.jsxs)("linearGradient", {
                                id: "techGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(59, 130, 246)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(37, 99, 235)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("linearGradient", {
                                id: "commGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(16, 185, 129)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(5, 150, 105)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("linearGradient", {
                                id: "dsaGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(245, 158, 11)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(217, 119, 6)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("linearGradient", {
                                id: "codeReviewGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(139, 92, 246)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(124, 58, 237)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("linearGradient", {
                                id: "guesstimateGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(6, 182, 212)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(8, 145, 178)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("linearGradient", {
                                id: "puzzlesGradient-".concat(g),
                                x1: "0%",
                                y1: "0%",
                                x2: "100%",
                                y2: "100%",
                                children: [(0, r.jsx)("stop", {
                                    offset: "0%",
                                    stopColor: "rgb(249, 115, 22)",
                                    stopOpacity: "0.7"
                                }), (0, r.jsx)("stop", {
                                    offset: "100%",
                                    stopColor: "rgb(234, 88, 12)",
                                    stopOpacity: "0.6"
                                })]
                            }), (0, r.jsxs)("filter", {
                                id: S,
                                x: "-50%",
                                y: "-50%",
                                width: "200%",
                                height: "200%",
                                children: [(0, r.jsx)("feGaussianBlur", {
                                    stdDeviation: "8",
                                    result: "coloredBlur"
                                }), (0, r.jsxs)("feMerge", {
                                    children: [(0, r.jsx)("feMergeNode", { in: "coloredBlur"
                                    }), (0, r.jsx)("feMergeNode", { in: "SourceGraphic"
                                    })]
                                })]
                            })]
                        }), I.map((t, e) => (0, r.jsx)("path", {
                            d: t,
                            fill: "none",
                            style: {
                                stroke: "rgb(var(--hg-fg-ch, 255 255 255) / 0.06)"
                            },
                            strokeWidth: 4 === e ? 1.5 : 1
                        }, "grid-".concat(e))), B.map((t, e) => (0, r.jsx)("line", {
                            x1: t.x1,
                            y1: t.y1,
                            x2: t.x2,
                            y2: t.y2,
                            style: {
                                stroke: "rgb(var(--hg-fg-ch, 255 255 255) / 0.06)"
                            },
                            strokeWidth: 1
                        }, "spoke-".concat(e))), !v && N && (0, r.jsx)(a.PY1.path, {
                            className: "hg-spider-shape",
                            d: z,
                            fill: "url(#".concat(W, ")"),
                            stroke: E,
                            strokeWidth: 2,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            initial: {
                                d: z,
                                opacity: 0
                            },
                            animate: {
                                d: N,
                                opacity: .8
                            },
                            transition: {
                                duration: 2,
                                ease: [.34, 1.56, .64, 1],
                                delay: .2
                            },
                            style: {
                                mixBlendMode: "screen",
                                filter: "url(#".concat(S, ")")
                            }
                        }, "path-".concat(u, "-").concat(i)), !v && O.map((t, e) => (0, r.jsx)("circle", {
                            cx: t.x,
                            cy: t.y,
                            r: 20,
                            fill: "transparent",
                            className: "cursor-pointer",
                            onMouseEnter: () => p(e),
                            onMouseLeave: () => p(null),
                            onClick: () => null == l ? void 0 : l(m[e].name, m[e].type)
                        }, "hit-target-".concat(e))), !v && P.map((t, e) => {
                            let o = d === e,
                                n = m[e].score.toFixed(1),
                                s = t.lines.length,
                                x = "top" === t.region ? t.y - (s - 1) * 12 - 4 : "bottom" === t.region ? t.y + 4 : t.y - (s - 1) * 12 / 2,
                                y = x + (s - 1) * 12;
                            return (0, r.jsxs)(a.PY1.g, {
                                onMouseEnter: () => p(e),
                                onMouseLeave: () => p(null),
                                onClick: () => null == l ? void 0 : l(t.name, t.type),
                                className: "cursor-pointer",
                                children: [(0, r.jsx)(a.PY1.text, {
                                    x: t.x,
                                    y: x,
                                    textAnchor: t.textAnchor,
                                    dominantBaseline: "middle",
                                    fontSize: "11",
                                    fontWeight: "600",
                                    style: {
                                        fill: _
                                    },
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: null === d || o ? .9 : .3
                                    },
                                    transition: {
                                        delay: .8 + .05 * e
                                    },
                                    children: t.lines.map((e, o) => (0, r.jsx)("tspan", {
                                        x: t.x,
                                        dy: 0 === o ? 0 : "".concat(12, "px"),
                                        children: e
                                    }, o))
                                }), (0, r.jsx)(c.N, {
                                    children: (o || h) && (0, r.jsxs)(a.PY1.g, {
                                        initial: {
                                            opacity: 0,
                                            scale: .5
                                        },
                                        animate: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        exit: {
                                            opacity: 0,
                                            scale: .5
                                        },
                                        transition: {
                                            duration: .2
                                        },
                                        children: [(0, r.jsx)("rect", {
                                            x: t.x + ("end" === t.textAnchor ? -46 : "start" === t.textAnchor ? 0 : -23),
                                            y: y + 10,
                                            width: "46",
                                            height: "20",
                                            rx: "4",
                                            style: {
                                                fill: "rgb(var(--hg-surface-ch, 0 0 0) / 0.9)",
                                                stroke: _
                                            },
                                            strokeWidth: "1"
                                        }), (0, r.jsxs)("text", {
                                            x: t.x + ("end" === t.textAnchor ? -23 : 23 * ("start" === t.textAnchor)),
                                            y: y + 24,
                                            textAnchor: "middle",
                                            fontSize: "11",
                                            fontWeight: "bold",
                                            style: {
                                                fill: _
                                            },
                                            children: [n, "/5"]
                                        })]
                                    })
                                })]
                            }, "label-group-".concat(e, "-").concat(u, "-").concat(i))
                        }), (0, r.jsx)("circle", {
                            cx: j,
                            cy: j,
                            r: 3,
                            style: {
                                fill: "rgb(var(--hg-fg-ch, 255 255 255) / 0.15)"
                            }
                        })]
                    })
                })
            }
        }
    }
]);