(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [14006], {
        135: (e, t, a) => {
            "use strict";
            a.d(t, {
                B9: () => s,
                JN: () => h,
                MG: () => l,
                N3: () => i,
                Xk: () => n,
                l9: () => d,
                oY: () => u,
                pP: () => r,
                tj: () => c
            });
            let n = [{
                    key: "easy",
                    label: "Easy"
                }, {
                    key: "medium",
                    label: "Medium"
                }, {
                    key: "hard",
                    label: "Hard"
                }],
                r = {
                    subjectMin: 0,
                    subjectDefault: 5,
                    subjectMax: 30,
                    interviewMin: 15,
                    interviewMax: 45,
                    step: 5
                },
                s = [{
                    id: "computer-networks",
                    name: "Computer Networks",
                    shortName: "CN",
                    selected: !0,
                    durationMinutes: r.subjectDefault
                }, {
                    id: "operating-systems",
                    name: "Operating Systems",
                    shortName: "OS",
                    selected: !0,
                    durationMinutes: r.subjectDefault
                }, {
                    id: "dbms",
                    name: "Database Management Systems",
                    shortName: "DBMS",
                    selected: !0,
                    durationMinutes: r.subjectDefault
                }, {
                    id: "oops",
                    name: "Object-Oriented Programming",
                    shortName: "OOPS",
                    selected: !0,
                    durationMinutes: r.subjectDefault
                }];

            function i(e) {
                return e.reduce((e, t) => e + (t.selected ? t.durationMinutes : 0), 0)
            }

            function l(e) {
                let t = i(e);
                return t >= r.interviewMin && t <= r.interviewMax
            }

            function o(e, t) {
                let a = e.find(e => {
                    let {
                        id: a
                    } = e;
                    return a === t
                });
                return !a || !!a.selected || i(e) + (a.durationMinutes > 0 ? a.durationMinutes : r.subjectDefault) <= r.interviewMax
            }

            function c(e, t) {
                let a = e.find(e => {
                    let {
                        id: a
                    } = e;
                    return a === t
                });
                if (!a) return {
                    canSelect: !1,
                    increaseReason: null
                };
                let n = i(e),
                    s = o(e, t),
                    l = n - (a.selected ? a.durationMinutes : 0) + Math.min(r.subjectMax, a.durationMinutes + r.step);
                return {
                    canSelect: s,
                    increaseReason: a.durationMinutes < r.subjectMax && l > r.interviewMax ? "Maximum interview limit of ".concat(r.interviewMax, " minutes reached.") : a.durationMinutes === r.subjectMax ? "Maximum length of ".concat(r.subjectMax, " minutes per subject.") : null
                }
            }

            function d(e, t) {
                let a = e.find(e => {
                    let {
                        id: a
                    } = e;
                    return a === t
                });
                return a ? a.selected ? e.map(e => e.id === t ? { ...e,
                    selected: !1,
                    durationMinutes: 0
                } : e) : o(e, t) ? e.map(e => e.id === t ? { ...e,
                    selected: !0,
                    durationMinutes: r.subjectDefault
                } : e) : e : e
            }

            function u(e, t, a) {
                let n = e.find(e => {
                    let {
                        id: a
                    } = e;
                    return a === t
                });
                if (!n) return e;
                var s = n.durationMinutes + a * r.step;
                let l = i(e);
                return e.map(e => {
                    if (e.id !== t) return e;
                    let a = Math.max(r.subjectMin, Math.min(r.subjectMax, s));
                    return 0 === a ? { ...e,
                        selected: !1,
                        durationMinutes: 0
                    } : l - (e.selected ? e.durationMinutes : 0) + a > r.interviewMax ? e : { ...e,
                        selected: !0,
                        durationMinutes: a
                    }
                })
            }

            function h(e, t) {
                return {
                    version: 1,
                    randomize_subject_order: !0,
                    difficulty: t,
                    subjects: e.filter(e => {
                        let {
                            selected: t,
                            durationMinutes: a
                        } = e;
                        return t && a > 0
                    }).map(e => {
                        let {
                            id: t,
                            durationMinutes: a
                        } = e;
                        return {
                            id: t,
                            duration_minutes: a
                        }
                    })
                }
            }
        },
        993: (e, t, a) => {
            "use strict";
            a.d(t, {
                H: () => f,
                t: () => p
            });
            var n = a(95155),
                r = a(86324),
                s = a(58083),
                i = a(64443),
                l = a(49398),
                o = a(76184),
                c = a(5376),
                d = a(35440),
                u = a(20337),
                h = a(47592),
                m = a(64269);
            let x = {
                behavioral: r.A,
                technical: s.A,
                resume: i.A,
                fundamentals: l.A,
                maang: o.A,
                dsa: s.A,
                guesstimate: c.A,
                puzzles: d.A,
                zenith: u.A
            };

            function p(e) {
                var t;
                return null != (t = x[e.toLowerCase()]) ? t : h.A
            }

            function f(e) {
                let {
                    typeKey: t,
                    className: a
                } = e, r = p(t);
                return (0, n.jsx)("div", {
                    className: (0, m.cn)("shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-white/[0.05]", a),
                    children: (0, n.jsx)(r, {
                        className: "w-5 h-5 text-white/50"
                    })
                })
            }
        },
        5277: (e, t, a) => {
            "use strict";
            a.d(t, {
                CL: () => i,
                LQ: () => s,
                WU: () => r
            });
            var n = a(64830);

            function r(e, t) {
                let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
                    {
                        blur: n = 0,
                        press: r = !1
                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                e && (e.style.opacity = String(t), e.style.transform = a, e.style.visibility = t < .01 ? "hidden" : "visible", e.style.filter = n && t > .01 && t < .99 ? "blur(".concat((1 - t) * n, "px)") : "", r && (e.style.pointerEvents = t > .6 ? "auto" : "none"))
            }

            function s(e, t) {
                let [a, r] = t, s = (a + r) / 2;
                return {
                    out: (0, n.aJ)(e, a, s),
                    in: (0, n.aJ)(e, s, r)
                }
            }

            function i(e, t, a) {
                let {
                    blurFirst: n = 0,
                    still: s = []
                } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                e.forEach((e, i) => {
                    let l = t[i];
                    s[i] ? r(e, l, "", {
                        blur: 8
                    }) : r(e, l, "translateY(".concat((1 - l) * (a[i] ? -.45 : .45), "em)"), {
                        blur: 0 !== i || a[i] ? 0 : n
                    })
                })
            }
        },
        6940: (e, t, a) => {
            "use strict";
            a.d(t, {
                h: () => h
            });
            var n = a(95155),
                r = a(12115),
                s = a(67909),
                i = a(41407),
                l = a(61306),
                o = a(64269),
                c = a(49074);
            let d = (0, s.default)(() => Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(45633)]).then(a.bind(a, 45633)).then(e => e.QuickScene), {
                    loadableGenerated: {
                        webpack: () => [45633]
                    },
                    ssr: !1
                }),
                u = [{
                    title: "Quick edits",
                    short: "Quick edits",
                    body: "Select words on the page, add them to the chat, and ask in plain words. Small fixes happen right away.",
                    seconds: 15,
                    Scene: d
                }, {
                    title: "Preview, then pick",
                    short: "Preview",
                    body: "Her options show on the page itself. Step through them from the top bar and keep the one you like.",
                    seconds: 15,
                    Scene: (0, s.default)(() => Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(63042)]).then(a.bind(a, 63042)).then(e => e.PreviewScene), {
                        loadableGenerated: {
                            webpack: () => [63042]
                        },
                        ssr: !1
                    })
                }, {
                    title: "Tailor to a job",
                    short: "Tailor to a job",
                    body: "Paste a job post's link. She reads it on the web, reworks your resume toward it from what it already says, and tells you what it asks for that your resume doesn't show.",
                    seconds: 21,
                    Scene: (0, s.default)(() => Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(2090)]).then(a.bind(a, 2090)).then(e => e.SearchScene), {
                        loadableGenerated: {
                            webpack: () => [2090]
                        },
                        ssr: !1
                    })
                }];

            function h() {
                let {
                    bare: e = !1,
                    play: t = !0
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, s = (0, i.I)(), [d, h] = (0, r.useState)(0), [m, x] = (0, r.useState)(0), p = (0, r.useRef)(null), f = (0, r.useRef)(null), g = (0, r.useRef)([]), v = (0, r.useId)();
                (0, r.useEffect)(() => {
                    Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(45633)]).then(a.bind(a, 45633)), Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(63042)]).then(a.bind(a, 63042)), Promise.all([a.e(15646), a.e(53557), a.e(99410), a.e(82931), a.e(52576), a.e(73973), a.e(53033), a.e(56272), a.e(5621), a.e(74002), a.e(77146), a.e(25681), a.e(77612), a.e(47649), a.e(47869), a.e(2090)]).then(a.bind(a, 2090))
                }, []), (0, r.useEffect)(() => {
                    t || (p.current = null, f.current = null)
                }, [t]), (0, r.useEffect)(() => {
                    if (s) return;
                    let e = 0,
                        t = () => {
                            g.current.forEach((e, t) => {
                                var a;
                                if (!e) return;
                                let n = p.current,
                                    r = null != (a = f.current) ? a : performance.now(),
                                    s = t === d && null !== n ? Math.min(.97, (r - n) / 1e3 / u[t].seconds) : 0;
                                e.style.setProperty("--p", String(s))
                            }), e = requestAnimationFrame(t)
                        };
                    return e = requestAnimationFrame(t), () => cancelAnimationFrame(e)
                }, [d, s]);
                let b = e => {
                        p.current = null, f.current = null, e === d ? x(e => e + 1) : h(e)
                    },
                    {
                        Scene: w
                    } = u[d];
                return (0, n.jsxs)("section", {
                    "aria-labelledby": e ? void 0 : "".concat(v, "-h"),
                    "aria-label": e ? "What Sara does" : void 0,
                    className: e ? void 0 : "mt-12 border-y border-[var(--rh-line)] py-20 sm:py-24 lg:mt-0",
                    children: [!e && (0, n.jsxs)(l.PY1.div, {
                        initial: !s && {
                            y: 18
                        },
                        whileInView: {
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            amount: .6
                        },
                        transition: {
                            duration: .7,
                            ease: c.Le
                        },
                        className: "flex flex-wrap items-end justify-between gap-x-12 gap-y-4",
                        children: [(0, n.jsxs)("div", {
                            children: [(0, n.jsx)(c.YZ, {
                                children: "Sara, the assistant"
                            }), (0, n.jsx)("h2", {
                                id: "".concat(v, "-h"),
                                className: "rh-serif mt-4 max-w-[22ch] text-title font-normal text-[var(--rh-ink)]",
                                children: "Or just ask for it."
                            })]
                        }), (0, n.jsx)("p", {
                            className: "max-w-[40ch] text-meta leading-[1.65] text-[var(--rh-dim)]",
                            children: "Say what you want in plain words. Sara makes the change where you can see it, and any change is one click to undo."
                        })]
                    }), (0, n.jsxs)("div", {
                        className: (0, o.cn)(!e && "mt-12", "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-10"),
                        children: [(0, n.jsx)("div", {
                            role: "tablist",
                            "aria-label": "What Sara does",
                            className: "grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-2",
                            onKeyDown: e => {
                                var t;
                                let a = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                                if (!a && "ArrowRight" !== e.key && "ArrowDown" !== e.key) return;
                                e.preventDefault();
                                let n = (d + (a ? u.length - 1 : 1)) % u.length;
                                b(n), null == (t = document.getElementById("".concat(v, "-tab-").concat(n))) || t.focus()
                            },
                            children: u.map((e, t) => {
                                let a = t === d;
                                return (0, n.jsxs)("button", {
                                    id: "".concat(v, "-tab-").concat(t),
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": a,
                                    "aria-controls": "".concat(v, "-panel"),
                                    tabIndex: a ? 0 : -1,
                                    onClick: () => b(t),
                                    className: (0, o.cn)("rh-focus group relative rounded-sm pt-4 text-left lg:rounded-xl lg:py-4 lg:pl-6 lg:pr-4 lg:transition-colors lg:duration-300", a ? "lg:bg-[rgb(var(--hg-fg-ch,255_252_245)/0.03)]" : "lg:hover:bg-[rgb(var(--hg-fg-ch,255_252_245)/0.02)]"),
                                    children: [(0, n.jsx)("span", {
                                        "aria-hidden": !0,
                                        className: "absolute inset-x-0 top-0 block h-[2px] overflow-clip rounded-full bg-[var(--rh-line)] lg:inset-x-auto lg:bottom-4 lg:left-0 lg:top-4 lg:h-auto lg:w-[2px]",
                                        children: (0, n.jsx)("span", {
                                            ref: e => {
                                                g.current[t] = e
                                            },
                                            className: "block h-full w-full origin-left bg-[var(--rh-ink)] [transform:scaleX(var(--p,0))] lg:origin-top lg:[transform:scaleY(var(--p,0))]",
                                            style: s && a ? {
                                                "--p": 1
                                            } : void 0
                                        })
                                    }), (0, n.jsxs)("span", {
                                        className: (0, o.cn)("rh-serif block whitespace-nowrap text-meta transition-colors duration-300 sm:text-body lg:whitespace-normal lg:text-section", a ? "text-[var(--rh-ink)]" : "text-[var(--rh-dim)] group-hover:text-[var(--rh-ink)]"),
                                        children: [(0, n.jsx)("span", {
                                            className: "lg:hidden",
                                            children: e.short
                                        }), (0, n.jsx)("span", {
                                            className: "hidden lg:inline",
                                            children: e.title
                                        })]
                                    }), (0, n.jsx)("span", {
                                        className: "mt-1.5 hidden max-w-[40ch] text-meta leading-[1.6] text-[var(--rh-dim)] lg:block",
                                        children: e.body
                                    })]
                                }, e.title)
                            })
                        }), (0, n.jsxs)("div", {
                            className: "mt-5 lg:mt-0",
                            children: [(0, n.jsx)("div", {
                                id: "".concat(v, "-panel"),
                                role: "tabpanel",
                                "aria-labelledby": "".concat(v, "-tab-").concat(d),
                                className: "relative aspect-[16/10] overflow-clip rounded-[16px] border border-[var(--rh-line)] bg-[rgb(var(--hg-fg-ch,255_252_245)/0.02)]",
                                children: t && (0, n.jsx)(w, {
                                    once: !0,
                                    onStart: () => {
                                        p.current = performance.now(), f.current = null
                                    },
                                    onPause: e => {
                                        e ? f.current = performance.now() : (null !== p.current && null !== f.current && (p.current += performance.now() - f.current), f.current = null)
                                    },
                                    onDone: () => {
                                        p.current = null, h(e => (e + 1) % u.length)
                                    }
                                }, "".concat(d, ":").concat(m))
                            }), (0, n.jsx)("div", {
                                className: "mt-4 grid lg:hidden",
                                children: u.map((e, t) => (0, n.jsx)("p", {
                                    "aria-hidden": t !== d,
                                    className: (0, o.cn)("text-meta leading-[1.6] text-[var(--rh-dim)] [grid-area:1/1]", t !== d && "invisible"),
                                    children: e.body
                                }, e.title))
                            })]
                        })]
                    })]
                })
            }
        },
        12391: (e, t, a) => {
            "use strict";
            a.d(t, {
                Tv: () => l,
                jy: () => i,
                lc: () => s
            });
            var n = a(12115);
            let r = null;

            function s(e) {
                r = e
            }
            let i = {
                line: "Couldn't open your resume in the editor.",
                retry: "Try again"
            };

            function l(e) {
                let [t, a] = (0, n.useState)(null);
                (0, n.useEffect)(() => {
                    let e = function() {
                        let e = r;
                        return r = null, e
                    }();
                    e && a(e)
                }, []);
                let s = null !== t && !!(null == e ? void 0 : e.some(e => e.id === t));
                return (0, n.useEffect)(() => {
                    if (!s) return;
                    let e = setTimeout(() => a(null), 8e3);
                    return () => clearTimeout(e)
                }, [s]), [t, a]
            }
        },
        13956: (e, t, a) => {
            "use strict";
            a.d(t, {
                Ez: () => o,
                dV: () => s,
                yF: () => i,
                z9: () => l
            });
            var n = a(12115),
                r = a(64830);

            function s(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2e3;
                if ("function" == typeof window.requestIdleCallback) {
                    let a = window.requestIdleCallback(e, {
                        timeout: t
                    });
                    return () => window.cancelIdleCallback(a)
                }
                let a = window.setTimeout(e, 200);
                return () => window.clearTimeout(a)
            }

            function i(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2.5,
                    [a, r] = (0, n.useState)(!1);
                return (0, n.useEffect)(() => {
                    let n = e.current;
                    if (a || !n) return;
                    let s = new IntersectionObserver(e => {
                        let [a] = e;
                        a && a.boundingClientRect.top < window.innerHeight * t && r(!0)
                    }, {
                        rootMargin: "0px 0px ".concat((t - 1) * 100, "% 0px")
                    });
                    return s.observe(n), () => s.disconnect()
                }, [a, e, t]), a
            }

            function l(e) {
                let [t, a] = (0, n.useState)({
                    W: 0,
                    H: 0
                });
                return (0, n.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let n = new ResizeObserver(() => a({
                        W: t.clientWidth,
                        H: t.clientHeight
                    }));
                    return n.observe(t), a({
                        W: t.clientWidth,
                        H: t.clientHeight
                    }), () => n.disconnect()
                }, [e]), t
            }

            function o(e, t) {
                let a = (0, n.useRef)(0),
                    s = (0, n.useRef)(t);
                return s.current = t, (0, n.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let n = 0,
                        i = 0,
                        l = () => {
                            let e = i > 0 ? (0, r.qE)((window.scrollY - n) / i) : 0;
                            a.current = e, s.current(e)
                        },
                        o = () => {
                            i = t.offsetHeight - window.innerHeight, n = t.getBoundingClientRect().top + window.scrollY, l()
                        };
                    o(), window.addEventListener("scroll", l, {
                        passive: !0
                    }), window.addEventListener("resize", o);
                    let c = new ResizeObserver(o);
                    return c.observe(t), c.observe(document.documentElement), () => {
                        window.removeEventListener("scroll", l), window.removeEventListener("resize", o), c.disconnect()
                    }
                }, [e]), a
            }
        },
        15659: () => {},
        16736: (e, t, a) => {
            "use strict";
            a.d(t, {
                L3: () => h,
                UG: () => c,
                gZ: () => u,
                lx: () => d
            });
            var n = a(95155),
                r = a(12115),
                s = a(68595),
                i = a(16036),
                l = a(64269),
                o = a(44301);

            function c(e) {
                let {
                    line: t,
                    oneLine: a = !1
                } = e, [r, s] = t;
                return s ? (0, n.jsxs)(n.Fragment, {
                    children: [r, a ? " " : (0, n.jsx)("br", {}), (0, n.jsx)("em", {
                        className: "italic text-[var(--hg-dim)] max-[1024px]:inline-block max-[1024px]:text-balance",
                        children: s
                    })]
                }) : (0, n.jsx)(n.Fragment, {
                    children: r
                })
            }

            function d(e) {
                let {
                    text: t
                } = e;
                return (0, n.jsx)(n.Fragment, {
                    children: t.split("*").map((e, t) => t % 2 ? (0, n.jsx)("em", {
                        className: "ml-[-0.05em] mr-[0.03em] italic [word-spacing:-0.06em]",
                        children: e
                    }, t) : (0, n.jsx)(r.Fragment, {
                        children: e
                    }, t))
                })
            }

            function u(e) {
                let {
                    href: t,
                    label: a,
                    tone: r,
                    newTab: l = !1
                } = e;
                return (0, n.jsxs)(i.v, {
                    href: t,
                    variant: "paper" === r ? "primary" : "glass",
                    className: "hg-home-cta",
                    ...l && {
                        target: "_blank",
                        rel: "noopener"
                    },
                    children: [a, (0, n.jsx)(s.A, {
                        "aria-hidden": !0,
                        className: "hg-home-cta-arrow"
                    })]
                })
            }

            function h(e) {
                let {
                    className: t
                } = e;
                return (0, n.jsxs)("div", {
                    className: (0, l.cn)("flex flex-wrap items-center justify-center gap-3 max-[640px]:w-full max-[640px]:max-w-[340px] max-[640px]:flex-col max-[640px]:items-stretch", t),
                    children: [(0, n.jsx)(u, {
                        href: o.J0.resume.href,
                        label: o.J0.resume.label,
                        tone: "paper"
                    }), (0, n.jsx)(u, {
                        href: o.J0.interview.href,
                        label: o.J0.interview.label,
                        tone: "glass"
                    })]
                })
            }
        },
        19376: (e, t, a) => {
            "use strict";
            a.d(t, {
                EA: () => p,
                W: () => x,
                kR: () => h,
                zF: () => m
            });
            var n = a(95155),
                r = a(67909),
                s = a(12115),
                i = a(79746),
                l = a(44301),
                o = a(13956),
                c = a(96427);
            let d = () => Promise.all([a.e(82931), a.e(52576), a.e(61076), a.e(14535), a.e(76148), a.e(469), a.e(68270)]).then(a.bind(a, 96435)),
                u = (0, r.default)(d, {
                    ssr: !1
                }),
                h = () => void d();

            function m(e) {
                let t = (0, s.useRef)(null),
                    [a, n] = (0, s.useState)([]),
                    [r, i] = (0, s.useState)(0),
                    l = (0, s.useRef)(0),
                    d = (0, s.useRef)(new Map),
                    u = (0, s.useRef)(new Map),
                    h = (0, s.useRef)(-1),
                    m = (0, s.useRef)(() => {}),
                    x = (0, s.useRef)(() => {}),
                    p = (0, s.useRef)(!1),
                    f = (0, s.useRef)([]),
                    g = (0, s.useRef)({
                        el: null,
                        observer: null
                    }),
                    v = (0, s.useRef)(() => {});
                (0, s.useEffect)(() => {
                    if (!e) return;
                    n([]), p.current = !1, h.current = -1, d.current.clear(), u.current.clear();
                    let a = 0,
                        r = new ResizeObserver(() => {
                            var e, a;
                            return l.current = null != (a = null == (e = t.current) ? void 0 : e.offsetHeight) ? a : 0
                        }),
                        s = e => {
                            let l = t.current;
                            if (l) {
                                if (!(0, c.WG)(l).length && e > 0) {
                                    a = window.setTimeout(() => s(e - 1), 250);
                                    return
                                }
                                a = window.setTimeout(() => {
                                    r.observe(l), i((0, c.WG)(l).length), n(c.dI.filter(e => !e.tab || (0, c.lq)(l, e.tab)))
                                }, 700)
                            }
                        };
                    return s(40), () => {
                        window.clearTimeout(a), r.disconnect()
                    }
                }, [e]);
                let b = (0, s.useCallback)(e => {
                    let n = t.current,
                        r = a[e],
                        s = n && r ? (0, c.XG)(n, r) : null;
                    if (!n || !r || !s || !(0, c.i_)(r, s)) return null;
                    if (d.current.set(e, (0, c.L7)(n, s, r.crop)), r.trail) {
                        let t = [];
                        for (let e = s.nextElementSibling; e && t.length < r.trail; e = e.nextElementSibling) t.push((0, c.L7)(n, e));
                        u.current.set(e, t)
                    }
                    return s
                }, [a]);
                (0, s.useEffect)(() => {
                    let e = t.current;
                    if (!e || !a.length) return;
                    let n = 0,
                        r = () => {},
                        i = t => {
                            r = (0, o.dV)(() => {
                                var n;
                                if (-1 !== h.current) return;
                                let r = a[t],
                                    i = (0, c.lq)(e, null != (n = (null != r ? r : a[0]).tab) ? n : "");
                                i && (0, s.startTransition)(() => i.click()), r ? l(t, "", 40) : (p.current = !0, x.current())
                            }, 1e3)
                        },
                        l = (t, r, s) => {
                            if (-1 !== h.current) return;
                            let o = a[t],
                                d = (0, c.XG)(e, o),
                                u = o.card ? null == d ? void 0 : d.querySelector("[aria-expanded]") : null;
                            (null == u ? void 0 : u.getAttribute("aria-expanded")) === "false" && u.click();
                            let m = d && (0, c.i_)(o, d) ? JSON.stringify((0, c.L7)(e, d, o.crop)) : "";
                            m && m === r || !s ? (b(t), x.current(), i(t + 1)) : n = window.setTimeout(() => l(t, m, s - 1), 150)
                        };
                    return i(0), () => {
                        r(), window.clearTimeout(n)
                    }
                }, [a, b]);
                let w = (0, s.useCallback)(() => {
                    let e = b(h.current);
                    if (!e) return;
                    let t = g.current;
                    t.el !== e && (null != t.observer || (t.observer = new ResizeObserver(() => requestAnimationFrame(() => v.current()))), t.el && t.observer.unobserve(t.el), t.observer.observe(e), t.el = e);
                    m.current()
                }, [b]);
                v.current = w;
                let y = (0, s.useCallback)(() => {
                        f.current.forEach(window.clearTimeout), requestAnimationFrame(() => requestAnimationFrame(w)), f.current = [window.setTimeout(w, 380), window.setTimeout(w, 900)];
                        let e = t => {
                            !d.current.has(h.current) && t && (w(), f.current.push(window.setTimeout(() => e(t - 1), 600)))
                        };
                        f.current.push(window.setTimeout(() => e(12), 1500))
                    }, [w]),
                    j = (0, s.useCallback)(e => {
                        var n, r;
                        let s = t.current,
                            i = a[e];
                        if (s && i && e !== h.current && (h.current = e, null == (n = (0, c.lq)(s, null != (r = i.tab) ? r : "")) || n.click(), y(), i.card)) {
                            let e = t => {
                                var a;
                                let n = null == (a = (0, c.XG)(s, i)) ? void 0 : a.querySelector("[aria-expanded]");
                                if (!n) {
                                    t && f.current.push(window.setTimeout(() => e(t - 1), 250));
                                    return
                                }
                                "true" !== n.getAttribute("aria-expanded") && (n.click(), y())
                            };
                            f.current.push(window.setTimeout(() => e(12), 300))
                        }
                    }, [a, y]);
                return (0, s.useEffect)(() => () => {
                    var e;
                    f.current.forEach(window.clearTimeout), null == (e = g.current.observer) || e.disconnect()
                }, []), (0, s.useMemo)(() => ({
                    ref: t,
                    height: l,
                    mounted: e,
                    parts: a,
                    tabs: r,
                    boxes: d,
                    trails: u,
                    focus: h,
                    setFocus: j,
                    onMeasure: m,
                    onSurvey: x,
                    surveyed: p
                }), [e, a, r, j])
            }

            function x(e) {
                let {
                    pageRef: t,
                    style: a
                } = e;
                return (0, n.jsx)("div", {
                    ref: t,
                    inert: !0,
                    "aria-hidden": !0,
                    className: "hg-home-report-sheet pointer-events-none absolute left-0 top-0 origin-top-left",
                    style: {
                        width: c.AC,
                        ...a
                    },
                    children: (0, n.jsx)(i.u.Provider, {
                        value: !0,
                        children: (0, n.jsx)(u, {
                            interviewType: l.et
                        })
                    })
                })
            }

            function p(e) {
                let {
                    sheet: t,
                    width: a = c.AC
                } = e;
                return t.mounted ? (0, n.jsx)(x, {
                    pageRef: t.ref,
                    style: {
                        width: a
                    }
                }) : (0, n.jsx)("div", {
                    ref: t.ref,
                    className: "absolute left-0 top-0",
                    style: {
                        width: a
                    }
                })
            }
        },
        22102: (e, t, a) => {
            "use strict";
            a.d(t, {
                G6: () => v.a,
                Id: () => y,
                U3: () => N,
                aJ: () => j,
                cQ: () => w.a,
                fw: () => r.a,
                hr: () => f.a
            });
            var n = a(91256),
                r = a.n(n),
                s = a(84016),
                i = a.n(s),
                l = a(62209),
                o = a.n(l),
                c = a(36697),
                d = a.n(c),
                u = a(74242),
                h = a.n(u),
                m = a(38091),
                x = a.n(m),
                p = a(3983),
                f = a.n(p),
                g = a(50788),
                v = a.n(g),
                b = a(32922),
                w = a.n(b);
            let y = [r().variable, i().variable, o().variable, d().variable, h().variable, x().variable, f().variable, v().variable, w().variable].join(" "),
                j = [{
                    id: "lato",
                    label: "Lato",
                    category: "sans",
                    stack: "var(--font-lato), 'Helvetica Neue', Arial, sans-serif"
                }, {
                    id: "inter",
                    label: "Inter",
                    category: "sans",
                    stack: "var(--font-inter), system-ui, sans-serif"
                }, {
                    id: "source-sans",
                    label: "Source Sans",
                    category: "sans",
                    stack: "var(--font-source-sans), system-ui, sans-serif"
                }, {
                    id: "merriweather",
                    label: "Merriweather",
                    category: "serif",
                    stack: "var(--font-merriweather), Georgia, serif"
                }, {
                    id: "lora",
                    label: "Lora",
                    category: "serif",
                    stack: "var(--font-lora), Georgia, serif"
                }, {
                    id: "roboto-slab",
                    label: "Roboto Slab",
                    category: "serif",
                    stack: "var(--font-roboto-slab), Georgia, serif"
                }, {
                    id: "georgia",
                    label: "Georgia",
                    category: "serif",
                    stack: "Georgia, 'Times New Roman', serif"
                }, {
                    id: "carlito",
                    label: "Calibri (Carlito)",
                    category: "sans",
                    stack: "var(--font-carlito), Calibri, 'Helvetica Neue', Arial, sans-serif"
                }, {
                    id: "caladea",
                    label: "Cambria (Caladea)",
                    category: "serif",
                    stack: "var(--font-caladea), Cambria, Georgia, serif"
                }, {
                    id: "tinos",
                    label: "Times (Tinos)",
                    category: "serif",
                    stack: "var(--font-tinos), 'Times New Roman', Times, serif"
                }];

            function N(e) {
                var t, a;
                return null != (a = null == (t = j.find(t => t.id === e)) ? void 0 : t.stack) ? a : j[0].stack
            }
        },
        25348: (e, t, a) => {
            "use strict";
            a.d(t, {
                b0: () => o,
                dw: () => l,
                vE: () => c
            });
            var n = a(95155),
                r = a(15239),
                s = a(87008),
                i = a(64269);

            function l(e) {
                let {
                    t,
                    focusable: a
                } = e, s = t.name.split(" "), i = s.pop(), l = s.length ? "".concat(s.join(" "), " ") : "";
                return (0, n.jsxs)("div", {
                    className: "flex min-w-0 items-center gap-3",
                    children: [(0, n.jsx)(r.default, {
                        src: t.photo,
                        alt: "",
                        width: 44,
                        height: 44,
                        loading: "eager",
                        unoptimized: !0,
                        draggable: !1,
                        className: "size-11 shrink-0 rounded-full object-cover ring-1 ring-white/10"
                    }), (0, n.jsxs)("span", {
                        className: "flex min-w-0 flex-col",
                        children: [(0, n.jsxs)("span", {
                            className: "text-[15px] font-medium text-[var(--hg-ink)]",
                            children: [l, (0, n.jsxs)("span", {
                                className: "whitespace-nowrap",
                                children: [i, (0, n.jsx)(o, {
                                    t: t,
                                    focusable: a,
                                    className: "ml-2"
                                })]
                            })]
                        }), (0, n.jsxs)("span", {
                            className: "text-[13.5px] text-[var(--hg-dim)]",
                            children: [t.role, " at ", t.company]
                        })]
                    })]
                })
            }

            function o(e) {
                let {
                    t,
                    focusable: a,
                    className: r
                } = e;
                return (0, n.jsx)("a", {
                    href: t.linkedin,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    tabIndex: a ? 0 : -1,
                    "aria-label": "".concat(t.name, " on LinkedIn"),
                    onPointerDown: e => e.stopPropagation(),
                    onPointerUp: e => e.stopPropagation(),
                    className: (0, i.cn)(s.S, "inline-block rounded-[3px] align-[-2px] text-[#5aa9f5] transition-opacity hover:opacity-80 [:root[data-theme=light]_&]:text-[#0a66c2]", r),
                    children: (0, n.jsx)("svg", {
                        viewBox: "0 0 24 24",
                        "aria-hidden": !0,
                        className: "block size-4 fill-current",
                        children: (0, n.jsx)("path", {
                            d: d
                        })
                    })
                })
            }

            function c(e) {
                let {
                    t,
                    className: a
                } = e;
                return (0, n.jsx)(r.default, {
                    src: t.logo,
                    alt: t.company,
                    width: 52,
                    height: 52,
                    loading: "eager",
                    unoptimized: !0,
                    draggable: !1,
                    className: (0, i.cn)("shrink-0 object-cover ring-1 ring-white/10", a)
                })
            }
            let d = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        },
        28688: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 24437)), Promise.resolve().then(a.bind(a, 36552)), Promise.resolve().then(a.bind(a, 74558)), Promise.resolve().then(a.bind(a, 80282))
        },
        29934: (e, t, a) => {
            "use strict";
            a.d(t, {
                HK: () => x,
                KK: () => h,
                T: () => l,
                ar: () => m,
                eV: () => o,
                kU: () => c,
                pJ: () => d,
                uN: () => u
            });
            var n = a(12115),
                r = a(90806),
                s = a(64830),
                i = a(61493);
            let l = {
                    heroOut: [.12, .55],
                    gather: [.04, 1],
                    meetIn: [.72, 1.02],
                    meetOut: [1.15, 1.4],
                    toRight: [1.15, 1.8],
                    resumeLine: [1.4, 1.75],
                    reelIn: [1.75, 2.3],
                    turn1: [2.55, 3],
                    wrap: [2.5, 3.15],
                    deck: [3, 4.3],
                    deal: [3.05, 3.6],
                    reveal: [3.62, 4.02],
                    turn2: [4.15, 4.5],
                    report: [4.6, 10.47],
                    lineOut: [5.35, 5.6],
                    fade: [10.47, 10.82],
                    end: 10.82
                },
                o = "(min-width: 1024px)",
                c = "(max-width: 1023.98px)",
                d = {
                    compact: 1.3,
                    wide: 1.6
                };

            function u(e, t) {
                let a = Math.max(48, .05 * e),
                    n = Math.min(150, .1 * e),
                    r = (0, s.qE)(.12 * t, 96, 128),
                    l = (0, s.qE)(.04 * e, 36, 64);
                return {
                    W: e,
                    H: t,
                    right: (0, i.Us)(n, e, t, 1),
                    left: (0, i.Us)(n, e, t, -1),
                    arc: n,
                    out: 1.6 * n,
                    boxR: {
                        x: a,
                        w: e - n - 100 - a
                    },
                    boxL: {
                        x: n + 100,
                        w: e - a - n - 100
                    },
                    top: r,
                    font: l,
                    contentTop: r + 2.12 * l + (0, s.qE)(.04 * t, 24, 44),
                    bottom: t - (0, s.qE)(.06 * t, 32, 64),
                    M: a
                }
            }
            let h = (0, n.createContext)(null);

            function m() {
                let e = (0, n.useContext)(h);
                if (!e) throw Error("useStage outside the story’s stage");
                return e
            }

            function x(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0,
                    {
                        p: a
                    } = m(),
                    s = (0, n.useRef)(!1),
                    i = (0, n.useCallback)(a => {
                        let n = a < t;
                        n && s.current || (s.current = n, e(a))
                    }, [e, t]);
                (0, r.L)(a, "change", i), (0, n.useEffect)(() => i(a.get()), [i, a])
            }
        },
        44301: (e, t, a) => {
            "use strict";
            a.d(t, {
                J0: () => c,
                X_: () => l,
                du: () => o,
                et: () => s,
                q9: () => r,
                uw: () => i
            });
            var n = a(135);
            let r = {
                    hero: {
                        label: "Hero",
                        hint: "One line, on one line on a desktop. Words between asterisks are italic.",
                        options: [
                            ["The *fastlane* to getting hired."],
                            ["The *fastlane* to your next offer."],
                            ["The *fast lane* to getting hired."],
                            ["Your offer starts here."]
                        ]
                    },
                    heroLede: {
                        label: "Under the hero",
                        hint: "One plain line under the headline naming the products; one line on a desktop.",
                        options: [
                            ["AI‑powered resume editing and voice mock interviews"]
                        ]
                    },
                    resumeLine: {
                        followsSara: !0,
                        label: "Resume chapter",
                        hint: "Follows “Sara”, over the resume reel.",
                        options: [
                            ["helps you build the resume", "recruiters stop scrolling for."],
                            ["helps you build a resume", "that gets you shortlisted."],
                            ["builds your resume with you,", "until no recruiter can skip it."]
                        ]
                    },
                    interviewLine: {
                        followsSara: !0,
                        label: "Interview chapter",
                        hint: "Follows “Sara”, over the deck of rounds.",
                        options: [
                            ["then asks you the questions", "they’re going to ask."],
                            ["then interviews you,", "until it feels natural."],
                            ["then interviews you,", "until it feels natural to you."],
                            ["then interviews you out loud,", "until the real one feels like a rerun."]
                        ]
                    },
                    deckPrompt: {
                        label: "Under the deck",
                        hint: "One short line, centred under the hand, inviting the click.",
                        options: [
                            ["Draw your next round."],
                            ["Turn a card over."],
                            ["Pick a card. Meet the round."],
                            ["Six rounds. Pick one."]
                        ]
                    },
                    reportLine: {
                        followsSara: !0,
                        label: "Report chapter",
                        hint: "Follows “Sara”, over the report.",
                        options: [
                            ["then scores you,", "on everything you said."],
                            ["then scores every answer,", "and shows you what to fix."],
                            ["then writes your report,", "minutes after you hang up."]
                        ]
                    },
                    reportNote: {
                        label: "Over the report walk",
                        hint: "Comes in as the report chapter’s line goes, centred at the top, and stays through the walk.",
                        options: [
                            ["This is the report you get", "after your interview."],
                            ["Your report", "will look like this."],
                            ["Every interview ends", "with a report like this."],
                            ["After your interview,", "you get this report."]
                        ]
                    },
                    voices: {
                        label: "Testimonials",
                        hint: "Over the lanyards; the first of the three titles that turn into each other.",
                        options: [
                            ["Said by the people", "who got the badge."],
                            ["From candidates,", "after the interview."],
                            ["They practised here.", "Then they got hired."]
                        ]
                    },
                    numbers: {
                        label: "Numbers",
                        hint: "Under Sara’s dome, over the counts.",
                        options: [
                            ["Practice that compounds", "into confidence."],
                            ["Practice that adds up."],
                            ["Thousands of rounds", "and counting."]
                        ]
                    },
                    close: {
                        label: "Close",
                        hint: "The last title, over both ways in.",
                        options: [
                            ["Your next interview", "is closer than you think."],
                            ["Tonight, practise.", "Tomorrow, get hired."],
                            ["The offer is", "one rehearsal away."]
                        ]
                    }
                },
                s = "maang",
                i = [{
                    name: "MAANG",
                    type: "maang",
                    length: "45 min",
                    href: "/interviews/maang",
                    covers: "A big-tech screen: your resume, then a live coding problem.",
                    screen: "Code editor",
                    does: ["Opens on a project from your resume and the calls you made on it.", "Sets a problem you solve in the editor while you talk it through.", "Follows up on your complexity, your edge cases and your trade-offs."],
                    ask: "Your checkout p95 went from 1.8 s to 420 ms. Where was the time going?",
                    before: "Sara reads your default resume first."
                }, {
                    name: "DSA",
                    type: "dsa",
                    length: "20–45 min",
                    href: "/interviews/dsa",
                    covers: "Data structures and algorithms, coded live.",
                    screen: "Code editor",
                    does: ["Asks how you would approach the problem before you write a line.", "Watches you code it in the editor and asks about each choice.", "Gives a hint when you stall, without handing you the answer."],
                    ask: "Container With Most Water: why is it safe to move the shorter line inward?",
                    before: "Pick easy, medium or hard: 20, 30 or 45 minutes."
                }, {
                    name: "Resume",
                    type: "resume",
                    length: "20 min",
                    href: "/interviews/resume",
                    covers: "Every question comes from your own resume.",
                    screen: "Voice only",
                    does: ["Picks the projects on your resume worth asking about.", "Asks why you made each call, and what you would change now.", "Pushes back when an answer doesn’t hold up."],
                    ask: "You moved ledger jobs onto a queue. How do you stop a job posting twice?",
                    before: "Sara reads your default resume first."
                }, {
                    name: "CS Fundamentals",
                    type: "fundamentals",
                    length: "".concat(n.pP.interviewMin, "–").concat(n.pP.interviewMax, " min"),
                    href: "/interviews/fundamentals",
                    covers: "Networks, operating systems, databases and OOP.",
                    screen: "Voice only",
                    does: ["Covers the subjects you pick, for the minutes you give each.", "Starts from the basics and goes deeper as you answer.", "Asks you to explain, not recite: why, and what happens if."],
                    ask: "Two refunds hit the same balance at once. What keeps one from wiping out the other?",
                    before: "Pick your subjects and the minutes for each."
                }, {
                    name: "Guesstimate",
                    type: "guesstimate",
                    length: "15–30 min",
                    href: "/interviews/guesstimate",
                    covers: "Size a market out loud, assumption by assumption.",
                    screen: "Scratchpad",
                    does: ["Gives you a number to estimate and listens to how you frame it.", "Questions each assumption as you make it.", "Asks you to sanity-check the answer before you settle on it."],
                    ask: "How many public EV chargers will Pune need by 2030?",
                    before: "Pick easy, medium or hard: 15, 20 or 30 minutes."
                }, {
                    name: "Puzzles",
                    type: "puzzles",
                    length: "20 min",
                    href: "/interviews/puzzles",
                    covers: "Classic logic puzzles, reasoned out loud.",
                    screen: "Puzzle on screen",
                    does: ["Sets a puzzle and lets you think out loud.", "Nudges you when you stall, without giving it away.", "Asks how you know your answer is the best one."],
                    ask: "Eight balls, one heavier. Can you find it in two weighings?",
                    before: "Nothing to set up: Sara picks the puzzle."
                }],
                l = {
                    scores: ["Scored on", "every skill."],
                    tabs: ["tabs.", "One debrief."],
                    receipts: ["Scores come", "with receipts."],
                    code: ["Your code,", "reviewed line by line."],
                    transcript: ["Replay", "any moment."]
                },
                o = [{
                    value: "7,000+",
                    label: "mock interviews"
                }, {
                    value: "4.2 / 5",
                    label: "from 1,450+ candidate ratings"
                }, {
                    value: "3,000+",
                    label: "resumes built on Hiregram"
                }, {
                    value: "89+",
                    label: "countries and counting"
                }],
                c = {
                    resume: {
                        label: "Build your resume",
                        href: "/resume"
                    },
                    interview: {
                        label: "Start a free mock interview",
                        href: "/interviews"
                    }
                }
        },
        46454: () => {},
        48453: (e, t, a) => {
            "use strict";
            a.d(t, {
                $i: () => i,
                Ev: () => s,
                Y3: () => o,
                Zz: () => n,
                gL: () => r,
                ss: () => l
            });
            let n = 2,
                r = 1.75,
                s = 3.5,
                i = 35,
                l = .08,
                o = 1.1
        },
        49074: (e, t, a) => {
            "use strict";
            a.d(t, {
                FX: () => I,
                GP: () => S,
                Le: () => g,
                R2: () => z,
                Re: () => j,
                UU: () => M,
                YZ: () => A,
                Yr: () => b,
                _Q: () => R,
                gb: () => P,
                hn: () => v,
                nK: () => w,
                nQ: () => T,
                nn: () => N,
                uO: () => Y
            });
            var n = a(95155),
                r = a(61306),
                s = a(41407),
                i = a(26497),
                l = a(36262),
                o = a(12115),
                c = a(64269),
                d = a(87008),
                u = a(48314),
                h = a(18514),
                m = a(7504),
                x = a(12391),
                p = a(16036),
                f = a(84528);
            let g = [.16, 1, .3, 1],
                v = "cubic-bezier(0.16, 1, 0.3, 1)",
                b = [.45, 0, .55, 1];

            function w() {
                let [e, t] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    let e = setTimeout(() => t(!0), 8e3);
                    return () => clearTimeout(e)
                }, []), e
            }
            let y = {
                now: "Opening your resume",
                still: "Still opening your resume"
            };

            function j(e) {
                let {
                    className: t,
                    orb: a,
                    on: s = "dark"
                } = e, i = w(), [l, d] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    let e = setTimeout(() => d(!0), 250);
                    return () => clearTimeout(e)
                }, []);
                let u = i ? y.still : y.now;
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)("span", {
                        className: "sr-only",
                        role: "status",
                        children: l ? u : ""
                    }), (0, n.jsxs)(r.PY1.span, {
                        "aria-hidden": !0,
                        className: (0, c.cn)("inline-flex items-center gap-[0.4em] font-serif font-normal", t),
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1,
                            transition: {
                                duration: .35,
                                delay: .25,
                                ease: g
                            }
                        },
                        exit: {
                            opacity: 0,
                            transition: {
                                duration: .2,
                                ease: g
                            }
                        },
                        children: [(0, n.jsx)(f.M, {
                            state: "breathing",
                            speed: .5,
                            size: a,
                            on: s,
                            className: "shrink-0 -translate-y-[0.1em]"
                        }), (0, n.jsx)(N, {
                            words: u
                        })]
                    })]
                })
            }

            function N(e) {
                let {
                    words: t
                } = e, a = (0, s.I)();
                return (0, n.jsx)("span", {
                    className: "relative inline-grid overflow-clip",
                    children: (0, n.jsx)(i.N, {
                        initial: !1,
                        children: (0, n.jsxs)(r.PY1.span, {
                            className: "col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap",
                            initial: {
                                opacity: 0,
                                y: a ? 0 : "60%"
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: a ? 0 : "-60%"
                            },
                            transition: {
                                duration: .45 * !a,
                                ease: g
                            },
                            children: [t, (0, n.jsx)(k, {})]
                        }, t)
                    })
                })
            }

            function k() {
                return (0, n.jsxs)("span", {
                    "aria-hidden": !0,
                    className: "rh-dots",
                    children: [(0, n.jsx)("i", {}), (0, n.jsx)("i", {}), (0, n.jsx)("i", {})]
                })
            }

            function S() {
                return (0, n.jsxs)("span", {
                    className: "flex min-w-0 items-center gap-1.5",
                    children: [(0, n.jsx)(u.A, {
                        "aria-hidden": !0,
                        className: "h-3.5 w-3.5 shrink-0"
                    }), (0, n.jsx)("span", {
                        className: "min-w-0 truncate text-[var(--rh-ink)]",
                        children: x.jy.line
                    })]
                })
            }

            function M(e) {
                let {
                    said: t,
                    className: a
                } = e;
                return (0, n.jsxs)("p", {
                    role: "alert",
                    className: (0, c.cn)("max-w-[46ch] text-meta leading-[1.6] text-[var(--rh-dim)]", a),
                    children: [(0, n.jsx)("span", {
                        className: "text-[var(--rh-danger)]",
                        children: t.line
                    }), " ", t.why]
                })
            }
            let E = (0, l.A)(g[0], g[1], g[2], g[3]);

            function C(e, t, a) {
                let n = Math.min(1, Math.max(0, (e / 1e3 - t) / a));
                return {
                    at: E(n),
                    delay: Math.max(0, t - e / 1e3),
                    duration: a * (1 - n)
                }
            }

            function R(e) {
                let {
                    delay: t = 0,
                    distance: a = 14,
                    played: i = 0,
                    className: l,
                    children: o,
                    ...c
                } = e, d = (0, s.I)(), u = C(i, t, .62);
                return (0, n.jsx)(r.PY1.div, {
                    className: l,
                    initial: !d && !(u.at >= 1) && {
                        opacity: u.at,
                        y: a * (1 - u.at)
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: u.duration,
                        delay: d ? 0 : u.delay,
                        ease: g
                    },
                    ...c,
                    children: o
                })
            }

            function T(e) {
                let {
                    delay: t = 0,
                    played: a = 0,
                    className: i,
                    children: l
                } = e, o = (0, s.I)(), d = C(a, t, .85);
                return (0, n.jsx)("span", {
                    className: (0, c.cn)("block overflow-clip pb-[0.12em]", i),
                    children: (0, n.jsx)(r.PY1.span, {
                        className: "block",
                        initial: !o && !(d.at >= 1) && {
                            y: "".concat(108 * (1 - d.at), "%")
                        },
                        animate: {
                            y: 0
                        },
                        transition: {
                            duration: d.duration,
                            delay: o ? 0 : d.delay,
                            ease: g
                        },
                        children: l
                    })
                })
            }

            function P() {
                return (0, c.cn)("hg-tip grid h-8 w-8 shrink-0 select-none place-items-center rounded-full text-[var(--rh-faint)] transition-colors duration-150 hover:text-[var(--rh-ink)] disabled:pointer-events-none disabled:opacity-50", d.S)
            }

            function z() {
                return (0, n.jsx)(h.A, {
                    className: "h-4 w-4 -translate-y-0.5 -rotate-[15deg]",
                    "aria-hidden": !0
                })
            }

            function A(e) {
                let {
                    className: t,
                    children: a
                } = e;
                return (0, n.jsx)("p", {
                    className: (0, c.cn)("rh-fact text-eyebrow text-[var(--rh-faint)]", t),
                    children: a
                })
            }

            function Y(e) {
                let {
                    after: t,
                    doing: a = "working",
                    children: s = "Opening your resume"
                } = e;
                return (0, n.jsxs)(r.PY1.div, {
                    className: "flex items-center gap-2.5 rounded-full bg-[rgb(var(--hg-surface-ch,12_12_14)/0.82)] py-2 pl-3 pr-4 text-white shadow-[0_12px_32px_-12px_rgb(var(--hg-shade-ch,0_0_0)/calc(0.8*var(--hg-shade-k,1)))] ring-1 ring-white/10 backdrop-blur-md",
                    initial: {
                        opacity: 0,
                        y: 6,
                        scale: .96
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                            duration: .35,
                            delay: t,
                            ease: g
                        }
                    },
                    exit: {
                        opacity: 0,
                        transition: {
                            duration: .2,
                            ease: g
                        }
                    },
                    children: [(0, n.jsx)(f.M, {
                        state: a,
                        size: 18,
                        speed: 4
                    }), (0, n.jsx)("span", {
                        className: "text-meta font-medium text-white/90",
                        children: s
                    })]
                })
            }

            function I(e) {
                let {
                    label: t = "Upload a resume",
                    onUpload: a,
                    onStartBlank: r,
                    starting: s,
                    failed: i = null,
                    className: l
                } = e;
                return (0, n.jsxs)("div", {
                    className: (0, c.cn)("flex flex-wrap items-center gap-x-6 gap-y-3 text-meta", l),
                    children: [(0, n.jsxs)(p.$, {
                        variant: "glass",
                        onClick: a,
                        disabled: s,
                        children: [(0, n.jsx)(m.A, {
                            className: "h-[18px] w-[18px]",
                            "aria-hidden": !0
                        }), t]
                    }), (0, n.jsx)(p.$, {
                        variant: "tertiary",
                        onClick: r,
                        disabled: s,
                        children: s ? "Starting…" : "Start blank"
                    }), i && (0, n.jsx)(M, {
                        said: i,
                        className: "basis-full"
                    })]
                })
            }
        },
        52085: (e, t, a) => {
            "use strict";
            a.d(t, {
                DP: () => d,
                a$: () => l,
                b: () => u,
                nV: () => h
            });
            var n = a(95155),
                r = a(12115),
                s = a(44301);
            let i = Object.fromEntries(Object.keys(s.q9).map(e => [e, 0])),
                l = {
                    words: i,
                    custom: {},
                    numbers: s.du.map(e => e.value),
                    antialias: !1,
                    dimBlur: !1
                },
                o = "hg-home-lab-v6",
                c = (0, r.createContext)({
                    settings: l,
                    set: () => {},
                    reset: () => {},
                    enabled: !1
                });

            function d(e) {
                let {
                    enabled: t,
                    children: a
                } = e, [s, d] = (0, r.useState)(l);
                (0, r.useEffect)(() => {
                    var e;
                    if (!t) return;
                    let a = null != (e = function() {
                            try {
                                let e = window.localStorage.getItem(o);
                                if (!e) return null;
                                let t = JSON.parse(e);
                                return { ...l,
                                    ...t,
                                    words: { ...i,
                                        ...t.words
                                    },
                                    antialias: !0 === t.antialias,
                                    dimBlur: !0 === t.dimBlur
                                }
                            } catch (e) {
                                return null
                            }
                        }()) ? e : l,
                        n = new URLSearchParams(window.location.search),
                        r = e => n.has(e) ? {
                            ["aa" === e ? "antialias" : "dimBlur"]: "1" === n.get(e)
                        } : {};
                    d({ ...a,
                        ...r("aa"),
                        ...r("blur")
                    })
                }, [t]);
                let u = (0, r.useCallback)((e, t) => {
                        d(a => {
                            let n = { ...a,
                                [e]: t
                            };
                            try {
                                window.localStorage.setItem(o, JSON.stringify(n))
                            } catch (e) {}
                            return n
                        })
                    }, []),
                    h = (0, r.useCallback)(() => {
                        d(l);
                        try {
                            window.localStorage.removeItem(o)
                        } catch (e) {}
                    }, []),
                    m = (0, r.useMemo)(() => ({
                        settings: t ? s : l,
                        set: u,
                        reset: h,
                        enabled: t
                    }), [s, u, h, t]);
                return (0, n.jsx)(c.Provider, {
                    value: m,
                    children: a
                })
            }
            let u = () => (0, r.useContext)(c);

            function h(e) {
                var t, a;
                let {
                    settings: n
                } = u(), r = null == (t = n.custom[e]) ? void 0 : t.trim();
                if (r) {
                    let [e, t] = r.split("|").map(e => e.trim());
                    return t ? [e, t] : [e]
                }
                let i = s.q9[e].options;
                return null != (a = i[n.words[e]]) ? a : i[0]
            }
        },
        61493: (e, t, a) => {
            "use strict";
            a.d(t, {
                PF: () => g,
                RI: () => v,
                Us: () => p,
                X2: () => f,
                cW: () => m,
                vT: () => h,
                yW: () => u
            });
            var n = a(95155),
                r = a(67909),
                s = a(12115),
                i = a(53350),
                l = a(79450),
                o = a(48453),
                c = a(52085),
                d = a(64830);
            let u = (0, r.default)(() => Promise.all([a.e(61831), a.e(89367), a.e(94510)]).then(a.bind(a, 94510)).then(e => e.SaraScene), {
                loadableGenerated: {
                    webpack: () => [94510]
                },
                ssr: !1
            });

            function h(e, t, a) {
                let {
                    cx: n,
                    cy: r,
                    r: s
                } = e, i = Math.min(t, a), l = o.Zz * i / (2 * o.Ev * s), c = i / 2 / (o.Ev * l);
                return {
                    zoom: l,
                    panX: -(n - t / 2) / c,
                    panY: (r - a / 2) / c
                }
            }
            let m = (e, t) => o.Zz * t / (2 * o.Ev * e);

            function x(e, t, a) {
                let {
                    panX: n,
                    panY: r,
                    zoom: s
                } = e, i = Math.min(t, a), l = i / 2 / (o.Ev * s);
                return {
                    cx: t / 2 - n * l,
                    cy: a / 2 + r * l,
                    r: m(s, i)
                }
            }

            function p(e, t, a, n) {
                let r = Math.tan(o.$i * Math.PI / 360),
                    s = a / 2 / r,
                    i = t / 2 / s,
                    l = Math.hypot(1, i, a / 2 / s),
                    c = Math.hypot(1, i),
                    u = Math.atan(i),
                    h = Math.atan((t / 2 - e) / s),
                    m = (0, d.qE)(Math.atan((c * Math.cos(h - u) - l) / (c * Math.sin(h - u))), .05, 1.4),
                    p = o.Zz * o.Y3 / Math.sin(m),
                    f = h + m;
                return x({
                    panX: -n * p * Math.sin(f),
                    panY: 0,
                    zoom: p * Math.cos(f) / (o.Zz * o.gL / Math.min(r, r * t / a))
                }, t, a)
            }

            function f(e, t, a, n, r, s) {
                if (a <= 0) return e;
                if (a >= 1) return t;
                let i = Math.tan(o.$i * Math.PI / 360),
                    l = r / 2 / i,
                    c = o.Zz * o.gL / Math.min(i, i * n / r),
                    u = o.Zz * o.Y3,
                    m = e => {
                        let {
                            panX: t,
                            zoom: a
                        } = h(e, n, r), i = c * a, o = Math.asin(Math.min(1, u / Math.hypot(t, i))), d = s * Math.atan2(-t, i);
                        return {
                            near: d - o,
                            h: l * Math.tan(o) / Math.cos(d)
                        }
                    },
                    p = m(e),
                    f = m(t),
                    g = (0, d.Cc)(p.near, f.near, a),
                    v = p.h * (f.h / p.h) ** a ** 4,
                    b = 1e-4,
                    w = Math.PI / 2 - g - 1e-4;
                for (let e = 0; e < 40; e++) {
                    let e = (b + w) / 2;
                    v * Math.cos(g + e) > l * Math.tan(e) ? b = e : w = e
                }
                let y = (b + w) / 2,
                    j = u / Math.sin(y),
                    N = g + y;
                return { ...x({
                        panX: -s * j * Math.sin(N),
                        panY: 0,
                        zoom: j * Math.cos(N) / c
                    }, n, r),
                    cy: (0, d.Cc)(e.cy, t.cy, a)
                }
            }

            function g() {
                let e = (0, i.d)(0),
                    t = (0, i.d)(0),
                    a = (0, i.d)(1.46),
                    n = (0, i.d)(0),
                    r = (0, s.useCallback)((r, s, i) => {
                        var l;
                        if (!s || !i || r.r <= 0) return;
                        let o = h(r, s, i);
                        a.set(o.zoom), e.set(o.panX), t.set(o.panY), n.set((0, d.qE)(null != (l = r.glow) ? l : 1))
                    }, [e, t, a, n]);
                return (0, s.useMemo)(() => ({
                    mv: {
                        panX: e,
                        panY: t,
                        zoom: a,
                        glow: n
                    },
                    place: r
                }), [e, t, a, n, r])
            }

            function v(e) {
                let {
                    orb: t
                } = e, [a] = (0, s.useState)(() => (0, l.i)(.8)), {
                    antialias: r
                } = (0, c.b)().settings;
                return (0, n.jsx)("div", {
                    className: "pointer-events-none absolute inset-0",
                    children: (0, n.jsx)(u, { ...t.mv,
                        particleCount: a.particleCount,
                        maxPixelRatio: a.maxPixelRatio,
                        antialias: r,
                        className: "absolute inset-0 h-full w-full"
                    })
                })
            }
        },
        64830: (e, t, a) => {
            "use strict";
            a.d(t, {
                Cc: () => l,
                El: () => d,
                OZ: () => c,
                Rl: () => s,
                aJ: () => r,
                hZ: () => o,
                ng: () => u,
                qE: () => n,
                vT: () => i
            });
            let n = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                        a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                    return Math.min(a, Math.max(t, e))
                },
                r = (e, t, a) => n((e - t) / (a - t)),
                s = e => (1 - Math.cos(Math.PI * e)) / 2,
                i = e => 1 - (1 - e) ** 3,
                l = (e, t, a) => e + (t - e) * a,
                o = (e, t) => Math.abs(e) > 40 && Math.abs(e) > Math.abs(t) ? e < 0 ? 1 : -1 : 0,
                c = [.16, 1, .3, 1],
                d = [.5, 0, .75, 0],
                u = [.45, 0, .55, 1]
        },
        71197: (e, t, a) => {
            "use strict";
            a.d(t, {
                l: () => n
            });
            let n = [{
                name: "Priya Bansal",
                role: "SDE 3",
                company: "Microsoft",
                quote: "The follow-up questions are what got me. Sara doesn’t move on until you’ve actually explained your approach, which is exactly what a real panel does.",
                photo: "/testimonials/priya.jpg",
                logo: "/testimonials/logos/microsoft.jpg",
                linkedin: "https://www.linkedin.com/in/priya-bansal-84332240/"
            }, {
                name: "Deepak Goel",
                role: "Engineering Manager",
                company: "Blinkit",
                quote: "I hire engineers. Most candidates can solve the problem; few can explain it. Hiregram trains exactly that gap.",
                photo: "/testimonials/deepak.jpg",
                logo: "/testimonials/logos/blinkit.jpg",
                linkedin: "https://www.linkedin.com/in/deepakgoel7514/"
            }, {
                name: "Tanay Mishra",
                role: "SDE 3",
                company: "Google",
                quote: "One problem, a real editor, and follow-ups on complexity. It’s exactly the pressure you need to practise under.",
                photo: "/testimonials/tanay.jpg",
                logo: "/testimonials/logos/google.jpg",
                linkedin: "https://www.linkedin.com/in/mishra-tanay/"
            }, {
                name: "Manan Gupta",
                role: "SDE 2",
                company: "Uber",
                quote: "What I liked most is that it listens. It follows up on what you actually said, not on a script.",
                photo: "/testimonials/manan.jpg",
                logo: "/testimonials/logos/uber.jpg",
                linkedin: "https://www.linkedin.com/in/manangupta111/"
            }, {
                name: "Aditya Mittal",
                role: "SDE 2",
                company: "Oracle",
                quote: "Sara rewrote my project bullets around what I achieved instead of the tools I used. One evening, and the page finally reads well.",
                photo: "/testimonials/aditya.jpg",
                logo: "/testimonials/logos/oracle.jpg",
                linkedin: "https://www.linkedin.com/in/aditya2608/"
            }, {
                name: "Vasudha Mathur",
                role: "Senior Software Engineer",
                company: "Adobe",
                quote: "The report is what I came back for. It told me which answer to rework before the real interview, not just a score.",
                photo: "/testimonials/vasudha.jpg",
                logo: "/testimonials/logos/adobe.jpg",
                linkedin: "https://www.linkedin.com/in/vasudha-mathur/"
            }, {
                name: "Archit Chauhan",
                role: "Co-founder",
                company: "Crib",
                quote: "I have hired a lot of engineers. This is the practice I wish every candidate had done before they spoke to us.",
                photo: "/testimonials/archit.jpg",
                logo: "/testimonials/logos/crib.jpg",
                linkedin: "https://www.linkedin.com/in/archit910/"
            }, {
                name: "Aditi Mishra",
                role: "Engineering Leader",
                company: "Gojek",
                quote: "It feels like sitting across from a real interviewer. Sara listens, pushes back, and doesn’t let a vague answer slide.",
                photo: "/testimonials/aditi.jpg",
                logo: "/testimonials/logos/gojek.jpg",
                linkedin: "https://www.linkedin.com/in/aditi-mishra-b838b8106/"
            }, {
                name: "Meenal Singh",
                role: "Software Engineer II",
                company: "JPMorgan Chase",
                quote: "I used to practise by solving questions on my own. Saying my approach out loud showed me how much I was skipping.",
                photo: "/testimonials/meenal.jpg",
                logo: "/testimonials/logos/jpmorgan.jpg",
                linkedin: "https://www.linkedin.com/in/meenalsingh18/"
            }]
        },
        74558: (e, t, a) => {
            "use strict";
            a.d(t, {
                HomePage: () => e1
            });
            var n = a(95155),
                r = a(34220),
                s = a(93048),
                i = a(74821),
                l = a(15239),
                o = a(12115),
                c = a(41407),
                d = a(94528),
                u = a(64269),
                h = a(44301),
                m = a(5277),
                x = a(13956),
                p = a(71197),
                f = a(25348),
                g = a(64830),
                v = a(29934);
            let b = p.l.length,
                w = 1 / 120,
                y = (e, t) => (e % t + t) % t;

            function j() {
                let e = (0, c.I)(),
                    t = "hg-straps-".concat((0, o.useId)().replace(/[^a-zA-Z0-9]/g, "")),
                    a = (0, o.useRef)(null),
                    r = (0, o.useRef)([]),
                    s = (0, o.useRef)([]),
                    i = (0, o.useRef)([]),
                    [d, u] = (0, o.useState)(0),
                    [h, m] = (0, o.useState)(!1),
                    x = (0, o.useRef)({
                        sims: [],
                        rail: 0,
                        target: 0,
                        from: 0,
                        start: 0,
                        since: 0,
                        arrived: 0,
                        hovered: !1,
                        grab: null,
                        size: {
                            W: 0,
                            H: 0,
                            w: 0,
                            h: 0,
                            L: 0,
                            gap: 0,
                            top: -20,
                            calm: !1
                        }
                    }),
                    j = e => {
                        let t = x.current;
                        t.from = t.rail, t.start = performance.now() / 1e3, t.target = e, t.since = 0, t.arrived = 0, t.sims.forEach(e => e.turned = !1), u(y(e, b))
                    };
                return (0, o.useEffect)(() => {
                    let t = x.current,
                        n = (e, a) => {
                            let {
                                W: n,
                                gap: r
                            } = t.size;
                            return n / 2 + (y(e - a + b / 2, b) - b / 2) * r
                        },
                        l = () => {
                            let e = a.current;
                            if (!e) return;
                            let r = e.clientWidth,
                                i = e.clientHeight,
                                l = r < 640,
                                o = Math.min(280, r * (l ? .56 : .5), .42 * i),
                                c = 1.4 * o,
                                d = Math.max(80, .8 * i - c - -20);
                            t.size = {
                                W: r,
                                H: i,
                                w: o,
                                h: c,
                                L: d,
                                gap: r > 900 ? 1.22 * o : Math.max(1.25 * o, .6 * r),
                                top: -20,
                                calm: l
                            }, s.current.forEach(e => {
                                e && (e.style.width = "".concat(o, "px"), e.style.height = "".concat(c, "px"))
                            }), t.sims = p.l.map((e, a) => {
                                let r = n(a, t.rail),
                                    s = Array.from({
                                        length: 13
                                    }, (e, t) => {
                                        let a = -20 + t / 12 * d;
                                        return {
                                            x: r,
                                            y: a,
                                            px: r,
                                            py: a
                                        }
                                    }),
                                    i = -20 + d + c;
                                return {
                                    rope: s,
                                    foot: {
                                        x: r,
                                        y: i,
                                        px: r,
                                        py: i
                                    },
                                    flip: 0,
                                    turned: !1
                                }
                            })
                        };
                    l();
                    let o = new ResizeObserver(l);
                    a.current && o.observe(a.current);
                    let c = 0,
                        d = performance.now(),
                        u = 0,
                        h = 0,
                        m = a => {
                            var l;
                            let o = Math.min(.05, (a - d) / 1e3);
                            d = a, h += o;
                            let {
                                w: x,
                                h: p,
                                L: f,
                                calm: v
                            } = t.size, N = f / 12;
                            t.grab || t.hovered || (t.since += o), t.arrived += o;
                            let k = y(Math.round(t.target), b);
                            t.arrived > 1.3 && t.arrived - o <= 1.3 && !(null == (l = t.sims[k]) ? void 0 : l.turned) && (t.sims[k].turned = !0), t.since > 8.5 && j(t.target + 1);
                            let M = t.rail,
                                E = Math.min(1, (a / 1e3 - t.start) / 1.6);
                            for (t.rail = e ? t.target : t.from + (t.target - t.from) * (0, g.Rl)(E), t.sims.forEach((e, a) => {
                                    let r = n(a, t.rail) - n(a, M);
                                    (v || Math.abs(r) > 1.5 * t.size.gap) && [...e.rope, e.foot].forEach(e => (e.x += r, e.px += r))
                                }), u += e ? 0 : o, e && (u = 0); u >= w;) u -= w, t.sims.forEach((e, a) => {
                                var r;
                                let s = n(a, t.rail),
                                    i = (60 * Math.sin(.9 * h + 1.7 * a) + 25 * Math.sin(2.3 * h + a)) * (v ? .4 : 1),
                                    l = v ? .975 : .988;
                                [...e.rope.slice(1), e.foot].forEach((e, t, a) => {
                                    let n = (e.x - e.px) * l,
                                        r = (e.y - e.py) * l;
                                    e.px = e.x, e.py = e.y, e.x += n + (t === a.length - 1 ? i : 0) * w * w, e.y += r + 2600 * w * w
                                }), e.rope[0].x = e.rope[0].px = s, e.rope[0].y = e.rope[0].py = t.size.top;
                                let o = (null == (r = t.grab) ? void 0 : r.i) === a && t.grab.pull ? t.grab : null;
                                for (let t = 0; t < 14; t++) {
                                    for (let t = 0; t < 12; t++) S(e.rope[t], e.rope[t + 1], N, 0 === t);
                                    if (S(e.rope[12], e.foot, p, !1), o) {
                                        let t = e.rope[12],
                                            a = (t.x + e.foot.x) / 2,
                                            n = (t.y + e.foot.y) / 2,
                                            r = o.x - o.dx - a,
                                            s = o.y - o.dy - n;
                                        t.x += r, t.y += s, e.foot.x += r, e.foot.y += s
                                    }
                                }
                            });
                            t.sims.forEach((t, a) => {
                                let n = t.rope[12],
                                    l = Math.atan2(t.foot.y - n.y, t.foot.x - n.x) - Math.PI / 2,
                                    c = (0, g.qE)((n.x - n.px) * 2.2, -35, 35);
                                t.flip += (180 * !!t.turned - t.flip) * (e ? 1 : 1 - Math.exp(-(6 * o)));
                                let d = s.current[a];
                                d && (d.style.transform = "translate(".concat(n.x - x / 2, "px, ").concat(n.y, "px) rotate(").concat(l, "rad)"));
                                let u = i.current[a];
                                u && (u.style.transform = "rotateY(".concat(t.flip + c, "deg)"));
                                let h = r.current[a];
                                h && h.setAttribute("d", function(e) {
                                    let t = "M".concat(e[0].x, ",").concat(e[0].y);
                                    for (let a = 1; a < e.length - 1; a++) {
                                        let n = (e[a].x + e[a + 1].x) / 2,
                                            r = (e[a].y + e[a + 1].y) / 2;
                                        t += " Q".concat(e[a].x, ",").concat(e[a].y, " ").concat(n, ",").concat(r)
                                    }
                                    let a = e[e.length - 1];
                                    return "".concat(t, " L").concat(a.x, ",").concat(a.y)
                                }(t.rope))
                            }), c = requestAnimationFrame(m)
                        },
                        f = new IntersectionObserver(e => {
                            let [t] = e;
                            cancelAnimationFrame(c), (null == t ? void 0 : t.isIntersecting) && (d = performance.now(), c = requestAnimationFrame(m))
                        });
                    return a.current && f.observe(a.current), () => {
                        cancelAnimationFrame(c), f.disconnect(), o.disconnect()
                    }
                }, [e]), (0, n.jsxs)("div", {
                    ref: a,
                    className: "relative h-full w-full touch-pan-y select-none",
                    onPointerEnter: () => x.current.hovered = !0,
                    onPointerLeave: () => x.current.hovered = !1,
                    children: [(0, n.jsxs)("svg", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
                        children: [(0, n.jsxs)("defs", {
                            children: [(0, n.jsxs)("linearGradient", {
                                id: "".concat(t, "-fade"),
                                gradientUnits: "userSpaceOnUse",
                                x1: "0",
                                y1: "0",
                                x2: "0",
                                y2: 72,
                                children: [(0, n.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "#000"
                                }), (0, n.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "#fff"
                                })]
                            }), (0, n.jsx)("mask", {
                                id: "".concat(t, "-in"),
                                maskUnits: "userSpaceOnUse",
                                x: "-5000",
                                y: "-500",
                                width: "10000",
                                height: "5000",
                                children: (0, n.jsx)("rect", {
                                    x: "-5000",
                                    y: "-500",
                                    width: "10000",
                                    height: "5000",
                                    fill: "url(#".concat(t, "-fade)")
                                })
                            }), p.l.map((e, a) => (0, n.jsx)("path", {
                                id: "".concat(t, "-strap-").concat(a),
                                ref: e => {
                                    r.current[a] = e
                                }
                            }, a))]
                        }), p.l.map((e, a) => (0, n.jsxs)("g", {
                            mask: "url(#".concat(t, "-in)"),
                            children: [(0, n.jsx)("use", {
                                href: "#".concat(t, "-strap-").concat(a),
                                fill: "none",
                                stroke: "var(--hg-ink)",
                                strokeWidth: "18",
                                strokeLinecap: "round"
                            }), (0, n.jsx)("text", {
                                className: "fill-[var(--home-panel)] font-mono text-[9.5px] font-medium tracking-[0.32em] uppercase",
                                dy: "3.4",
                                children: (0, n.jsx)("textPath", {
                                    href: "#".concat(t, "-strap-").concat(a),
                                    startOffset: "6",
                                    children: "hiregram \xb7 ".repeat(8)
                                })
                            })]
                        }, a))]
                    }), p.l.map((e, t) => (0, n.jsxs)("div", {
                        ref: e => {
                            s.current[t] = e
                        },
                        "aria-hidden": t !== d,
                        className: "absolute top-0 left-0 origin-top cursor-grab touch-none [perspective:1200px] active:cursor-grabbing max-[1024px]:touch-pan-y max-[1024px]:transition-opacity max-[1024px]:duration-500 max-[1024px]:aria-hidden:opacity-40",
                        onPointerDown: e => {
                            let n = x.current.sims[t],
                                r = n.rope[12],
                                s = !("touch" === e.pointerType && matchMedia(v.kU).matches);
                            x.current.grab = {
                                i: t,
                                x: e.clientX - k(a).left,
                                y: e.clientY - k(a).top,
                                dx: 0,
                                dy: 0,
                                moved: !1,
                                startX: e.clientX,
                                startY: e.clientY,
                                pull: s
                            };
                            let i = x.current.grab;
                            i.dx = i.x - (r.x + n.foot.x) / 2, i.dy = i.y - (r.y + n.foot.y) / 2, e.currentTarget.setPointerCapture(e.pointerId)
                        },
                        onPointerMove: e => {
                            let n = x.current.grab;
                            n && n.i === t && (n.x = e.clientX - k(a).left, n.y = e.clientY - k(a).top, Math.hypot(e.clientX - n.startX, e.clientY - n.startY) > 5 && (n.moved = !0))
                        },
                        onPointerCancel: () => x.current.grab = null,
                        onLostPointerCapture: () => x.current.grab = null,
                        onPointerUp: e => {
                            let a = x.current.grab;
                            if (x.current.grab = null, e.currentTarget.releasePointerCapture(e.pointerId), !a) return;
                            let n = x.current;
                            if (a.moved) {
                                let t = "touch" === e.pointerType && matchMedia(v.kU).matches ? (0, g.hZ)(e.clientX - a.startX, e.clientY - a.startY) : 0;
                                t && (m(!0), j(n.target + t));
                                return
                            }
                            if (m(!0), t === y(Math.round(n.target), b)) n.sims[t].turned = !n.sims[t].turned, n.arrived = Math.max(n.arrived, 1.31), "touch" === e.pointerType && matchMedia(v.kU).matches && (n.since = 0);
                            else {
                                let e = y(t - n.target + b / 2, b) - b / 2;
                                j(n.target + Math.round(e))
                            }
                        },
                        children: [(0, n.jsx)("span", {
                            "aria-hidden": !0,
                            className: "absolute -top-[14px] left-1/2 h-[26px] w-[22px] -translate-x-1/2 rounded-[6px] border-2 border-[var(--hg-dim)] bg-[var(--home-panel)]"
                        }), (0, n.jsxs)("div", {
                            ref: e => {
                                i.current[t] = e
                            },
                            className: "relative h-full w-full [transform-style:preserve-3d]",
                            children: [(0, n.jsxs)(N, {
                                side: "front",
                                children: [(0, n.jsx)("span", {
                                    className: "mx-auto mt-[8%] h-[3.2%] w-[22%] rounded-full bg-[var(--home-panel)] ring-1 ring-white/10"
                                }), (0, n.jsx)(l.default, {
                                    src: e.photo,
                                    alt: "",
                                    width: 160,
                                    height: 160,
                                    loading: "eager",
                                    unoptimized: !0,
                                    draggable: !1,
                                    className: "mt-[13%] aspect-square w-[46%] rounded-full object-cover ring-1 ring-white/15"
                                }), (0, n.jsxs)("span", {
                                    className: "mt-[9%] flex items-center gap-2 px-[8%] font-serif text-[clamp(19px,2vw,25px)] leading-tight text-[var(--hg-ink)]",
                                    children: [e.name, (0, n.jsx)(f.b0, {
                                        t: e,
                                        focusable: t === d
                                    })]
                                }), (0, n.jsx)("span", {
                                    className: "mt-1 px-[8%] text-[13px] text-[var(--hg-dim)]",
                                    children: e.role
                                }), (0, n.jsxs)("span", {
                                    className: "mt-auto mb-[9%] flex items-center gap-2.5",
                                    children: [(0, n.jsx)(f.vE, {
                                        t: e,
                                        className: "size-7 rounded-[7px]"
                                    }), (0, n.jsx)("span", {
                                        className: "text-[13px] font-medium text-[var(--hg-ink)]",
                                        children: e.company
                                    })]
                                })]
                            }), (0, n.jsxs)(N, {
                                side: "back",
                                children: [(0, n.jsx)("span", {
                                    className: "mt-[8%] h-[3.2%] w-[22%] rounded-full bg-[var(--home-panel)] ring-1 ring-white/10"
                                }), (0, n.jsxs)("blockquote", {
                                    className: "m-0 mt-auto px-[9%] text-left font-serif text-[clamp(15px,1.55vw,19px)] leading-[1.32] tracking-[-0.01em] text-pretty text-[var(--hg-ink)]",
                                    children: ["“", e.quote, "”"]
                                }), (0, n.jsxs)("span", {
                                    className: "mt-auto mb-[9%] flex items-center gap-2.5 self-stretch px-[9%] text-left",
                                    children: [(0, n.jsx)(l.default, {
                                        src: e.photo,
                                        alt: "",
                                        width: 36,
                                        height: 36,
                                        loading: "eager",
                                        unoptimized: !0,
                                        draggable: !1,
                                        className: "hidden size-9 shrink-0 rounded-full object-cover ring-1 ring-white/10 @[230px]:block"
                                    }), (0, n.jsxs)("span", {
                                        className: "min-w-0 text-[12px] leading-[1.35] text-[var(--hg-dim)] @[230px]:text-[12.5px]",
                                        children: [(0, n.jsxs)("span", {
                                            className: "font-medium text-[var(--hg-ink)]",
                                            children: [e.name, (0, n.jsx)(f.b0, {
                                                t: e,
                                                focusable: t === d,
                                                className: "ml-1.5"
                                            })]
                                        }), (0, n.jsx)("br", {}), e.role, " at ", e.company]
                                    })]
                                })]
                            })]
                        })]
                    }, e.name)), (0, n.jsxs)("p", {
                        className: "sr-only",
                        "aria-live": h ? "polite" : "off",
                        children: [p.l[d].name, ", ", p.l[d].role, " at ", p.l[d].company, ": ", p.l[d].quote]
                    })]
                })
            }

            function N(e) {
                let {
                    side: t,
                    children: a
                } = e;
                return (0, n.jsx)("div", {
                    className: (0, u.cn)("@container absolute inset-0 flex flex-col items-center overflow-hidden rounded-[18px] border border-white/12 bg-[var(--home-card)] text-center shadow-[0_30px_70px_-25px_rgb(0_0_0/0.6)] [backface-visibility:hidden]", "back" === t && "[transform:rotateY(180deg)]"),
                    children: a
                })
            }
            let k = e => {
                var t, a;
                return null != (a = null == (t = e.current) ? void 0 : t.getBoundingClientRect()) ? a : {
                    left: 0,
                    top: 0
                }
            };

            function S(e, t, a, n) {
                let r = t.x - e.x,
                    s = t.y - e.y,
                    i = Math.hypot(r, s) || 1,
                    l = (i - a) / i;
                n ? (t.x -= r * l, t.y -= s * l) : (e.x += r * l * .5, e.y += s * l * .5, t.x -= r * l * .5, t.y -= s * l * .5)
            }
            var M = a(52085),
                E = a(61493),
                C = a(20063),
                R = a(16036),
                T = a(92802),
                P = a(1817),
                z = a(71720),
                A = a(71140);

            function Y(e) {
                var t, a;
                let {
                    titleClass: r
                } = e, s = (0, C.useRouter)(), {
                    data: i
                } = (0, z.dp)();
                if (!(null == i ? void 0 : i.paywall_enabled)) return null;
                let l = i.signed_in ? i.access : null,
                    o = null == l ? void 0 : l.pass,
                    c = e => {
                        (0, A.u)("home_pricing_pressed", {
                            plan_code: e.code,
                            signed_in: i.signed_in
                        }), s.push(i.signed_in ? "/pricing" : "/sign-in?redirect_url=".concat(encodeURIComponent("/pricing")))
                    };
                return (0, n.jsxs)("section", {
                    id: "home-pricing",
                    "aria-labelledby": "home-pricing-title",
                    className: "px-5 pt-[clamp(96px,18svh,200px)] sm:px-10",
                    children: [(0, n.jsxs)("div", {
                        className: "mx-auto flex max-w-[1120px] flex-col items-center text-center",
                        children: [(0, n.jsx)("h2", {
                            id: "home-pricing-title",
                            className: r,
                            children: "Practice as much as you like"
                        }), (0, n.jsx)("p", {
                            className: "mt-5 max-w-[58rem] text-[15px] leading-6 text-[var(--hg-dim)] sm:text-[17px] sm:leading-7",
                            children: (0, T.J)(i)
                        })]
                    }), (0, n.jsx)("div", {
                        className: "mx-auto mt-10 max-w-[1120px] sm:mt-14",
                        children: (0, n.jsx)(P.cx, {
                            plans: i.plans,
                            currentPlanCode: null != (a = null == (t = (0, T.SM)(o)) ? void 0 : t.plan_code) ? a : null,
                            checkoutEnabled: i.checkout_enabled,
                            freeForNow: (null == l ? void 0 : l.decision) === "exempt",
                            busyCode: null,
                            onBuy: c,
                            onLetsTalk: c
                        })
                    }), (0, n.jsx)("div", {
                        className: "mt-8 flex justify-center",
                        children: (0, n.jsx)(R.v, {
                            href: "/pricing",
                            variant: "tertiary",
                            className: "text-meta",
                            children: "How passes work"
                        })
                    })]
                })
            }
            var I = a(16736);
            let G = {
                    drop: [.1, .5],
                    rise: [.25, .65],
                    turn1: [.85, 1.25],
                    dome: [1.05, 1.45],
                    end: 1.55
                },
                {
                    drop: L,
                    rise: _,
                    turn1: q,
                    dome: F,
                    end: O
                } = G,
                U = v.T.fade[1] - v.T.fade[0];

            function W(e) {
                let {
                    pinned: t
                } = e;
                return (0, n.jsxs)(n.Fragment, {
                    children: [t ? (0, n.jsx)(D, {}) : (0, n.jsx)(X, {}), (0, n.jsx)(Y, {
                        titleClass: J
                    }), (0, n.jsx)(Q, {
                        pinned: t
                    })]
                })
            }

            function H() {
                return [(0, M.nV)("voices"), (0, M.nV)("numbers")]
            }
            let J = "font-serif font-normal text-[length:var(--home-close-title)] leading-[1.02] tracking-[-0.028em] text-[var(--hg-ink)] text-balance",
                B = {
                    top: .11,
                    numbers: .36
                };

            function D() {
                let e = H(),
                    t = (0, o.useRef)(null),
                    a = (0, o.useRef)(null),
                    r = (0, o.useRef)([]),
                    s = (0, o.useRef)(null),
                    i = (0, o.useRef)(null),
                    l = V(t),
                    {
                        W: c,
                        H: d
                    } = (0, x.z9)(a),
                    h = (0, E.PF)(),
                    [p, f] = (0, o.useState)(!1),
                    v = (0, o.useCallback)(e => {
                        let t = e * O,
                            a = (0, g.Rl)((0, g.aJ)(t, ...L)),
                            n = (0, g.Rl)((0, g.aJ)(t, ..._)),
                            l = (0, g.Rl)((0, g.aJ)(t, q[0], q[0] + .2)),
                            o = (0, g.aJ)(t, q[0] + .13, q[1]),
                            [u, x] = r.current;
                        (0, m.WU)(u, n * (1 - l), "translateY(".concat(d * B.top + (1 - n) * d * .14 - l * d * .14, "px)"), {
                            blur: 8
                        }), (0, m.WU)(x, o, "translateY(".concat(d * B.numbers + (1 - o) * 22, "px)"), {
                            blur: 8
                        }), (0, m.WU)(s.current, (0, g.aJ)(t, L[0], L[0] + .2) * (1 - l), "translateY(".concat(-(1 - a) * d * .5 - l * d * .3, "px)"), {
                            press: !0
                        });
                        let p = (0, g.Rl)((0, g.aJ)(t, ...F));
                        h.place({
                            cx: c / 2,
                            cy: -(.5 * d) - (1 - p) * d * .5,
                            r: .89 * d,
                            glow: (0, g.qE)(1.4 * p)
                        }, c, d);
                        let v = (0, g.aJ)(t, F[0] + .25, F[1] + .1);
                        (0, m.WU)(i.current, v, "translateY(".concat((1 - v) * 24, "px)"), {
                            press: !0
                        }), v > .4 && f(!0)
                    }, [h, c, d]),
                    b = (0, x.Ez)(t, v);
                return (0, o.useEffect)(() => v(b.current), [v, b]), (0, n.jsx)("section", {
                    ref: t,
                    id: "home-closing",
                    "aria-label": "What candidates say, and the numbers",
                    className: "relative",
                    style: {
                        height: "".concat((O + 1) * 100, "svh"),
                        marginTop: "-".concat((1 + U) * 100, "svh")
                    },
                    children: (0, n.jsxs)("div", {
                        ref: a,
                        className: "sticky top-0 h-[100svh] overflow-hidden",
                        children: [l && (0, n.jsx)(E.RI, {
                            orb: h
                        }), (0, n.jsx)("div", {
                            className: "absolute inset-x-0 top-0 z-10 px-5 text-center",
                            children: (0, n.jsx)("h2", {
                                id: "home-voices",
                                className: (0, u.cn)(J, "mx-auto grid max-w-[60rem]"),
                                children: e.map((e, t) => (0, n.jsx)("span", {
                                    ref: e => {
                                        r.current[t] = e
                                    },
                                    "aria-hidden": t > 0,
                                    className: "[grid-area:1/1]",
                                    style: {
                                        opacity: 0,
                                        visibility: "hidden"
                                    },
                                    children: (0, n.jsx)(I.UG, {
                                        line: e
                                    })
                                }, t))
                            })
                        }), (0, n.jsx)("div", {
                            ref: s,
                            className: "absolute inset-x-0 bottom-[clamp(20px,4vh,48px)] top-[calc(11%+var(--home-close-title-h)+clamp(24px,4vh,48px))] z-[5] px-5 sm:px-10",
                            children: (0, n.jsx)("div", {
                                className: "mx-auto h-full max-w-[1440px]",
                                children: (0, n.jsx)(j, {})
                            })
                        }), (0, n.jsx)("div", {
                            ref: i,
                            className: "absolute inset-x-0 bottom-[6vh] z-10 mx-auto max-w-[1180px] px-5 sm:px-10",
                            style: {
                                opacity: 0,
                                visibility: "hidden"
                            },
                            children: (0, n.jsx)(K, {
                                run: p
                            })
                        })]
                    })
                })
            }

            function V(e) {
                let t = (0, x.yF)(e),
                    [a, n] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    if (t) return (0, x.dV)(() => n(!0))
                }, [t]), a
            }

            function X() {
                let [e, t] = H(), a = (0, o.useRef)(null), r = V(a), {
                    W: s,
                    H: i
                } = (0, x.z9)(a), l = (0, E.PF)();
                return (0, o.useEffect)(() => {
                    l.place({
                        cx: s / 2,
                        cy: -(.62 * i),
                        r: .62 * Math.max(s, i),
                        glow: .6
                    }, s, i)
                }, [l, s, i]), (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsxs)("section", {
                        "aria-labelledby": "home-voices",
                        className: "overflow-x-clip px-5 pt-24 max-[1024px]:pt-16 sm:px-10",
                        children: [(0, n.jsx)("h2", {
                            id: "home-voices",
                            className: (0, u.cn)(J, "mx-auto max-w-[56rem] text-center"),
                            children: (0, n.jsx)(I.UG, {
                                line: e
                            })
                        }), (0, n.jsx)("div", {
                            className: "mx-auto mt-10 h-[460px] max-w-[1440px] max-[640px]:h-[500px]",
                            children: (0, n.jsx)(j, {})
                        })]
                    }), (0, n.jsxs)("section", {
                        "aria-labelledby": "home-numbers",
                        className: "relative mt-24 overflow-hidden px-5 pb-12 pt-[min(52vw,320px)] max-[1024px]:mt-10 max-[1024px]:pt-[min(60vw,380px)] sm:px-10",
                        children: [(0, n.jsx)("div", {
                            ref: a,
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-x-0 top-0 h-[min(60vw,380px)] max-[1024px]:[mask-image:linear-gradient(to_bottom,transparent,#000_60%,#000_82%,transparent)]",
                            children: r && (0, n.jsx)(E.RI, {
                                orb: l
                            })
                        }), (0, n.jsx)("h2", {
                            id: "home-numbers",
                            className: (0, u.cn)(J, "relative mx-auto max-w-[56rem] text-center"),
                            children: (0, n.jsx)(I.UG, {
                                line: t
                            })
                        }), (0, n.jsx)(K, {
                            run: !0,
                            className: "relative mx-auto mt-10 max-w-[1180px]"
                        })]
                    })]
                })
            }
            let Z = "clamp(96px,18svh,200px)";

            function Q(e) {
                let {
                    pinned: t
                } = e, a = (0, M.nV)("close"), r = (0, o.useRef)(null), s = (0, o.useRef)(null);
                return (0, o.useEffect)(() => {
                    let e = r.current,
                        a = s.current;
                    if (!t || !e || !a) return;
                    let n = 0,
                        i = 0,
                        l = () => {
                            let t = Math.max(0, n - (i - window.scrollY));
                            e.style.transform = t ? "translateY(".concat(t, "px)") : ""
                        },
                        o = () => {
                            e.style.transform = "", i = document.documentElement.scrollHeight - window.innerHeight, n = Math.max(0, Math.min(96 - (a.getBoundingClientRect().top + window.scrollY - i), parseFloat(getComputedStyle(e).paddingBottom) - 16)), l()
                        };
                    o(), window.addEventListener("scroll", l, {
                        passive: !0
                    }), window.addEventListener("resize", o);
                    let c = new ResizeObserver(o);
                    return c.observe(document.documentElement), () => {
                        window.removeEventListener("scroll", l), window.removeEventListener("resize", o), c.disconnect(), e.style.transform = ""
                    }
                }, [t]), (0, n.jsxs)("section", {
                    ref: r,
                    id: "home-close",
                    "aria-labelledby": "home-close-title",
                    className: "flex flex-col items-center px-5 text-center",
                    style: {
                        paddingTop: Z,
                        paddingBottom: "calc(".concat(Z, " + ").concat(t ? "6vh" : "3rem", ")")
                    },
                    children: [(0, n.jsx)("h2", {
                        ref: s,
                        id: "home-close-title",
                        className: J,
                        children: (0, n.jsx)(I.UG, {
                            line: a
                        })
                    }), (0, n.jsx)(I.L3, {
                        className: "mt-10"
                    })]
                })
            }

            function K(e) {
                let {
                    run: t,
                    className: a
                } = e, {
                    settings: r
                } = (0, M.b)();
                return (0, n.jsxs)("div", {
                    className: a,
                    children: [(0, n.jsx)("div", {
                        className: "grid border-t border-[var(--hg-line)] text-center max-[640px]:gap-4 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4 lg:gap-y-0",
                        children: h.du.map((e, a) => {
                            var s;
                            return (0, n.jsxs)("div", {
                                className: (0, u.cn)("grid gap-2 pt-6", a % 2 == 1 && "sm:border-l sm:border-[var(--hg-line)]", 2 === a && "lg:border-l lg:border-[var(--hg-line)]"),
                                children: [(0, n.jsx)($, {
                                    value: null != (s = r.numbers[a]) ? s : e.value,
                                    run: t,
                                    className: "font-serif text-[clamp(44px,5vw,76px)] font-light leading-none tracking-[-0.03em] tabular-nums text-[var(--hg-ink)]"
                                }), (0, n.jsx)("span", {
                                    className: "text-meta text-[var(--hg-dim)]",
                                    children: e.label
                                })]
                            }, e.label)
                        })
                    }), (0, n.jsxs)("div", {
                        className: "mt-10 flex flex-wrap items-center justify-between gap-6 max-[640px]:mt-14 max-[640px]:flex-col",
                        children: [(0, n.jsx)("span", {
                            className: "text-eyebrow uppercase text-[var(--hg-dim)]",
                            children: d.FB.eyebrow
                        }), (0, n.jsx)("div", {
                            className: "flex flex-wrap items-center gap-x-12 gap-y-5 max-[640px]:justify-center max-[640px]:gap-x-8 max-[640px]:gap-y-6",
                            children: d.FB.logos.map(e => (0, n.jsx)(l.default, {
                                src: e.src,
                                alt: e.name,
                                width: e.width,
                                height: e.height,
                                className: "".concat(e.heightClass, " w-auto opacity-85")
                            }, e.name))
                        })]
                    })]
                })
            }

            function $(e) {
                let {
                    value: t,
                    run: a,
                    className: r
                } = e, s = (0, c.I)(), i = (0, o.useRef)(null), l = (0, o.useRef)(!1);
                return (0, o.useEffect)(() => {
                    let e = i.current,
                        n = t.match(/[\d,]+(?:\.\d+)?/);
                    if (!e || !n || s) return;
                    if (!a) {
                        l.current || (e.textContent = t.replace(n[0], n[0].replace(/\d/g, "0")));
                        return
                    }
                    if (l.current) {
                        e.textContent = t;
                        return
                    }
                    l.current = !0;
                    let r = Number(n[0].replace(/,/g, "")),
                        o = n[0].includes(".") ? n[0].split(".")[1].length : 0,
                        c = performance.now(),
                        d = 0,
                        u = a => {
                            let s, i = Math.min(1, (a - c) / 1500);
                            e.textContent = t.replace(n[0], (s = r * (0, g.vT)(i), o ? s.toFixed(o) : Math.round(s).toLocaleString("en-US"))), i < 1 && (d = requestAnimationFrame(u))
                        };
                    return d = requestAnimationFrame(u), () => cancelAnimationFrame(d)
                }, [a, t, s]), (0, n.jsx)("span", {
                    ref: i,
                    className: r,
                    children: t
                })
            }
            var ee = a(75535),
                et = a(38541),
                ea = a(61306),
                en = a(76689),
                er = a(2186),
                es = a(993);

            function ei(e) {
                let {
                    round: t,
                    className: a
                } = e, r = (0, es.t)(t.type);
                return (0, n.jsx)(r, {
                    "aria-hidden": !0,
                    stroke: .75,
                    className: a
                })
            }
            a(85092);
            let el = (e, t) => ({
                "--cw": "".concat(t, "px"),
                "--along": h.uw.indexOf(e) / (h.uw.length - 1)
            });

            function eo(e) {
                let {
                    round: t
                } = e;
                return (0, n.jsxs)("span", {
                    className: "hg-card",
                    children: [(0, n.jsx)(ei, {
                        round: t,
                        className: "hg-card-glyph"
                    }), (0, n.jsx)("span", {
                        className: "hg-card-name",
                        children: t.name
                    }), (0, n.jsx)("span", {
                        className: "hg-card-covers",
                        children: t.covers
                    }), (0, n.jsx)("span", {
                        className: "hg-card-len",
                        children: t.length
                    })]
                })
            }

            function ec(e) {
                let {
                    round: t,
                    width: a,
                    compact: r,
                    headingId: s,
                    onClose: i
                } = e;
                return (0, n.jsxs)("div", {
                    className: "hg-card hg-card-open",
                    style: el(t, a),
                    children: [(0, n.jsx)(ei, {
                        round: t,
                        className: "hg-card-glyph"
                    }), (0, n.jsx)("button", {
                        type: "button",
                        "aria-label": "Close",
                        onClick: i,
                        className: "hg-card-close",
                        children: (0, n.jsx)(er.A, {
                            className: "h-4 w-4"
                        })
                    }), (0, n.jsxs)("p", {
                        className: "hg-open-meta",
                        children: [t.length, " \xb7 ", t.screen]
                    }), (0, n.jsx)("h3", {
                        id: s,
                        tabIndex: -1,
                        "data-dialog-autofocus": !0,
                        className: "hg-open-name",
                        children: t.name
                    }), !r && (0, n.jsx)("ul", {
                        className: "hg-open-does",
                        children: t.does.map(e => (0, n.jsx)("li", {
                            children: e
                        }, e))
                    }), (0, n.jsx)("p", {
                        className: "hg-open-label",
                        children: "Sara might ask"
                    }), (0, n.jsx)("q", {
                        className: "hg-open-ask",
                        children: t.ask
                    }), (0, n.jsxs)("div", {
                        className: "hg-open-foot",
                        children: [!r && (0, n.jsx)("p", {
                            className: "hg-open-dim",
                            children: t.before
                        }), (0, n.jsxs)("div", {
                            className: "hg-open-way",
                            children: [(0, n.jsx)(I.gZ, {
                                href: t.href,
                                label: "Start this interview",
                                tone: "paper",
                                newTab: !0
                            }), (0, n.jsx)("span", {
                                className: "hg-open-faint",
                                children: "Start free, at any hour"
                            })]
                        })]
                    })]
                })
            }
            let ed = e => e * Math.PI / 180,
                eu = e => {
                    let {
                        Rh: t
                    } = e, a = Math.min(340, .78 * t);
                    return {
                        ch: a,
                        cw: .7 * a
                    }
                };

            function eh(e, t, a, n, r, s) {
                let i = (e - (t - 1) / 2) * r;
                return {
                    x: a + s * Math.sin(ed(i)),
                    y: n + s * (1 - Math.cos(ed(i))),
                    rotate: i
                }
            }
            let em = (e, t, a, n) => {
                    let {
                        Rw: r,
                        Rh: s
                    } = a, {
                        ch: i
                    } = n;
                    return { ...eh(e, t, .42 * r, .44 * s, 14, 1.7 * i),
                        z: e
                    }
                },
                ex = e => {
                    let {
                        Rw: t,
                        Rh: a,
                        openRh: n = a
                    } = e, r = Math.min(580, n, .45 * t / .7);
                    return {
                        oh: r,
                        ow: .7 * r
                    }
                };
            var ep = a(96427),
                ef = a(19376),
                eg = a(89763);

            function ev() {
                var e, t, a, r;
                let s = (0, o.useId)(),
                    i = (0, o.useRef)(null),
                    l = (0, x.yF)(i, 4),
                    {
                        W: d,
                        H: u
                    } = (0, x.z9)(i);
                (0, o.useEffect)(() => (0, x.dV)(ef.kR), []);
                let [h, m] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    if (l && d > 0) return (0, x.dV)(() => (0, o.startTransition)(() => m(!0)))
                }, [l, d]);
                let p = (0, ef.zF)(h),
                    f = (0, c.I)(),
                    v = (0, o.useMemo)(() => p.parts.flatMap((e, t) => (0, ep.tQ)(e) ? [t] : []), [p.parts]),
                    b = (0, o.useMemo)(() => v.length ? v.map(e => p.parts[e]) : ep.dI.filter(ep.tQ), [v, p.parts]),
                    [w, y] = (0, o.useState)(0),
                    [j, N] = (0, o.useState)(0),
                    [k, S] = (0, o.useState)(!1),
                    M = (0, o.useRef)(!1),
                    E = e => {
                        M.current = e, S(e)
                    },
                    [C, R] = (0, o.useState)(!1),
                    [T, P] = (0, o.useState)(!1),
                    [z, A] = (0, o.useState)(!1),
                    [Y, I] = (0, o.useState)(-1),
                    [G, L] = (0, o.useState)(-1),
                    [_, q] = (0, o.useReducer)(e => e + 1, 0),
                    F = (0, o.useRef)(null),
                    O = (0, o.useRef)(null),
                    U = (0, o.useRef)(0),
                    W = (0, o.useRef)(!1),
                    H = null != (t = v[j]) ? t : -1,
                    J = b[j],
                    B = H >= 0 ? p.boxes.current.get(H) : void 0,
                    D = !!B && B.h + 32 > u,
                    V = Y === j && D,
                    X = 4.5 * (null != (a = null == (e = b[w]) ? void 0 : e.weight) ? a : 1),
                    Z = p.surveyed.current,
                    Q = !!B || G === j;
                (0, o.useEffect)(() => {
                    p.onMeasure.current = q, p.onSurvey.current = q
                }, [p]);
                let {
                    boxes: K
                } = p;
                (0, o.useEffect)(() => K.current.clear(), [d, K]), (0, o.useEffect)(() => {
                    let e = i.current;
                    if (!e) return;
                    let t = new IntersectionObserver(e => {
                        let [t] = e, a = !!(null == t ? void 0 : t.isIntersecting);
                        R(a), a && P(!0)
                    }, {
                        threshold: .4
                    });
                    return t.observe(e), () => t.disconnect()
                }, []);
                let $ = b.length;
                (0, o.useEffect)(() => {
                    y(e => Math.min(e, $ - 1)), N(e => Math.min(e, $ - 1))
                }, [$]);
                let {
                    setFocus: ee
                } = p;
                (0, o.useEffect)(() => {
                    let e = v[w];
                    if (!T || void 0 === e) return;
                    if (f || w === j && !M.current) {
                        ee(e), w !== j && (N(w), I(-1)), M.current && E(!1);
                        return
                    }
                    E(!0);
                    let t = window.setTimeout(() => ee(e), 300),
                        a = window.setTimeout(() => {
                            N(w), I(-1), E(!1)
                        }, 750);
                    return () => {
                        window.clearTimeout(t), window.clearTimeout(a)
                    }
                }, [w, j, T, v, f, ee]), (0, o.useEffect)(() => {
                    if (!T || k || B || G === j) return;
                    let e = window.setTimeout(() => L(j), 4e3);
                    return () => window.clearTimeout(e)
                }, [T, k, B, G, j]);
                let et = (0, o.useCallback)(e => {
                        U.current = performance.now() + 1e3 * e, I(j)
                    }, [j]),
                    ea = Math.max(2, 4.5 * (null != (r = null == J ? void 0 : J.weight) ? r : 1) - 1.2 - 1);
                (0, o.useEffect)(() => {
                    if (!T || !C || f || !D || k) return;
                    let e = window.setTimeout(() => et(ea), 1200);
                    return () => window.clearTimeout(e)
                }, [T, C, f, D, k, ea, et]);
                let en = (0, o.useRef)({
                    el: null,
                    view: -1,
                    y: null
                });
                (0, o.useLayoutEffect)(() => {
                    let e = p.ref.current;
                    if (!e || !p.mounted) return;
                    let t = en.current;
                    t.el !== e && Object.assign(t, {
                        el: e,
                        view: -1,
                        y: null
                    });
                    let a = t.view !== j;
                    if (B) {
                        let e = D ? B.y - 16 : B.y - (u - B.h) / 2;
                        t.y = (0, g.qE)(V ? B.y + B.h + 16 - u : e, 0, Math.max(0, p.height.current - u)), t.view = j
                    }
                    let n = null !== t.y && !k && (T ? Q : Z);
                    if (e.style.opacity = n ? "1" : "0", null === t.y) return;
                    let r = "opacity ".concat(.3, "s var(--hg-ease)");
                    f ? e.style.transition = "" : a ? e.style.transition = r : e.style.transition = "transform ".concat(V ? "".concat(Math.max(.3, (U.current - performance.now()) / 1e3), "s var(--hg-ease-cross)") : "0.9s var(--hg-ease)", ", ").concat(r), e.style.transform = "translateY(".concat(-t.y, "px)")
                }), (0, o.useEffect)(() => {
                    var e;
                    let t = p.ref.current,
                        a = T && !k && t && J && B ? (0, ep.XG)(t, J) : null;
                    a !== F.current && (null == (e = F.current) || e.removeAttribute("data-home-lit"), null == a || a.setAttribute("data-home-lit", ""), F.current = a)
                }, [T, k, J, B, _, p.ref]), (0, o.useEffect)(() => () => {
                    var e;
                    return null == (e = F.current) ? void 0 : e.removeAttribute("data-home-lit")
                }, []);
                let er = !!B;
                (0, o.useEffect)(() => {
                    let e = p.ref.current;
                    if (!T || k || !e || (null == J ? void 0 : J.kind) !== "code" || !er) return;
                    let t = null,
                        a = window.setTimeout(() => {
                            t = (0, ep.x5)((0, ep.XG)(e, J)), (0, ep.$3)(t, !0)
                        }, 1600);
                    return () => {
                        window.clearTimeout(a), (0, ep.$3)(t, !1)
                    }
                }, [T, k, J, er, p.ref]);
                let es = e => y((e + $) % $),
                    ei = e => {
                        A(!0), P(!0), es(e)
                    },
                    el = (0, o.useMemo)(() => (0, n.jsx)(ef.EA, {
                        sheet: p,
                        width: d
                    }), [p, d]),
                    eo = !z && !f && C && T && !k && w === j && Q,
                    ec = z || f;
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)("div", {
                        role: "tablist",
                        "aria-label": "The report, part by part",
                        className: "grid gap-3",
                        style: {
                            gridTemplateColumns: "repeat(".concat($, ", minmax(0, 1fr))")
                        },
                        onFocus: () => A(!0),
                        onKeyDown: e => {
                            var t;
                            let a = Number(e.target.dataset.step),
                                n = {
                                    ArrowLeft: a - 1,
                                    ArrowRight: a + 1,
                                    Home: 0,
                                    End: $ - 1
                                }[e.key];
                            if (void 0 === n || Number.isNaN(a)) return;
                            e.preventDefault();
                            let r = (n + $) % $;
                            ei(r), null == (t = document.getElementById("".concat(s, "-tab-").concat(r))) || t.focus()
                        },
                        children: b.map((e, t) => {
                            var a;
                            let r = t === w;
                            return (0, n.jsxs)("button", {
                                id: "".concat(s, "-tab-").concat(t),
                                "data-step": t,
                                type: "button",
                                role: "tab",
                                "aria-selected": r,
                                "aria-controls": "".concat(s, "-panel"),
                                tabIndex: r ? 0 : -1,
                                onClick: () => ei(t),
                                className: "relative min-w-0 py-3.5 text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--hg-ink)]",
                                children: [(0, n.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: "absolute inset-x-0 top-0 block h-[2px] overflow-clip rounded-full bg-[var(--hg-line)]",
                                    children: r && (0, n.jsx)("span", {
                                        className: "hg-home-step block h-full w-full origin-left bg-[var(--hg-ink)]",
                                        style: ec ? {
                                            animation: "none"
                                        } : {
                                            animationDuration: "".concat(X, "s"),
                                            animationPlayState: eo ? "running" : "paused"
                                        },
                                        onAnimationEnd: () => es(w + 1)
                                    })
                                }), (0, n.jsx)("span", {
                                    className: "block truncate text-caption transition-colors duration-300 ".concat(r ? "text-[var(--hg-ink)]" : "text-[var(--hg-dim)]"),
                                    children: null != (a = e.short) ? a : e.name
                                })]
                            }, e.kind)
                        })
                    }), (0, n.jsxs)("div", {
                        ref: i,
                        "aria-hidden": !0,
                        className: "hg-home-steps relative mt-2 h-[clamp(240px,min(58svh,calc(100svh-150px)),560px)] cursor-pointer touch-pan-y overflow-hidden rounded-[18px] border border-[var(--hg-line)] bg-[var(--home-panel)]",
                        style: {
                            "--home-steps-w": "".concat(d, "px")
                        },
                        onPointerDown: e => {
                            O.current = {
                                x: e.clientX,
                                y: e.clientY
                            }, W.current = !1
                        },
                        onPointerCancel: () => O.current = null,
                        onPointerUp: e => {
                            let t = O.current;
                            O.current = null;
                            let a = t ? (0, g.hZ)(e.clientX - t.x, e.clientY - t.y) : 0;
                            a && (W.current = !0, ei(w + a))
                        },
                        onClick: e => e.target === e.currentTarget && !W.current && void(A(!0), P(!0), w === j && D && !V ? et(.9) : es(w + 1)),
                        children: [el, (0, n.jsx)("div", {
                            className: "pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--home-panel)] to-transparent"
                        })]
                    }), (0, n.jsx)("div", {
                        id: "".concat(s, "-panel"),
                        role: "tabpanel",
                        "aria-labelledby": "".concat(s, "-tab-").concat(w),
                        className: "mt-5 min-h-[104px]",
                        children: (0, n.jsx)(eg.H, {
                            parts: b,
                            index: v.length ? j : -1,
                            tabs: p.tabs,
                            small: !0
                        })
                    }), (0, n.jsx)("p", {
                        className: "sr-only",
                        "aria-live": "polite",
                        children: z && b[w] ? "".concat(w + 1, " of ").concat($, ", ").concat(b[w].name, ": ").concat((0, ep.Ux)(b[w].kind, p.tabs).join(" ")) : ""
                    })]
                })
            }
            var eb = a(6940),
                ew = a(22102);

            function ey(e) {
                let {
                    mounted: t = !0,
                    play: a = !0,
                    reelRef: r,
                    className: s,
                    style: i
                } = e;
                return (0, n.jsx)("div", {
                    ref: r,
                    className: "rh-root ".concat(ew.Id, " ").concat(null != s ? s : ""),
                    style: i,
                    children: t && (0, n.jsx)(eb.h, {
                        bare: !0,
                        play: a
                    })
                })
            }

            function ej(e) {
                let {
                    compact: t
                } = e, a = (0, M.nV)("resumeLine"), r = (0, M.nV)("interviewLine"), s = (0, M.nV)("reportLine"), i = (0, M.nV)("deckPrompt"), l = "font-serif text-[clamp(32px,4.4vw,48px)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--hg-ink)] text-balance max-[640px]:text-[length:var(--home-close-title)]";
                return (0, n.jsxs)("div", {
                    className: "mx-auto max-w-[1180px] space-y-24 px-5 py-20 sm:px-10",
                    children: [(0, n.jsxs)("section", {
                        "aria-label": "The resume editor",
                        className: "space-y-8",
                        children: [(0, n.jsxs)("h2", {
                            className: l,
                            children: ["Sara ", (0, n.jsx)(I.UG, {
                                line: a
                            })]
                        }), (0, n.jsx)(ey, {})]
                    }), (0, n.jsxs)("section", {
                        "aria-label": "The six rounds",
                        className: "space-y-8",
                        children: [(0, n.jsxs)("h2", {
                            className: l,
                            children: ["Sara ", (0, n.jsx)(I.UG, {
                                line: r
                            })]
                        }), (0, n.jsx)(eN, {
                            compact: t
                        }), (0, n.jsx)("p", {
                            className: "text-center font-serif text-[24px] leading-[1.15] text-[var(--hg-ink)]",
                            children: (0, n.jsx)(I.UG, {
                                line: i,
                                oneLine: !0
                            })
                        })]
                    }), (0, n.jsxs)("section", {
                        "aria-label": "A sample MAANG report",
                        className: "space-y-8",
                        children: [(0, n.jsxs)("h2", {
                            className: l,
                            children: ["Sara ", (0, n.jsx)(I.UG, {
                                line: s
                            })]
                        }), t ? (0, n.jsx)(ev, {}) : (0, n.jsxs)(n.Fragment, {
                            children: [(0, n.jsx)(eR, {}), (0, n.jsx)("ol", {
                                className: "grid gap-3",
                                children: ep.dI.filter(ep.tQ).map(e => (0, n.jsx)("li", {
                                    className: "font-serif text-[22px] leading-[1.2] text-[var(--hg-ink)]",
                                    children: (0, n.jsx)(I.UG, {
                                        line: h.X_[e.kind],
                                        oneLine: !0
                                    })
                                }, e.kind))
                            })]
                        })]
                    })]
                })
            }

            function eN(e) {
                let {
                    compact: t
                } = e, [a, r] = (0, o.useState)(null), i = (0, s.U)("(max-width: 639.98px)"), [l, c] = (0, o.useState)({
                    width: eC,
                    short: !1
                }), d = (0, o.useCallback)(() => c(t ? {
                    width: Math.min(eC, window.innerWidth),
                    short: window.innerHeight < eS
                } : {
                    width: eC,
                    short: !1
                }), [t]), m = () => r(null), x = (0, et.m)(), p = (0, o.useRef)(null), [f, g] = (0, o.useState)(!0);
                (0, o.useLayoutEffect)(() => {
                    var e;
                    let t = null == (e = p.current) ? void 0 : e.parentElement;
                    a && t && g(t.scrollHeight <= t.clientHeight + 1)
                }, [a, l]), (0, o.useEffect)(() => {
                    if (a) return window.addEventListener("resize", d), () => window.removeEventListener("resize", d)
                }, [a, d]), (0, o.useEffect)(() => {
                    if (!a || !t) return;
                    let e = [document.documentElement, document.body],
                        n = e.map(e => e.style.overflow);
                    return e.forEach(e => e.style.overflow = "hidden"), () => e.forEach((e, t) => e.style.overflow = n[t])
                }, [a, t]);
                let v = t ? (0, u.cn)("hg-deck-open max-h-[92svh] max-w-[460px] overflow-y-auto overscroll-contain rounded-none border-0 bg-transparent p-0 shadow-none backdrop-blur-none", i && "hg-deck-sheet") : "max-h-[88svh] max-w-[460px] overflow-y-auto rounded-t-[24px] sm:rounded-[24px]",
                    b = a && (0, n.jsx)(ec, {
                        round: a,
                        width: l.width,
                        compact: l.short,
                        headingId: "home-deck-dialog",
                        onClose: m
                    });
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)("div", {
                        className: "-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] max-[1024px]:scroll-px-5 sm:-mx-10 sm:px-10 min-[640px]:max-[1024px]:scroll-px-10 [&::-webkit-scrollbar]:hidden",
                        children: h.uw.map(e => (0, n.jsx)("button", {
                            type: "button",
                            "aria-label": "".concat(e.name, ", ").concat(e.length, ". ").concat(e.covers),
                            className: "hg-deck-slot relative shrink-0 snap-start",
                            style: {
                                width: 180,
                                height: 257.14285714285717,
                                ...el(e, 180),
                                ...i && ek
                            },
                            onClick: () => {
                                d(), r(e)
                            },
                            children: (0, n.jsx)("span", {
                                className: "hg-card-lift",
                                children: (0, n.jsx)(eo, {
                                    round: e
                                })
                            })
                        }, e.name))
                    }), (0, n.jsx)(en.l, {
                        open: !!a,
                        onClose: m,
                        alignment: i ? "bottom-sheet" : "center",
                        ariaLabelledBy: "home-deck-dialog",
                        className: (0, u.cn)("z-[80]", t && "mb-0", i && "touch-none"),
                        panelClassName: v,
                        children: i ? (0, n.jsxs)(ea.PY1.div, {
                            ref: p,
                            className: "relative",
                            drag: "y",
                            dragControls: x,
                            dragListener: f,
                            dragConstraints: {
                                top: 0,
                                bottom: 0
                            },
                            dragElastic: {
                                top: 0,
                                bottom: .7
                            },
                            onDragEnd: (e, t) => {
                                let {
                                    offset: a,
                                    velocity: n
                                } = t;
                                (a.y > eM || a.y > eE && n.y > 300) && m()
                            },
                            children: [(0, n.jsx)("span", {
                                "aria-hidden": !0,
                                className: "absolute inset-x-16 top-0 z-[1] h-9 touch-none",
                                onPointerDown: e => x.start(e),
                                children: (0, n.jsx)("span", {
                                    className: "absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/25"
                                })
                            }), b]
                        }) : b
                    })]
                })
            }
            a(15659), a(87806);
            let ek = {
                    "--cw": "min(250px, 64vw)",
                    width: "var(--cw)",
                    height: "calc(var(--cw) / ".concat(.7, ")")
                },
                eS = 600,
                eM = 90,
                eE = 40,
                eC = 460;

            function eR() {
                let e = (0, o.useRef)(null),
                    {
                        W: t
                    } = (0, x.z9)(e);
                return (0, n.jsx)("div", {
                    ref: e,
                    className: "relative h-[560px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]",
                    children: (0, n.jsx)(ef.W, {
                        style: {
                            transform: "scale(".concat((t || .3 * ep.AC) / ep.AC, ")")
                        }
                    })
                })
            }
            var eT = a(52619),
                eP = a.n(eT),
                ez = a(55418),
                eA = a(26195),
                eY = a(1371);
            let eI = e => e[1] ? "".concat(e[0], " ").concat(e[1]) : e[0],
                eG = [{
                    label: "Hero",
                    id: "home-story",
                    screens: 0
                }, {
                    label: "Meet Sara",
                    id: "home-story",
                    screens: v.T.meetIn[1] + .1
                }, {
                    label: "Resume",
                    id: "home-story",
                    screens: v.T.reelIn[1]
                }, {
                    label: "Deck",
                    id: "home-story",
                    screens: v.T.deal[1]
                }, {
                    label: "Report",
                    id: "home-story",
                    screens: v.T.report[0] + .1
                }, {
                    label: "Testimonials",
                    id: "home-closing",
                    screens: G.rise[1]
                }, {
                    label: "Numbers",
                    id: "home-closing",
                    screens: G.dome[1] + .1
                }, {
                    label: "Close",
                    id: "home-close",
                    screens: -.1
                }];

            function eL(e) {
                let {
                    name: t,
                    children: a
                } = e;
                return (0, n.jsxs)("div", {
                    className: "grid gap-1.5",
                    children: [(0, n.jsx)("span", {
                        className: "text-[11px] uppercase tracking-[0.08em] text-[var(--hg-faint)]",
                        children: t
                    }), a]
                })
            }

            function e_(e) {
                let t = Object.keys(h.q9).map(t => {
                    var a;
                    let n = null == (a = e.custom[t]) ? void 0 : a.trim(),
                        r = n ? n.replace("|", " ") : eI(h.q9[t].options[e.words[t]]);
                    return "".concat(h.q9[t].label, ": ").concat(r).concat(n ? " (typed)" : 0 === e.words[t] ? "" : " (option ".concat(e.words[t] + 1, ")"))
                });
                return ["Homepage lab settings:", "Sara antialiased: ".concat(e.antialias ? "on (before)" : "off (after)"), "Blur behind the report walk: ".concat(e.dimBlur ? "on (before)" : "off (after)"), "Numbers: ".concat(e.numbers.join(" \xb7 ")), ...t].join("\n")
            }

            function eq() {
                let {
                    settings: e,
                    set: t,
                    reset: a,
                    enabled: r
                } = (0, M.b)(), [s, i] = (0, o.useState)(!1), [l, c] = (0, o.useState)(!1);
                if (!r) return null;
                let d = async () => {
                    try {
                        await navigator.clipboard.writeText(e_(e)), c(!0), window.setTimeout(() => c(!1), 1500)
                    } catch (t) {
                        window.prompt("Copy the settings", e_(e))
                    }
                };
                return (0, n.jsx)("div", {
                    className: "fixed bottom-5 right-5 z-[60] text-[var(--hg-ink)]",
                    children: s ? (0, n.jsxs)("div", {
                        role: "dialog",
                        "aria-label": "Homepage lab",
                        className: "hg-glass flex max-h-[min(80svh,760px)] w-[min(400px,calc(100vw-40px))] flex-col overflow-hidden rounded-[22px]",
                        children: [(0, n.jsxs)("div", {
                            className: "flex items-center justify-between border-b border-[var(--hg-line)] px-4 py-3",
                            children: [(0, n.jsxs)("span", {
                                className: "inline-flex items-center gap-2 text-meta font-medium",
                                children: [(0, n.jsx)(ez.A, {
                                    className: "h-4 w-4"
                                }), " Homepage lab"]
                            }), (0, n.jsx)("button", {
                                type: "button",
                                "aria-label": "Close the lab",
                                onClick: () => i(!1),
                                className: "grid h-8 w-8 place-items-center rounded-full text-[var(--hg-dim)] hover:text-[var(--hg-ink)]",
                                children: (0, n.jsx)(er.A, {
                                    className: "h-4 w-4"
                                })
                            })]
                        }), (0, n.jsxs)("div", {
                            className: "grid gap-5 overflow-y-auto px-4 py-4 [scrollbar-width:thin]",
                            children: [(0, n.jsx)(eL, {
                                name: "Jump to",
                                children: (0, n.jsx)("div", {
                                    className: "flex flex-wrap gap-1.5",
                                    children: eG.map(e => (0, n.jsx)("button", {
                                        type: "button",
                                        onClick: () => (function(e) {
                                            let t = document.getElementById(e.id);
                                            t && window.scrollTo({
                                                top: t.getBoundingClientRect().top + window.scrollY + e.screens * window.innerHeight + 2,
                                                behavior: "instant"
                                            })
                                        })(e),
                                        className: "rounded-full border border-[var(--hg-line)] px-2.5 py-1 text-[12px] text-[var(--hg-dim)] hover:text-[var(--hg-ink)]",
                                        children: e.label
                                    }, e.label))
                                })
                            }), (0, n.jsx)(eL, {
                                name: "Before and after (on is how it was)",
                                children: [
                                    ["antialias", "Sara antialiased: her edges smoothed, at a cost on weaker graphics chips."],
                                    ["dimBlur", "Blur behind the report walk: the faded report round each part softly blurred."]
                                ].map(a => {
                                    let [r, s] = a;
                                    return (0, n.jsxs)("label", {
                                        className: "flex cursor-pointer items-start gap-2.5 text-[13px] text-[var(--hg-dim)]",
                                        children: [(0, n.jsx)("input", {
                                            type: "checkbox",
                                            checked: e[r],
                                            onChange: e => t(r, e.target.checked),
                                            className: "mt-0.5 h-4 w-4 accent-[var(--hg-signal)]"
                                        }), (0, n.jsx)("span", {
                                            children: s
                                        })]
                                    }, r)
                                })
                            }), (0, n.jsx)("div", {
                                className: "border-t border-[var(--hg-line)] pt-4 text-[11px] uppercase tracking-[0.08em] text-[var(--hg-faint)]",
                                children: "Words"
                            }), Object.keys(h.q9).map(a => {
                                var r;
                                let s = h.q9[a];
                                return (0, n.jsxs)(eL, {
                                    name: s.label,
                                    children: [(0, n.jsx)("select", {
                                        "aria-label": s.label,
                                        value: e.words[a],
                                        onChange: n => {
                                            t("words", { ...e.words,
                                                [a]: Number(n.target.value)
                                            }), e.custom[a] && t("custom", { ...e.custom,
                                                [a]: ""
                                            })
                                        },
                                        className: "w-full rounded-lg border border-[var(--hg-line)] bg-black/40 px-2.5 py-2 text-[13px] text-[var(--hg-ink)]",
                                        children: s.options.map((e, t) => (0, n.jsx)("option", {
                                            value: t,
                                            children: ("followsSara" in s ? "Sara " : "") + eI(e)
                                        }, t))
                                    }), (0, n.jsx)("input", {
                                        "aria-label": "".concat(s.label, ", your own words"),
                                        value: null != (r = e.custom[a]) ? r : "",
                                        onChange: n => t("custom", { ...e.custom,
                                            [a]: n.target.value
                                        }),
                                        placeholder: "Or type your own (a | starts the dim half)",
                                        className: "w-full rounded-lg border border-[var(--hg-line)] bg-black/30 px-2.5 py-2 text-[13px] text-[var(--hg-ink)] placeholder:text-[var(--hg-faint)]"
                                    }), (0, n.jsx)("span", {
                                        className: "text-[11.5px] text-[var(--hg-faint)]",
                                        children: s.hint
                                    })]
                                }, a)
                            }), (0, n.jsx)("div", {
                                className: "border-t border-[var(--hg-line)] pt-4 text-[11px] uppercase tracking-[0.08em] text-[var(--hg-faint)]",
                                children: "Numbers"
                            }), h.du.map((a, r) => {
                                var s;
                                return (0, n.jsx)(eL, {
                                    name: a.label,
                                    children: (0, n.jsx)("input", {
                                        "aria-label": a.label,
                                        value: null != (s = e.numbers[r]) ? s : "",
                                        onChange: a => t("numbers", e.numbers.map((e, t) => t === r ? a.target.value : e)),
                                        className: "w-full rounded-lg border border-[var(--hg-line)] bg-black/30 px-2.5 py-2 text-[13px] text-[var(--hg-ink)]"
                                    })
                                }, a.label)
                            })]
                        }), (0, n.jsxs)("div", {
                            className: "flex items-center justify-between gap-2 border-t border-[var(--hg-line)] px-4 py-3",
                            children: [(0, n.jsxs)("button", {
                                type: "button",
                                onClick: d,
                                className: "inline-flex items-center gap-1.5 rounded-full border border-[var(--hg-line-strong)] px-3 py-1.5 text-[12.5px]",
                                children: [(0, n.jsx)(eA.A, {
                                    className: "h-3.5 w-3.5"
                                }), " ", l ? "Copied" : "Copy settings"]
                            }), (0, n.jsx)(eP(), {
                                href: "/?legacy=1",
                                className: "text-[12.5px] text-[var(--hg-dim)] underline decoration-[var(--hg-line-strong)] underline-offset-4 hover:text-[var(--hg-ink)]",
                                children: "Today’s page"
                            }), (0, n.jsxs)("button", {
                                type: "button",
                                onClick: a,
                                disabled: JSON.stringify(e) === JSON.stringify(M.a$),
                                className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-[var(--hg-dim)] hover:text-[var(--hg-ink)] disabled:opacity-40",
                                children: [(0, n.jsx)(eY.A, {
                                    className: "h-3.5 w-3.5"
                                }), " Reset"]
                            })]
                        })]
                    }) : (0, n.jsxs)("button", {
                        type: "button",
                        onClick: () => i(!0),
                        className: "hg-glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-meta",
                        children: [(0, n.jsx)(ez.A, {
                            className: "h-4 w-4"
                        }), " Lab"]
                    })
                })
            }
            var eF = a(53350),
                eO = a(79450),
                eU = a(22039),
                eW = a(49848),
                eH = a(26497),
                eJ = a(75601),
                eB = a(99770);
            let eD = e => "home-deck-".concat(e.name.toLowerCase().replace(/[^a-z]+/g, "-"));

            function eV(e) {
                let {
                    box: t,
                    dealt: a,
                    revealed: r,
                    turn: s,
                    active: i,
                    shown: l,
                    onOpenChange: c
                } = e, [d, u] = (0, o.useState)(null), [m, x] = (0, o.useState)(null), [p, f] = (0, o.useState)(null), v = (0, o.useRef)(a), [b, w] = (0, o.useState)(!1), [y, j] = (0, o.useState)(!1), N = (0, o.useRef)(0), [k, S] = (0, o.useState)(0), M = (0, o.useRef)(d);
                M.current = d;
                let E = (0, o.useRef)(y);
                E.current = y;
                let C = (0, eF.d)(0),
                    R = (0, o.useRef)(!1),
                    [T, P] = (0, o.useState)(!1),
                    z = (0, o.useRef)([]),
                    A = (0, o.useRef)(null),
                    Y = (0, o.useRef)(m);
                Y.current = m;
                let I = h.uw.length,
                    G = eu(t),
                    {
                        ow: L,
                        oh: _
                    } = ex(t),
                    q = (e => {
                        let {
                            ow: t,
                            oh: a
                        } = ex(e);
                        return {
                            x: e.Rw - t / 2,
                            y: a / 2
                        }
                    })(t),
                    F = i && a > 0,
                    O = (0, o.useCallback)(() => {
                        var e, t;
                        let a = Y.current;
                        if (null === a) return;
                        let n = null == (e = A.current) ? void 0 : e.contains(document.activeElement);
                        x(null), f(a), n && (null == (t = z.current[a]) || t.focus({
                            preventScroll: !0
                        }))
                    }, []),
                    U = (0, o.useCallback)(() => {
                        w(!0), O()
                    }, [O]);
                (0, o.useEffect)(() => {
                    if (null === m) return;
                    let e = e => "Escape" === e.key && U();
                    window.addEventListener("keydown", e);
                    let t = R.current ? 0 : window.setTimeout(() => {
                        var e;
                        return null == (e = document.getElementById(eD(h.uw[m]))) ? void 0 : e.focus({
                            preventScroll: !0
                        })
                    }, 800);
                    return () => {
                        window.removeEventListener("keydown", e), window.clearTimeout(t)
                    }
                }, [m, U]), (0, o.useEffect)(() => c(null !== m), [m, c]), (0, o.useEffect)(() => {
                    !b && F && (r && null === Y.current ? (R.current = !0, P(!0), x(0)) : !r && null !== Y.current && R.current && O())
                }, [r, b, F, O]), (0, o.useEffect)(() => {
                    if (!T || null === m) return;
                    let e = (0, eU.OQ)(0),
                        t = () => C.set(Math.max(e.get(), s.get())),
                        a = (0, eW.i)(e, 1, {
                            duration: 1.4,
                            ease: "linear",
                            onUpdate: t
                        }),
                        n = s.on("change", t);
                    return t(), () => {
                        a.stop(), n(), C.set(0)
                    }
                }, [T, m, s, C]), (0, o.useEffect)(() => {
                    let e = e => {
                        (e.movementX || e.movementY) && (N.current = performance.now())
                    };
                    return window.addEventListener("pointermove", e, {
                        passive: !0
                    }), () => window.removeEventListener("pointermove", e)
                }, []), (0, o.useEffect)(() => {
                    if (b || !F) return;
                    let e = window.setTimeout(() => {
                        if ((null !== M.current || E.current) && performance.now() - N.current < 3e3) return void S(e => e + 1);
                        R.current = !0, P(!1), f(m), x(null === m ? 0 : (m + 1) % a)
                    }, (null === m ? 1.4 : 3.6) * 1e3);
                    return () => window.clearTimeout(e)
                }, [b, F, m, a, k]), (0, o.useEffect)(() => {
                    l || O()
                }, [l, O]), (0, o.useEffect)(() => {
                    if (null === p) return;
                    let e = window.setTimeout(() => f(null), 600);
                    return () => window.clearTimeout(e)
                }, [p]), (0, o.useEffect)(() => {
                    v.current = a, a || u(null), null !== Y.current && Y.current >= a && O()
                }, [a, O]);
                let W = null !== m ? h.uw[m] : null;
                return (0, n.jsxs)("div", {
                    className: "absolute inset-0",
                    onPointerDown: e => {
                        e.target === e.currentTarget && null !== m && U()
                    },
                    children: [h.uw.map((e, r) => {
                        var s;
                        let i = m === r,
                            l = r >= a ? ((e, t) => {
                                let {
                                    Rw: a,
                                    Rh: n
                                } = e, {
                                    ch: r
                                } = t;
                                return {
                                    x: .42 * a,
                                    y: n + r,
                                    rotate: 0,
                                    z: 0,
                                    opacity: 0
                                }
                            })(t, G) : null !== m && m !== r ? ((e, t, a, n) => {
                                let {
                                    Rw: r,
                                    Rh: s
                                } = a, {
                                    ch: i
                                } = n;
                                return { ...eh(e, t, .24 * r, .5 * s, 10, 1.5 * i),
                                    z: e
                                }
                            })(r < m ? r : r - 1, I - 1, t, G) : em(r, I, t, G),
                            o = i ? {
                                x: q.x - G.cw / 2,
                                y: q.y - G.ch / 2,
                                rotate: 0,
                                scale: _ / G.ch,
                                opacity: 1
                            } : {
                                x: l.x - G.cw / 2,
                                y: l.y - G.ch / 2,
                                rotate: l.rotate,
                                scale: 1,
                                opacity: null != (s = l.opacity) ? s : 1
                            },
                            c = i && T,
                            h = c ? {
                                duration: 0
                            } : i ? {
                                duration: .38,
                                ease: g.ng
                            } : r >= a ? {
                                duration: .2
                            } : {
                                duration: r >= v.current ? .7 : .38,
                                ease: g.OZ,
                                delay: .12 * (p === r)
                            };
                        return (0, n.jsx)(ea.PY1.button, {
                            ref: e => {
                                z.current[r] = e
                            },
                            type: "button",
                            "aria-label": "".concat(e.name, ", ").concat(e.length, ". ").concat(e.covers),
                            "aria-expanded": i,
                            tabIndex: F && r < a && !i ? 0 : -1,
                            "data-lifted": F && r < a && !i && d === r ? "" : void 0,
                            className: "hg-deck-slot absolute left-0 top-0",
                            style: {
                                width: G.cw,
                                height: G.ch,
                                zIndex: i ? 60 : l.z,
                                pointerEvents: F && r < a && !i ? "auto" : "none",
                                ...el(e, G.cw)
                            },
                            initial: !1,
                            animate: o,
                            transition: h,
                            onPointerEnter: () => u(r),
                            onPointerLeave: () => u(e => e === r ? null : e),
                            onFocus: e => e.currentTarget.matches(":focus-visible") && u(r),
                            onBlur: () => u(e => e === r ? null : e),
                            onClick: () => {
                                R.current = !1, P(!1), w(!0), u(null), f(m), x(r)
                            },
                            children: (0, n.jsx)(ea.PY1.span, {
                                className: "absolute inset-0 will-change-transform",
                                style: {
                                    transformPerspective: 1100
                                },
                                initial: !1,
                                animate: {
                                    rotateY: 90 * !!i
                                },
                                transition: c ? {
                                    duration: 0
                                } : i ? {
                                    duration: .38,
                                    ease: g.El
                                } : {
                                    duration: .38,
                                    ease: g.OZ,
                                    delay: .12 * (p === r)
                                },
                                children: (0, n.jsx)("span", {
                                    className: "hg-card-lift",
                                    children: (0, n.jsx)(eo, {
                                        round: e
                                    })
                                })
                            })
                        }, e.name)
                    }), T && null !== m && (0, n.jsx)(eZ, {
                        round: h.uw[m],
                        from: em(m, I, t, G),
                        to: {
                            x: q.x,
                            y: q.y,
                            rotate: 0,
                            z: 60
                        },
                        cw: G.cw,
                        ch: G.ch,
                        scale: _ / G.ch,
                        progress: C
                    }), (0, n.jsx)(eH.N, {
                        children: W && (0, n.jsx)(eX, {
                            panelRef: A,
                            headingId: eD(W),
                            progress: T ? C : null,
                            style: {
                                left: q.x - L / 2,
                                top: q.y - _ / 2,
                                width: L,
                                height: _
                            },
                            onReading: j,
                            children: (0, n.jsx)(ec, {
                                round: W,
                                width: L,
                                compact: _ < 520,
                                headingId: eD(W),
                                onClose: U
                            })
                        }, W.name)
                    })]
                })
            }

            function eX(e) {
                let {
                    panelRef: t,
                    headingId: a,
                    progress: r,
                    style: s,
                    onReading: i,
                    children: l
                } = e, c = (0, eF.d)(-90), d = (0, eJ.tF)();
                return (0, o.useEffect)(() => {
                    if (!d) return;
                    if (!r) {
                        let e = (0, eW.i)(c, 0, {
                            delay: .38,
                            duration: .42,
                            ease: g.OZ
                        });
                        return () => e.stop()
                    }
                    let e = () => c.set(-90 * (1 - (0, g.vT)((0, g.aJ)(r.get(), .475, 1))));
                    return e(), r.on("change", e)
                }, [d, r, c]), (0, n.jsx)(ea.PY1.section, {
                    ref: t,
                    "aria-labelledby": a,
                    className: "absolute z-[70] will-change-transform",
                    style: { ...s,
                        transformPerspective: 1100,
                        rotateY: c
                    },
                    exit: {
                        rotateY: -90,
                        transition: {
                            duration: .16,
                            ease: g.El
                        }
                    },
                    onPointerEnter: () => i(!0),
                    onPointerLeave: () => i(!1),
                    children: l
                })
            }

            function eZ(e) {
                let {
                    round: t,
                    from: a,
                    to: r,
                    cw: s,
                    ch: i,
                    scale: l,
                    progress: o
                } = e, c = e => (0, g.Rl)((0, g.aJ)(e, 0, .475)), d = (0, eB.G)(o, e => (0, g.Cc)(a.x, r.x, c(e)) - s / 2), u = (0, eB.G)(o, e => (0, g.Cc)(a.y, r.y, c(e)) - i / 2), h = (0, eB.G)(o, e => (0, g.Cc)(a.rotate, 0, c(e))), m = (0, eB.G)(o, e => (0, g.Cc)(1, l, c(e))), x = (0, eB.G)(o, e => 90 * (0, g.aJ)(e, 0, .475) ** 2), p = (0, eB.G)(o, e => e < .475 ? "visible" : "hidden");
                return (0, n.jsx)(ea.PY1.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute left-0 top-0",
                    style: {
                        width: s,
                        height: i,
                        zIndex: 60,
                        x: d,
                        y: u,
                        rotate: h,
                        scale: m,
                        visibility: p,
                        ...el(t, s)
                    },
                    children: (0, n.jsx)(ea.PY1.span, {
                        className: "absolute inset-0 will-change-transform",
                        style: {
                            transformPerspective: 1100,
                            rotateY: x
                        },
                        children: (0, n.jsx)("span", {
                            className: "hg-card-lift",
                            style: {
                                filter: "none"
                            },
                            children: (0, n.jsx)(eo, {
                                round: t
                            })
                        })
                    })
                })
            }

            function eQ() {
                let {
                    geo: e
                } = (0, v.ar)(), t = (0, M.nV)("deckPrompt"), a = (0, o.useRef)(null), [r, s] = (0, o.useState)(0), [i, l] = (0, o.useState)(!1), c = (0, eF.d)(0), [d, u] = (0, o.useState)(!1), [x, p] = (0, o.useState)(!1), [f, b] = (0, o.useState)(!1);
                (0, v.HK)((0, o.useCallback)(e => {
                    let t = (0, g.Rl)((0, g.aJ)(e, v.T.deck[0], v.T.deck[0] + .25)) * (1 - (0, g.aJ)(e, v.T.deck[1] - .2, v.T.deck[1]));
                    (0, m.WU)(a.current, t, "translateY(".concat((1 - t) * 24, "px)")), u(t > .6), p(t > 0);
                    let n = (0, g.aJ)(e, ...v.T.deal);
                    s(n > 0 ? 1 + Math.floor(n * (h.uw.length - 1) + 1e-6) : 0), l(e >= v.T.reveal[0]), c.set((0, g.aJ)(e, ...v.T.reveal))
                }, [c]));
                let w = {
                    Rw: e.boxL.w,
                    Rh: e.bottom - e.contentTop - 60,
                    openRh: e.bottom - e.contentTop
                };
                return (0, n.jsxs)("div", {
                    ref: a,
                    role: "region",
                    "aria-label": "The six rounds",
                    className: "absolute z-10",
                    style: {
                        left: e.boxL.x,
                        top: e.contentTop,
                        width: w.Rw,
                        height: w.Rh + 60,
                        opacity: 0,
                        visibility: "hidden",
                        pointerEvents: d ? "auto" : "none"
                    },
                    children: [(0, n.jsx)("div", {
                        className: "absolute inset-x-0 top-0 z-10",
                        style: {
                            height: w.Rh
                        },
                        children: (0, n.jsx)(eV, {
                            box: w,
                            dealt: r,
                            revealed: i,
                            turn: c,
                            active: d,
                            shown: x,
                            onOpenChange: b
                        })
                    }), (0, n.jsx)("p", {
                        className: "absolute -translate-x-1/2 whitespace-nowrap font-serif text-[clamp(22px,1.9vw,28px)] leading-[1.15] tracking-[-0.012em] text-[var(--hg-ink)] transition-opacity duration-300",
                        style: {
                            left: .42 * w.Rw,
                            top: function(e, t) {
                                let a = eu(e),
                                    {
                                        y: n,
                                        rotate: r
                                    } = em(t / 2, t, e, a),
                                    s = ed(Math.abs(r));
                                return n + a.ch / 2 * Math.cos(s) + a.cw / 2 * Math.sin(s)
                            }(w, h.uw.length) + 64,
                            opacity: f || !r ? 0 : 1
                        },
                        children: (0, n.jsx)(I.UG, {
                            line: t,
                            oneLine: !0
                        })
                    })]
                })
            }
            let eK = (0, a(67909).default)(() => a.e(81352).then(a.bind(a, 81352)), {
                loadableGenerated: {
                    webpack: () => [81352]
                }
            });

            function e$() {
                let e = (0, o.useRef)(null),
                    [t, a] = (0, o.useState)(!1);
                return (0, v.HK)((0, o.useCallback)(t => {
                    t > v.T.deck[1] - .5 && a(!0);
                    let n = (0, g.Rl)((0, g.aJ)(t, v.T.turn2[0] + .1, v.T.turn2[1]));
                    (0, m.WU)(e.current, n, "translateY(".concat((1 - n) * 28, "px)"))
                }, [])), (0, o.useEffect)(() => (0, x.dV)(() => {
                    (0, ef.kR)(), (0, o.startTransition)(() => a(!0))
                }), []), (0, n.jsx)("div", {
                    ref: e,
                    role: "region",
                    "aria-label": "A sample MAANG report",
                    className: "pointer-events-none absolute inset-0 z-10",
                    style: {
                        opacity: 0,
                        visibility: "hidden"
                    },
                    children: (0, n.jsx)(eK, {
                        sheet: (0, ef.zF)(t)
                    })
                })
            }

            function e0(e) {
                let {
                    staged: t,
                    compact: a
                } = e, [r] = (0, o.useState)(eO.i), s = (0, M.nV)("hero"), i = (0, M.nV)("heroLede"), l = (0, M.nV)("resumeLine"), c = (0, M.nV)("interviewLine"), d = (0, M.nV)("reportLine"), {
                    antialias: u
                } = (0, M.b)().settings, h = t ? v.T.end : v.pJ[a ? "compact" : "wide"], p = (0, o.useRef)(null), f = (0, o.useRef)(null), b = (0, o.useRef)(null), w = (0, o.useRef)(null), y = (0, o.useRef)(null), j = (0, o.useRef)(null), N = (0, o.useRef)(null), k = (0, o.useRef)([]), S = (0, o.useRef)(null), C = (0, o.useRef)(null), [R, T] = (0, o.useState)(0), P = (0, eF.d)(0), z = (0, eF.d)(0), A = (0, eF.d)(.28), Y = (0, eF.d)(.4), G = (0, eF.d)(0), L = (0, eF.d)(0), _ = (0, eF.d)(0), [q, F] = (0, o.useState)(() => (0, v.uN)(1440, 900)), O = (0, o.useRef)(q);
                O.current = q;
                let U = R ? Math.min(1, (q.bottom - q.contentTop) / R) : 1,
                    W = (0, o.useRef)(U);
                W.current = U;
                let H = (0, o.useMemo)(() => ({
                        p: _,
                        geo: q
                    }), [_, q]),
                    [J, B] = (0, o.useState)("off"),
                    [D, V] = (0, o.useState)(!1);
                (0, o.useEffect)(() => t ? (0, x.dV)(() => V(!0), 4e3) : void 0, [t]);
                let X = (0, o.useCallback)(e => {
                        let a = e * h;
                        _.set(a);
                        let n = O.current,
                            r = (0, g.Rl)((0, g.aJ)(a, ...v.T.heroOut));
                        if ((0, m.WU)(b.current, 1 - r, "translateY(".concat(-(56 * r), "px)")), b.current && (b.current.style.pointerEvents = r > .5 ? "none" : "auto"), (0, m.WU)(y.current, (0, g.aJ)(a, ...v.T.meetIn) * (t ? 1 - (0, g.aJ)(a, ...v.T.meetOut) : 1), "", {
                                blur: 10
                            }), w.current && (w.current.style.opacity = String(t ? 1 - (0, g.aJ)(a, ...v.T.toRight) : 1)), !t) return;
                        let s = (0, g.Rl)((0, g.aJ)(a, ...v.T.turn1));
                        j.current && (j.current.style.left = "".concat((0, g.Cc)(n.boxR.x, n.boxL.x, s), "px"), j.current.style.width = "".concat((0, g.Cc)(n.boxR.w, n.boxL.w, s), "px"));
                        let i = (0, g.aJ)(a, ...v.T.resumeLine);
                        (0, m.WU)(N.current, i, "", {
                            blur: 6
                        });
                        let l = (0, m.LQ)(a, v.T.turn1),
                            o = (0, m.LQ)(a, v.T.turn2);
                        (0, m.CL)(k.current, [i * (1 - l.out), l.in * (1 - o.out), o.in], [l.out > 0, o.out > 0, !1], {
                            blurFirst: 6,
                            still: [l.out > 0, 0 === o.out, !1]
                        });
                        let c = (0, g.Rl)((0, g.aJ)(a, ...v.T.reelIn)),
                            d = (0, g.aJ)(a, v.T.turn1[0], v.T.turn1[0] + .2);
                        (0, m.WU)(S.current, (0, g.aJ)(a, v.T.reelIn[0], v.T.reelIn[0] + .3) * (1 - d), "translateY(".concat((1 - c) * n.H * .6 - 40 * d, "px) scale(").concat(W.current, ")")), S.current && (S.current.style.pointerEvents = c > .9 && d < .5 ? "auto" : "none"), B(a < v.T.toRight[0] - .05 ? "off" : a > v.T.reelIn[0] && a < v.T.turn1[1] ? "playing" : "mounted");
                        let u = (0, g.Rl)((0, g.aJ)(a, ...v.T.lineOut));
                        j.current && (j.current.style.opacity = String(1 - u), j.current.style.transform = u ? "translateY(".concat(-(24 * u), "px)") : "", j.current.style.visibility = u > .99 ? "hidden" : "visible"), C.current && (C.current.style.opacity = String((1 - (0, g.aJ)(a, ...v.T.fade)) ** 2))
                    }, [t, h, _]),
                    Z = (0, x.Ez)(p, X);
                return (0, o.useEffect)(() => {
                    let e = 0,
                        a = -1,
                        n = () => {
                            var r;
                            e = requestAnimationFrame(n);
                            let s = O.current,
                                {
                                    W: i,
                                    H: l
                                } = s,
                                o = Z.current * h,
                                c = {
                                    cx: i / 2,
                                    cy: l / 2,
                                    r: (0, E.cW)((0, g.Cc)(.28, 1.46, (0, g.Rl)((0, g.aJ)(o, ...v.T.gather))), Math.min(i, l))
                                },
                                d = null;
                            if (t) {
                                let e = (0, g.aJ)(o, ...v.T.wrap);
                                if (o < v.T.wrap[0] - .3) c = (0, E.X2)(c, s.right, (0, g.Rl)((0, g.aJ)(o, ...v.T.toRight)), i, l, 1);
                                else if (o < v.T.wrap[1] + .3) {
                                    let t = (0, g.Rl)(e),
                                        a = s.out - s.arc,
                                        n = { ...s.right,
                                            cx: s.right.cx + s.arc * t + a * t ** 3
                                        },
                                        r = { ...s.left,
                                            cx: s.left.cx - s.arc * (1 - t) - a * (1 - t) ** 3
                                        };
                                    [c, d] = e < .5 ? [n, r] : [r, n]
                                } else c = s.left;
                                let t = +(e >= .5);
                                t !== a && (-1 !== a && L.set(L.get() + 1), a = t)
                            }
                            let u = (0, E.vT)(c, i, l);
                            A.set(u.zoom), P.set(u.panX), z.set(u.panY), G.set(d ? d.cx - c.cx : 0), Y.set((0, g.qE)(null != (r = c.glow) ? r : (0, g.Cc)(.4, 1, (0, g.Rl)((0, g.aJ)(o, .04, .8)))) * (1 - (0, g.aJ)(o, ...v.T.fade)))
                        },
                        r = new IntersectionObserver(t => {
                            let [a] = t;
                            cancelAnimationFrame(e), (null == a ? void 0 : a.isIntersecting) && (e = requestAnimationFrame(n))
                        });
                    return p.current && r.observe(p.current), () => {
                        cancelAnimationFrame(e), r.disconnect()
                    }
                }, [t, h, Z, L, G, Y, P, z, A]), (0, o.useLayoutEffect)(() => {
                    let e = f.current;
                    if (!e) return;
                    let t = () => F((0, v.uN)(e.clientWidth, e.clientHeight));
                    t();
                    let a = new ResizeObserver(t);
                    return a.observe(e), () => a.disconnect()
                }, []), (0, o.useEffect)(() => {
                    let e = S.current;
                    if (!e) return;
                    let t = new ResizeObserver(() => T(e.offsetHeight));
                    return t.observe(e), () => t.disconnect()
                }, [t]), (0, o.useEffect)(() => X(Z.current), [X, Z, q, U, l, c, d]), (0, n.jsx)("section", {
                    ref: p,
                    id: "home-story",
                    "aria-label": "Hiregram",
                    className: "relative",
                    style: {
                        height: "".concat((h + 1) * 100, "svh")
                    },
                    children: (0, n.jsxs)("div", {
                        ref: f,
                        className: "sticky top-0 h-[100svh] w-full overflow-hidden",
                        children: [(0, n.jsx)("div", {
                            className: "pointer-events-none absolute inset-0",
                            children: (0, n.jsx)(E.yW, {
                                panX: P,
                                panY: z,
                                zoom: A,
                                glow: Y,
                                twin: G,
                                jump: L,
                                particleCount: r.particleCount,
                                maxPixelRatio: r.maxPixelRatio,
                                antialias: u,
                                className: "absolute inset-0 h-full w-full"
                            })
                        }), (0, n.jsx)("div", {
                            ref: w,
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-0 bg-[radial-gradient(42%_32%_at_50%_47%,rgb(0_0_0/0.55),transparent_75%)]"
                        }), (0, n.jsxs)("div", {
                            ref: b,
                            className: "absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center",
                            children: [(0, n.jsx)("h1", {
                                className: "text-balance font-serif text-[clamp(40px,6.6vw,104px)] font-normal leading-[1.04] tracking-[-0.03em] text-[var(--hg-ink)] max-[640px]:text-[clamp(40px,11.4vw,48px)] lg:whitespace-nowrap",
                                children: (0, n.jsx)(I.lx, {
                                    text: s[0]
                                })
                            }), (0, n.jsx)("p", {
                                className: "mt-5 max-w-[46ch] text-balance text-[clamp(16px,1.35vw,20px)] lg:max-w-none lg:whitespace-nowrap leading-[1.45] text-[var(--hg-dim)]",
                                children: i[0]
                            }), (0, n.jsx)(I.L3, {
                                className: "mt-9"
                            })]
                        }), (0, n.jsx)("div", {
                            ref: y,
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-x-0 top-[77%] z-10 text-center font-serif text-[clamp(52px,6vw,92px)] leading-none tracking-[-0.025em] text-[var(--hg-ink)]",
                            style: {
                                opacity: 0,
                                visibility: "hidden"
                            },
                            children: "Meet Sara"
                        }), t && (0, n.jsxs)(v.KK.Provider, {
                            value: H,
                            children: [(0, n.jsxs)("h2", {
                                ref: j,
                                className: "absolute z-20 m-0 font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)]",
                                style: {
                                    top: q.top,
                                    left: q.boxR.x,
                                    width: q.boxR.w,
                                    fontSize: q.font
                                },
                                children: [(0, n.jsx)("span", {
                                    ref: N,
                                    className: "absolute left-0 top-0",
                                    style: {
                                        opacity: 0,
                                        visibility: "hidden"
                                    },
                                    children: "Sara"
                                }), (0, n.jsx)("span", {
                                    className: "grid",
                                    children: [l, c, d].map((e, t) => (0, n.jsxs)("span", {
                                        ref: e => {
                                            k.current[t] = e
                                        },
                                        "aria-hidden": t > 0,
                                        className: "[grid-area:1/1]",
                                        style: {
                                            opacity: 0,
                                            visibility: "hidden"
                                        },
                                        children: [(0, n.jsx)("span", {
                                            className: "invisible",
                                            children: "Sara"
                                        }), " ", (0, n.jsx)(I.UG, {
                                            line: e
                                        })]
                                    }, t))
                                })]
                            }), (0, n.jsxs)("div", {
                                ref: C,
                                className: "pointer-events-none absolute inset-0",
                                children: [(0, n.jsx)(ey, {
                                    reelRef: S,
                                    mounted: D || "off" !== J,
                                    play: "playing" === J,
                                    className: "absolute z-10 origin-top-left",
                                    style: {
                                        top: q.contentTop,
                                        left: q.boxR.x,
                                        width: q.boxR.w,
                                        opacity: 0,
                                        visibility: "hidden"
                                    }
                                }), (0, n.jsx)(eQ, {}), (0, n.jsx)(e$, {})]
                            })]
                        })]
                    })
                })
            }

            function e1(e) {
                let {
                    labEnabled: t
                } = e;
                return (0, n.jsx)(M.DP, {
                    enabled: t,
                    children: (0, n.jsx)(r.x, {
                        reducedMotion: "user",
                        children: (0, n.jsx)(e2, {})
                    })
                })
            }

            function e2() {
                let e = (0, s.U)(v.eV, !0),
                    t = (0, s.U)("(prefers-reduced-motion: reduce)"),
                    a = e && !t;
                return (0, n.jsxs)("main", {
                    className: "hg-home relative w-full bg-black text-[var(--hg-ink)]",
                    children: [(0, n.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "html{scroll-behavior:auto!important}"
                        }
                    }), (0, n.jsx)(i.z, {}), (0, n.jsxs)("div", {
                        className: "relative z-[2]",
                        children: [(0, n.jsx)(e0, {
                            staged: a,
                            compact: !e
                        }), !a && (0, n.jsx)(ej, {
                            compact: !e
                        }), (0, n.jsx)(W, {
                            pinned: a
                        }), (0, n.jsx)(ee.SiteFooter, {})]
                    }), (0, n.jsx)(eq, {})]
                })
            }
            a(46454)
        },
        74821: (e, t, a) => {
            "use strict";
            a.d(t, {
                z: () => r
            });
            var n = a(95155);

            function r() {
                return (0, n.jsxs)("div", {
                    "aria-hidden": !0,
                    className: "pointer-events-none fixed inset-0 z-[1]",
                    children: [(0, n.jsx)("div", {
                        className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]"
                    }), (0, n.jsx)("div", {
                        className: "absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent"
                    }), (0, n.jsx)("div", {
                        className: "absolute inset-0 opacity-[0.05] mix-blend-overlay",
                        style: {
                            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                            backgroundRepeat: "repeat"
                        }
                    })]
                })
            }
        },
        75535: (e, t, a) => {
            "use strict";
            a.d(t, {
                SiteFooter: () => g
            });
            var n = a(95155),
                r = a(52619),
                s = a.n(r),
                i = a(12115),
                l = a(18331),
                o = a(99705),
                c = a(74166),
                d = a(6061),
                u = a(74782),
                h = a(98795);
            let m = [{
                    name: "LinkedIn",
                    href: h.DX
                }, {
                    name: "X",
                    href: h.Pt
                }, {
                    name: "YouTube",
                    href: h.OE
                }, {
                    name: "Instagram",
                    href: h.f$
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
                        href: "mailto:".concat(h.Te)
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
            let p = {
                    LinkedIn: l.A,
                    X: o.A,
                    YouTube: c.A,
                    Instagram: d.A
                },
                f = "text-meta text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)] max-[1024px]:-my-2.5 max-[1024px]:inline-block max-[1024px]:py-2.5";

            function g() {
                let e = (0, i.useRef)(null),
                    t = new Date().getFullYear();
                return (0, n.jsxs)("footer", {
                    className: "hg-site-foot relative overflow-hidden border-t border-[var(--hg-line)]",
                    onPointerMove: t => {
                        let a = e.current;
                        if (!a) return;
                        let n = a.getBoundingClientRect();
                        a.style.setProperty("--mx", "".concat(t.clientX - n.left, "px")), a.style.setProperty("--my", "".concat(t.clientY - n.top, "px"))
                    },
                    children: [(0, n.jsxs)("div", {
                        className: "mx-auto max-w-[1180px] px-5 pt-12 sm:px-10",
                        children: [(0, n.jsxs)("div", {
                            className: "grid grid-cols-2 gap-x-6 gap-y-10 md:flex md:justify-between md:gap-12",
                            children: [(0, n.jsxs)("div", {
                                className: "col-span-2 grid max-w-sm content-start gap-5",
                                children: [(0, n.jsxs)("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [(0, n.jsx)(u.g, {
                                        className: "h-7 w-7 text-white"
                                    }), (0, n.jsx)("span", {
                                        className: "text-xl font-semibold tracking-tight text-[var(--hg-ink)]",
                                        children: "hiregram"
                                    })]
                                }), (0, n.jsx)("p", {
                                    className: "text-meta text-[var(--hg-dim)]",
                                    children: "The resume that gets you shortlisted, and the interview that gets you hired, both with Sara."
                                }), (0, n.jsx)("ul", {
                                    className: "flex items-center gap-2",
                                    "aria-label": "Hiregram elsewhere",
                                    children: m.map(e => {
                                        let t = p[e.name];
                                        return (0, n.jsx)("li", {
                                            children: (0, n.jsx)("a", {
                                                href: e.href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                "aria-label": e.name,
                                                className: "grid h-9 w-9 place-items-center rounded-full border border-[var(--hg-line-strong)] text-[var(--hg-dim)] transition-colors hover:border-[var(--hg-dim)] hover:text-[var(--hg-ink)] max-[1024px]:h-11 max-[1024px]:w-11",
                                                children: (0, n.jsx)(t, {
                                                    className: "h-4 w-4"
                                                })
                                            })
                                        }, e.name)
                                    })
                                })]
                            }), x.map(e => (0, n.jsxs)("div", {
                                className: "md:w-max min-[768px]:max-[1024px]:shrink-0",
                                children: [(0, n.jsx)("h3", {
                                    className: "text-eyebrow uppercase text-[var(--hg-faint)]",
                                    children: e.heading
                                }), (0, n.jsx)("ul", {
                                    className: "mt-5 space-y-3",
                                    children: e.links.map(e => (0, n.jsx)("li", {
                                        children: e.href.startsWith("mailto:") || e.href.endsWith(".xml") ? (0, n.jsx)("a", {
                                            href: e.href,
                                            className: f,
                                            children: e.label
                                        }) : (0, n.jsx)(s(), {
                                            href: e.href,
                                            className: f,
                                            children: e.label
                                        })
                                    }, e.label))
                                })]
                            }, e.heading))]
                        }), (0, n.jsxs)("div", {
                            className: "mt-10 flex flex-col gap-3 border-t border-[var(--hg-line)] pt-7 text-caption text-[var(--hg-faint)] sm:flex-row sm:items-center sm:justify-between",
                            children: [(0, n.jsxs)("span", {
                                children: ["\xa9 ", t, " ", h.yy, ". ", h.y, "."]
                            }), (0, n.jsx)("a", {
                                href: "mailto:".concat(h.Te),
                                className: "transition-colors hover:text-[var(--hg-dim)]",
                                children: h.Te
                            })]
                        })]
                    }), (0, n.jsx)("span", {
                        ref: e,
                        "aria-hidden": !0,
                        className: "hg-site-wordmark mt-8",
                        children: "hiregram"
                    })]
                })
            }
        },
        79450: (e, t, a) => {
            "use strict";

            function n() {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
                    a = window.matchMedia("(min-width: 768px)").matches,
                    n = null != (e = navigator.hardwareConcurrency) ? e : 8,
                    r = navigator.deviceMemory,
                    s = n <= 4 || void 0 !== r && r <= 2;
                return {
                    particleCount: Math.round((a ? s ? 95e3 : 16e4 : s ? 32e3 : 6e4) * t),
                    maxPixelRatio: s ? 1.5 : 2
                }
            }
            a.d(t, {
                i: () => n
            })
        },
        80282: (e, t, a) => {
            "use strict";
            a.r(t), a.d(t, {
                LandingExperience: () => ey
            });
            var n = a(95155),
                r = a(67909),
                s = a(12115),
                i = a(93048),
                l = a(99770),
                o = a(61306),
                c = a(71878),
                d = a(48453);
            let u = [0, .13, .25, .5, .6, .75, 1],
                h = [0, .35, .6, 1];
            var m = a(79450),
                x = a(74821),
                p = a(41407),
                f = a(52619),
                g = a.n(f),
                v = a(64269);

            function b(e) {
                let {
                    children: t,
                    className: a
                } = e;
                return (0, n.jsxs)("span", {
                    className: (0, v.cn)("inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45", a),
                    children: [(0, n.jsx)("span", {
                        className: "h-1 w-1 rounded-full bg-white/45"
                    }), t]
                })
            }
            let w = {
                hidden: {
                    opacity: 0,
                    y: 22,
                    filter: "blur(6px)"
                },
                show: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                        duration: .85,
                        ease: [.16, 1, .3, 1]
                    }
                }
            };

            function y(e) {
                let {
                    children: t,
                    className: a,
                    delay: r = 0
                } = e;
                return (0, n.jsx)(o.PY1.div, {
                    variants: w,
                    initial: "hidden",
                    whileInView: "show",
                    viewport: {
                        once: !0,
                        amount: .4
                    },
                    transition: {
                        delay: r
                    },
                    className: a,
                    children: t
                })
            }

            function j(e) {
                let {
                    href: t,
                    children: a,
                    variant: r = "primary",
                    className: s
                } = e, i = "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium transition-all duration-200 active:scale-[0.98]", l = "primary" === r ? "bg-white text-black hover:bg-white/90 shadow-[0_6px_30px_-12px_rgba(255,255,255,0.4)]" : "border border-white/15 bg-white/[0.02] text-white/85 backdrop-blur-sm hover:border-white/35 hover:bg-white/[0.06] hover:text-white";
                return /^https?:\/\//.test(t) ? (0, n.jsx)("a", {
                    href: t,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: (0, v.cn)(i, l, s),
                    children: a
                }) : (0, n.jsx)(g(), {
                    href: t,
                    className: (0, v.cn)(i, l, s),
                    children: a
                })
            }
            var N = a(94528),
                k = a(98795);
            let S = {
                    eyebrow: "Voice AI-powered mock interviews",
                    title: "Interview like never before.",
                    subtitle: "An AI agent that interviews you like a human, then tells you how to grow and get better.",
                    primary: {
                        label: N.Dv.primaryCta,
                        href: N.n6
                    },
                    secondary: {
                        label: N.Dv.secondaryCta,
                        href: k.X
                    }
                },
                M = "font-medium leading-[1.05] tracking-tight text-white text-[clamp(2rem,5vw,4.25rem)] whitespace-normal sm:whitespace-nowrap",
                E = "mx-auto mt-6 text-white/70 text-[clamp(0.9rem,1.5vw,1.125rem)] whitespace-normal sm:whitespace-nowrap",
                C = "mt-9 flex flex-wrap items-center justify-center gap-3",
                R = [.16, 1, .3, 1];

            function T(e) {
                let {
                    children: t
                } = e;
                return (0, n.jsx)("span", {
                    className: "inline-flex items-center font-mono text-[11px] uppercase tracking-[0.28em] text-white/85",
                    children: t
                })
            }

            function P() {
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(j, {
                        href: S.primary.href,
                        children: S.primary.label
                    }), (0, n.jsx)(j, {
                        href: S.secondary.href,
                        variant: "ghost",
                        children: S.secondary.label
                    })]
                })
            }
            let z = {
                hidden: {
                    opacity: 0,
                    y: 26,
                    filter: "blur(8px)"
                },
                show: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                        duration: .9,
                        ease: R
                    }
                }
            };

            function A() {
                return (0, n.jsxs)(o.PY1.div, {
                    initial: "hidden",
                    animate: "show",
                    variants: {
                        show: {
                            transition: {
                                staggerChildren: .12,
                                delayChildren: .08
                            }
                        }
                    },
                    children: [(0, n.jsx)(o.PY1.div, {
                        variants: z,
                        children: (0, n.jsx)(T, {
                            children: S.eyebrow
                        })
                    }), (0, n.jsx)(o.PY1.h1, {
                        variants: z,
                        className: "mt-6 ".concat(M),
                        children: S.title
                    }), (0, n.jsx)(o.PY1.p, {
                        variants: z,
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsx)(o.PY1.div, {
                        variants: z,
                        className: C,
                        children: (0, n.jsx)(P, {})
                    })]
                })
            }
            let Y = {
                hidden: {
                    y: "120%"
                },
                show: {
                    y: "0%",
                    transition: {
                        duration: .8,
                        ease: R
                    }
                }
            };

            function I() {
                let e = S.title.split(" "),
                    t = e.length - 1;
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)(o.PY1.div, {
                        initial: {
                            opacity: 0,
                            y: -8
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .6,
                            ease: R
                        },
                        children: (0, n.jsx)(T, {
                            children: S.eyebrow
                        })
                    }), (0, n.jsx)(o.PY1.h1, {
                        "aria-label": S.title,
                        initial: "hidden",
                        animate: "show",
                        variants: {
                            show: {
                                transition: {
                                    staggerChildren: .09,
                                    delayChildren: .18
                                }
                            }
                        },
                        className: "mt-6 ".concat(M),
                        children: e.map((e, a) => (0, n.jsxs)("span", {
                            className: "inline-block overflow-hidden pb-[0.12em] align-bottom",
                            children: [(0, n.jsx)(o.PY1.span, {
                                variants: Y,
                                className: "inline-block",
                                children: e
                            }), a < t ? "\xa0" : ""]
                        }, "".concat(e, "-").concat(a)))
                    }), (0, n.jsx)(o.PY1.p, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            duration: .9,
                            delay: .55,
                            ease: R
                        },
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsx)(o.PY1.div, {
                        initial: {
                            opacity: 0,
                            scale: .92
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        transition: {
                            duration: .7,
                            delay: .75,
                            ease: R
                        },
                        className: C,
                        children: (0, n.jsx)(P, {})
                    })]
                })
            }
            let G = "\xb7▪/\\<>*+=#{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

            function L(e) {
                let {
                    text: t,
                    className: a,
                    startDelayMs: r = 0,
                    speed: i = .85
                } = e, [l, o] = (0, s.useState)(() => t.replace(/\S/g, "\xb7"));
                return (0, s.useEffect)(() => {
                    let e = 0,
                        a = 0,
                        n = 0,
                        s = performance.now() + r,
                        l = r => {
                            if (r >= s && r - a > 38) {
                                a = r;
                                let e = Math.floor(n += i);
                                if (e >= t.length) return void o(t);
                                o(t.split("").map((t, a) => " " === t ? " " : a < e ? t : G[Math.floor(Math.random() * G.length)]).join(""))
                            }
                            e = requestAnimationFrame(l)
                        };
                    return e = requestAnimationFrame(l), () => cancelAnimationFrame(e)
                }, [t, r, i]), (0, n.jsx)("span", {
                    className: a,
                    children: l
                })
            }

            function _(e) {
                let {
                    text: t,
                    className: a
                } = e, [r, i] = (0, s.useState)(0);
                (0, s.useEffect)(() => {
                    let e = setInterval(() => {
                        i(a => a >= t.length ? (clearInterval(e), a) : a + 1)
                    }, 55);
                    return () => clearInterval(e)
                }, [t]);
                let l = r >= t.length;
                return (0, n.jsxs)("span", {
                    className: a,
                    children: [t.slice(0, r), (0, n.jsx)("span", {
                        className: l ? "animate-pulse" : "",
                        children: "▍"
                    })]
                })
            }

            function q() {
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)(_, {
                        text: S.eyebrow,
                        className: "inline-flex font-mono text-[11px] uppercase tracking-[0.28em] text-white/85"
                    }), (0, n.jsx)("h1", {
                        className: "mt-6 ".concat(M),
                        children: (0, n.jsx)(L, {
                            text: S.title
                        })
                    }), (0, n.jsx)(o.PY1.p, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            duration: .8,
                            delay: 1.5,
                            ease: R
                        },
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsx)(o.PY1.div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .7,
                            delay: 1.75,
                            ease: R
                        },
                        className: C,
                        children: (0, n.jsx)(P, {})
                    })]
                })
            }

            function F() {
                return (0, n.jsxs)(o.PY1.div, {
                    initial: {
                        opacity: 0,
                        scale: 1.08,
                        filter: "blur(14px)"
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)"
                    },
                    transition: {
                        duration: 1.4,
                        ease: R
                    },
                    children: [(0, n.jsx)(T, {
                        children: S.eyebrow
                    }), (0, n.jsx)("h1", {
                        className: "mt-6 ".concat(M),
                        children: S.title
                    }), (0, n.jsx)("p", {
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsxs)("div", {
                        className: C,
                        children: [(0, n.jsx)(o.PY1.div, {
                            initial: {
                                opacity: 0,
                                x: -36
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .7,
                                delay: .95,
                                ease: R
                            },
                            children: (0, n.jsx)(j, {
                                href: S.primary.href,
                                children: S.primary.label
                            })
                        }), (0, n.jsx)(o.PY1.div, {
                            initial: {
                                opacity: 0,
                                x: 36
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .7,
                                delay: 1.05,
                                ease: R
                            },
                            children: (0, n.jsx)(j, {
                                href: S.secondary.href,
                                variant: "ghost",
                                children: S.secondary.label
                            })
                        })]
                    })]
                })
            }

            function O() {
                let e = S.title.split(" "),
                    t = Math.ceil(e.length / 2),
                    a = e.slice(0, t).join(" "),
                    r = e.slice(t).join(" ");
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)(o.PY1.div, {
                        initial: {
                            opacity: 0,
                            y: -14
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .6,
                            ease: R
                        },
                        children: (0, n.jsx)(T, {
                            children: S.eyebrow
                        })
                    }), (0, n.jsxs)("h1", {
                        "aria-label": S.title,
                        className: "mt-6 ".concat(M),
                        children: [(0, n.jsx)(o.PY1.span, {
                            initial: {
                                opacity: 0,
                                x: -64
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .8,
                                delay: .15,
                                ease: R
                            },
                            className: "inline-block",
                            children: a
                        }), "\xa0", (0, n.jsx)(o.PY1.span, {
                            initial: {
                                opacity: 0,
                                x: 64
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: .8,
                                delay: .3,
                                ease: R
                            },
                            className: "inline-block",
                            children: r
                        })]
                    }), (0, n.jsx)(o.PY1.div, {
                        "aria-hidden": !0,
                        initial: {
                            scaleX: 0
                        },
                        animate: {
                            scaleX: 1
                        },
                        transition: {
                            duration: .9,
                            delay: .5,
                            ease: R
                        },
                        style: {
                            transformOrigin: "center"
                        },
                        className: "mx-auto mt-7 h-px w-40 bg-white/20"
                    }), (0, n.jsx)(o.PY1.p, {
                        initial: {
                            opacity: 0,
                            y: 14
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .8,
                            delay: .7,
                            ease: R
                        },
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsx)(o.PY1.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            duration: .7,
                            delay: .95,
                            ease: R
                        },
                        className: C,
                        children: (0, n.jsx)(P, {})
                    })]
                })
            }

            function U(e) {
                let {
                    version: t
                } = e;
                switch (t) {
                    case 1:
                        return (0, n.jsx)(A, {});
                    case 2:
                        return (0, n.jsx)(I, {});
                    case 3:
                        return (0, n.jsx)(q, {});
                    case 4:
                        return (0, n.jsx)(F, {});
                    case 5:
                        return (0, n.jsx)(O, {});
                    default:
                        return t
                }
            }

            function W() {
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)(T, {
                        children: S.eyebrow
                    }), (0, n.jsx)("h1", {
                        className: "mt-6 ".concat(M),
                        children: S.title
                    }), (0, n.jsx)("p", {
                        className: E,
                        children: S.subtitle
                    }), (0, n.jsx)("div", {
                        className: C,
                        children: (0, n.jsx)(P, {})
                    })]
                })
            }

            function H(e) {
                let {
                    version: t,
                    progress: a
                } = e, r = (0, l.G)(a, [0, .1], [1, 0]), s = (0, l.G)(a, [0, .1], [1, 1.3]), i = (0, l.G)(r, e => e < .15 ? "none" : "auto"), c = (0, p.I)();
                return (0, n.jsxs)(o.PY1.div, {
                    style: {
                        opacity: r,
                        pointerEvents: i
                    },
                    className: "absolute inset-0 z-[8] flex items-center justify-center px-6",
                    children: [(0, n.jsx)("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_82%_46%_at_center,rgba(0,0,0,0.72),rgba(0,0,0,0.32)_55%,transparent_80%)]"
                    }), (0, n.jsx)(o.PY1.div, {
                        style: {
                            scale: s
                        },
                        className: "relative w-full max-w-5xl text-center",
                        children: c ? (0, n.jsx)(W, {}) : (0, n.jsx)(U, {
                            version: t
                        })
                    })]
                })
            }
            let J = [{
                    feature: N.Gv[0],
                    side: "left",
                    level: 0
                }, {
                    feature: N.Gv[2],
                    side: "left",
                    level: 1
                }, {
                    feature: N.Gv[4],
                    side: "left",
                    level: 2
                }, {
                    feature: N.Gv[1],
                    side: "right",
                    level: 0
                }, {
                    feature: N.Gv[3],
                    side: "right",
                    level: 1
                }, {
                    feature: N.Gv[5],
                    side: "right",
                    level: 2
                }],
                B = [.52, .63],
                D = [.29, .5, .71],
                V = {
                    left: .255,
                    right: .745
                };

            function X(e, t, a) {
                let n = t / 2,
                    r = a / 2,
                    s = V[e.side] * t,
                    i = D[e.level] * a,
                    l = s - n,
                    o = i - r,
                    c = Math.hypot(l, o) || 1,
                    d = .235 * a;
                return {
                    sx: n + l / c * d,
                    sy: r + o / c * d,
                    ex: s,
                    ey: i
                }
            }

            function Z(e) {
                let {
                    geom: t,
                    progress: a,
                    index: r
                } = e, s = .29 + .025 * r, i = (0, l.G)(a, [s, s + .04], [0, 1]), c = (0, l.G)(a, [s, s + .012], [0, 1]), d = (0, l.G)(a, [s + .04 - .01, s + .04 + .02], [0, 1]), u = "M ".concat(t.sx, " ").concat(t.sy, " L ").concat(t.sx, " ").concat(t.ey, " L ").concat(t.ex, " ").concat(t.ey);
                return (0, n.jsxs)("g", {
                    children: [(0, n.jsx)(o.PY1.path, {
                        d: u,
                        stroke: "rgba(255,255,255,0.42)",
                        strokeWidth: 1,
                        fill: "none",
                        strokeLinejoin: "round",
                        vectorEffect: "non-scaling-stroke",
                        style: {
                            pathLength: i,
                            opacity: c
                        }
                    }), (0, n.jsx)(o.PY1.circle, {
                        cx: t.ex,
                        cy: t.ey,
                        r: 2.2,
                        fill: "rgba(255,255,255,0.85)",
                        style: {
                            opacity: d
                        }
                    })]
                })
            }

            function Q(e) {
                let {
                    def: t,
                    geom: a,
                    progress: r,
                    index: s,
                    frameWidth: i
                } = e, c = "left" === t.side, d = .29 + .025 * s, u = (0, l.G)(r, [d + .04, d + .04 + .035], [0, 1]), h = (0, l.G)(r, [d + .04, d + .04 + .035], [c ? 14 : -14, 0]), m = c ? {
                    right: i - a.ex + 16,
                    top: a.ey
                } : {
                    left: a.ex + 16,
                    top: a.ey
                };
                return (0, n.jsxs)(o.PY1.div, {
                    style: { ...m,
                        x: h,
                        y: "-50%",
                        opacity: u
                    },
                    className: "absolute w-[clamp(170px,18vw,250px)] ".concat(c ? "text-right" : "text-left"),
                    children: [(0, n.jsx)("h3", {
                        className: "text-[15px] font-medium tracking-tight text-white sm:text-base",
                        children: t.feature.title
                    }), (0, n.jsx)("p", {
                        className: "mt-1.5 text-[12px] leading-snug text-white/55",
                        children: t.feature.body
                    })]
                })
            }

            function K(e) {
                let {
                    progress: t
                } = e, a = (0, s.useRef)(null), [r, i] = (0, s.useState)({
                    w: 0,
                    h: 0
                });
                (0, s.useEffect)(() => {
                    let e = a.current;
                    if (!e) return;
                    let t = () => i({
                        w: e.clientWidth,
                        h: e.clientHeight
                    });
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []);
                let {
                    w: c,
                    h: d
                } = r, u = c > 0 && d > 0, h = (0, l.G)(t, B, [1, 0]);
                return (0, n.jsx)(o.PY1.div, {
                    ref: a,
                    "aria-hidden": !0,
                    "data-nojs-hide": !0,
                    style: {
                        opacity: h
                    },
                    className: "pointer-events-none absolute inset-0 z-[7] hidden md:block",
                    children: u && (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)("svg", {
                            className: "absolute inset-0 h-full w-full",
                            viewBox: "0 0 ".concat(c, " ").concat(d),
                            preserveAspectRatio: "none",
                            fill: "none",
                            children: J.map((e, a) => (0, n.jsx)(Z, {
                                geom: X(e, c, d),
                                progress: t,
                                index: a
                            }, a))
                        }), J.map((e, a) => (0, n.jsx)(Q, {
                            def: e,
                            geom: X(e, c, d),
                            progress: t,
                            index: a,
                            frameWidth: c
                        }, a))]
                    })
                })
            }

            function $(e) {
                let {
                    progress: t,
                    start: a,
                    children: r,
                    className: s
                } = e, i = (0, l.G)(t, [a, a + .05], [0, 1]), c = (0, l.G)(t, [a, a + .05], [18, 0]);
                return (0, n.jsx)(o.PY1.div, {
                    style: {
                        opacity: i,
                        y: c
                    },
                    className: s,
                    children: r
                })
            }

            function ee(e) {
                let {
                    progress: t
                } = e, a = (0, l.G)(t, [.8, .92], [1, 0]);
                return (0, n.jsxs)(o.PY1.div, {
                    "data-nojs-hide": !0,
                    style: {
                        opacity: a
                    },
                    className: "pointer-events-none absolute left-[clamp(28px,7vw,112px)] top-1/2 z-[9] hidden w-[min(44vw,560px)] -translate-y-1/2 md:block",
                    children: [(0, n.jsx)($, {
                        progress: t,
                        start: .56,
                        children: (0, n.jsx)(b, {
                            children: "How it works"
                        })
                    }), (0, n.jsx)($, {
                        progress: t,
                        start: .58,
                        children: (0, n.jsx)("h2", {
                            className: "mt-6 text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white lg:text-5xl",
                            children: N.kj
                        })
                    }), (0, n.jsx)("ol", {
                        className: "mt-10 space-y-1",
                        children: N.vV.map((e, a) => (0, n.jsx)($, {
                            progress: t,
                            start: .61 + .025 * a,
                            children: (0, n.jsxs)("li", {
                                className: "flex gap-5 border-t border-white/10 py-5",
                                children: [(0, n.jsx)("span", {
                                    className: "pt-1 font-mono text-sm text-white/35",
                                    children: e.index
                                }), (0, n.jsxs)("div", {
                                    children: [(0, n.jsx)("h3", {
                                        className: "text-lg font-medium text-white",
                                        children: e.title
                                    }), (0, n.jsx)("p", {
                                        className: "mt-2 max-w-md text-[15px] leading-relaxed text-white/55",
                                        children: e.body
                                    })]
                                })]
                            })
                        }, e.index))
                    })]
                })
            }
            var et = a(53350),
                ea = a(90806);

            function en(e) {
                let {
                    progress: t,
                    start: a,
                    children: r,
                    className: s
                } = e, i = (0, l.G)(t, [a, a + .05], [0, 1]), c = (0, l.G)(t, [a, a + .05], [18, 0]);
                return (0, n.jsx)(o.PY1.div, {
                    style: {
                        opacity: i,
                        y: c
                    },
                    className: s,
                    children: r
                })
            }

            function er(e) {
                let {
                    progress: t,
                    opacity: a
                } = e, [r, i] = (0, s.useState)(!0), l = (0, et.d)(1), c = null != a ? a : l;
                return (0, ea.L)(c, "change", e => {
                    i(!a || e > .05)
                }), (0, s.useEffect)(() => {
                    i(!a || c.get() > .05)
                }, [a, c]), (0, n.jsxs)(o.PY1.div, {
                    "data-nojs-hide": !0,
                    "aria-hidden": !r,
                    style: a ? {
                        opacity: a
                    } : void 0,
                    className: "pointer-events-none absolute inset-x-0 bottom-[6%] top-[49%] z-[9] hidden flex-col items-center justify-center px-6 text-center md:flex",
                    children: [(0, n.jsx)(en, {
                        progress: t,
                        start: .8,
                        children: (0, n.jsx)(b, {
                            children: "What you get"
                        })
                    }), (0, n.jsx)(en, {
                        progress: t,
                        start: .83,
                        children: (0, n.jsx)("h2", {
                            className: "mx-auto mt-5 max-w-2xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white lg:text-5xl",
                            children: N.t4
                        })
                    }), (0, n.jsx)("div", {
                        className: "mt-12 grid w-full max-w-4xl grid-cols-2 gap-y-10 sm:grid-cols-4 sm:gap-x-8",
                        children: N.c7.map((e, a) => (0, n.jsx)(en, {
                            progress: t,
                            start: .86 + .02 * a,
                            children: (0, n.jsxs)("div", {
                                className: "flex flex-col items-center",
                                children: [(0, n.jsx)("span", {
                                    className: "text-5xl font-medium tracking-tight text-white sm:text-6xl",
                                    children: e.value
                                }), (0, n.jsx)("span", {
                                    className: "mt-3 max-w-[14ch] text-[11px] uppercase leading-snug tracking-[0.18em] text-white/45",
                                    children: e.label
                                })]
                            })
                        }, e.label))
                    })]
                })
            }
            var es = a(15239);

            function ei(e) {
                let {
                    variant: t,
                    className: a
                } = e, r = N.FB.logos, s = "hero" === t ? "recognized-by-hero-float" : "recognized-by-orbit-float", i = "".concat(s, "-delay-1"), l = "".concat(s, "-delay-2");
                return (0, n.jsxs)("div", {
                    className: a,
                    children: [(0, n.jsx)("style", {
                        children: "\n        @keyframes recognized-by-orbit-float {\n          0%, 100% { transform: translateY(0); }\n          50% { transform: translateY(-5px); }\n        }\n        .".concat(s, " {\n          animation: recognized-by-orbit-float 7s ease-in-out infinite;\n        }\n        .").concat(i, " {\n          animation-delay: 1.1s;\n        }\n        .").concat(l, " {\n          animation-delay: 2.2s;\n        }\n        @media (prefers-reduced-motion: reduce) {\n          .").concat(s, ",\n          .").concat(i, ",\n          .").concat(l, " {\n            animation: none;\n          }\n        }\n      ")
                    }), (0, n.jsxs)("div", {
                        className: "relative mx-auto h-[200px] w-full max-w-4xl lg:h-[220px]",
                        children: ["section" === t ? (0, n.jsx)("div", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute left-1/2 top-[42%] h-[280px] w-[min(100%,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.09)_0%,rgba(220,230,245,0.05)_35%,transparent_70%)] blur-2xl"
                        }) : null, (0, n.jsxs)("svg", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-0 h-full w-full",
                            viewBox: "0 0 800 220",
                            fill: "none",
                            preserveAspectRatio: "xMidYMid meet",
                            children: [(0, n.jsx)("path", {
                                d: "M 90 165 C 220 165, 280 55, 400 48",
                                stroke: "rgba(255,255,255,0.12)",
                                strokeWidth: "1",
                                strokeLinecap: "round"
                            }), (0, n.jsx)("path", {
                                d: "M 400 48 C 520 55, 580 165, 710 165",
                                stroke: "rgba(255,255,255,0.12)",
                                strokeWidth: "1",
                                strokeLinecap: "round"
                            }), (0, n.jsx)("circle", {
                                cx: "90",
                                cy: "165",
                                r: "2.5",
                                fill: "rgba(255,255,255,0.18)"
                            }), (0, n.jsx)("circle", {
                                cx: "400",
                                cy: "48",
                                r: "2.5",
                                fill: "rgba(255,255,255,0.22)"
                            }), (0, n.jsx)("circle", {
                                cx: "710",
                                cy: "165",
                                r: "2.5",
                                fill: "rgba(255,255,255,0.18)"
                            })]
                        }), (0, n.jsx)("div", {
                            className: "".concat(s, " absolute left-[2%] top-[58%] -translate-y-1/2 lg:left-[4%]"),
                            children: (0, n.jsx)(es.default, {
                                src: r[0].src,
                                alt: r[0].name,
                                width: r[0].width,
                                height: r[0].height,
                                draggable: !1,
                                className: "".concat(r[0].heightClass, " w-auto")
                            })
                        }), (0, n.jsx)("div", {
                            className: "".concat(s, " ").concat(i, " absolute left-1/2 top-[8%] -translate-x-1/2"),
                            children: (0, n.jsx)(es.default, {
                                src: r[1].src,
                                alt: r[1].name,
                                width: r[1].width,
                                height: r[1].height,
                                draggable: !1,
                                className: "".concat(r[1].heightClass, " w-auto")
                            })
                        }), (0, n.jsx)("div", {
                            className: "".concat(s, " ").concat(l, " absolute right-[2%] top-[58%] -translate-y-1/2 lg:right-[4%]"),
                            children: (0, n.jsx)(es.default, {
                                src: r[2].src,
                                alt: r[2].name,
                                width: r[2].width,
                                height: r[2].height,
                                draggable: !1,
                                className: "".concat(r[2].heightClass, " w-auto")
                            })
                        })]
                    })]
                })
            }
            let el = 5 / 6,
                eo = 5 / 6 + (1 - 5 / 6) / 3,
                ec = 5 / 6 + 2 * (1 - 5 / 6) / 3;

            function ed(e) {
                let {
                    progress: t
                } = e, a = (0, l.G)(t, [eo, ec], [0, 1], {
                    clamp: !0
                }), r = (0, l.G)(t, [eo, ec], [18, 0], {
                    clamp: !0
                }), [i, c] = (0, s.useState)(!1);
                return (0, ea.L)(a, "change", e => {
                    c(e > .05)
                }), (0, s.useEffect)(() => {
                    c(a.get() > .05)
                }, [a]), (0, n.jsxs)(o.PY1.section, {
                    "data-nojs-hide": !0,
                    "aria-label": N.FB.eyebrow,
                    "aria-hidden": !i,
                    style: {
                        opacity: a,
                        y: r
                    },
                    className: "pointer-events-none absolute inset-x-0 bottom-[4%] top-[49%] z-[9] hidden select-none flex-col items-center justify-end px-6 pb-4 text-center md:flex",
                    children: [(0, n.jsx)(b, {
                        children: N.FB.eyebrow
                    }), (0, n.jsx)(ei, {
                        variant: "hero",
                        className: "mt-6 w-full lg:mt-7"
                    })]
                })
            }

            function eu() {
                return (0, n.jsx)("section", {
                    id: "how-it-works",
                    className: "relative flex min-h-[100svh] items-center scroll-mt-24",
                    children: (0, n.jsx)("div", {
                        className: "mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16",
                        children: (0, n.jsxs)("div", {
                            className: "max-w-xl",
                            children: [(0, n.jsx)(y, {
                                children: (0, n.jsx)(b, {
                                    children: "How it works"
                                })
                            }), (0, n.jsx)(y, {
                                delay: .06,
                                children: (0, n.jsx)("h2", {
                                    className: "mt-7 text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl",
                                    children: N.kj
                                })
                            }), (0, n.jsx)("ol", {
                                className: "mt-12",
                                children: N.vV.map((e, t) => (0, n.jsx)(y, {
                                    delay: .06 * t,
                                    className: ["ml-0", "sm:ml-10", "sm:ml-20"][t],
                                    children: (0, n.jsxs)("li", {
                                        className: "flex gap-6 border-t border-white/10 py-7",
                                        children: [(0, n.jsx)("span", {
                                            className: "pt-1 font-mono text-sm text-white/35",
                                            children: e.index
                                        }), (0, n.jsxs)("div", {
                                            children: [(0, n.jsx)("h3", {
                                                className: "text-xl font-medium text-white",
                                                children: e.title
                                            }), (0, n.jsx)("p", {
                                                className: "mt-2.5 max-w-md leading-relaxed text-white/55",
                                                children: e.body
                                            })]
                                        })]
                                    })
                                }, e.index))
                            })]
                        })
                    })
                })
            }

            function eh() {
                return (0, n.jsx)("section", {
                    id: "features",
                    className: "relative flex min-h-[100svh] items-center scroll-mt-24 overflow-x-clip",
                    children: (0, n.jsx)("div", {
                        className: "mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16",
                        children: (0, n.jsxs)("div", {
                            className: "relative ml-auto max-w-xl lg:max-w-2xl",
                            children: [(0, n.jsx)("div", {
                                "aria-hidden": !0,
                                className: "pointer-events-none absolute -bottom-12 -right-10 -top-12 left-[-45%] -z-10 bg-[radial-gradient(ellipse_at_62%_50%,rgba(0,0,0,0.74),rgba(0,0,0,0.42)_46%,transparent_74%)] blur-2xl"
                            }), (0, n.jsx)(y, {
                                children: (0, n.jsx)(b, {
                                    children: "What Sara does"
                                })
                            }), (0, n.jsx)(y, {
                                delay: .06,
                                children: (0, n.jsx)("h2", {
                                    className: "mt-7 text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl",
                                    children: "An interviewer that actually listens."
                                })
                            }), (0, n.jsx)("div", {
                                className: "mt-10 grid gap-x-10 sm:grid-cols-2",
                                children: N.Gv.map((e, t) => (0, n.jsx)(y, {
                                    delay: .05 * t,
                                    children: (0, n.jsxs)("div", {
                                        className: "border-t border-white/10 py-6",
                                        children: [(0, n.jsx)("h3", {
                                            className: "text-base font-medium text-white",
                                            children: e.title
                                        }), (0, n.jsx)("p", {
                                            className: "mt-2 text-sm leading-relaxed text-white/50",
                                            children: e.body
                                        })]
                                    })
                                }, e.title))
                            })]
                        })
                    })
                })
            }

            function em() {
                return (0, n.jsx)("section", {
                    className: "relative flex min-h-[100svh] items-center",
                    children: (0, n.jsxs)("div", {
                        className: "mx-auto w-full max-w-5xl px-6 text-center",
                        children: [(0, n.jsx)(y, {
                            children: (0, n.jsx)(b, {
                                children: "What you get"
                            })
                        }), (0, n.jsx)(y, {
                            delay: .06,
                            children: (0, n.jsx)("h2", {
                                className: "mx-auto mt-7 max-w-2xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl",
                                children: N.t4
                            })
                        }), (0, n.jsx)("div", {
                            className: "mt-16 grid grid-cols-2 gap-y-14 sm:mt-24 sm:grid-cols-4 sm:gap-x-8",
                            children: N.c7.map((e, t) => (0, n.jsx)(y, {
                                delay: .06 * t,
                                children: (0, n.jsxs)("div", {
                                    className: "flex flex-col items-center",
                                    children: [(0, n.jsx)("span", {
                                        className: "text-6xl font-medium tracking-tight text-white sm:text-7xl",
                                        children: e.value
                                    }), (0, n.jsx)("span", {
                                        className: "mt-4 max-w-[14ch] text-[11px] uppercase leading-snug tracking-[0.18em] text-white/45",
                                        children: e.label
                                    })]
                                })
                            }, e.label))
                        })]
                    })
                })
            }

            function ex() {
                return (0, n.jsx)("section", {
                    className: "relative select-none",
                    "aria-label": N.FB.eyebrow,
                    children: (0, n.jsxs)("div", {
                        className: "mx-auto w-full max-w-6xl px-6 pb-6 pt-20 text-center sm:px-10 sm:pb-8 sm:pt-24",
                        children: [(0, n.jsx)(y, {
                            children: (0, n.jsx)("div", {
                                className: "flex justify-center",
                                children: (0, n.jsx)(b, {
                                    children: N.FB.eyebrow
                                })
                            })
                        }), (0, n.jsx)("div", {
                            className: "mt-12 flex flex-col items-center gap-10 sm:hidden",
                            children: N.FB.logos.map((e, t) => (0, n.jsx)(y, {
                                delay: .06 * t,
                                children: (0, n.jsx)(es.default, {
                                    src: e.src,
                                    alt: e.name,
                                    width: e.width,
                                    height: e.height,
                                    draggable: !1,
                                    className: "".concat(e.heightClass, " w-auto")
                                })
                            }, e.name))
                        }), (0, n.jsx)(y, {
                            delay: .1,
                            className: "relative mt-7 hidden sm:block",
                            children: (0, n.jsx)(ei, {
                                variant: "section"
                            })
                        })]
                    })
                })
            }
            var ep = a(68595),
                ef = a(74782);

            function eg() {
                let e = new Date().getFullYear();
                return (0, n.jsx)("footer", {
                    className: "relative",
                    children: (0, n.jsxs)("div", {
                        className: "mx-auto max-w-6xl px-6 pb-16 pt-6 sm:px-10 sm:pt-8 md:pt-16 lg:px-16",
                        children: [(0, n.jsxs)("div", {
                            className: "grid gap-12 md:grid-cols-[1.5fr_repeat(2,1fr)]",
                            children: [(0, n.jsxs)("div", {
                                className: "max-w-sm",
                                children: [(0, n.jsxs)("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [(0, n.jsx)(ef.g, {
                                        className: "h-7 w-7 text-white"
                                    }), (0, n.jsx)("span", {
                                        className: "text-xl font-semibold tracking-tight text-white",
                                        children: "hiregram"
                                    })]
                                }), (0, n.jsx)("p", {
                                    className: "mt-4 text-sm leading-relaxed text-white/45",
                                    children: "Hiregram is a Voice AI-powered mock interview platform. Talk to Sara, get personalized questions, and detailed feedback, one session at a time."
                                }), (0, n.jsxs)(j, {
                                    href: N.n6,
                                    className: "mt-6",
                                    children: ["Start free", (0, n.jsx)(ep.A, {
                                        className: "h-4 w-4 transition-transform group-hover:translate-x-0.5"
                                    })]
                                })]
                            }), N.sg.map(e => (0, n.jsxs)("div", {
                                children: [(0, n.jsx)("h3", {
                                    className: "font-mono text-[11px] uppercase tracking-[0.24em] text-white/40",
                                    children: e.heading
                                }), (0, n.jsx)("ul", {
                                    className: "mt-5 space-y-3",
                                    children: e.links.map(e => {
                                        let t = "text-sm text-white/60 transition-colors hover:text-white",
                                            a = /^https?:\/\//.test(e.href),
                                            r = e.href.startsWith("mailto:");
                                        return (0, n.jsx)("li", {
                                            children: a || r ? (0, n.jsx)("a", {
                                                href: e.href,
                                                className: t,
                                                ...a ? {
                                                    target: "_blank",
                                                    rel: "noopener noreferrer"
                                                } : {},
                                                children: e.label
                                            }) : (0, n.jsx)(g(), {
                                                href: e.href,
                                                className: t,
                                                children: e.label
                                            })
                                        }, e.label)
                                    })
                                })]
                            }, e.heading))]
                        }), (0, n.jsxs)("div", {
                            className: "mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between",
                            children: [(0, n.jsxs)("span", {
                                children: ["\xa9 ", e, " ", k.yy, ". ", k.y, "."]
                            }), (0, n.jsx)("a", {
                                href: "mailto:".concat(k.Te),
                                className: "transition-colors hover:text-white/70",
                                children: k.Te
                            })]
                        })]
                    })
                })
            }
            let ev = (0, r.default)(() => Promise.all([a.e(61831), a.e(89367), a.e(94510)]).then(a.bind(a, 94510)).then(e => e.SaraScene), {
                loadableGenerated: {
                    webpack: () => [94510]
                },
                ssr: !1
            });

            function eb(e) {
                let {
                    progress: t
                } = e, a = (0, l.G)(t, [0, .06], [1, 0]);
                return (0, n.jsxs)(o.PY1.div, {
                    "aria-hidden": !0,
                    style: {
                        opacity: a
                    },
                    className: "absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2",
                    children: [(0, n.jsx)("span", {
                        className: "font-mono text-[10px] uppercase tracking-[0.3em] text-white/35",
                        children: "Scroll"
                    }), (0, n.jsx)(o.PY1.span, {
                        animate: {
                            y: [0, 7, 0]
                        },
                        transition: {
                            duration: 1.8,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        className: "block h-3 w-px bg-gradient-to-b from-white/60 to-transparent"
                    })]
                })
            }

            function ew(e) {
                let {
                    progress: t,
                    isDesktop: a
                } = e, r = a ? [.13, .25] : [.5, .7], s = (0, l.G)(t, a ? [.13, .25, .5, .62] : [.5, .7], a ? [0, 1, 1, 0] : [0, 1]), i = (0, l.G)(t, r, [20, 0]), c = (0, l.G)(t, r, [10, 0]), d = (0, l.G)(c, e => "blur(".concat(e, "px)"));
                return (0, n.jsxs)(o.PY1.div, {
                    "data-nojs-hide": !0,
                    style: {
                        opacity: s,
                        y: i,
                        filter: d
                    },
                    className: "pointer-events-none absolute left-1/2 top-[77%] z-10 flex -translate-x-1/2 flex-col items-center gap-4 text-center",
                    children: [(0, n.jsx)("h2", {
                        className: "text-balance text-5xl font-medium tracking-tight text-white sm:text-6xl lg:text-7xl",
                        children: "Meet Sara"
                    }), (0, n.jsx)("span", {
                        className: "font-mono text-[11px] uppercase tracking-[0.3em] text-white/40",
                        children: "Your AI interviewer"
                    })]
                })
            }

            function ey(e) {
                let {
                    version: t
                } = e, a = (0, s.useRef)(null), r = (0, i.U)("(min-width: 768px)", !0), [o] = (0, s.useState)(m.i), {
                    scrollYProgress: p
                } = (0, c.L)({
                    target: a,
                    offset: ["start start", "end end"]
                }), f = (0, l.G)(p, r ? [0, el] : [0, 1], [0, 1], {
                    clamp: !0
                }), g = function(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        a = t ? u : h,
                        n = (0, l.G)(e, a, t ? [0, 0, 0, 0, .5, .5, 0] : [0, 0, 0, 0]),
                        r = (0, l.G)(e, a, t ? [0, 0, 0, 0, 0, 0, 2] : [0, 0, 0, 0]),
                        s = (0, l.G)(e, a, t ? [.28, .85, 1.46, 1.46, 1.74, 1.74, .32] : [.28, .95, 1.46, 1.46]),
                        i = (0, l.G)([n, s], e => {
                            let [t, a] = e;
                            return -t * d.Ev * a * 1.7
                        });
                    return {
                        panX: i,
                        panY: (0, l.G)([r, s], e => {
                            let [t, a] = e;
                            return -t * d.Ev * a
                        }),
                        zoom: s,
                        glow: (0, l.G)(e, a, t ? [.4, .82, 1, 1, 1, 1, 1] : [.4, .85, 1, 1])
                    }
                }(f, r), v = (0, l.G)(p, r ? [el, eo, 1] : [0, 1], r ? [1, 0, 0] : [1, 1]);
                return (0, n.jsxs)("main", {
                    className: "relative w-full bg-black text-white",
                    children: [(0, n.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "html{scroll-behavior:auto!important}"
                        }
                    }), (0, n.jsx)(x.z, {}), (0, n.jsxs)("section", {
                        ref: a,
                        className: "relative",
                        children: [(0, n.jsxs)("div", {
                            className: "sticky top-0 h-[100svh] w-full overflow-hidden",
                            children: [(0, n.jsx)("div", {
                                className: "pointer-events-none absolute inset-0 z-0",
                                children: (0, n.jsx)(ev, { ...g,
                                    particleCount: o.particleCount,
                                    maxPixelRatio: o.maxPixelRatio,
                                    className: "absolute inset-0 h-full w-full"
                                })
                            }), (0, n.jsx)(H, {
                                version: t,
                                progress: f
                            }), (0, n.jsx)(K, {
                                progress: f
                            }), (0, n.jsx)(ew, {
                                progress: f,
                                isDesktop: r
                            }), (0, n.jsx)(ee, {
                                progress: f
                            }), (0, n.jsx)(er, {
                                progress: f,
                                opacity: r ? v : void 0
                            }), (0, n.jsx)(ed, {
                                progress: p
                            }), (0, n.jsx)(eb, {
                                progress: f
                            })]
                        }), (0, n.jsxs)("div", {
                            "aria-hidden": !0,
                            "data-nojs-hide": !0,
                            className: "pointer-events-none -mt-[100svh]",
                            children: [(0, n.jsx)("div", {
                                className: "md:hidden",
                                children: Array.from({
                                    length: 2
                                }).map((e, t) => (0, n.jsx)("div", {
                                    className: "h-[100svh]"
                                }, "m-".concat(t)))
                            }), (0, n.jsx)("div", {
                                className: "hidden md:block",
                                children: Array.from({
                                    length: 6
                                }).map((e, t) => (0, n.jsx)("div", {
                                    className: "h-[100svh]"
                                }, "d-".concat(t)))
                            })]
                        })]
                    }), (0, n.jsxs)("div", {
                        className: "relative z-10",
                        children: [(0, n.jsxs)("div", {
                            className: "md:hidden",
                            children: [(0, n.jsx)(eh, {}), (0, n.jsx)(eu, {}), (0, n.jsx)(em, {}), (0, n.jsx)(ex, {})]
                        }), (0, n.jsx)(eg, {})]
                    })]
                })
            }
        },
        82899: () => {},
        85092: () => {},
        87806: () => {},
        89763: (e, t, a) => {
            "use strict";
            a.d(t, {
                H: () => c
            });
            var n = a(95155),
                r = a(26497),
                s = a(61306),
                i = a(64830),
                l = a(16736),
                o = a(96427);

            function c(e) {
                let {
                    parts: t,
                    index: a,
                    tabs: c,
                    small: d = !1
                } = e, u = t[a];
                return (0, n.jsx)("div", {
                    "aria-live": d ? "off" : "polite",
                    children: (0, n.jsx)(r.N, {
                        mode: d ? "wait" : "popLayout",
                        initial: !1,
                        children: u && (0, n.jsxs)(s.PY1.div, {
                            initial: {
                                opacity: 0,
                                y: 18
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: .5,
                                    ease: i.OZ
                                }
                            },
                            exit: {
                                opacity: 0,
                                y: -14,
                                transition: {
                                    duration: .25,
                                    ease: i.El
                                }
                            },
                            children: [(0, n.jsxs)("p", {
                                className: "text-meta tabular-nums ".concat(d ? "text-[var(--hg-dim)]" : "text-[var(--hg-faint)]"),
                                children: [a + 1, " of ", t.length, " \xb7 ", u.name]
                            }), (0, n.jsx)("p", {
                                className: "".concat(d ? "mt-2 text-[clamp(26px,4.2vw,34px)]" : "mt-3 text-[clamp(36px,3.3vw,54px)]", " text-balance font-serif leading-[1.04] tracking-[-0.022em] text-[var(--hg-ink)]"),
                                children: (0, n.jsx)(l.UG, {
                                    line: (0, o.Ux)(u.kind, c)
                                })
                            })]
                        }, a)
                    })
                })
            }
        },
        94528: (e, t, a) => {
            "use strict";
            a.d(t, {
                Dv: () => r,
                FB: () => d,
                Gv: () => l,
                c7: () => c,
                kj: () => s,
                n6: () => n,
                sg: () => u,
                t4: () => o,
                vV: () => i
            });
            let n = "/interviews",
                r = {
                    eyebrow: "Meet Sara \xb7 Your AI interview coach",
                    titleLead: "Walk in already",
                    titleEmphasis: "rehearsed.",
                    subtitle: "Sara runs realistic, voice-first mock interviews tailored to your resume and the role you want, then hands you a precise scorecard on exactly what to fix.",
                    primaryCta: "Start a free mock interview",
                    secondaryCta: "Watch demo",
                    footnote: "Voice-native \xb7 Personalized to your resume \xb7 Feedback in minutes"
                },
                s = "Practice like a real interview.",
                i = [{
                    index: "01",
                    title: "Pick your round",
                    body: "Choose the role you’re targeting and the kind of round, from behavioral to technical, DSA or guesstimate. Sara tailors every question to match."
                }, {
                    index: "02",
                    title: "Talk it out, out loud",
                    body: "A natural voice conversation: real questions, real follow-ups, real pressure. No scripts, no typing. Just like the room."
                }, {
                    index: "03",
                    title: "Get your report",
                    body: "Minutes later, a structured report on your technical and communication skills, with the full transcript and exactly what to work on next."
                }],
                l = [{
                    title: "Voice-native sessions",
                    body: "Real-time, low-latency conversation that listens, waits, and responds like a human interviewer."
                }, {
                    title: "Role-aware questions",
                    body: "DSA, technical and guesstimate rounds drawn from your resume and target role."
                }, {
                    title: "Smart follow-ups",
                    body: "Each answer steers the next question, exactly like a sharp interviewer would."
                }, {
                    title: "Structured feedback",
                    body: "A structured report that scores your technical and communication skills, then shows you exactly how to get better."
                }, {
                    title: "Full transcript & playback",
                    body: "Re-read every answer and listen back, so you can see exactly where you drifted."
                }, {
                    title: "Practice on repeat",
                    body: "Practice at 2am the night before, or twenty times a week. Start with a free interview."
                }],
                o = "Practice that compounds into confidence.",
                c = [{
                    value: "∞",
                    label: "Mock interviews, on demand"
                }, {
                    value: "<1s",
                    label: "Real-time voice latency"
                }, {
                    value: "360\xb0",
                    label: "Feedback on every answer"
                }, {
                    value: "100%",
                    label: "Private to you"
                }],
                d = {
                    eyebrow: "Recognized by",
                    logos: [{
                        name: "Google for Startups",
                        src: "/brand/google-for-startups.png",
                        width: 415,
                        height: 53,
                        heightClass: "h-6 sm:h-[30px]"
                    }, {
                        name: "Microsoft for Startups",
                        src: "/brand/microsoft-for-startups.png",
                        width: 544,
                        height: 140,
                        heightClass: "h-11 sm:h-[54px]"
                    }, {
                        name: "Cartesia Startups Grant Program",
                        src: "/brand/cartesia-startups.png",
                        width: 640,
                        height: 66,
                        heightClass: "h-[22px] sm:h-7"
                    }]
                },
                u = [{
                    heading: "Company",
                    links: [{
                        label: "About",
                        href: "/about"
                    }, {
                        label: "LinkedIn",
                        href: "https://www.linkedin.com/company/hiregramai"
                    }, {
                        label: "Contact",
                        href: "mailto:support@hiregram.ai"
                    }]
                }, {
                    heading: "Legal",
                    links: [{
                        label: "Privacy",
                        href: "/privacy"
                    }, {
                        label: "Terms",
                        href: "/terms"
                    }]
                }]
        },
        96427: (e, t, a) => {
            "use strict";
            a.d(t, {
                $3: () => c,
                AC: () => r,
                L7: () => x,
                Ux: () => u,
                WG: () => h,
                XG: () => f,
                dI: () => i,
                i_: () => p,
                lq: () => m,
                tQ: () => l,
                x5: () => o
            });
            var n = a(44301);
            let r = 1240,
                s = {
                    code: 430,
                    transcript: 520
                },
                i = [{
                    kind: "scores",
                    name: "The scores",
                    short: "Scores",
                    tab: "technical"
                }, {
                    kind: "tabs",
                    name: "The tabs"
                }, {
                    kind: "receipts",
                    name: "A score, explained",
                    short: "Receipts",
                    tab: "dsa",
                    card: "Problem Comprehension",
                    trail: 3,
                    weight: 2
                }, {
                    kind: "code",
                    name: "The code review",
                    short: "Code",
                    tab: "code_review",
                    crop: s.code,
                    weight: 1.7
                }, {
                    kind: "transcript",
                    name: "The replay",
                    short: "Replay",
                    crop: s.transcript
                }],
                l = e => "tabs" !== e.kind,
                o = e => {
                    var t;
                    return null != (t = null == e ? void 0 : e.querySelectorAll('[data-tour="code-note"]')[1]) ? t : null
                },
                c = (e, t) => null == e ? void 0 : e.dispatchEvent(new MouseEvent(t ? "mouseover" : "mouseout", {
                    bubbles: !0
                })),
                d = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

            function u(e, t) {
                var a;
                let r = n.X_[e];
                return "tabs" === e ? ["".concat(null != (a = d[t]) ? a : t, " ").concat(r[0]), r[1]] : r
            }

            function h(e) {
                return [...e.querySelectorAll("nav [data-tab]")]
            }
            let m = (e, t) => e.querySelector('nav [data-tab="'.concat(t, '"]'));

            function x(e, t) {
                let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1 / 0,
                    n = e.getBoundingClientRect(),
                    r = e.getBoundingClientRect().width / e.offsetWidth || 1,
                    s = t.getBoundingClientRect();
                return {
                    x: (s.left - n.left) / r,
                    y: (s.top - n.top) / r,
                    w: s.width / r,
                    h: Math.min(s.height / r, a)
                }
            }
            let p = (e, t) => {
                var a;
                return (!e.card || (null == (a = t.querySelector("[aria-expanded]")) ? void 0 : a.getAttribute("aria-expanded")) === "true") && ("code" !== e.kind || !!t.querySelector("[data-cr-line]"))
            };

            function f(e, t) {
                let a = e => e && e.getBoundingClientRect().width > 0 ? e : null;
                switch (t.kind) {
                    case "scores":
                        var n, r;
                        return null != (r = null == (n = [...e.querySelectorAll("svg")].find(e => Number(e.getAttribute("width")) >= 300 && e.getBoundingClientRect().width > 0)) ? void 0 : n.parentElement) ? r : null;
                    case "tabs":
                        return e.querySelector("nav");
                    case "receipts":
                        return t.card ? function(e, t) {
                            var a, n;
                            let r = [...e.querySelectorAll("h3,h4,p,span")].find(e => {
                                var a;
                                return 0 === e.childElementCount && (null != (a = e.textContent) ? a : "").trim() === t && e.getBoundingClientRect().width > 0
                            });
                            return null != (n = null == r || null == (a = r.closest("[aria-expanded]")) ? void 0 : a.parentElement) ? n : null
                        }(e, t.card) : null;
                    case "code":
                        return a(e.querySelector('[data-tour="code"]'));
                    case "transcript":
                        return a(e.querySelector('[data-tour="transcript"]'))
                }
            }
        }
    },
    e => {
        e.O(0, [58612, 26927, 99410, 6220, 25509, 39605, 52619, 24909, 61306, 23276, 22454, 94018, 99299, 18720, 52334, 15239, 15809, 29799, 1330, 51880, 7904, 40761, 84528, 79746, 28441, 8229, 31255, 77358], () => e(e.s = 28688)), _N_E = e.O()
    }
]);