(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [47649], {
        1189: (e, t, n) => {
            "use strict";
            n.d(t, {
                a: () => i
            });
            var r = n(95155),
                s = n(64269);

            function i(e) {
                let {
                    open: t,
                    children: n,
                    className: i,
                    across: a = !1
                } = e;
                return (0, r.jsx)("div", {
                    className: (0, s.cn)("rs-as-fold", a && "is-across", i),
                    "data-open": t || void 0,
                    inert: !t,
                    children: (0, r.jsx)("div", {
                        children: n
                    })
                })
            }
        },
        10482: (e, t, n) => {
            "use strict";
            n.d(t, {
                V: () => l,
                r: () => c
            });
            var r = n(95155),
                s = n(12115),
                i = n(39068),
                a = n(64269);

            function l(e) {
                let {
                    host: t,
                    className: n
                } = e, [l, c] = (0, s.useState)(!1);
                return l ? (0, r.jsx)(i.A, {
                    className: (0, a.cn)("h-3.5 w-3.5 flex-none text-white/45", n)
                }) : (0, r.jsx)("img", {
                    src: "https://icons.duckduckgo.com/ip3/".concat(t, ".ico"),
                    alt: "",
                    width: 14,
                    height: 14,
                    loading: "lazy",
                    referrerPolicy: "no-referrer",
                    className: (0, a.cn)("h-3.5 w-3.5 flex-none rounded-[3px]", n),
                    onError: () => c(!0)
                })
            }

            function c(e) {
                let {
                    hosts: t
                } = e, n = t.slice(0, 3);
                return (0, r.jsx)("span", {
                    className: "rs-as-stack",
                    "aria-hidden": !0,
                    style: {
                        "--n": n.length
                    },
                    children: n.map((e, t) => (0, r.jsx)("span", {
                        className: "rs-as-stack-icon",
                        style: {
                            zIndex: n.length - t
                        },
                        children: (0, r.jsx)(l, {
                            host: e
                        })
                    }, e))
                })
            }
        },
        23606: () => {},
        61073: (e, t, n) => {
            "use strict";

            function r(e) {
                return e.isComposing || 229 === e.keyCode
            }
            n.d(t, {
                b: () => r
            })
        },
        70479: (e, t, n) => {
            "use strict";
            n.d(t, {
                e: () => d
            });
            var r = n(95155),
                s = n(12115),
                i = n(23186),
                a = n(47650),
                l = n(77815),
                c = n(10482),
                o = n(1330),
                u = n(92054);

            function d(e) {
                let {
                    sources: t
                } = e, n = (0, s.useId)(), [d, h] = (0, s.useState)(!1), [p, x] = (0, s.useState)(null), [m, f] = (0, s.useState)(!1);
                (0, s.useEffect)(() => f(!0), []);
                let g = (0, s.useRef)(null),
                    w = (0, s.useRef)(null),
                    v = (0, s.useRef)(null),
                    j = [...new Set(t.map(e => (0, l.w4)(e.url)))],
                    y = (0, s.useCallback)((e, t) => {
                        v.current && window.clearTimeout(v.current), v.current = window.setTimeout(() => {
                            v.current = null, h(e)
                        }, t)
                    }, []);
                (0, s.useEffect)(() => () => {
                    v.current && window.clearTimeout(v.current)
                }, []);
                let b = (0, s.useCallback)(() => {
                    var e;
                    let t = null == (e = g.current) ? void 0 : e.getBoundingClientRect();
                    if (!t) return;
                    let n = Math.min(300, .78 * window.innerWidth),
                        r = Math.max(8, Math.min(t.right - n, window.innerWidth - n - 8));
                    x(t.top >= 292 || t.top > window.innerHeight - t.bottom ? {
                        left: r,
                        width: n,
                        bottom: window.innerHeight - t.top + 6
                    } : {
                        left: r,
                        width: n,
                        top: t.bottom + 6
                    })
                }, []);
                (0, s.useEffect)(() => {
                    if (d) return b(), window.addEventListener("scroll", b, {
                        capture: !0,
                        passive: !0
                    }), window.addEventListener("resize", b), () => {
                        window.removeEventListener("scroll", b, {
                            capture: !0
                        }), window.removeEventListener("resize", b)
                    }
                }, [d, b]);
                let k = e => {
                        var t, n, r;
                        (t = e.relatedTarget) && ((null == (n = g.current) ? void 0 : n.contains(t)) || (null == (r = w.current) ? void 0 : r.contains(t))) || y(!1, 0)
                    },
                    N = e => {
                        "Escape" === e.key && (e.preventDefault(), y(!1, 0))
                    };
                return ((0, i.e)(d, () => y(!1, 0)), 0 === t.length) ? null : (0, r.jsxs)("div", {
                    ref: g,
                    className: "rs-as-sources",
                    onPointerEnter: e => "touch" !== e.pointerType && y(!0, 90),
                    onPointerLeave: e => "touch" !== e.pointerType && y(!1, 160),
                    onFocus: () => y(!0, 0),
                    onBlur: k,
                    onKeyDown: N,
                    children: [(0, r.jsxs)("button", {
                        type: "button",
                        className: "rs-as-chip rs-as-sources-pill",
                        "aria-expanded": d,
                        "aria-controls": n,
                        onClick: () => y(!d, 0),
                        children: [(0, r.jsx)(c.r, {
                            hosts: j
                        }), (0, r.jsx)("span", {
                            children: 1 === t.length ? "1 source" : "".concat(t.length, " sources")
                        })]
                    }), m && (0, a.createPortal)((0, r.jsx)("div", {
                        ref: w,
                        id: n,
                        className: "rs-glass rs-as-sources-list no-print",
                        style: { ...u.Ie,
                            ...p
                        },
                        "data-open": d && null !== p || void 0,
                        "data-below": (null == p ? void 0 : p.top) !== void 0 || void 0,
                        inert: !d,
                        onPointerEnter: e => "touch" !== e.pointerType && y(!0, 0),
                        onPointerLeave: e => "touch" !== e.pointerType && y(!1, 160),
                        onBlur: k,
                        onKeyDown: N,
                        children: (0, r.jsxs)("div", {
                            className: "rs-as-sources-scroll relative",
                            children: [(0, r.jsx)(o.J, {
                                seats: !0,
                                className: "is-row"
                            }), (0, r.jsx)("ul", {
                                "aria-label": "Sources",
                                children: t.map(e => {
                                    let t = (0, l.w4)(e.url),
                                        n = "" !== e.title.trim() && e.title !== t;
                                    return (0, r.jsx)("li", {
                                        children: (0, r.jsxs)("a", {
                                            href: e.url,
                                            target: "_blank",
                                            rel: "noreferrer noopener",
                                            className: "rs-as-source",
                                            "data-lens": !0,
                                            children: [(0, r.jsx)(c.V, {
                                                host: t,
                                                className: "mt-px"
                                            }), (0, r.jsxs)("span", {
                                                className: "min-w-0",
                                                children: [(0, r.jsx)("span", {
                                                    className: "block truncate text-white/85",
                                                    children: n ? e.title : t
                                                }), n && (0, r.jsx)("span", {
                                                    className: "block truncate text-caption text-white/40",
                                                    children: t
                                                })]
                                            })]
                                        })
                                    }, e.url)
                                })
                            })]
                        })
                    }), document.body)]
                })
            }
        },
        84259: (e, t, n) => {
            "use strict";
            n.d(t, {
                F: () => l
            });
            var r = n(95155),
                s = n(12115),
                i = n(52576);
            let a = {
                    h1: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("p", {
                            children: (0, r.jsx)("strong", {
                                children: t
                            })
                        })
                    },
                    h2: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("p", {
                            children: (0, r.jsx)("strong", {
                                children: t
                            })
                        })
                    },
                    h3: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("p", {
                            children: (0, r.jsx)("strong", {
                                children: t
                            })
                        })
                    },
                    h4: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("p", {
                            children: (0, r.jsx)("strong", {
                                children: t
                            })
                        })
                    },
                    code: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("span", {
                            children: t
                        })
                    },
                    pre: e => {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("p", {
                            children: t
                        })
                    },
                    img: () => null,
                    hr: () => null,
                    table: () => null,
                    a: e => {
                        let {
                            href: t,
                            children: n
                        } = e;
                        return (0, r.jsx)("a", {
                            href: t,
                            target: "_blank",
                            rel: "noreferrer noopener",
                            children: n
                        })
                    }
                },
                l = (0, s.memo)(function(e) {
                    var t;
                    let n, {
                            text: l,
                            streaming: c,
                            after: o
                        } = e,
                        u = function(e, t) {
                            let [n, r] = (0, s.useState)(t ? 0 : e.length), [i] = (0, s.useState)(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches), a = (0, s.useRef)(e.length);
                            a.current = e.length;
                            let l = (0, s.useRef)(t);
                            l.current = t, n > e.length && r(e.length);
                            let c = !i && (t || n < e.length);
                            return (0, s.useEffect)(() => {
                                if (!c) return;
                                let e = 0,
                                    t = performance.now(),
                                    n = s => {
                                        let i = Math.min(64, s - t);
                                        t = s, r(e => {
                                            let t = a.current - e;
                                            if (t <= 0) return e;
                                            let n = l.current ? Math.max(90, 1.2 * t) : Math.max(240, 3 * t);
                                            return Math.min(a.current, e + Math.max(1, Math.round(n * i / 1e3)))
                                        }), e = requestAnimationFrame(n)
                                    };
                                e = requestAnimationFrame(n);
                                let s = () => r(a.current);
                                return document.hidden && s(), document.addEventListener("visibilitychange", s), () => {
                                    cancelAnimationFrame(e), document.removeEventListener("visibilitychange", s)
                                }
                            }, [c]), i || n >= e.length ? e : e.slice(0, function(e, t) {
                                let n = e.lastIndexOf(" ", t);
                                return n > t - 12 && n > 0 ? n : t
                            }(e, n))
                        }(l, c),
                        d = c || u.length < l.length,
                        [h, p] = (0, s.useState)(!1);
                    d || h || p(!0), c && h && p(!1);
                    let x = ((null != (t = (n = u.replace(/\[[^\]]*\]?\([^)]*$/, "").replace(/\[[^\]]*$/, "")).match(/\*\*/g)) ? t : []).length % 2 == 1 && (n += "**"), n),
                        m = (0, s.useMemo)(() => (0, r.jsx)(i.oz, {
                            components: a,
                            children: x
                        }), [x]);
                    return (0, r.jsxs)(r.Fragment, {
                        children: [u.trim() && (0, r.jsx)("div", {
                            className: "rs-as-prose",
                            "data-streaming": d || void 0,
                            "aria-busy": c,
                            children: m
                        }), (h || !d) && o]
                    })
                })
        },
        85962: (e, t, n) => {
            "use strict";
            n.d(t, {
                x: () => a
            });
            var r = n(95155),
                s = n(12115),
                i = n(64269);

            function a(e) {
                let {
                    text: t,
                    className: n,
                    wordsClassName: a
                } = e, l = (0, s.useRef)([{
                    key: 0,
                    text: t
                }]), c = l.current[l.current.length - 1];
                c.text !== t && (l.current = [c, {
                    key: c.key + 1,
                    text: t
                }]);
                let o = l.current.length - 1,
                    u = l.current[o].key,
                    [d, h] = (0, s.useState)(u),
                    p = (0, s.useRef)(null);
                return (0, s.useLayoutEffect)(() => {
                    var e;
                    d !== u && (null == (e = p.current) || e.getBoundingClientRect(), h(u))
                }, [d, u]), (0, r.jsx)("span", {
                    ref: p,
                    className: (0, i.cn)("rs-as-roll", n),
                    children: l.current.map((e, t) => (0, r.jsx)("span", {
                        className: a,
                        "data-at": t < o ? "before" : e.key > d ? "after" : void 0,
                        "aria-hidden": t !== o,
                        children: e.text
                    }, e.key))
                })
            }
        },
        90153: (e, t, n) => {
            "use strict";
            n.d(t, {
                y: () => p
            });
            var r = n(40583),
                s = n(90799),
                i = n(10383),
                a = n(4788),
                l = n(70532),
                c = n(57828),
                o = n(6191),
                u = n(7125),
                d = n(65739),
                h = n(39926);
            let p = {
                text: r.A,
                body: s.A,
                dates: i.A,
                link: a.A,
                hide: l.A,
                show: c.A,
                add: o.A,
                remove: u.A,
                move: d.A,
                look: h.A
            }
        },
        95974: (e, t, n) => {
            "use strict";
            n.d(t, {
                c: () => N
            });
            var r = n(95155),
                s = n(12115),
                i = n(5917),
                a = n(27937),
                l = n(81100),
                c = n(1189),
                o = n(77815),
                u = n(10482);

            function d(e) {
                let {
                    live: t = !1
                } = e;
                return (0, r.jsx)("span", {
                    "aria-hidden": !0,
                    className: "rs-as-dot",
                    "data-live": t || void 0,
                    children: (0, r.jsx)("span", {})
                })
            }

            function h(e) {
                let {
                    steps: t
                } = e, [n, i] = (0, s.useState)(!1), l = t.some(e => "running" === e.status), h = [...new Set(t.flatMap(e => {
                    var t;
                    return null != (t = e.sources) ? t : []
                }).map(e => (0, o.w4)(e.url)))], x = t.map(p).filter(e => null !== e), m = l ? "Searching the web" : 0 === h.length ? "Searched the web" : "Searched ".concat(1 === h.length ? "1 website" : "".concat(h.length, " websites")), f = h.length > 0 || x.length > 0;
                return (0, r.jsxs)("div", {
                    children: [(0, r.jsxs)("button", {
                        type: "button",
                        "aria-expanded": n,
                        disabled: !f,
                        onClick: () => i(e => !e),
                        className: "rs-as-row -mx-1.5 w-[calc(100%+12px)] gap-2.5 disabled:pointer-events-none",
                        children: [(0, r.jsx)(d, {
                            live: l
                        }), (0, r.jsx)("span", {
                            className: l ? "min-w-0 flex-1 truncate text-white/90" : "min-w-0 flex-1 truncate text-white/70",
                            children: m
                        }), h.length > 0 && (0, r.jsx)(u.r, {
                            hosts: h
                        }), f && (0, r.jsx)(a.A, {
                            className: "rs-as-chevron h-3.5 w-3.5"
                        })]
                    }), (0, r.jsx)(c.a, {
                        open: n && f,
                        children: (0, r.jsxs)("div", {
                            className: "ml-[24px] space-y-1.5 pb-1.5 pt-1",
                            children: [x.map((e, t) => (0, r.jsxs)("p", {
                                className: "truncate text-caption leading-[1.4] text-white/45",
                                title: e,
                                children: ["“", e, "”"]
                            }, t)), h.length > 0 && (0, r.jsx)("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: h.map(e => {
                                    let n = t.flatMap(e => {
                                        var t;
                                        return null != (t = e.sources) ? t : []
                                    }).find(t => (0, o.w4)(t.url) === e);
                                    return (0, r.jsxs)("a", {
                                        href: null == n ? void 0 : n.url,
                                        target: "_blank",
                                        rel: "noreferrer noopener",
                                        className: "rs-as-chip rs-as-site",
                                        title: null == n ? void 0 : n.title,
                                        children: [(0, r.jsx)(u.V, {
                                            host: e
                                        }), (0, r.jsx)("span", {
                                            className: "truncate",
                                            children: e
                                        })]
                                    }, e)
                                })
                            })]
                        })
                    })]
                })
            }

            function p(e) {
                if (e.query) return e.query;
                let t = e.did.match(/ for “(.+)”$/);
                return t ? t[1] : null
            }
            var x = n(95535),
                m = n(85962);

            function f(e) {
                let {
                    text: t,
                    orb: n,
                    since: i
                } = e, a = function(e) {
                    let [t, n] = (0, s.useState)(() => Date.now());
                    return (0, s.useEffect)(() => {
                        let e = window.setInterval(() => n(Date.now()), 1e3);
                        return () => window.clearInterval(e)
                    }, []), Math.max(0, Math.floor((t - e) / 1e3))
                }(i);
                return (0, r.jsxs)("div", {
                    role: "status",
                    className: "flex min-w-0 items-center gap-2.5 text-caption leading-5",
                    children: [(0, r.jsx)(x.U, {
                        state: "working",
                        orb: n
                    }), (0, r.jsx)(m.x, {
                        text: t,
                        className: "min-w-0 flex-1 font-medium",
                        wordsClassName: "rs-as-shimmer"
                    }), (0, r.jsxs)("span", {
                        "aria-hidden": !0,
                        className: "tabular-nums text-caption text-white/50 transition-opacity duration-300",
                        style: {
                            opacity: +(a >= 3)
                        },
                        children: [a, "s"]
                    })]
                })
            }
            var g = n(44398);

            function w(e) {
                let {
                    rows: t
                } = e, n = (0, s.useRef)(null), i = (0, s.useRef)(null), a = (0, s.useRef)([]), l = t.slice(1).map(e => e.key), c = t.map(e => e.key).join("\n"), o = l.length;
                return (0, s.useLayoutEffect)(() => {
                    a.current.length = o, n.current && i.current && j(n.current, i.current, a.current)
                }, [c, o]), (0, s.useEffect)(() => {
                    let e = n.current,
                        t = i.current;
                    if (!e || !t || "undefined" == typeof ResizeObserver) return;
                    let r = new ResizeObserver(() => j(e, t, a.current));
                    return r.observe(t), () => r.disconnect()
                }, []), (0, r.jsxs)("div", {
                    ref: n,
                    className: "relative",
                    children: [(0, r.jsx)("ol", {
                        ref: i,
                        className: "mt-1.5 space-y-0.5 pb-1",
                        children: t.map(e => (0, r.jsx)(v, {
                            children: e.content
                        }, e.key))
                    }), l.map((e, t) => (0, r.jsx)("span", {
                        "aria-hidden": !0,
                        className: "rs-as-rail",
                        ref: e => {
                            a.current[t] = e
                        }
                    }, e))]
                })
            }

            function v(e) {
                let {
                    children: t
                } = e, [n, i] = (0, s.useState)(!0);
                return (0, r.jsx)("li", {
                    className: "rs-as-step",
                    "data-arriving": n || void 0,
                    onAnimationEnd: e => {
                        "rs-as-said" === e.animationName && i(!1)
                    },
                    children: t
                })
            }

            function j(e, t, n) {
                let r = e.getBoundingClientRect(),
                    s = (0, g._)(e),
                    i = window.devicePixelRatio || 1,
                    a = [...t.children].map(e => {
                        var t;
                        let n = null == (t = e.querySelector(".rs-as-dot")) ? void 0 : t.getBoundingClientRect();
                        return n ? {
                            x: (n.left + n.width / 2 - r.left) / s,
                            y: (n.top + n.height / 2 - r.top) / s
                        } : null
                    });
                n.forEach((e, t) => {
                    if (!e) return;
                    let n = a[t],
                        r = a[t + 1];
                    if (!n || !r || r.y - n.y <= 12) {
                        e.style.visibility = "hidden";
                        return
                    }
                    e.style.visibility = "", e.style.left = "".concat(Math.round((n.x - .5) * i) / i, "px"), e.style.top = "".concat(n.y + 6, "px"), e.style.height = "".concat(r.y - n.y - 12, "px")
                })
            }
            var y = n(87844),
                b = n(59902),
                k = n(60176);

            function N(e) {
                var t;
                let {
                    message: n
                } = e, l = "running" === n.status, o = (0, b.HQ)(n.id), u = l && "" === n.text, d = null == o ? void 0 : o.lines.at(-1), p = n.steps.filter(e => ("tool" !== e.kind || "failed" !== e.status) && ("tool" === e.kind || "" !== e.text.trim()) && !("thought" === e.kind && M(e.text).length > 72)), [x, m] = (0, s.useState)(u), g = (0, s.useRef)(!1);
                (0, s.useEffect)(() => {
                    g.current || m(u)
                }, [u]);
                let [v, j] = (0, s.useState)(() => Date.now());
                if ((0, s.useEffect)(() => {
                        if (!u) return;
                        let e = window.setInterval(() => j(Date.now()), 1e3);
                        return () => window.clearInterval(e)
                    }, [u]), !u && 0 === p.length) return null;
                let N = Math.max(1, Math.round(((null != (t = n.endedAt) ? t : v) - n.startedAt) / 1e3));
                return (0, r.jsxs)("div", {
                    children: [u ? (0, r.jsx)(f, {
                        text: d ? "".concat(d.doing, "…") : function(e, t) {
                            let n = e.waiting ? e.waiting.until - Math.max(t, Date.now()) : 0;
                            if (n > 0 && e.waiting) {
                                var r, s;
                                return r = e.waiting.reason, s = Math.ceil(n / 1e3), "network" === r ? "Reconnecting in ".concat(s, "s") : "rate-limited" === r ? "".concat(k.B, " is busy. Trying again in ").concat(s, "s") : "Trying again in ".concat(s, "s")
                            }
                            let i = e.steps[e.steps.length - 1];
                            if ((null == i ? void 0 : i.kind) === "tool" && "running" === i.status) return i.doing;
                            if (e.text) return "Writing";
                            if ((null == i ? void 0 : i.kind) === "thought") {
                                let e = function(e) {
                                    var t, n;
                                    let r = null != (n = null == (t = e.trim().split("\n")[0]) ? void 0 : t.replace(/[*#`]/g, "").trim()) ? n : "";
                                    return !r || r.length > 64 || /_|apply|tool|json|op\b/i.test(r) ? null : r
                                }(i.text);
                                if (e) return e
                            }
                            let a = (t - e.startedAt) / 1e3;
                            return 0 === e.steps.length && 0 === e.changes.length ? a > 12 ? "Still reading your resume" : "Reading your resume" : a > 25 ? "Still thinking" : "Thinking"
                        }(n, v),
                        orb: o ? (0, y.me)() : (0, y.uO)(n),
                        since: n.startedAt
                    }) : (0, r.jsxs)("button", {
                        type: "button",
                        "aria-expanded": x,
                        onClick: () => {
                            g.current = !0, m(e => !e)
                        },
                        className: "rs-as-row -mx-1.5 w-[calc(100%+12px)] text-white/55",
                        children: [(0, r.jsx)(i.A, {
                            className: "h-3.5 w-3.5",
                            strokeWidth: 2.25
                        }), (0, r.jsx)("span", {
                            className: "min-w-0 flex-1 truncate",
                            children: function(e) {
                                let t = [];
                                for (let n of e) {
                                    if ("tool" !== n.kind) continue;
                                    let e = "apply_edits" === n.tool ? "edited the resume" : "web_search" === n.tool ? "searched the web" : S(n.did.split(":")[0]);
                                    t.includes(e) || t.push(e)
                                }
                                if (0 === t.length) return "Thought it through";
                                let n = t.slice(0, 3).join(", ");
                                return n.charAt(0).toUpperCase() + n.slice(1) + (t.length > 3 ? ", and more" : "")
                            }(p)
                        }), (0, r.jsxs)("span", {
                            className: "tabular-nums text-caption text-white/50",
                            children: [N, "s"]
                        }), (0, r.jsx)(a.A, {
                            className: "rs-as-chevron h-3.5 w-3.5"
                        })]
                    }), (0, r.jsx)(c.a, {
                        open: x && p.length > 0,
                        children: (0, r.jsx)(w, {
                            rows: (function(e) {
                                let t = [];
                                for (let n of e) {
                                    let e = t[t.length - 1];
                                    "tool" === n.kind && "web_search" === n.tool ? (null == e ? void 0 : e.kind) === "search" ? e.steps.push(n) : t.push({
                                        kind: "search",
                                        id: n.id,
                                        steps: [n]
                                    }) : t.push(n)
                                }
                                return t
                            })(p).flatMap(e => {
                                var t;
                                if ("search" === e.kind) return [{
                                    key: e.id,
                                    content: (0, r.jsx)(h, {
                                        steps: e.steps
                                    })
                                }];
                                let n = "tool" === e.kind && "apply_edits" === e.tool ? (null == o ? void 0 : o.call) === e.id ? o.lines : null == (t = e.said) ? void 0 : t.map((t, n) => ({
                                    key: "".concat(e.id, ":").concat(n),
                                    did: t,
                                    doing: t,
                                    done: !0
                                })) : void 0;
                                return n ? n.map(e => ({
                                    key: e.key,
                                    content: (0, r.jsx)(A, {
                                        line: e
                                    })
                                })) : [{
                                    key: e.id,
                                    content: (0, r.jsx)(E, {
                                        step: e
                                    })
                                }]
                            })
                        })
                    })]
                })
            }

            function A(e) {
                let {
                    line: t
                } = e;
                return (0, r.jsxs)("div", {
                    className: "flex items-center gap-2.5 py-1 text-caption leading-[1.35]",
                    children: [(0, r.jsx)(d, {
                        live: !t.done
                    }), (0, r.jsx)("span", {
                        className: t.done ? "text-white/70" : "text-white/90",
                        children: t.done ? t.did : t.doing
                    })]
                })
            }

            function E(e) {
                let {
                    step: t
                } = e;
                if ("note" === t.kind) return (0, r.jsxs)("p", {
                    className: "flex items-start gap-2.5 py-1 text-caption leading-[1.45] text-white/65",
                    children: [(0, r.jsx)(d, {}), (0, r.jsx)("span", {
                        className: "min-w-0",
                        children: (0, l.JP)(t.text)
                    })]
                });
                if ("thought" === t.kind) return (0, r.jsxs)("p", {
                    className: "flex items-center gap-2.5 py-1 text-caption leading-[1.45] text-white/50",
                    children: [(0, r.jsx)(d, {}), (0, r.jsx)("span", {
                        className: "min-w-0 truncate",
                        children: M(t.text)
                    })]
                });
                let n = "running" === t.status;
                return (0, r.jsxs)("div", {
                    children: [(0, r.jsxs)("div", {
                        className: "flex items-center gap-2.5 py-1 text-caption leading-[1.35]",
                        children: [(0, r.jsx)(d, {
                            live: n
                        }), (0, r.jsx)("span", {
                            className: n ? "text-white/90" : "text-white/70",
                            children: n ? t.doing : t.did
                        })]
                    }), t.images && t.images.length > 0 && (0, r.jsx)("div", {
                        className: "mb-1.5 ml-[24px] flex gap-2",
                        children: t.images.map(e => (0, r.jsx)("img", {
                            src: e.url,
                            alt: "Page ".concat(e.page, " as the assistant saw it"),
                            className: "h-[84px] w-auto rounded-[5px] border border-white/10 bg-white"
                        }, e.page))
                    })]
                })
            }
            let S = e => e.charAt(0).toLowerCase() + e.slice(1),
                M = e => {
                    var t;
                    return (null != (t = e.trim().split("\n")[0]) ? t : "").replace(/[*#`]/g, "").trim()
                }
        }
    }
]);