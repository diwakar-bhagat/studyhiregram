"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [71360, 77612], {
        7456: (e, t, n) => {
            n.d(t, {
                L: () => O,
                $: () => V
            });
            var l, a, r = n(95155),
                s = n(12115),
                i = n(14122),
                o = n(96548),
                c = n(71629),
                d = n(34904),
                u = n(39867),
                h = n(35626),
                m = n(52987),
                p = n(3538),
                f = n(29633),
                x = n(89442),
                y = n(53842),
                g = n(24533),
                w = n(6613),
                b = n(78435),
                v = n(29829),
                j = n(66630),
                k = n(77931),
                N = n(40583),
                M = n(39807),
                A = n(20508),
                R = n(5621),
                S = n(35157),
                C = n(48437),
                z = n(76575),
                E = n(34712),
                T = n(16685),
                L = n(95535),
                F = n(76650),
                P = n(84915),
                H = n(17378),
                q = n(53724),
                I = n(74782),
                B = n(1330),
                W = n(64269);

            function _(e) {
                let {
                    spot: t
                } = e, n = (0, s.useRef)(null), l = (0, s.useRef)(null), a = (0, s.useRef)(null), i = (0, s.useId)().replace(/:/g, ""), o = (0, s.useRef)(t);
                o.current = t;
                let c = (0, s.useRef)(null);
                return (0, s.useLayoutEffect)(() => {
                    let e = n.current,
                        t = l.current,
                        r = a.current,
                        s = null == e ? void 0 : e.parentElement;
                    if (!e || !t || !r || !s) return;
                    let i = 0,
                        d = performance.now(),
                        u = null,
                        h = 0,
                        m = n => {
                            i = 0;
                            let l = Math.min(20, n - d);
                            d = n;
                            let a = (() => {
                                var e, t;
                                let n = o.current,
                                    l = null != (e = null == n ? void 0 : n.layer) ? e : "page",
                                    a = null != (t = s.querySelector("[data-demo=".concat(l, "] .resume-doc:not(.re-measure)"))) ? t : s.querySelector("[data-demo=page] .resume-doc:not(.re-measure)"),
                                    r = null == a ? void 0 : a.querySelector(".resume-page");
                                if (!a || !r) return null;
                                let i = s.getBoundingClientRect(),
                                    c = i.width / (s.offsetWidth || 1) || 1,
                                    d = e => ({
                                        x: (e.left - i.left) / c,
                                        y: (e.top - i.top) / c,
                                        w: e.width / c,
                                        h: e.height / c
                                    }),
                                    u = d(r.getBoundingClientRect());
                                if (!n || 0 === n.ids.length) return {
                                    page: u,
                                    box: null
                                };
                                let h = n.ids.flatMap(e => {
                                    let t = a.querySelector('[data-block-frame="'.concat(CSS.escape(e), '"]'));
                                    return t ? [t] : []
                                });
                                if (0 === h.length) return {
                                    page: u,
                                    box: null
                                };
                                let m = e => {
                                        let t = [],
                                            n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                                            l = document.createRange();
                                        for (let e = n.nextNode(); e; e = n.nextNode()) {
                                            var a;
                                            if ((null == (a = e.textContent) ? void 0 : a.trim()) && e.parentElement && "hidden" !== getComputedStyle(e.parentElement).visibility)
                                                for (let n of (l.selectNodeContents(e), l.getClientRects())) n.width > 0 && n.height > 0 && t.push(d(n))
                                        }
                                        return t
                                    },
                                    p = (n.only ? h.flatMap(e => [...e.querySelectorAll(n.only)]) : h).flatMap(m);
                                if (0 === p.length) return {
                                    page: u,
                                    box: null
                                };
                                let f = Math.min(...p.map(e => e.y)),
                                    x = Math.max(...p.map(e => e.y + e.h)),
                                    y = h.map(e => {
                                        let t = d(e.getBoundingClientRect()),
                                            n = getComputedStyle(e);
                                        return {
                                            left: t.x + (parseFloat(n.paddingLeft) || 0),
                                            right: t.x + t.w - (parseFloat(n.paddingRight) || 0)
                                        }
                                    }),
                                    g = Math.min(...y.map(e => e.left)),
                                    w = Math.max(...y.map(e => e.right)),
                                    b = u.y,
                                    v = u.y + u.h;
                                for (let e of a.querySelectorAll("[data-block-frame]"))
                                    if (!(!n.only && h.some(t => t === e || t.contains(e) || e.contains(t))))
                                        for (let t of m(e)) t.y + t.h > f + 1 && t.y < x - 1 || (t.y + t.h <= f + 1 ? b = Math.max(b, t.y + t.h) : t.y >= x - 1 && (v = Math.min(v, t.y)));
                                let j = Math.max(3, Math.min(7, (f - b) / 2 - 1, (v - x) / 2 - 1)),
                                    k = Math.max(u.x + 2, g - j - 3),
                                    N = Math.min(u.x + u.w - 2, w + j + 3) - k;
                                return {
                                    page: u,
                                    box: {
                                        x: k,
                                        y: f - j,
                                        w: N,
                                        h: x - f + 2 * j
                                    }
                                }
                            })();
                            if (a) {
                                let {
                                    page: n,
                                    box: s
                                } = a;
                                e.style.transform = "translate(".concat(n.x, "px, ").concat(n.y, "px)"), e.setAttribute("width", String(n.w)), e.setAttribute("height", String(n.h)), r.setAttribute("width", String(n.w)), r.setAttribute("height", String(n.h));
                                let o = null !== s;
                                if (s) {
                                    let e = {
                                        x: s.x - n.x,
                                        y: s.y - n.y,
                                        w: s.w,
                                        h: s.h
                                    };
                                    (!u || h < .02) && (u = {
                                        x: e.x - 6,
                                        y: e.y - 6,
                                        w: e.w + 12,
                                        h: e.h + 12
                                    });
                                    let t = 1 - Math.exp(-l / 130);
                                    u = {
                                        x: u.x + (e.x - u.x) * t,
                                        y: u.y + (e.y - u.y) * t,
                                        w: u.w + (e.w - u.w) * t,
                                        h: u.h + (e.h - u.h) * t
                                    }
                                }
                                h += (!!o - h) * (1 - Math.exp(-l / (o ? 110 : 200))), u && (t.setAttribute("x", u.x.toFixed(2)), t.setAttribute("y", u.y.toFixed(2)), t.setAttribute("width", Math.max(0, u.w).toFixed(2)), t.setAttribute("height", Math.max(0, u.h).toFixed(2))), e.style.opacity = h.toFixed(3), o || h > .003 ? i = requestAnimationFrame(m) : (e.style.opacity = "0", u = null, h = 0)
                            }
                        };
                    return c.current = () => {
                        i || (d = performance.now(), i = requestAnimationFrame(m))
                    }, c.current(), () => {
                        cancelAnimationFrame(i), c.current = null
                    }
                }, []), (0, s.useLayoutEffect)(() => {
                    var e;
                    return null == (e = c.current) ? void 0 : e.call(c)
                }, [t]), (0, r.jsxs)("svg", {
                    ref: n,
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute left-0 top-0 z-[5] overflow-visible",
                    style: {
                        opacity: 0
                    },
                    children: [(0, r.jsx)("defs", {
                        children: (0, r.jsxs)("mask", {
                            id: "".concat(i, "-mask"),
                            maskUnits: "userSpaceOnUse",
                            children: [(0, r.jsx)("rect", {
                                x: "-50",
                                y: "-50",
                                width: "10000",
                                height: "10000",
                                fill: "#fff"
                            }), (0, r.jsx)("rect", {
                                ref: l,
                                rx: "6",
                                fill: "#000"
                            })]
                        })
                    }), (0, r.jsx)("rect", {
                        ref: a,
                        rx: "4",
                        fill: "rgb(12 12 16 / ".concat(.42, ")"),
                        mask: "url(#".concat(i, "-mask)")
                    })]
                })
            }
            var J = n(92054);
            let O = {
                    w: 1280,
                    h: 800
                },
                D = Math.floor((O.h - T.JN - 20) / S.tu.A4.pageHeight * 100) / 100;

            function V(e) {
                let {
                    doc: t,
                    preview: n = null,
                    previewing: l = null,
                    panel: a = null,
                    panelOpen: h = !1,
                    dock: m = null,
                    dockOpen: p = !1,
                    onPage: f,
                    current: x = null,
                    edited: y = !1,
                    spot: g = null,
                    follow: w = null,
                    whole: b = !1
                } = e, v = T.$S + 388 * !!h, j = 400 * !!p, k = Number(Math.min(1, Math.max(.25, (O.w - v - j - 2 * T.dP) / S.tu.A4.pageWidth)).toFixed(2)), N = b ? Math.min(D, k) : k, M = (0, s.useMemo)(() => ({
                    data: t.data,
                    theme: t.theme,
                    zoom: k
                }), [t, k]), A = (0, s.useMemo)(() => n ? {
                    data: n.data,
                    theme: n.theme,
                    zoom: k,
                    allPages: !0
                } : null, [n, k]), [z, F] = (0, s.useState)(0), [P, H] = (0, s.useState)(256), q = (0, s.useRef)(null), I = "".concat(h, ":").concat(p), B = (0, s.useRef)(I);
                (0, s.useLayoutEffect)(() => {
                    if (B.current === I) return;
                    B.current = I;
                    let e = q.current;
                    if (!e) return;
                    e.dataset.anim = "";
                    let t = setTimeout(() => delete e.dataset.anim, 400);
                    return () => clearTimeout(t)
                }, [I]);
                let V = (0, s.useRef)(null),
                    U = (0, s.useRef)({
                        follow: w,
                        whole: b
                    });
                U.current = {
                    follow: w,
                    whole: b
                };
                let G = (0, s.useRef)(null);
                (0, s.useLayoutEffect)(() => {
                    let e = V.current;
                    if (!e) return;
                    let t = 0,
                        n = 0,
                        l = 0,
                        a = 0,
                        r = s => {
                            t = 0;
                            let i = (() => {
                                let {
                                    follow: t,
                                    whole: n
                                } = U.current;
                                if (n) return 0;
                                if (!(null == t ? void 0 : t.length)) return null;
                                let l = e.getBoundingClientRect(),
                                    a = l.height / (e.offsetHeight || 1) || 1,
                                    r = t.flatMap(t => {
                                        let n = e.querySelector('[data-demo=page] .resume-doc:not(.re-measure) [data-block-frame="'.concat(CSS.escape(t), '"]'));
                                        return n ? [n.getBoundingClientRect()] : []
                                    });
                                if (0 === r.length) return null;
                                let s = ((Math.min(...r.map(e => e.top)) - l.top) / a + e.scrollTop + ((Math.max(...r.map(e => e.bottom)) - l.top) / a + e.scrollTop)) / 2 - (T.JN + e.clientHeight) / 2;
                                return Math.max(0, Math.min(e.scrollHeight - e.clientHeight, s))
                            })();
                            if (null === i) {
                                e.scrollTop = a = l = 0;
                                return
                            }
                            let o = n ? Math.min(.032, (s - n) / 1e3) : .016;
                            n = s, l += (30.25 * (i - a) - 11 * l) * o, a += l * o, e.scrollTop = a, Math.abs(i - a) > .5 || Math.abs(l) > 2 ? t = requestAnimationFrame(r) : n = 0
                        };
                    return G.current = () => {
                        t || (n = 0, a = e.scrollTop, t = requestAnimationFrame(r))
                    }, () => {
                        cancelAnimationFrame(t), G.current = null
                    }
                }, []), (0, s.useLayoutEffect)(() => {
                    var e;
                    return null == (e = G.current) ? void 0 : e.call(G)
                }, [w, b, t]);
                let X = (0, s.useCallback)(() => {}, []);
                return (0, r.jsxs)("div", {
                    ref: q,
                    className: "canvas-bg app-shell relative overflow-hidden",
                    style: { ...J.Ie,
                        width: O.w,
                        height: O.h,
                        "--rs-anim": "".concat(340, "ms")
                    },
                    children: [(0, r.jsxs)("main", {
                        ref: V,
                        className: "re-canvas absolute bottom-0 top-0 overflow-hidden",
                        "data-chat": p || void 0,
                        style: {
                            left: v,
                            right: j,
                            maskImage: Q(p),
                            WebkitMaskImage: Q(p)
                        },
                        children: [(0, r.jsx)("div", {
                            "aria-hidden": !0,
                            className: "canvas-bg pointer-events-none sticky left-0 top-0 z-10",
                            style: {
                                height: T.JN,
                                marginBottom: -T.JN,
                                backgroundPosition: "".concat(-v, "px 0"),
                                maskImage: Y,
                                WebkitMaskImage: Y
                            }
                        }), (0, r.jsx)("div", {
                            className: "re-page-row flex min-h-full w-max min-w-full pb-12",
                            style: {
                                paddingTop: T.JN,
                                paddingInline: T.dP
                            },
                            children: (0, r.jsx)("div", {
                                className: "re-island-push relative flex flex-col items-center",
                                "data-island": z > 0 || void 0,
                                style: {
                                    "--rs-island-push": "".concat(z, "px")
                                },
                                children: (0, r.jsxs)("div", {
                                    className: "relative flex flex-col items-center",
                                    style: {
                                        transform: b ? "scale(".concat(N / k, ")") : void 0,
                                        transformOrigin: "50% 0",
                                        transition: b ? "transform ".concat(900, "ms var(--rs-ease)") : "none"
                                    },
                                    children: [(0, r.jsxs)("div", {
                                        className: "grid",
                                        style: {
                                            "--re-fade": "".concat(160, "ms")
                                        },
                                        children: [(0, r.jsx)("div", {
                                            className: "re-page-layer flex flex-col items-center [grid-area:1/1]",
                                            "data-covered": A ? "" : void 0,
                                            "data-demo": "page",
                                            children: (0, r.jsx)(R.ResumeDocument, {
                                                preview: M
                                            })
                                        }), A && (0, r.jsx)("div", {
                                            className: "re-preview-layer flex flex-col items-center [grid-area:1/1]",
                                            "data-demo": "option",
                                            children: (0, r.jsx)(R.ResumeDocument, {
                                                preview: A
                                            })
                                        })]
                                    }), (0, r.jsx)(_, {
                                        spot: g
                                    }), f]
                                })
                            })
                        })]
                    }), (0, r.jsx)("aside", {
                        style: {
                            width: 388,
                            top: T.JN,
                            left: T.$S
                        },
                        className: (0, W.cn)("rs-dock rs-swap absolute bottom-0 z-20 pb-3 pr-3", h ? "is-shown" : "is-hidden"),
                        children: (0, r.jsx)("div", {
                            className: "rs-dock-card h-full overflow-hidden",
                            "data-demo": "panel",
                            children: a
                        })
                    }), (0, r.jsx)("aside", {
                        style: {
                            width: T.$S,
                            top: T.JN
                        },
                        className: "absolute bottom-0 left-0 z-20 px-3 pb-3",
                        children: (0, r.jsx)(K, {
                            sections: t.data.sections.map(e => ({
                                id: e.id,
                                type: e.type
                            })),
                            open: h,
                            current: x
                        })
                    }), (0, r.jsxs)("header", {
                        className: "absolute inset-x-0 top-0 z-30 flex items-center",
                        style: {
                            height: T.JN,
                            paddingInline: T.gf
                        },
                        children: [(0, r.jsx)(Z, {
                            title: t.data.basics.name,
                            room: (0, T.B$)(v, j, P)
                        }), (0, r.jsx)("div", {
                            className: "re-over-canvas absolute top-1/2 -translate-x-1/2 -translate-y-1/2",
                            style: {
                                left: (0, T.fR)(v, j)
                            },
                            "data-demo": "island",
                            children: (0, r.jsxs)(C.u, {
                                open: null !== l,
                                onClose: X,
                                stays: !0,
                                label: "Preview",
                                onReach: F,
                                onWidth: H,
                                expanded: (0, r.jsx)($, {
                                    previewing: l
                                }),
                                children: [(0, r.jsx)(E.T, {
                                    label: "Undo",
                                    onClick: X,
                                    disabled: !y,
                                    children: (0, r.jsx)(i.A, {
                                        className: "h-4 w-4"
                                    })
                                }), (0, r.jsx)(E.T, {
                                    label: "Redo",
                                    onClick: X,
                                    disabled: !0,
                                    children: (0, r.jsx)(o.A, {
                                        className: "h-4 w-4"
                                    })
                                }), (0, r.jsxs)("span", {
                                    className: "flex items-center gap-0.5",
                                    children: [(0, r.jsx)(E.K, {}), (0, r.jsx)(E.T, {
                                        label: "Zoom out",
                                        onClick: X,
                                        children: (0, r.jsx)(c.A, {
                                            className: "h-4 w-4"
                                        })
                                    }), (0, r.jsxs)("button", {
                                        type: "button",
                                        className: "rs-tip min-w-[50px] rounded-[var(--rs-control-radius)] px-2 py-1.5 text-caption font-medium tabular-nums text-white/90",
                                        children: [Math.round(100 * N), "%"]
                                    }), (0, r.jsx)(E.T, {
                                        label: "Zoom in",
                                        onClick: X,
                                        children: (0, r.jsx)(d.A, {
                                            className: "h-4 w-4"
                                        })
                                    })]
                                }), (0, r.jsx)(E.K, {}), (0, r.jsx)(E.T, {
                                    label: "Download PDF",
                                    onClick: X,
                                    children: (0, r.jsx)(u.A, {
                                        className: "h-4 w-4"
                                    })
                                })]
                            })
                        })]
                    }), (0, r.jsx)("aside", {
                        style: {
                            width: 400,
                            top: T.JN
                        },
                        className: (0, W.cn)("rs-swap rs-swap-end absolute bottom-0 right-0 z-20 pb-3 pl-3 pr-3", p ? "is-shown" : "is-hidden"),
                        children: (0, r.jsx)("div", {
                            className: "rs-dock-card rs-as-card h-full",
                            "data-demo": "dock",
                            children: m
                        })
                    }), (0, r.jsx)("button", {
                        type: "button",
                        "data-hidden": p || void 0,
                        "data-demo": "launcher",
                        className: "rs-glass rs-as-launcher absolute bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full text-white",
                        children: (0, r.jsx)(L.U, {
                            size: 22
                        })
                    })]
                })
            }

            function $(e) {
                let {
                    previewing: t
                } = e, n = (0, s.useRef)(null);
                t && (n.current = t);
                let l = n.current;
                if (!l) return null;
                let a = "rs-island-btn h-8 w-[88px] rounded-full text-caption font-medium";
                return (0, r.jsxs)("div", {
                    className: "text-center",
                    children: [(0, r.jsxs)("div", {
                        className: "rs-island-in",
                        style: {
                            "--i": 0
                        },
                        children: [(0, r.jsx)("p", {
                            className: "text-eyebrow font-semibold uppercase text-white/40",
                            children: "Previewing ".concat(l.at + 1, " of ").concat(l.labels.length)
                        }), (0, r.jsx)(z.e, {
                            at: l.at,
                            className: "mt-1 justify-items-center text-body font-medium leading-5 tracking-[-0.01em] text-white",
                            items: l.labels.map((e, t) => (0, r.jsx)("span", {
                                className: "block max-w-[300px] truncate",
                                children: e
                            }, t))
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "rs-island-in mt-3.5 flex justify-center gap-2",
                        style: {
                            "--i": 1
                        },
                        children: [(0, r.jsx)("button", {
                            type: "button",
                            className: a,
                            "data-demo": "island-prev",
                            children: (0, r.jsxs)("span", {
                                className: "inline-flex items-center gap-1.5",
                                children: [(0, r.jsx)(h.A, {
                                    className: "h-3.5 w-3.5"
                                }), "Previous"]
                            })
                        }), (0, r.jsx)("button", {
                            type: "button",
                            "data-tone": "ok",
                            className: (0, W.cn)(a, "rs-island-cta"),
                            "data-demo": "island-submit",
                            children: "Submit"
                        }), (0, r.jsx)("button", {
                            type: "button",
                            className: a,
                            "data-demo": "island-next",
                            children: (0, r.jsxs)("span", {
                                className: "inline-flex items-center gap-1.5",
                                children: ["Next", (0, r.jsx)(m.A, {
                                    className: "h-3.5 w-3.5"
                                })]
                            })
                        })]
                    })]
                })
            }
            let U = null != (a = null == (l = H.TD.find(e => "/resume" === e.href)) ? void 0 : l.title) ? a : "Resume";

            function Z(e) {
                let {
                    title: t,
                    room: n
                } = e;
                return (0, r.jsxs)("nav", {
                    className: "re-crumbs-room @container pointer-events-none flex min-w-0 shrink-0 items-baseline",
                    style: {
                        width: n
                    },
                    children: [(0, r.jsx)(F.J, {}), (0, r.jsxs)("ol", {
                        className: "flex min-w-0 max-w-full items-baseline gap-3 sm:gap-4",
                        children: [(0, r.jsxs)("li", {
                            className: "flex shrink-0 items-baseline gap-3 sm:gap-4 @max-[240px]:hidden",
                            children: [(0, r.jsx)("span", {
                                className: (0, W.cn)("inline-block shrink-0 select-none whitespace-nowrap rounded-md text-[17px] font-semibold tracking-tight text-white", q.p3),
                                children: (0, r.jsx)(I.g, {
                                    "aria-hidden": !0,
                                    className: "inline-block h-[22px] w-[22px] align-[-6.5px] sm:align-[-5.5px]"
                                })
                            }), (0, r.jsx)(P.B, {
                                className: "mx-0 sm:mx-0"
                            })]
                        }), (0, r.jsxs)("li", {
                            className: "flex shrink-0 items-baseline gap-3 sm:gap-4 @max-[170px]:min-w-0 @max-[170px]:shrink",
                            children: [(0, r.jsx)("span", {
                                className: (0, W.cn)(q.TG, "@max-[170px]:block @max-[170px]:min-w-0 @max-[170px]:shrink @max-[170px]:truncate"),
                                children: U
                            }), (0, r.jsx)(P.B, {
                                className: "mx-0 sm:mx-0 @max-[170px]:hidden"
                            })]
                        }), (0, r.jsx)("li", {
                            className: "flex min-w-0 items-baseline @max-[170px]:hidden",
                            children: (0, r.jsx)("span", {
                                className: (0, W.cn)(q.rS, "flex min-w-0 rounded-md py-1.5 text-[var(--hg-ink)]"),
                                children: (0, r.jsx)("span", {
                                    className: "block min-w-0 truncate",
                                    children: t
                                })
                            })
                        })]
                    })]
                })
            }
            let G = {
                summary: p.A,
                experience: f.A,
                education: x.A,
                skills: y.A,
                projects: g.A,
                achievements: w.A,
                certifications: b.A,
                custom: v.A
            };

            function K(e) {
                let {
                    sections: t,
                    open: n,
                    current: l
                } = e;
                return (0, r.jsxs)("div", {
                    className: "rs-glass rs-rail relative flex max-h-full w-full flex-col items-center gap-1 rounded-[22px] py-2.5",
                    children: [(0, r.jsx)(B.J, {}), (0, r.jsxs)("button", {
                        type: "button",
                        "data-open": n || void 0,
                        className: "rs-rail-btn rs-rail-toggle rs-tip rs-rail-tip",
                        children: [(0, r.jsx)(j.A, {
                            "aria-hidden": !0,
                            className: "rs-rail-toggle-shut h-4 w-4"
                        }), (0, r.jsx)(k.A, {
                            "aria-hidden": !0,
                            className: "rs-rail-toggle-open h-4 w-4"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "my-1 h-px w-6 bg-white/10"
                    }), (0, r.jsx)("button", {
                        type: "button",
                        className: "rs-rail-btn rs-tip rs-rail-tip",
                        "data-demo": "rail-text",
                        children: (0, r.jsx)(N.A, {
                            className: "h-4 w-4"
                        })
                    }), (0, r.jsx)("button", {
                        type: "button",
                        className: "rs-rail-btn rs-tip rs-rail-tip",
                        children: (0, r.jsx)(M.A, {
                            className: "h-4 w-4"
                        })
                    }), (0, r.jsx)("div", {
                        className: "my-1 h-px w-6 bg-white/10"
                    }), (0, r.jsx)("button", {
                        type: "button",
                        className: "rs-rail-btn rs-tip rs-rail-tip",
                        children: (0, r.jsx)(A.A, {
                            className: "h-4 w-4"
                        })
                    }), t.map(e => {
                        let t = G[e.type];
                        return (0, r.jsx)("button", {
                            type: "button",
                            "aria-current": l === e.id || void 0,
                            className: "rs-rail-btn rs-tip rs-rail-tip",
                            children: (0, r.jsx)(t, {
                                className: "h-4 w-4"
                            })
                        }, e.id)
                    })]
                })
            }
            let X = (e, t) => "rgba(0, 0, 0, ".concat((e => {
                    let t = e ** 1.3;
                    return 1 - t * t * (3 - 2 * t)
                })(e).toFixed(3), ") ").concat(t),
                Y = (() => {
                    let e = ["#000 0", "#000 ".concat(40, "%")];
                    for (let t = 1; t <= 16; t++) e.push(X(t / 16, "".concat(((.4 + t / 16 * .6) * 100).toFixed(2), "%")));
                    return "linear-gradient(to bottom, ".concat(e.join(", "), ")")
                })();

            function Q(e) {
                let t = [];
                for (let e = 0; e <= 16; e++) t.push(X(1 - e / 16, "".concat((e / 16 * T.dP).toFixed(2), "px")));
                if (e)
                    for (let e = 16; e >= 0; e--) t.push(X(1 - e / 16, "calc(100% - ".concat((e / 16 * T.dP).toFixed(2), "px)")));
                else t.push("#000 100%");
                return "linear-gradient(to right, ".concat(t.join(", "), ")")
            }
        },
        14122: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("Undo2", [
                ["path", {
                    d: "M9 14 4 9l5-5",
                    key: "102s5s"
                }],
                ["path", {
                    d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
                    key: "f3b9sd"
                }]
            ])
        },
        23827: (e, t, n) => {
            n.d(t, {
                a: () => d
            });
            var l = n(61277),
                a = n(41671),
                r = n(31735),
                s = n(46446),
                i = n(48264),
                o = n(12332),
                c = n(41897);

            function d(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "standard",
                    c = (0, i.Lj)(n),
                    d = "standard" === c.id ? null : c.checks;
                if ((0, s.sF)(e)) {
                    let e = {
                        label: "Build my resume with me, step by step",
                        prompt: "Help me build my resume from scratch. Ask me what you need, one thing at a time."
                    };
                    return d ? {
                        headline: "A blank page. Bring your ".concat(d.record, " and I’ll fill it with you."),
                        lead: "Paste or attach your ".concat(d.record, ", or tell me about yourself. It goes onto the page as we talk."),
                        suggestions: [{
                            label: "Fill it from my ".concat(d.record),
                            prompt: "Here is my ".concat(d.record, ". Fill this CV from it, keeping every fact as it is written:\n\n"),
                            draft: !0
                        }, e]
                    } : {
                        headline: "A blank page. Tell me about yourself and I’ll build it with you.",
                        lead: "Say it in your own words, or paste or attach an old resume. It goes onto the page as we talk.",
                        suggestions: [e, {
                            label: "I’ll paste my details and you lay them out",
                            prompt: "Here are my details. Build my resume from them:\n\n",
                            draft: !0
                        }]
                    }
                }
                let m = [];
                return t && t.length > 1 && m.push({
                    label: "Fit it on one page",
                    prompt: "Get my resume onto one page. Ask me before changing any wording or cutting anything."
                }), (0, o.yA)(n, "summary") && !e.sections.some(e => "summary" === e.type && !e.hidden) && m.push({
                    label: "Write a summary from my experience",
                    prompt: "Write a short professional summary at the top, based only on what my resume already says."
                }), u(e).some(e => "" !== (0, r.w)(e).trim()) ? m.push({
                    label: "Strengthen my bullets",
                    prompt: "Strengthen my bullets: lead each with its result, keep each to one or two lines, and use only what my resume already says. Then ask me for any numbers that would make them stronger."
                }) : h(e).some(e => "" !== (0, r.w)(e).trim()) && m.push({
                    label: "Strengthen my points",
                    prompt: "Strengthen my points, keeping every fact and each to one line, using only what my resume already says. Then ask me for anything that would make them stronger."
                }), d ? (m.push({
                    label: "Check it against ".concat(d.by, "’s rules"),
                    prompt: "Check my CV against ".concat(d.by, "’s rules and tell me the most important things to fix.")
                }), m.push({
                    label: "Pick the points for a role",
                    prompt: "Pick which rows and points this CV shows for this role, without rewording any of them:\n\n",
                    draft: !0
                })) : (m.push({
                    label: "Review it and tell me what to fix",
                    prompt: "Review my resume and tell me the most important things to fix."
                }), m.push({
                    label: "Tailor it to a job description",
                    prompt: "Tailor my resume to this job description, using only what is true of me:\n\n",
                    draft: !0
                })), {
                    headline: function(e) {
                        var t;
                        if (!e || 0 === e.length) return "Ask for any change. I edit the page directly.";
                        let n = e[e.length - 1],
                            r = null != (t = n.columns) ? t : [],
                            s = Math.round(100 * function(e) {
                                if (!e.columns || e.columns.length < 2) return e.fill;
                                let t = e.columns.reduce((e, t) => e + t.used, 0),
                                    n = e.columns.reduce((e, t) => e + t.used + t.free, 0);
                                return n > 0 ? Math.min(1, t / n) : 0
                            }(n));
                        if (e.length > 1) return "".concat(2 === e.length ? "Two" : e.length, " pages — the last is ").concat(s, "% full.");
                        if (r.length < 2 || r.some(e => 0 === e.used)) return s > 96 ? "One page, and full to the foot." : "One page, ".concat(s, "% full.");
                        let i = e => e.free / Math.max(1, e.used + e.free),
                            o = +(i(r[1]) > i(r[0])),
                            c = Math.round(100 * i(r[o]));
                        return c < 4 ? "One page, and full to the foot." : "One page, with about ".concat(c, "% of the ").concat(a.HS[l.El[o]], " column free.")
                    }(t),
                    lead: "Ask for any change and watch it land on the page. Every change can be undone.",
                    suggestions: m.slice(0, 4)
                }
            }
            let u = e => e.sections.flatMap(e => e.hidden || "summary" === e.type || "skills" === e.type || (0, i.if)(e.type) ? [] : e.entries.filter(e => !e.hidden).map(e => e.description)),
                h = e => e.sections.flatMap(e => {
                    var t;
                    let n = null == (t = (0, i.oT)(e.type)) ? void 0 : t.entries;
                    return n && (0, i.jT)(e) && !e.hidden ? e.entries.flatMap(e => (function e(t, n) {
                        return t.hidden ? [] : [...n.fields.flatMap(e => "inline" === e.kind && "string" == typeof t[e.name] ? [t[e.name]] : []), ...(0, c.NM)(n).flatMap(n => (0, c.LU)(t, n).flatMap(t => e(t, n.of)))]
                    })(e, n)) : []
                })
        },
        34712: (e, t, n) => {
            n.d(t, {
                K: () => s,
                T: () => r
            });
            var l = n(95155),
                a = n(64269);

            function r(e) {
                let {
                    children: t,
                    onClick: n,
                    label: r,
                    keys: s,
                    disabled: i,
                    className: o
                } = e;
                return (0, l.jsx)("button", {
                    type: "button",
                    "aria-label": r,
                    "data-tip": r,
                    "data-keys": s,
                    onClick: n,
                    disabled: i,
                    className: (0, a.cn)("rs-tip grid h-8 w-8 place-items-center rounded-[var(--rs-control-radius)] text-white/90 transition hover:text-white disabled:opacity-30", o),
                    children: t
                })
            }

            function s() {
                return (0, l.jsx)("div", {
                    className: "mx-1 h-5 w-px bg-white/20"
                })
            }
        },
        35626: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("ArrowLeft", [
                ["path", {
                    d: "m12 19-7-7 7-7",
                    key: "1l729n"
                }],
                ["path", {
                    d: "M19 12H5",
                    key: "x3x0zl"
                }]
            ])
        },
        48437: (e, t, n) => {
            n.d(t, {
                u: () => d
            });
            var l = n(95155),
                a = n(12115),
                r = n(64269),
                s = n(1330),
                i = n(82280),
                o = n(61073),
                c = n(66468);

            function d(e) {
                var t, n;
                let {
                    open: d,
                    onClose: u,
                    stays: h = !1,
                    label: m,
                    expanded: p,
                    children: f,
                    onReach: x,
                    onWidth: y,
                    fit: g,
                    onHover: w,
                    onShut: b
                } = e, v = (0, a.useRef)(null), j = (0, a.useRef)(null), k = (0, a.useRef)(null), [N, M] = (0, a.useState)(null);
                (0, a.useLayoutEffect)(() => {
                    let e = v.current,
                        t = j.current,
                        n = k.current;
                    if (!e || !t || !n) return;
                    let l = () => M({
                        edge: e.clientTop,
                        rowW: t.offsetWidth,
                        rowH: t.offsetHeight,
                        bodyH: n.offsetHeight
                    });
                    if (l(), "undefined" == typeof ResizeObserver) return;
                    let a = new ResizeObserver(l);
                    return a.observe(t), a.observe(n), () => a.disconnect()
                }, []), (0, a.useEffect)(() => {
                    if (!d) return;
                    let e = e => {
                        "Escape" !== e.key || (0, o.b)(e) || (0, c.Z)() || u()
                    };
                    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, [d, u]), (0, i.Wr)(v, u, d && !h);
                let [A, R] = (0, a.useState)(!d);
                (0, a.useEffect)(() => {
                    if (d) return void R(!1);
                    let e = v.current,
                        t = () => R(!0),
                        n = n => {
                            n.target === e && "height" === n.propertyName && t()
                        },
                        l = setTimeout(t, 700);
                    return null == e || e.addEventListener("transitionend", n), () => {
                        clearTimeout(l), null == e || e.removeEventListener("transitionend", n)
                    }
                }, [d]);
                let S = !d && A;
                (0, a.useEffect)(() => null == b ? void 0 : b(S), [S, b]);
                let C = d && N ? N.bodyH : 0;
                (0, a.useEffect)(() => null == x ? void 0 : x(C), [C, x]);
                let z = N ? N.rowW + 2 * N.edge : null;
                (0, a.useLayoutEffect)(() => {
                    null !== z && (null == y || y(z))
                }, [z, y]);
                let E = Math.min(340, window.innerWidth - 32),
                    T = void 0 === g ? E : Math.min(g + 32 + 2 * (null != (t = null == N ? void 0 : N.edge) ? t : 1), E),
                    L = N ? Math.max(N.rowW + 2 * N.edge, T) : T,
                    F = N && {
                        closed: {
                            width: N.rowW + 2 * N.edge,
                            height: N.rowH + 2 * N.edge,
                            borderRadius: N.rowH / 2 + N.edge
                        },
                        open: {
                            width: L,
                            height: N.rowH + N.bodyH + 2 * N.edge,
                            borderRadius: 26
                        }
                    };
                return (0, l.jsx)("div", {
                    style: F ? {
                        height: F.closed.height
                    } : void 0,
                    children: (0, l.jsxs)("div", {
                        ref: v,
                        className: (0, r.cn)("rs-pill rs-glass rs-island relative flex flex-col items-center", F && "is-sized", d && "is-open", S && "is-following"),
                        style: F ? function(e) {
                            let {
                                width: t,
                                ...n
                            } = e;
                            return { ...n,
                                "--rs-grow-w": "".concat(t, "px")
                            }
                        }(d ? F.open : F.closed) : void 0,
                        children: [(0, l.jsx)(s.J, {}), (0, l.jsx)("div", {
                            ref: j,
                            className: "rs-island-row relative flex w-max items-center gap-0.5 whitespace-nowrap px-1.5 py-1",
                            children: f
                        }), (0, l.jsx)("div", {
                            inert: !d,
                            "aria-hidden": !d,
                            className: "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
                            children: (0, l.jsx)("div", {
                                ref: k,
                                className: "absolute left-1/2 -translate-x-1/2 px-4 pb-4 pt-1.5",
                                style: {
                                    top: null == N ? void 0 : N.rowH,
                                    width: L - 2 * (null != (n = null == N ? void 0 : N.edge) ? n : 1)
                                },
                                children: (0, l.jsx)("div", {
                                    role: "dialog",
                                    "aria-label": m,
                                    className: "pointer-events-auto whitespace-normal",
                                    onPointerEnter: w && (() => w(!0)),
                                    onPointerLeave: w && (() => w(!1)),
                                    children: p
                                })
                            })
                        })]
                    })
                })
            }
        },
        52987: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("ArrowRight", [
                ["path", {
                    d: "M5 12h14",
                    key: "1ays0h"
                }],
                ["path", {
                    d: "m12 5 7 7-7 7",
                    key: "xquz4c"
                }]
            ])
        },
        53511: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("Pause", [
                ["rect", {
                    x: "14",
                    y: "4",
                    width: "4",
                    height: "16",
                    rx: "1",
                    key: "zuxfzm"
                }],
                ["rect", {
                    x: "6",
                    y: "4",
                    width: "4",
                    height: "16",
                    rx: "1",
                    key: "1okwgv"
                }]
            ])
        },
        71360: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("Trash2", [
                ["path", {
                    d: "M3 6h18",
                    key: "d0wm0j"
                }],
                ["path", {
                    d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
                    key: "4alrt4"
                }],
                ["path", {
                    d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
                    key: "v07s0e"
                }],
                ["line", {
                    x1: "10",
                    x2: "10",
                    y1: "11",
                    y2: "17",
                    key: "1uufr5"
                }],
                ["line", {
                    x1: "14",
                    x2: "14",
                    y1: "11",
                    y2: "17",
                    key: "xtxkd"
                }]
            ])
        },
        75492: (e, t, n) => {
            n.d(t, {
                $4: () => m,
                $m: () => x,
                Bq: () => f,
                Ms: () => u,
                VN: () => y,
                eF: () => p,
                eV: () => g,
                pj: () => c,
                xo: () => h
            });
            var l = n(64983),
                a = n(36625),
                r = n(47930),
                s = n(74002),
                i = n(23827),
                o = n(30044);
            let c = e => e.replace(/<[^>]+>/g, "").replace(/&#8217;/g, "’").trim(),
                d = function() {
                    let e = structuredClone(o);
                    return (0, l.DN)(e), e
                }(),
                u = {
                    data: d.data,
                    theme: d.theme
                },
                h = (0, r._T)(d.meta),
                m = (0, i.a)(u.data, [{
                    fill: .96
                }]);

            function p(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : u,
                    n = {
                        meta: {},
                        ...(0, a.L)(t, e).doc
                    };
                return (0, l.DN)(n), {
                    doc: {
                        data: n.data,
                        theme: n.theme
                    },
                    changes: (0, s.sN)(e, t, n, h)
                }
            }
            let f = (() => {
                var e, t, n, l, a, r, s, i, o, c;
                let d = e => u.data.sections.find(t => t.type === e),
                    h = e => {
                        let t = d(e);
                        return t && "entries" in t ? t.entries.map(e => e.id) : []
                    };
                return {
                    summary: null != (r = null == (e = d("summary")) ? void 0 : e.id) ? r : "",
                    experience: null != (s = null == (t = d("experience")) ? void 0 : t.id) ? s : "",
                    jobs: h("experience"),
                    skills: null != (i = null == (n = d("skills")) ? void 0 : n.id) ? i : "",
                    projects: null != (o = null == (l = d("projects")) ? void 0 : l.id) ? o : "",
                    projectItems: h("projects"),
                    achievements: null != (c = null == (a = d("achievements")) ? void 0 : a.id) ? c : "",
                    achievementItems: h("achievements"),
                    skillGroups: h("skills").map(e => {
                        var t, n;
                        return "".concat(null != (n = null == (t = d("skills")) ? void 0 : t.id) ? n : "", ":g:").concat(e)
                    })
                }
            })();

            function x(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : u;
                for (let n of t.data.sections)
                    if ("entries" in n) {
                        for (let t of n.entries)
                            if (t.id === e && "description" in t && "string" == typeof t.description) return [...t.description.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(e => e[1])
                    }
                return []
            }
            let y = function(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "[data-demo=page]";
                return e.q("".concat(n, ' .resume-doc:not(.re-measure) [data-block-frame="').concat(t, '"]'))
            };

            function g(e, t, n) {
                var l, a, r;
                return null != (r = [...null != (a = null == (l = e.q(t)) ? void 0 : l.querySelectorAll("button")) ? a : []].find(e => {
                    var t;
                    return null == (t = e.textContent) ? void 0 : t.trim().startsWith(n)
                })) ? r : null
            }
        },
        76575: (e, t, n) => {
            n.d(t, {
                e: () => r
            });
            var l = n(95155),
                a = n(64269);

            function r(e) {
                let {
                    at: t,
                    items: n,
                    delay: r = 0,
                    className: s
                } = e, i = Math.min(t, n.length - 1);
                return (0, l.jsx)("span", {
                    className: (0, a.cn)("grid", s),
                    style: {
                        "--rs-roll-d": "".concat(r, "ms")
                    },
                    children: n.map((e, t) => (0, l.jsx)("span", {
                        className: "rs-roll",
                        "data-at": t < i ? "before" : t > i ? "after" : void 0,
                        "aria-hidden": t !== i,
                        inert: t !== i,
                        children: e
                    }, t))
                })
            }
        },
        77931: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("PanelLeft", [
                ["rect", {
                    width: "18",
                    height: "18",
                    x: "3",
                    y: "3",
                    rx: "2",
                    key: "afitv7"
                }],
                ["path", {
                    d: "M9 3v18",
                    key: "fh3hqa"
                }]
            ])
        },
        83175: (e, t, n) => {
            n.d(t, {
                L: () => x
            });
            var l = n(95155),
                a = n(12115),
                r = n(85921),
                s = n(53511),
                i = n(41407),
                o = n(64269);
            let c = e => e < 0 ? 0 : e > 1 ? 1 : e,
                d = (e, t, n) => e + (t - e) * n,
                u = e => {
                    let t = c(e);
                    return t * t * t * (10 - 15 * t + 6 * t * t)
                },
                h = function(e, t, n, l) {
                    let a = 3 * .55,
                        r = -3 * .4 - 3 * .55,
                        s = 1 - 3 * .55 - r,
                        i = 3,
                        o = 1 - i,
                        c = e => ((s * e + r) * e + a) * e,
                        d = e => (3 * s * e + 2 * r) * e + a;
                    return e => {
                        let t;
                        return e <= 0 ? 0 : e >= 1 ? 1 : ((o * (t = (e => {
                            let t = e;
                            for (let n = 0; n < 8; n++) {
                                let n = c(t) - e;
                                if (1e-6 > Math.abs(n)) return t;
                                let l = d(t);
                                if (1e-6 > Math.abs(l)) break;
                                t -= n / l
                            }
                            let n = 0,
                                l = 1;
                            t = e;
                            for (let a = 0; a < 24; a++) {
                                let a = c(t);
                                if (1e-6 > Math.abs(a - e)) break;
                                a < e ? n = t : l = t, t = (n + l) / 2
                            }
                            return t
                        })(e)) + i) * t + 0) * t
                    }
                }(.55, 0, 0, 0);
            class m extends Error {}
            let p = {
                    x: .7,
                    y: .72
                },
                f = {
                    bar: 66,
                    rail: 72
                };

            function x(e) {
                let {
                    stage: t,
                    play: n,
                    reset: x,
                    still: y,
                    once: g = !1,
                    onStart: w,
                    onDone: b,
                    onPause: v,
                    label: j,
                    children: k
                } = e, N = (0, i.I)(), [M, A] = (0, a.useState)(!1), R = (0, a.useRef)(null), S = (0, a.useRef)(null), C = (0, a.useRef)(null), z = (0, a.useRef)(null), E = (0, a.useRef)(null), T = (0, a.useRef)({
                    play: n,
                    reset: x,
                    still: y,
                    onStart: w,
                    onDone: b
                });
                return T.current = {
                    play: n,
                    reset: x,
                    still: y,
                    onStart: w,
                    onDone: b
                }, (0, a.useLayoutEffect)(() => {
                    let e = S.current,
                        n = C.current,
                        l = z.current,
                        a = E.current;
                    if (!e || !n || !l || !a) return;
                    let r = 1,
                        s = {
                            w: t.w,
                            h: t.h
                        },
                        i = () => ({
                            x: t.w / 2,
                            y: Math.min(t.h, s.h) / 2,
                            z: 1
                        }),
                        o = i(),
                        x = 1,
                        y = null,
                        w = () => {
                            let e = function(e, t, n) {
                                let l = n.w / (2 * e.z),
                                    a = n.h / (2 * e.z),
                                    r = Math.min(t.w - l, Math.max(l, e.x)),
                                    s = 2 * a >= t.h ? a : Math.min(t.h - a, Math.max(a, e.y));
                                return {
                                    x: n.w / 2 - r * e.z,
                                    y: n.h / 2 - s * e.z
                                }
                            }(o, t, s);
                            n.style.transform = "matrix(".concat(r * o.z, ", 0, 0, ").concat(r * o.z, ", ").concat(r * e.x, ", ").concat(r * e.y, ")");
                            let l = o.z > x + 1e-4;
                            x = o.z, n.style.willChange = y && !l ? "transform" : "auto"
                        },
                        b = () => {
                            r = e.clientWidth / t.w || 1, s = {
                                w: t.w,
                                h: e.clientHeight / r || t.h
                            }, y || (o = { ...o,
                                y: 1 === o.z ? i().y : o.y
                            }), w()
                        };
                    b();
                    let v = new ResizeObserver(b);
                    v.observe(e);
                    let j = e => {
                            let l = n.getBoundingClientRect(),
                                a = e.getBoundingClientRect();
                            if (!l.width || !a.width && !a.height) return null;
                            let r = l.width / t.w;
                            return {
                                x: (a.left - l.left) / r,
                                y: (a.top - l.top) / r,
                                w: a.width / r,
                                h: a.height / r
                            }
                        },
                        k = {
                            x: t.w * p.x,
                            y: t.h * p.y
                        },
                        M = !1,
                        A = 1,
                        L = null,
                        F = null,
                        P = -1,
                        H = -1,
                        q = null,
                        I = e => {
                            let t = e.target ? j(e.target) : null;
                            return t ? {
                                x: t.x + t.w * e.point.x,
                                y: t.y + t.h * e.point.y
                            } : null
                        },
                        B = e => {
                            let t = (e - P) / 1e3,
                                n = q ? 1 - .14 * c((e - q.since) / 70) : H >= 0 && e - H < 160 ? .86 + (e - H) / 160 * .14 : null,
                                r = null !== n ? n : P < 0 ? 1 : t < .07 ? 1 - t / .07 * .18 : t < .23 ? .82 + (t - .07) / .16 * .18 : 1;
                            l.style.transform = "translate(".concat(k.x, "px, ").concat(k.y, "px) scale(").concat(r, ")"), l.style.opacity = M ? "1" : "0";
                            let s = P < 0 ? 1 : c(t / .5);
                            a.style.opacity = s < 1 ? String(.5 * (1 - s)) : "0", a.style.transform = "translate(-50%, -50%) scale(".concat(.4 + 1.2 * s, ")")
                        },
                        W = -1,
                        _ = 0,
                        J = () => (W >= 0 ? W : performance.now()) - _,
                        O = 0,
                        D = () => {
                            var e, l, a, r;
                            if (O = 0, W >= 0) return;
                            let s = J();
                            if (y) {
                                let t = c((s - y.since) / 1e3 / y.seconds);
                                if (e = y.from, l = y.to, a = h(t), o = {
                                        x: d(e.x, l.x, a),
                                        y: d(e.y, l.y, a),
                                        z: Math.exp(d(Math.log(e.z), Math.log(l.z), a))
                                    }, t >= 1) {
                                    let e = y.done;
                                    y = null, e()
                                }
                                w()
                            }
                            if (F) {
                                let e = c((s - F.since) / 1e3 / F.seconds),
                                    t = null != (r = I(F)) ? r : F.from;
                                if (k = function(e, t, n, l) {
                                        let a = u(n),
                                            r = t.x - e.x,
                                            s = t.y - e.y,
                                            i = .12 * Math.sin(Math.PI * a) * l;
                                        return {
                                            x: d(e.x, t.x, a) + s * i,
                                            y: d(e.y, t.y, a) - r * i
                                        }
                                    }(F.from, t, e, F.side), e >= 1) {
                                    let e = F.done;
                                    F = null, e()
                                }
                            }
                            if (q) {
                                let e = c((s - q.since) / 1e3 / q.seconds),
                                    l = q.step(u(e));
                                if (l) {
                                    let e = n.getBoundingClientRect(),
                                        a = e.width / t.w || 1;
                                    k = {
                                        x: (l.x - e.left) / a,
                                        y: (l.y - e.top) / a
                                    }
                                }
                                if (e >= 1) {
                                    let e = q.done;
                                    q = null, H = s, e()
                                }
                            }
                            B(s), (y || F || q || s - H < 180 || P >= 0 && s - P < 520) && (O = requestAnimationFrame(D))
                        },
                        V = () => {
                            O || (O = requestAnimationFrame(D))
                        };
                    R.current = e => {
                        e && W < 0 ? (W = performance.now(), n.dataset.paused = "") : !e && W >= 0 && (_ += performance.now() - W, W = -1, delete n.dataset.paused, V(), Y())
                    };
                    let $ = 0,
                        U = !1,
                        Z = () => {
                            y = null, F = null, q = null, H = -1, o = i(), w(), k = {
                                x: t.w * p.x,
                                y: t.h * p.y
                            }, M = !1, L = null, P = -1, B(J())
                        };
                    if (N) return Z(), n.style.opacity = "1", T.current.still(), () => v.disconnect();
                    let G = () => {
                            $ += 1, U = !1, y = null, F = null, q = null
                        },
                        K = async () => {
                            if (U) return;
                            U = !0;
                            let e = ++$,
                                l = (e => {
                                    let l = t => new Promise((n, l) => {
                                        let a = J() + t,
                                            r = () => {
                                                if (e !== $) return l(new m);
                                                let t = a - J();
                                                t <= 0 ? n() : setTimeout(r, Math.min(t, 100))
                                            };
                                        setTimeout(r, t)
                                    });
                                    return {
                                        wait: l,
                                        q: e => {
                                            var t;
                                            return null != (t = [...n.querySelectorAll(e)].at(-1)) ? t : null
                                        },
                                        look: function(n) {
                                            let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                            return new Promise(a => {
                                                var c, d;
                                                if (e !== $) return a();
                                                let u = ((e, t, n) => {
                                                        if ("all" === e || null === e) return i();
                                                        let l = (Array.isArray(e) ? e : [e]).flatMap(e => e ? [j(e)] : []).filter(e => null !== e);
                                                        if (0 === l.length) return o;
                                                        let a = Math.min(...l.map(e => e.x)),
                                                            c = Math.min(...l.map(e => e.y)),
                                                            d = Math.max(...l.map(e => e.x + e.w)),
                                                            u = Math.max(...l.map(e => e.y + e.h)),
                                                            h = Math.max(1, Math.min(null != n ? n : Math.min(2.6, Math.max(1.3, 1.15 / r)), Math.min(s.w / (d - a + 2 * t), s.h / (u - c + 2 * t)))),
                                                            m = s.w / (2 * h),
                                                            p = s.h / (2 * h),
                                                            x = (a + d) / 2,
                                                            y = (c + u) / 2,
                                                            g = f.rail + m,
                                                            w = f.bar + p;
                                                        return {
                                                            x: h > 1 && a >= f.rail && x - m < f.rail && d <= g + m ? g : x,
                                                            y: h > 1 && c >= f.bar && y - p < f.bar && u <= w + p ? w : y,
                                                            z: h
                                                        }
                                                    })(n, null != (c = l.pad) ? c : 28, l.most),
                                                    h = Math.abs(Math.log(u.z / o.z)) / Math.log(2) + Math.hypot(u.x - o.x, u.y - o.y) / t.w;
                                                null == y || y.done(), y = {
                                                    from: o,
                                                    to: u,
                                                    since: J(),
                                                    seconds: null != (d = l.seconds) ? d : .8 + .35 * Math.min(1, h),
                                                    done: a
                                                }, V()
                                            })
                                        },
                                        to: function(a) {
                                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                            return new Promise((s, i) => {
                                                var o, c, d, u;
                                                if (e !== $) return i(new m);
                                                let h = {
                                                        from: k,
                                                        target: a,
                                                        point: {
                                                            x: null != (o = r.x) ? o : .5,
                                                            y: null != (c = r.y) ? c : .5
                                                        },
                                                        since: J(),
                                                        seconds: 0,
                                                        side: A = -A,
                                                        done: () => {}
                                                    },
                                                    p = null != (d = I(h)) ? d : k;
                                                h.seconds = M ? (u = k, Math.min(1.05, Math.max(.42, .3 + .12 * Math.log2(Math.hypot(p.x - u.x, p.y - u.y) / 32 + 1)))) : .5, M || (h.from = {
                                                    x: p.x + 40,
                                                    y: p.y + 70
                                                }, M = !0), h.done = () => {
                                                    if (e !== $) return i(new m);
                                                    let r = n.getBoundingClientRect(),
                                                        o = r.width / t.w;
                                                    L && L !== a && L.dispatchEvent(new PointerEvent("pointerleave", {
                                                        bubbles: !1
                                                    })), null == a || a.dispatchEvent(new PointerEvent("pointermove", {
                                                        bubbles: !0,
                                                        clientX: r.left + k.x * o,
                                                        clientY: r.top + k.y * o,
                                                        pointerType: "mouse"
                                                    })), L = a, l(90).then(s, i)
                                                }, F = h, V()
                                            })
                                        },
                                        drag: (t, n) => new Promise((l, a) => {
                                            if (e !== $) return a(new m);
                                            q = {
                                                step: t,
                                                since: J(),
                                                seconds: n,
                                                done: () => e === $ ? l() : a(new m)
                                            }, V()
                                        }),
                                        press: async t => {
                                            if (e !== $) throw new m;
                                            P = J(), V(), await l(90), null == t || t.click()
                                        },
                                        away: () => {
                                            null == L || L.dispatchEvent(new PointerEvent("pointerleave", {
                                                bubbles: !1
                                            })), L = null, M = !1, B(J())
                                        },
                                        type: async function(t, n) {
                                            let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 38;
                                            for (let r = 1; r <= t.length && e === $; r++) n(t.slice(0, r)), await l(a * (.7 + .6 * Math.random()) + 30 * (" " === t[r - 1])).catch(() => {})
                                        }
                                    }
                                })(e);
                            try {
                                for (;;) {
                                    var a, c, d, u;
                                    if (Z(), T.current.reset(), null == (a = (c = T.current).onStart) || a.call(c), await l.wait(120), n.style.opacity = "1", await l.wait(450), await T.current.play(l), n.style.opacity = "0", await l.wait(420), g) {
                                        null == (d = (u = T.current).onDone) || d.call(u);
                                        return
                                    }
                                }
                            } catch (t) {
                                if (e === $ && (U = !1), !(t instanceof m)) throw t
                            }
                        },
                        X = !1,
                        Y = () => {
                            W >= 0 || (X && !document.hidden ? K() : G())
                        },
                        Q = new IntersectionObserver(e => {
                            let [t] = e;
                            X = t.isIntersecting && t.intersectionRatio >= .45, Y()
                        }, {
                            threshold: [0, .45]
                        });
                    return Q.observe(e), document.addEventListener("visibilitychange", Y), () => {
                        Q.disconnect(), v.disconnect(), document.removeEventListener("visibilitychange", Y), cancelAnimationFrame(O), R.current = null, G()
                    }
                }, [t, N, g]), (0, l.jsxs)("div", {
                    className: "group relative h-full w-full",
                    children: [(0, l.jsxs)("div", {
                        ref: S,
                        role: "img",
                        "aria-label": j,
                        className: "relative h-full w-full overflow-clip",
                        children: [(0, l.jsxs)("div", {
                            ref: C,
                            inert: !0,
                            className: "absolute left-0 top-0 origin-top-left opacity-0 data-[paused]:[&_*]:![animation-play-state:paused]",
                            style: {
                                width: t.w,
                                height: t.h,
                                transition: "opacity ".concat(420, "ms ease")
                            },
                            children: [k, (0, l.jsxs)("div", {
                                ref: z,
                                "aria-hidden": !0,
                                className: "pointer-events-none absolute left-0 top-0 z-[60] opacity-0 transition-opacity duration-300",
                                children: [(0, l.jsx)("span", {
                                    ref: E,
                                    className: "absolute left-0 top-0 h-9 w-9 rounded-full border-2 border-white/80 opacity-0"
                                }), (0, l.jsx)("svg", {
                                    width: "26",
                                    height: "26",
                                    viewBox: "0 0 22 22",
                                    className: "absolute -left-px -top-px drop-shadow-[0_2px_5px_rgb(var(--hg-shade-ch,0_0_0)/calc(0.45*var(--hg-shade-k,1)))]",
                                    children: (0, l.jsx)("path", {
                                        d: "M1 1 L1 19.2 L5.9 14.7 L9.2 22.1 L12.6 20.6 L9.4 13.3 L15.8 13.3 Z",
                                        fill: "rgba(11, 12, 14, 0.94)",
                                        stroke: "#fff",
                                        strokeWidth: "1.3",
                                        strokeLinejoin: "round"
                                    })
                                })]
                            })]
                        }), (0, l.jsx)("div", {
                            className: "absolute inset-0 z-[70]"
                        })]
                    }), !N && (0, l.jsx)("button", {
                        type: "button",
                        "aria-label": M ? "Play" : "Pause",
                        onClick: () => {
                            var e;
                            null == (e = R.current) || e.call(R, !M), A(!M), null == v || v(!M)
                        },
                        className: (0, o.cn)("rh-focus absolute bottom-3 right-3 z-[80] grid h-8 w-8 place-items-center rounded-full bg-[rgb(var(--hg-surface-ch,14_14_16)/0.72)] text-white/85 ring-1 ring-white/15 backdrop-blur transition-opacity duration-200 hover:text-white", M ? "opacity-100" : "opacity-0 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-80"),
                        children: M ? (0, l.jsx)(r.A, {
                            className: "h-3.5 w-3.5 translate-x-px",
                            fill: "currentColor"
                        }) : (0, l.jsx)(s.A, {
                            className: "h-3.5 w-3.5",
                            fill: "currentColor"
                        })
                    })]
                })
            }
        },
        84915: (e, t, n) => {
            n.d(t, {
                B: () => r
            });
            var l = n(95155),
                a = n(64269);

            function r(e) {
                let {
                    className: t
                } = e;
                return (0, l.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, a.cn)("mx-3 shrink-0 font-serif text-[17px] text-[var(--hg-faint)] sm:mx-4 sm:text-[20px]", t),
                    children: "/"
                })
            }
        },
        85921: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("Play", [
                ["polygon", {
                    points: "6 3 20 12 6 21 6 3",
                    key: "1oa8hb"
                }]
            ])
        },
        96548: (e, t, n) => {
            n.d(t, {
                A: () => l
            });
            let l = (0, n(71847).A)("Redo2", [
                ["path", {
                    d: "m15 14 5-5-5-5",
                    key: "12vg1m"
                }],
                ["path", {
                    d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",
                    key: "6uklza"
                }]
            ])
        }
    }
]);