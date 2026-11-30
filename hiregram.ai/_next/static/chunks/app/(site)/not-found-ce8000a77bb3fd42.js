(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [83092], {
        6061: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => r
            });
            let r = (0, a(30313).A)("outline", "brand-instagram", "BrandInstagram", [
                ["path", {
                    d: "M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M16.5 7.5v.01",
                    key: "svg-2"
                }]
            ])
        },
        18331: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => r
            });
            let r = (0, a(30313).A)("outline", "brand-linkedin", "BrandLinkedin", [
                ["path", {
                    d: "M8 11v5",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M8 8v.01",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M12 16v-5",
                    key: "svg-2"
                }],
                ["path", {
                    d: "M16 16v-3a2 2 0 1 0 -4 0",
                    key: "svg-3"
                }],
                ["path", {
                    d: "M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z",
                    key: "svg-4"
                }]
            ])
        },
        30313: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => s
            });
            var r = a(12115),
                l = {
                    outline: {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: 24,
                        height: 24,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 2,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    },
                    filled: {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: 24,
                        height: 24,
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        stroke: "none"
                    }
                };
            let s = (e, t, a, s) => {
                let i = (0, r.forwardRef)((a, i) => {
                    let {
                        color: n = "currentColor",
                        size: h = 24,
                        stroke: o = 2,
                        title: d,
                        className: m,
                        children: c,
                        ...g
                    } = a;
                    return (0, r.createElement)("svg", {
                        ref: i,
                        ...l[e],
                        width: h,
                        height: h,
                        className: ["tabler-icon", "tabler-icon-".concat(t), m].join(" "),
                        ..."filled" === e ? {
                            fill: n
                        } : {
                            strokeWidth: o,
                            stroke: n
                        },
                        ...g
                    }, [d && (0, r.createElement)("title", {
                        key: "svg-title"
                    }, d), ...s.map(e => {
                        let [t, a] = e;
                        return (0, r.createElement)(t, a)
                    }), ...Array.isArray(c) ? c : [c]])
                });
                return i.displayName = "".concat(a), i
            }
        },
        52203: e => {
            e.exports = {
                style: {
                    fontFamily: "'Newsreader', 'Newsreader Fallback'",
                    fontStyle: "italic"
                },
                className: "__className_ce779d"
            }
        },
        74166: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => r
            });
            let r = (0, a(30313).A)("outline", "brand-youtube", "BrandYoutube", [
                ["path", {
                    d: "M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8z",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M10 9l5 3l-5 3z",
                    key: "svg-1"
                }]
            ])
        },
        74782: (e, t, a) => {
            "use strict";
            a.d(t, {
                g: () => s,
                p: () => l
            });
            var r = a(95155);
            a(12115);
            let l = ["M10 8V36", "M10 22H22", "M32 10C24 10 22 16 22 22C22 28 24 34 32 34C38 34 40 30 40 26C40 22 36 22 22 22"],
                s = e => {
                    let {
                        className: t,
                        ...a
                    } = e;
                    return (0, r.jsx)("svg", {
                        viewBox: "0 0 44 44",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        className: t,
                        ...a,
                        children: l.map(e => (0, r.jsx)("path", {
                            d: e,
                            stroke: "currentColor",
                            strokeWidth: "4",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }, e))
                    })
                }
        },
        75535: (e, t, a) => {
            "use strict";
            a.d(t, {
                SiteFooter: () => v
            });
            var r = a(95155),
                l = a(52619),
                s = a.n(l),
                i = a(12115),
                n = a(18331),
                h = a(99705),
                o = a(74166),
                d = a(6061),
                m = a(74782),
                c = a(98795);
            let g = [{
                    name: "LinkedIn",
                    href: c.DX
                }, {
                    name: "X",
                    href: c.Pt
                }, {
                    name: "YouTube",
                    href: c.OE
                }, {
                    name: "Instagram",
                    href: c.f$
                }],
                x = [{
                    heading: "Interviews",
                    links: [{
                        slug: "resume",
                        label: "Resume interview"
                    }, {
                        slug: "behavioral",
                        label: "Behavioral"
                    }, {
                        slug: "dsa",
                        label: "DSA"
                    }, {
                        slug: "fundamentals",
                        label: "CS fundamentals"
                    }, {
                        slug: "guesstimate",
                        label: "Guesstimate"
                    }, {
                        slug: "maang",
                        label: "MAANG"
                    }, {
                        slug: "puzzles",
                        label: "Puzzles"
                    }].map(e => ({
                        label: e.label,
                        href: "/interviews/".concat(e.slug)
                    }))
                }, {
                    heading: "Product",
                    links: [{
                        label: "Resume builder",
                        href: "/resume"
                    }, {
                        label: "Mock interviews",
                        href: "/interviews"
                    }, {
                        label: "Pricing",
                        href: "/pricing"
                    }]
                }, {
                    heading: "Company",
                    links: [{
                        label: "About",
                        href: "/about"
                    }, {
                        label: "Contact",
                        href: "mailto:".concat(c.Te)
                    }]
                }, {
                    heading: "Legal",
                    links: [{
                        label: "Privacy",
                        href: "/privacy"
                    }, {
                        label: "Terms",
                        href: "/terms"
                    }, {
                        label: "Sitemap",
                        href: "/sitemap.xml"
                    }]
                }];
            a(82899);
            let u = {
                    LinkedIn: n.A,
                    X: h.A,
                    YouTube: o.A,
                    Instagram: d.A
                },
                p = "text-meta text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)] max-[1024px]:-my-2.5 max-[1024px]:inline-block max-[1024px]:py-2.5";

            function v() {
                let e = (0, i.useRef)(null),
                    t = new Date().getFullYear();
                return (0, r.jsxs)("footer", {
                    className: "hg-site-foot relative overflow-hidden border-t border-[var(--hg-line)]",
                    onPointerMove: t => {
                        let a = e.current;
                        if (!a) return;
                        let r = a.getBoundingClientRect();
                        a.style.setProperty("--mx", "".concat(t.clientX - r.left, "px")), a.style.setProperty("--my", "".concat(t.clientY - r.top, "px"))
                    },
                    children: [(0, r.jsxs)("div", {
                        className: "mx-auto max-w-[1180px] px-5 pt-12 sm:px-10",
                        children: [(0, r.jsxs)("div", {
                            className: "grid grid-cols-2 gap-x-6 gap-y-10 md:flex md:justify-between md:gap-12",
                            children: [(0, r.jsxs)("div", {
                                className: "col-span-2 grid max-w-sm content-start gap-5",
                                children: [(0, r.jsxs)("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [(0, r.jsx)(m.g, {
                                        className: "h-7 w-7 text-white"
                                    }), (0, r.jsx)("span", {
                                        className: "text-xl font-semibold tracking-tight text-[var(--hg-ink)]",
                                        children: "hiregram"
                                    })]
                                }), (0, r.jsx)("p", {
                                    className: "text-meta text-[var(--hg-dim)]",
                                    children: "The resume that gets you shortlisted, and the interview that gets you hired, both with Sara."
                                }), (0, r.jsx)("ul", {
                                    className: "flex items-center gap-2",
                                    "aria-label": "Hiregram elsewhere",
                                    children: g.map(e => {
                                        let t = u[e.name];
                                        return (0, r.jsx)("li", {
                                            children: (0, r.jsx)("a", {
                                                href: e.href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                "aria-label": e.name,
                                                className: "grid h-9 w-9 place-items-center rounded-full border border-[var(--hg-line-strong)] text-[var(--hg-dim)] transition-colors hover:border-[var(--hg-dim)] hover:text-[var(--hg-ink)] max-[1024px]:h-11 max-[1024px]:w-11",
                                                children: (0, r.jsx)(t, {
                                                    className: "h-4 w-4"
                                                })
                                            })
                                        }, e.name)
                                    })
                                })]
                            }), x.map(e => (0, r.jsxs)("div", {
                                className: "md:w-max min-[768px]:max-[1024px]:shrink-0",
                                children: [(0, r.jsx)("h3", {
                                    className: "text-eyebrow uppercase text-[var(--hg-faint)]",
                                    children: e.heading
                                }), (0, r.jsx)("ul", {
                                    className: "mt-5 space-y-3",
                                    children: e.links.map(e => (0, r.jsx)("li", {
                                        children: e.href.startsWith("mailto:") || e.href.endsWith(".xml") ? (0, r.jsx)("a", {
                                            href: e.href,
                                            className: p,
                                            children: e.label
                                        }) : (0, r.jsx)(s(), {
                                            href: e.href,
                                            className: p,
                                            children: e.label
                                        })
                                    }, e.label))
                                })]
                            }, e.heading))]
                        }), (0, r.jsxs)("div", {
                            className: "mt-10 flex flex-col gap-3 border-t border-[var(--hg-line)] pt-7 text-caption text-[var(--hg-faint)] sm:flex-row sm:items-center sm:justify-between",
                            children: [(0, r.jsxs)("span", {
                                children: ["\xa9 ", t, " ", c.yy, ". ", c.y, "."]
                            }), (0, r.jsx)("a", {
                                href: "mailto:".concat(c.Te),
                                className: "transition-colors hover:text-[var(--hg-dim)]",
                                children: c.Te
                            })]
                        })]
                    }), (0, r.jsx)("span", {
                        ref: e,
                        "aria-hidden": !0,
                        className: "hg-site-wordmark mt-8",
                        children: "hiregram"
                    })]
                })
            }
        },
        82899: () => {},
        91960: (e, t, a) => {
            Promise.resolve().then(a.t.bind(a, 52619, 23)), Promise.resolve().then(a.t.bind(a, 52203, 23)), Promise.resolve().then(a.bind(a, 75535))
        },
        99705: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => r
            });
            let r = (0, a(30313).A)("outline", "brand-x", "BrandX", [
                ["path", {
                    d: "M4 4l11.733 16h4.267l-11.733 -16z",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772",
                    key: "svg-1"
                }]
            ])
        }
    },
    e => {
        e.O(0, [94843, 58612, 52619, 28441, 8229, 31255, 77358], () => e(e.s = 91960)), _N_E = e.O()
    }
]);