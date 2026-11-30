(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [46750], {
        1122: (e, t, n) => {
            "use strict";
            n.d(t, {
                U: () => d
            });
            var r = n(95155),
                a = n(61407),
                s = n(34956),
                i = n(87008),
                l = n(29317),
                o = n(64269);
            let c = {
                dark: "light",
                light: "dark"
            };

            function d(e) {
                let {
                    className: t
                } = e, {
                    choice: n,
                    setChoice: d
                } = (0, l.DP)(), u = c[n];
                return (0, r.jsxs)("button", {
                    type: "button",
                    onClick: e => {
                        let t = e.currentTarget.getBoundingClientRect();
                        d(u, {
                            x: t.left + t.width / 2,
                            y: t.top + t.height / 2
                        })
                    },
                    "aria-label": "Theme: ".concat(n, ". Switch to ").concat(u),
                    title: "Switch to ".concat(u),
                    className: (0, o.cn)("hg-theme-toggle", i.S, t),
                    children: [(0, r.jsx)(a.A, {
                        "aria-hidden": !0,
                        className: "hg-theme-toggle-moon",
                        stroke: 1.75
                    }), (0, r.jsx)(s.A, {
                        "aria-hidden": !0,
                        className: "hg-theme-toggle-sun",
                        stroke: 1.75
                    })]
                })
            }
        },
        1515: (e, t, n) => {
            "use strict";
            n.d(t, {
                j: () => a
            });
            var r = n(12115);
            let a = (e, t) => {
                (0, r.useEffect)(() => {
                    let n = n => {
                        !e.current || e.current.contains(n.target) || t(n)
                    };
                    return document.addEventListener("mousedown", n), document.addEventListener("touchstart", n), () => {
                        document.removeEventListener("mousedown", n), document.removeEventListener("touchstart", n)
                    }
                }, [e, t])
            }
        },
        7379: (e, t, n) => {
            "use strict";
            n.d(t, {
                P: () => c
            });
            var r = n(95155),
                a = n(52619),
                s = n.n(a),
                i = n(20063),
                l = n(53724),
                o = n(64269);

            function c(e) {
                let t = (0, i.useRouter)(),
                    n = (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(h, {}), (0, r.jsx)("span", {
                            className: e.arrowOnly ? "sr-only" : void 0,
                            children: e.label
                        })]
                    });
                if (e.onBack) return (0, r.jsx)("button", {
                    type: "button",
                    onClick: e.onBack,
                    className: d,
                    children: n
                });
                let {
                    href: a,
                    stepBack: l
                } = e;
                return (0, r.jsx)(s(), {
                    href: a,
                    onClick: e => {
                        !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && 0 === e.button && (null == l ? void 0 : l()) && (e.preventDefault(), t.back())
                    },
                    className: (0, o.cn)(d, e.arrowOnly && u),
                    children: n
                })
            }
            let d = (0, o.cn)("group/back inline-block rounded-md py-1.5 font-serif text-[17px] font-normal whitespace-nowrap sm:text-[19px]", "text-[var(--hg-dim)] transition-colors duration-200 hover:text-[var(--hg-ink)] focus-visible:text-[var(--hg-ink)]", l.p3),
                u = "-my-2 py-3.5 pr-3 [&>svg]:mr-0";

            function h() {
                let e = "transition-[translate,scale] duration-[250ms] ease-[var(--hg-settle)] [vector-effect:non-scaling-stroke]";
                return (0, r.jsxs)("svg", {
                    "aria-hidden": !0,
                    viewBox: "-4 0 32 18",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.4,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "-ml-[0.21em] mr-2 inline-block h-[0.95em] w-[1.69em] overflow-visible align-[-0.225em]",
                    children: [(0, r.jsx)("path", {
                        d: "M25 9H3",
                        className: (0, o.cn)(e, "origin-right [transform-box:fill-box] motion-safe:group-hover/back:scale-x-[1.182] motion-safe:group-focus-visible/back:scale-x-[1.182]")
                    }), (0, r.jsx)("path", {
                        d: "M8 4 3 9l5 5",
                        className: (0, o.cn)(e, "motion-safe:group-hover/back:-translate-x-[4px] motion-safe:group-focus-visible/back:-translate-x-[4px]")
                    })]
                })
            }
        },
        10753: (e, t, n) => {
            "use strict";
            n.d(t, {
                d6: () => r,
                sp: () => i,
                tV: () => a
            });
            let r = "select-none",
                a = "data-interview-clipboard-allow";

            function s(e) {
                let t = e.target;
                t instanceof Element && t.closest("[".concat(a, "]")) || e.preventDefault()
            }
            let i = {
                onCopy: s,
                onCut: s,
                onPaste: s,
                onContextMenu: function(e) {
                    e.preventDefault()
                }
            }
        },
        12064: (e, t, n) => {
            "use strict";
            n.d(t, {
                A: () => c
            });
            var r = n(95155),
                a = n(52619),
                s = n.n(a),
                i = n(74782),
                l = n(64269),
                o = n(53724);

            function c() {
                let {
                    asLink: e = !0,
                    wordmark: t = !0,
                    inline: n = !1,
                    className: a,
                    size: c = "page"
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                if (n) {
                    let e = "page" === c;
                    return (0, r.jsxs)(s(), {
                        href: "/",
                        "aria-label": "Hiregram home",
                        className: (0, l.cn)("inline-block shrink-0 select-none whitespace-nowrap rounded-md font-semibold tracking-tight text-white", e ? "text-[18px]" : "text-[17px]", o.p3, a),
                        children: [(0, r.jsx)(i.g, {
                            "aria-hidden": !0,
                            className: (0, l.cn)("inline-block", e ? "h-6 w-6 align-[-7.5px] sm:align-[-6.5px]" : "h-[22px] w-[22px] align-[-6.5px] sm:align-[-5.5px]")
                        }), t && (0, r.jsx)("span", {
                            className: "ml-2 hidden min-[660px]:inline",
                            children: "hiregram"
                        })]
                    })
                }
                let d = (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(i.g, {
                            className: "h-7 w-7 text-white sm:h-8 sm:w-8"
                        }), (0, r.jsx)("span", {
                            className: "select-none text-xl font-semibold tracking-tight text-white sm:text-2xl",
                            children: "hiregram"
                        })]
                    }),
                    u = "flex items-center gap-2.5";
                return e ? (0, r.jsx)(s(), {
                    href: "/",
                    className: u,
                    children: d
                }) : (0, r.jsx)("div", {
                    className: (0, l.cn)(u, "select-none"),
                    children: d
                })
            }
        },
        13539: (e, t, n) => {
            "use strict";
            n.d(t, {
                ThinResumeDialog: () => d,
                U: () => c
            });
            var r = n(95155),
                a = n(20063),
                s = n(25959),
                i = n(76689),
                l = n(55968);
            let o = (0, s.v)(() => ({
                shown: null
            }));

            function c(e) {
                o.setState({
                    shown: e
                })
            }

            function d() {
                let e = o(e => e.shown),
                    t = (0, a.useRouter)(),
                    n = () => o.setState({
                        shown: null
                    });
                return (0, r.jsx)(i.l, {
                    open: null !== e,
                    onClose: n,
                    panelClassName: "max-w-md px-5 pt-4 pb-5",
                    ariaLabelledBy: "thin-resume-title",
                    children: (0, r.jsxs)("div", {
                        className: "flex flex-col gap-3.5",
                        children: [(0, r.jsxs)("div", {
                            className: "flex flex-col gap-1",
                            children: [(0, r.jsx)("h3", {
                                id: "thin-resume-title",
                                className: "text-base leading-5 font-semibold text-white",
                                children: "Your resume needs a bit more"
                            }), (0, r.jsxs)("p", {
                                className: "text-sm leading-5 text-white/70",
                                children: [(null == e ? void 0 : e.interviewTitle) ? "A ".concat(e.interviewTitle, " interview") : "This interview", " builds its questions from what you've worked on.", " ", "Your default resume", (null == e ? void 0 : e.resumeTitle) ? (0, r.jsxs)(r.Fragment, {
                                    children: [", ", (0, r.jsx)("span", {
                                        className: "text-white",
                                        children: e.resumeTitle
                                    }), ","]
                                }) : null, " ", "doesn't describe your experience or projects yet."]
                            })]
                        }), (0, r.jsx)("div", {
                            className: "flex justify-end",
                            children: (0, r.jsx)(l.z, {
                                as: "button",
                                "data-dialog-autofocus": !0,
                                onClick: () => {
                                    n(), t.push("/resume")
                                },
                                containerClassName: "rounded-full",
                                className: "cursor-pointer bg-black px-4 py-1.5 text-xs text-white transition-all duration-150 active:scale-95",
                                underlineGlow: !1,
                                children: "Edit resume"
                            })
                        })]
                    })
                })
            }
        },
        19011: (e, t, n) => {
            "use strict";
            n.d(t, {
                A: () => a
            });
            var r = n(30926);
            let a = (0, r.createServerReference)("7feedc41f99d985c035ee9f7d8eedb2e965f74b1f9", r.callServer, void 0, r.findSourceMapURL, "detectKeylessEnvDriftAction")
        },
        26652: (e, t, n) => {
            "use strict";
            n.d(t, {
                SiteHeader: () => er
            });
            var r = n(95155),
                a = n(52619),
                s = n.n(a),
                i = n(47471),
                l = n(48007),
                o = n(94018),
                c = n(20063),
                d = n(12115),
                u = n(17378),
                h = n(7379),
                m = n(96863),
                x = n(12064),
                f = n(64269),
                p = n(71502);

            function g(e) {
                let {
                    children: t,
                    className: n
                } = e;
                return (0, r.jsx)(p.t, {
                    className: (0, f.cn)("min-w-0 gap-0", n),
                    children: t
                })
            }

            function v(e) {
                let {
                    className: t
                } = e;
                return (0, r.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, f.cn)("mx-1 h-4 w-px shrink-0 bg-[var(--hg-line-strong)]", t)
                })
            }
            var b = n(84915),
                w = n(53724);

            function j(e) {
                var t, n, a, i;
                let {
                    activeHref: l,
                    crumbs: o,
                    sections: c,
                    roleTab: h = null,
                    crowded: m = !1
                } = e, x = (0, d.useRef)(null), p = (0, d.useRef)(null), g = (0, d.useRef)(new Map), j = (0, d.useRef)(null), y = h ? [h, ...u.TD] : u.TD, k = o.length > 0, N = k && y.some(e => e.href === o[0].href) ? o[0].href : null, S = N ? o.slice(1) : o, T = k ? N : null != (i = null == (t = y.find(e => (0, u.PH)(l, e.href))) ? void 0 : t.href) ? i : null, E = k ? null !== N : c, A = o.length > 1 && !!(null == (n = o.at(-2)) ? void 0 : n.href), _ = k ? null : T, P = (0, d.useRef)(_), L = (0, d.useRef)(k), B = (0, d.useCallback)(e => {
                    var t;
                    let n = p.current,
                        r = x.current,
                        a = null != (t = j.current) ? t : P.current,
                        s = a ? g.current.get(a) : void 0;
                    if (!n || !r || !s) {
                        n && (n.style.transition = "none", n.style.opacity = "0", n.offsetWidth, n.style.transition = "");
                        return
                    }
                    let i = s.firstElementChild,
                        l = r.getBoundingClientRect(),
                        o = (null != i ? i : s).getBoundingClientRect();
                    e || (n.style.transition = "none"), n.style.opacity = "1", n.style.width = "".concat(o.width, "px"), n.style.transform = "translateX(".concat(o.left - l.left, "px)"), e || (n.offsetWidth, n.style.transition = "")
                }, []);
                (0, d.useLayoutEffect)(() => {
                    P.current = _, L.current = k, j.current = null, B(!1)
                }, [_, k, B]), (0, d.useEffect)(() => {
                    let e = new ResizeObserver(() => B(!1));
                    for (let t of g.current.values()) e.observe(t);
                    return () => e.disconnect()
                }, [B, E]);
                let C = e => {
                        L.current && null !== e || j.current !== e && (j.current = e, B(!0))
                    },
                    R = e => {
                        var t, n;
                        let r = null == (t = x.current) ? void 0 : t.querySelector("a[data-tab]".concat(e));
                        C(null != (n = null == r ? void 0 : r.getAttribute("href")) ? n : null)
                    };
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(v, {
                        className: (0, f.cn)("mx-0 h-[18px] self-center", k ? "hidden" : m ? "hidden lg:block" : "hidden sections:block")
                    }), k && (0, r.jsx)(b.B, {
                        className: "mx-0 sm:mx-0"
                    }), (0, r.jsxs)("nav", {
                        ref: x,
                        "aria-label": k ? "Breadcrumb" : "Primary",
                        onPointerLeave: e => "touch" !== e.pointerType && R(":focus-visible"),
                        onBlur: e => {
                            e.currentTarget.contains(e.relatedTarget) || R(":hover")
                        },
                        className: (0, f.cn)("relative min-w-0 items-baseline transition-[margin] duration-[450ms] ease-[var(--hg-settle)] motion-reduce:transition-none", k ? "flex" : (0, f.cn)("-ml-1.5 hidden sm:-ml-[11px]", m ? "lg:flex" : "sections:flex")),
                        children: [E && y.map(e => {
                            let t = e.href === T,
                                n = k && !t;
                            return (0, r.jsx)(s(), {
                                href: e.href,
                                prefetch: !n,
                                "data-tab": "",
                                ref: t => {
                                    t ? g.current.set(e.href, t) : g.current.delete(e.href)
                                },
                                inert: n,
                                "aria-hidden": n || void 0,
                                onPointerEnter: t => "touch" !== t.pointerType && C(e.href),
                                onFocus: t => t.currentTarget.matches(":focus-visible") && C(e.href),
                                "aria-current": k ? void 0 : (0, u.k7)(l, e.href),
                                className: (0, f.cn)("shrink-0 overflow-hidden rounded-md py-1.5 font-serif font-normal whitespace-nowrap", e === h && "max-md:hidden", "transition-[font-size,color,max-width,padding,opacity] duration-[260ms] ease-[var(--hg-settle)] motion-reduce:transition-none", w.p3, n ? "max-w-0 px-0 text-[16px] opacity-0 sm:text-[19px]" : "max-w-[12rem]", !n && k && (0, f.cn)("px-0 text-[17px] text-[var(--hg-ink)] sm:text-[20px]", A && "max-sm:hidden"), !k && "px-1.5 sm:px-[11px]", !k && (t ? (0, f.cn)(u.LO, "text-[var(--hg-ink)]") : "text-[16px] text-[var(--hg-dim)] hover:text-[var(--hg-ink)] sm:text-[19px]")),
                                children: (0, r.jsx)("span", {
                                    children: e.title
                                })
                            }, e.href)
                        }), A && (0, r.jsx)("span", {
                            className: "flex min-w-0 items-baseline sm:hidden",
                            children: (null == (a = o.at(-2)) ? void 0 : a.href) && (0, r.jsx)(s(), {
                                href: o.at(-2).href,
                                "aria-label": o.at(-2).label,
                                className: (0, f.cn)(w.rS, "-mx-2 rounded-md px-2 py-2.5 text-[var(--hg-ink)]", w.p3),
                                children: "…"
                            })
                        }), S.map((e, t) => {
                            var n;
                            let a = t === S.length - 1,
                                i = A && !a;
                            return (0, r.jsxs)(d.Fragment, {
                                children: [(t > 0 || null !== N) && (0, r.jsx)(b.B, {
                                    className: (0, f.cn)("max-[430px]:mx-1.5", i && "max-sm:hidden")
                                }), e.href ? (0, r.jsx)(s(), {
                                    href: e.href,
                                    className: (0, f.cn)(w.TG, i && "max-sm:hidden"),
                                    children: e.label
                                }) : (0, r.jsx)("span", {
                                    "aria-current": "page",
                                    className: (0, f.cn)(w.rS, "block min-w-0 truncate py-1.5 text-[var(--hg-ink)] animate-[hg-crumb-in_.35s_var(--hg-settle)_.08s_both] motion-reduce:animate-none"),
                                    children: e.label
                                })]
                            }, null != (n = e.href) ? n : e.label)
                        }), (0, r.jsx)("span", {
                            ref: p,
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute bottom-[3px] left-0 h-px bg-[var(--hg-ink)] opacity-0 transition-[transform,width,opacity] duration-[420ms] ease-[var(--hg-settle)] motion-reduce:transition-none"
                        })]
                    })]
                })
            }
            var y = n(76650),
                k = n(98822),
                N = n(29232),
                S = n(2186),
                T = n(62303),
                E = n(26497),
                A = n(61306),
                _ = n(1515),
                P = n(1330);

            function L(e) {
                let {
                    activeHref: t,
                    roleTab: n = null,
                    crowded: a = !1,
                    children: i
                } = e, l = a ? "lg:hidden" : "sections:hidden", o = n ? [n, ...u.TD] : u.TD, [c, h] = (0, d.useState)(!1), m = (0, d.useRef)(null);
                (0, _.j)(m, () => h(!1));
                let x = (0, d.useRef)(null);
                return (0, d.useEffect)(() => {
                    h(!1)
                }, [t]), (0, d.useEffect)(() => {
                    if (!c) return;
                    let e = e => {
                        var t;
                        "Escape" === e.key && (h(!1), null == (t = x.current) || t.focus())
                    };
                    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, [c]), (0, r.jsxs)("div", {
                    ref: m,
                    className: "relative flex shrink-0 items-center gap-2",
                    children: [(0, r.jsx)("span", {
                        className: "contents",
                        onPointerDown: () => h(!1),
                        children: i
                    }), (0, r.jsx)(g, {
                        className: (0, f.cn)("-mr-[3px]", l),
                        children: (0, r.jsx)("button", {
                            ref: x,
                            type: "button",
                            "aria-label": c ? "Close navigation menu" : "Open navigation menu",
                            "aria-expanded": c,
                            onClick: () => h(e => !e),
                            className: (0, f.cn)("flex h-8 w-8 items-center justify-center rounded-full text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)]", l, w.p3),
                            children: c ? (0, r.jsx)(S.A, {
                                className: "h-[18px] w-[18px]"
                            }) : (0, r.jsx)(T.A, {
                                className: "h-[18px] w-[18px]"
                            })
                        })
                    }), (0, r.jsx)(E.N, {
                        children: c && (0, r.jsxs)(A.PY1.nav, {
                            "aria-label": "Primary",
                            initial: {
                                opacity: 0,
                                y: -8,
                                scale: .98
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                scale: .98
                            },
                            transition: {
                                duration: .15,
                                ease: "easeOut"
                            },
                            className: (0, f.cn)("hg-glass absolute right-0 top-[calc(100%+6px)] z-50 flex w-44 flex-col gap-0.5 rounded-2xl p-1.5", l),
                            children: [(0, r.jsx)(P.J, {}), o.map(e => {
                                let n = (0, u.PH)(t, e.href);
                                return (0, r.jsx)(s(), {
                                    href: e.href,
                                    prefetch: !0,
                                    "data-lens": "",
                                    "aria-current": (0, u.k7)(t, e.href),
                                    onClick: () => h(!1),
                                    className: (0, f.cn)("rounded-xl px-3.5 py-2.5 text-body font-medium transition-colors", w.p3, n ? "text-[var(--hg-ink)]" : "text-[var(--hg-dim)] hover:text-[var(--hg-ink)]"),
                                    children: e.title
                                }, e.href)
                            })]
                        })
                    })]
                })
            }
            var B = n(54620),
                C = n(16114),
                R = n(93510),
                F = n(58255),
                I = n(69950),
                D = n(87008),
                O = n(40843);

            function q() {
                var e, t;
                let {
                    home: n = null
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, {
                    user: a
                } = (0, o.Jd)(), s = !!a, {
                    openUserProfile: i,
                    signOut: l
                } = (0, o.ho)(), u = (0, c.usePathname)(), h = (0, c.useRouter)(), m = (0, O.C0)(), x = (0, O.sX)(), [p, g] = (0, d.useState)(!1), [v, b] = (0, d.useState)(!1), w = (0, d.useRef)(""), j = (0, d.useRef)(null), y = (0, d.useRef)(null), k = (0, d.useRef)(null), N = (0, d.useId)(), S = (0, d.useCallback)(() => g(!1), []);
                (0, _.j)(j, S), (0, d.useEffect)(() => {
                    g(!1)
                }, [u]), (0, d.useEffect)(() => {
                    let e = y.current;
                    if (!e) return;
                    let t = t => {
                            let n = e.getBoundingClientRect();
                            e.style.setProperty("--hg-light-x", "".concat((t.clientX - n.left) / n.width * 100, "%")), e.style.setProperty("--hg-light-y", "".concat((t.clientY - n.top) / n.height * 100, "%"))
                        },
                        n = () => {
                            e.style.removeProperty("--hg-light-x"), e.style.removeProperty("--hg-light-y")
                        };
                    return e.addEventListener("pointermove", t), e.addEventListener("pointerleave", n), () => {
                        e.removeEventListener("pointermove", t), e.removeEventListener("pointerleave", n)
                    }
                }, [s]);
                let T = async () => {
                    b(!0);
                    try {
                        await l({
                            redirectUrl: "/"
                        })
                    } catch (e) {
                        b(!1)
                    }
                };
                if (!a) return (0, r.jsx)("div", {
                    "aria-hidden": !0,
                    className: (0, f.cn)(W, "rounded-full bg-[var(--hg-ghost)]")
                });
                let E = a.fullName || a.username || (null == (e = a.primaryEmailAddress) ? void 0 : e.emailAddress) || "Your account",
                    A = null == (t = a.primaryEmailAddress) ? void 0 : t.emailAddress;
                return (0, r.jsxs)("div", {
                    ref: j,
                    className: (0, f.cn)(W, "flex"),
                    children: [(0, r.jsx)("button", {
                        ref: y,
                        type: "button",
                        "aria-label": "Account",
                        "aria-haspopup": "menu",
                        "aria-expanded": p,
                        "aria-controls": N,
                        onPointerDown: e => {
                            w.current = e.pointerType, "mouse" !== e.pointerType || 0 !== e.button || e.ctrlKey || g(e => !e)
                        },
                        onClick: () => {
                            "mouse" !== w.current && g(e => !e), w.current = ""
                        },
                        onKeyDown: e => {
                            ("ArrowDown" === e.key || "Enter" === e.key || " " === e.key) && (e.preventDefault(), g(!0), requestAnimationFrame(() => {
                                var e, t;
                                return null == (t = k.current) || null == (e = t.querySelector('[role="menuitem"]')) ? void 0 : e.focus()
                            }))
                        },
                        className: (0, f.cn)("hg-avatar h-full w-full rounded-full", D.S),
                        children: (0, r.jsx)(M, {
                            imageUrl: a.hasImage ? a.imageUrl : null,
                            name: E,
                            className: "h-full w-full text-[13px]"
                        })
                    }), (0, r.jsxs)("div", {
                        ref: k,
                        id: N,
                        role: "menu",
                        "aria-label": "Account",
                        "data-open": p ? "" : void 0,
                        inert: !p,
                        onKeyDown: e => {
                            var t, n, r;
                            let a = [...null != (n = null == (t = k.current) ? void 0 : t.querySelectorAll('[role="menuitem"]')) ? n : []],
                                s = a.indexOf(document.activeElement),
                                i = e => {
                                    var t;
                                    return null == (t = a[(e + a.length) % a.length]) ? void 0 : t.focus()
                                };
                            if ("ArrowDown" === e.key) i(s + 1);
                            else if ("ArrowUp" === e.key) i(s - 1);
                            else if ("Home" === e.key) i(0);
                            else if ("End" === e.key) i(a.length - 1);
                            else if ("Escape" === e.key) g(!1), null == (r = y.current) || r.focus();
                            else if ("Tab" === e.key) return void g(!1);
                            else return;
                            e.preventDefault()
                        },
                        className: "hg-glass hg-account-menu absolute right-[-6px] top-[calc(100%+12px)] z-50 w-[272px] rounded-[20px] p-1.5",
                        children: [(0, r.jsx)(P.J, {}), (0, r.jsxs)("div", {
                            className: "flex items-center gap-3 px-2.5 pb-3 pt-2.5",
                            children: [(0, r.jsx)(M, {
                                imageUrl: a.hasImage ? a.imageUrl : null,
                                name: E,
                                className: "h-10 w-10 shrink-0 text-[14px]"
                            }), (0, r.jsxs)("div", {
                                className: "min-w-0",
                                children: [(0, r.jsx)("div", {
                                    className: "truncate font-serif text-[19px] leading-6 text-[var(--hg-ink)]",
                                    children: E
                                }), A && A !== E && (0, r.jsx)("div", {
                                    className: "truncate text-meta text-[var(--hg-faint)]",
                                    children: A
                                })]
                            })]
                        }), (0, r.jsx)("div", {
                            "aria-hidden": !0,
                            className: "mx-1.5 mb-1.5 h-px bg-[var(--hg-line)]"
                        }), m && (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(O.n5, {}), (0, r.jsx)("div", {
                                "aria-hidden": !0,
                                className: "mx-1.5 mb-1.5 h-px bg-[var(--hg-line)]"
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "flex flex-col gap-0.5",
                            children: [n && (0, r.jsx)(K, {
                                icon: (0, r.jsx)(B.A, {
                                    className: "h-[18px] w-[18px]"
                                }),
                                onSelect: () => {
                                    n && (g(!1), h.push(n.href))
                                },
                                children: n.title
                            }), x && (0, r.jsx)(K, {
                                icon: (0, r.jsx)(C.A, {
                                    className: "h-[18px] w-[18px]"
                                }),
                                onSelect: () => {
                                    g(!1), null == x || x()
                                },
                                children: "Request more interviews"
                            }), m && (0, r.jsx)(K, {
                                icon: (0, r.jsx)(R.A, {
                                    className: "h-[18px] w-[18px]"
                                }),
                                onSelect: () => {
                                    g(!1), h.push("/billing")
                                },
                                children: "Passes and billing"
                            }), (0, r.jsx)(K, {
                                icon: (0, r.jsx)(F.A, {
                                    className: "h-[18px] w-[18px]"
                                }),
                                onSelect: () => {
                                    g(!1), i()
                                },
                                children: "Manage account"
                            }), (0, r.jsx)(K, {
                                icon: (0, r.jsx)(I.A, {
                                    className: "h-[18px] w-[18px]"
                                }),
                                onSelect: T,
                                busy: v,
                                children: v ? "Signing out…" : "Sign out"
                            })]
                        })]
                    })]
                })
            }
            let W = "relative z-[1] shrink-0 h-9 w-9";

            function M(e) {
                let {
                    imageUrl: t,
                    name: n,
                    className: a
                } = e;
                return t ? (0, r.jsx)("img", {
                    src: t,
                    alt: "",
                    draggable: !1,
                    className: (0, f.cn)("rounded-full object-cover", a)
                }) : (0, r.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, f.cn)("hg-coin", a),
                    children: function(e) {
                        let t = e.trim().split(/\s+/).filter(Boolean);
                        if (0 === t.length) return "?";
                        let n = e => Array.from(e)[0];
                        return (1 === t.length ? n(t[0]) : "".concat(n(t[0])).concat(n(t[t.length - 1]))).toUpperCase()
                    }(n)
                })
            }

            function K(e) {
                let {
                    icon: t,
                    onSelect: n,
                    busy: a = !1,
                    children: s
                } = e;
                return (0, r.jsxs)("button", {
                    type: "button",
                    role: "menuitem",
                    "aria-busy": a || void 0,
                    onClick: a ? void 0 : n,
                    className: (0, f.cn)("flex h-10 items-center gap-3 rounded-xl px-3 text-left text-meta font-medium text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)] focus-visible:text-[var(--hg-ink)]", D.S),
                    children: [(0, r.jsx)("span", {
                        "aria-hidden": !0,
                        className: "text-[var(--hg-faint)]",
                        children: t
                    }), s]
                })
            }
            var U = n(71720),
                Y = n(92802),
                z = n(1122),
                X = n(57391),
                H = n(27627),
                V = n(27282),
                G = n(39564),
                J = n(29757);

            function Z(e) {
                let {
                    events: t
                } = e;
                return (0, r.jsxs)("section", {
                    className: "ph-no-capture p-5 sm:p-6",
                    children: [(0, r.jsx)(J._x, {
                        children: "Inbox"
                    }), 0 === t.length ? (0, r.jsx)("p", {
                        className: "mt-4 text-meta text-[var(--hg-dim)]",
                        children: "When a friend signs up through your referral link, you’ll see it here."
                    }) : (0, r.jsx)("ul", {
                        className: "mt-3 divide-y divide-[var(--hg-line)]",
                        children: t.map((e, t) => {
                            let {
                                text: n,
                                points: a
                            } = function(e) {
                                switch (e.kind) {
                                    case "signup":
                                        return {
                                            text: "".concat(e.email, " signed up through your referral link"),
                                            points: null
                                        };
                                    case "qualified":
                                        return {
                                            text: "".concat(e.email, " converted"),
                                            points: e.points
                                        };
                                    case "returned":
                                        return {
                                            text: "".concat(e.email, " came back"),
                                            points: e.points
                                        };
                                    case "purchase":
                                        return {
                                            text: "Someone bought a ".concat(e.plan_name, " with your referral code"),
                                            points: e.points
                                        };
                                    case "burst":
                                        return {
                                            text: "".concat(e.friends, " friends converted in one day"),
                                            points: e.points
                                        };
                                    case "tier":
                                        return {
                                            text: "You reached ".concat((0, G.KR)(e.tier)),
                                            points: null
                                        };
                                    case "gifts":
                                        {
                                            let t = G.Wr[e.plan_code];
                                            return {
                                                text: "".concat(e.count, " ").concat(1 === e.count ? t : "".concat(t, "es"), " to gift unlocked"),
                                                points: null
                                            }
                                        }
                                    case "post_accepted":
                                        return {
                                            text: "Your ".concat(G.p4[e.type], " was accepted"),
                                            points: e.points
                                        };
                                    case "post_rejected":
                                        return {
                                            text: "Your ".concat(G.p4[e.type], " wasn’t accepted").concat(e.reason ? ": ".concat(e.reason) : ""),
                                            points: null
                                        }
                                }
                            }(e);
                            return (0, r.jsxs)("li", {
                                className: "flex items-start gap-3 py-3",
                                children: [(0, r.jsxs)("span", {
                                    className: "min-w-0 flex-1",
                                    children: [(0, r.jsx)("span", {
                                        className: "block break-words text-meta text-[var(--hg-ink)]",
                                        children: n
                                    }), (0, r.jsx)("span", {
                                        className: "mt-0.5 block text-caption text-[var(--hg-faint)]",
                                        children: function(e) {
                                            if ("purchase" === e.kind) return (0, G.Qu)(e.at);
                                            let t = Math.floor((Date.now() - new Date(e.at).getTime()) / 6e4);
                                            return t < 1 ? "Just now" : t < 60 ? "".concat(t, " min ago") : t < 1440 ? "".concat(Math.floor(t / 60), " h ago") : (0, G.XV)(e.at)
                                        }(e)
                                    })]
                                }), a ? (0, r.jsxs)("span", {
                                    className: "shrink-0 font-mono text-meta text-[var(--hg-dim)]",
                                    children: ["+", a]
                                }) : null]
                            }, "".concat(e.kind, "-").concat(e.at, "-").concat(t))
                        })
                    })]
                })
            }

            function $() {
                let [e, t] = (0, d.useState)(!1), n = (0, d.useRef)(null), a = (0, d.useRef)(null), s = (0, V.NZ)({
                    enabled: e
                });
                return (0, d.useEffect)(() => {
                    if (!e) return;
                    let r = e => {
                            var r;
                            (null == (r = n.current) ? void 0 : r.contains(e.target)) || t(!1)
                        },
                        s = e => {
                            var n;
                            "Escape" === e.key && (t(!1), null == (n = a.current) || n.focus())
                        };
                    return document.addEventListener("mousedown", r), document.addEventListener("keydown", s), () => {
                        document.removeEventListener("mousedown", r), document.removeEventListener("keydown", s)
                    }
                }, [e]), (0, r.jsxs)("div", {
                    ref: n,
                    className: "relative flex",
                    children: [(0, r.jsx)("button", {
                        ref: a,
                        type: "button",
                        "aria-label": "Inbox",
                        "aria-expanded": e,
                        "aria-haspopup": "dialog",
                        onClick: () => t(e => !e),
                        className: "hg-theme-toggle",
                        children: (0, r.jsx)(X.A, {
                            "aria-hidden": !0,
                            stroke: 1.75
                        })
                    }), e ? (0, r.jsx)("div", {
                        role: "dialog",
                        "aria-label": "Inbox",
                        className: "hg-gold-panel fixed inset-x-4 top-[72px] z-50 max-h-[min(480px,70dvh)] overflow-y-auto overscroll-contain rounded-[20px] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-200 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)] sm:w-[400px]",
                        children: s.data ? (0, r.jsx)(Z, {
                            events: s.data.inbox
                        }) : s.error ? (0, r.jsx)("p", {
                            className: "p-6 text-meta text-[var(--hg-dim)]",
                            children: "Your inbox couldn’t load. Try again in a moment."
                        }) : (0, r.jsxs)("div", {
                            className: "space-y-3 p-6",
                            "aria-busy": !0,
                            children: [(0, r.jsx)(H.E, {
                                className: "h-6 w-24"
                            }), (0, r.jsx)(H.E, {
                                className: "h-10 w-full",
                                delay: 80
                            }), (0, r.jsx)(H.E, {
                                className: "h-10 w-full",
                                delay: 160
                            })]
                        })
                    }) : null]
                })
            }
            var Q = n(59043),
                ee = n(42667),
                et = n(10753),
                en = n(16036);

            function er() {
                var e;
                let t = (0, c.usePathname)(),
                    n = t.startsWith("/sign-in") || t.startsWith("/sign-up"),
                    a = (0, u.uW)(t),
                    s = (0, u.sP)(t),
                    p = (0, u.NY)(t),
                    g = (0, u.lz)(t),
                    v = g.length > 0,
                    b = (0, u._X)(g, (0, k.I)(t)),
                    w = (0, u.ek)(t) && !v && !s,
                    {
                        isSignedIn: S,
                        sessionClaims: T
                    } = (0, i.d)(),
                    E = null != S ? S : (0, u.V5)(t) || void 0,
                    A = w && !!E,
                    _ = (0, U.sj)(),
                    P = null != (e = null == T ? void 0 : T.appRole) ? e : (0, Y.Wi)(_),
                    B = (0, u.Tn)(P),
                    C = "ambassador" === P && !0 === E,
                    R = "/" === t,
                    F = p || n ? "p-6 sm:p-[30px] lg:p-[38px]" : "px-6 py-3 sm:px-10 sm:py-4 lg:px-16 lg:py-5",
                    I = (0, u.Ec)(t),
                    D = (0, r.jsx)(q, {
                        home: B
                    }),
                    W = (0, r.jsx)(d.Suspense, {
                        fallback: (0, r.jsx)(es, {
                            pathname: t,
                            search: "",
                            besidePath: v
                        }),
                        children: (0, r.jsx)(ea, {
                            pathname: t,
                            besidePath: v
                        })
                    });
                return (0, r.jsx)("header", {
                    className: (0, f.cn)("site-header", R ? "absolute min-[1024px]:fixed" : "absolute", "inset-x-0 top-0 z-20", p && et.d6),
                    "data-aside": a ? "" : void 0,
                    inert: a,
                    ...p ? et.sp : {},
                    children: I ? (0, r.jsx)(y.S, {
                        end: (0, r.jsxs)("div", {
                            className: "flex items-center gap-2 sm:gap-3",
                            children: [(0, u.me)(t) && (0, r.jsx)(Q.D, {
                                onClick: () => (0, ee.xC)("header"),
                                className: (0, f.cn)("max-md:hidden", C && "max-xl:w-8 max-xl:px-0 max-xl:[&>span]:hidden")
                            }), (0, r.jsx)(z.U, {
                                className: C ? "max-[429px]:hidden" : void 0
                            }), C && (0, r.jsx)($, {}), !s && !0 === E && (0, r.jsxs)("div", {
                                "data-account-seat": !0,
                                className: "flex items-center",
                                children: [(0, r.jsx)(O.cE, {}), w ? (0, r.jsx)(L, {
                                    activeHref: t,
                                    roleTab: B,
                                    crowded: C,
                                    children: D
                                }) : D]
                            }), (0, r.jsx)(l.Bl, {
                                children: W
                            })]
                        }),
                        children: s ? (0, r.jsx)(h.P, {
                            href: "/resume",
                            label: "All resumes",
                            stepBack: m.f1
                        }) : (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(x.A, {
                                inline: !0,
                                className: "site-header-brand"
                            }), (v || A) && (0, r.jsx)(j, {
                                activeHref: t,
                                crumbs: b,
                                sections: A,
                                roleTab: B,
                                crowded: C
                            }), v && (0, r.jsx)(N.i, {
                                className: "shrink-0 self-center empty:hidden lg:hidden"
                            })]
                        })
                    }) : (0, r.jsxs)("div", {
                        className: "grid grid-cols-[1fr_auto_1fr] items-center ".concat(F),
                        children: [(0, r.jsx)("div", {
                            className: "flex items-center",
                            children: (0, r.jsx)(x.A, {
                                asLink: !p
                            })
                        }), (0, r.jsx)("div", {}), (0, r.jsxs)("div", {
                            className: "flex items-center justify-end gap-3 sm:gap-4",
                            children: [!R && (0, r.jsx)(z.U, {}), (0, r.jsx)(l.iB, {
                                children: !p && (0, r.jsx)(o.uF, {
                                    afterSignOutUrl: "/"
                                })
                            }), (0, r.jsx)(l.Bl, {
                                children: !n && !p && W
                            })]
                        })]
                    })
                })
            }

            function ea(e) {
                let {
                    pathname: t,
                    besidePath: n
                } = e, a = (0, c.useSearchParams)().toString();
                return (0, r.jsx)(es, {
                    pathname: t,
                    search: a ? "?".concat(a) : "",
                    besidePath: n
                })
            }

            function es(e) {
                let t, {
                        pathname: n,
                        search: a,
                        besidePath: i
                    } = e,
                    l = "/" === n ? "/sign-in" : "/sign-in?redirect_url=".concat(encodeURIComponent("".concat(n).concat(a)));
                if ("/" === n && (Array.isArray(t = new URLSearchParams(a).get("legacy")) ? t[0] : t)) return (0, r.jsx)(s(), {
                    href: l,
                    "aria-label": "Sign in",
                    className: "shrink-0 whitespace-nowrap rounded-full bg-white px-6 py-2 text-sm font-medium text-black transition-all duration-150 hover:bg-white/90 active:scale-[0.97]",
                    children: "Sign In"
                });
                let o = "/" === n;
                return (0, r.jsxs)("div", {
                    className: (0, f.cn)("flex shrink-0 items-center gap-1", !o && "-mr-[3px]"),
                    children: ["/pricing" === n ? null : (0, r.jsx)(s(), {
                        href: "/pricing",
                        className: (0, f.cn)("whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium text-[var(--hg-dim)] underline-offset-4 transition-colors hover:text-[var(--hg-ink)] hover:underline", D.S, "max-[359px]:hidden", i && "max-sm:hidden"),
                        children: "Pricing"
                    }), (0, r.jsx)(en.v, {
                        href: l,
                        "aria-label": "Sign in",
                        variant: o ? "glass" : "secondary",
                        className: o ? "px-5" : "px-4 sm:px-5",
                        children: "Sign In"
                    })]
                })
            }
        },
        27282: (e, t, n) => {
            "use strict";
            n.d(t, {
                NZ: () => u,
                TE: () => m,
                aT: () => x,
                tB: () => h
            });
            var r = n(47471),
                a = n(22454),
                s = n(99776),
                i = n(80549),
                l = n(96194),
                o = n(94305),
                c = n(29491),
                d = n(65710);

            function u() {
                let {
                    enabled: e = !0
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, {
                    isLoaded: t,
                    userId: n
                } = (0, r.d)();
                return (0, a.I)({
                    queryKey: o.l.ambassadorDashboard(n),
                    queryFn: d.US,
                    enabled: e && t && !!n,
                    staleTime: 3e4,
                    refetchOnWindowFocus: !0,
                    refetchInterval: 6e4,
                    refetchIntervalInBackground: !1,
                    retry: c.J
                })
            }

            function h(e) {
                let {
                    userId: t
                } = (0, r.d)(), n = (0, s.jE)();
                return (0, i.n)({
                    mutationFn: e,
                    retry: !1,
                    onSettled: () => n.invalidateQueries({
                        queryKey: o.l.ambassadorDashboard(t)
                    })
                })
            }

            function m() {
                return (0, a.I)({ ...l.m,
                    queryKey: o.l.adminAmbassadors,
                    queryFn: d.IB,
                    staleTime: 15e3
                })
            }

            function x(e) {
                return (0, a.I)({ ...l.m,
                    queryKey: o.l.adminAmbassador(e),
                    queryFn: () => (0, d.Vb)(e),
                    staleTime: 15e3
                })
            }
        },
        27672: (e, t, n) => {
            "use strict";
            n.d(t, {
                QueryProvider: () => h
            });
            var r = n(95155),
                a = n(99776),
                s = n(61106),
                i = n(12115),
                l = n(47471);

            function o() {
                let {
                    userId: e
                } = (0, l.d)(), t = (0, a.jE)(), n = (0, i.useRef)(void 0);
                return (0, i.useEffect)(() => {
                    if (void 0 === e) return;
                    let r = n.current;
                    n.current = e, void 0 !== r && r !== e && (t.getMutationCache().clear(), t.resetQueries())
                }, [e, t]), null
            }
            var c = n(80383),
                d = n(94305);

            function u() {
                let {
                    isLoaded: e,
                    isSignedIn: t,
                    userId: n
                } = (0, l.d)(), r = (0, a.jE)(), s = (0, i.useRef)(!1);
                return (0, i.useEffect)(() => {
                    e && t && (s.current || (s.current = !0, r.prefetchQuery({
                        queryKey: d.l.interviewTypes(n),
                        queryFn: () => (0, c.X)(),
                        staleTime: 18e5,
                        gcTime: 36e5
                    }).catch(() => {})))
                }, [e, t, n, r]), null
            }

            function h(e) {
                let {
                    children: t
                } = e, n = (0, s.S)();
                return (0, r.jsxs)(a.Ht, {
                    client: n,
                    children: [t, (0, r.jsx)(o, {}), (0, r.jsx)(u, {}), null]
                })
            }
        },
        29232: (e, t, n) => {
            "use strict";
            n.d(t, {
                I: () => d,
                i: () => c
            });
            var r = n(95155),
                a = n(12115),
                s = n(47650);
            let i = null,
                l = new Set,
                o = e => (l.add(e), () => {
                    l.delete(e)
                });

            function c(e) {
                let {
                    className: t
                } = e, n = (0, a.useCallback)(e => {
                    for (let t of (i = e, l)) t()
                }, []);
                return (0, r.jsx)("span", {
                    ref: n,
                    className: t
                })
            }

            function d(e) {
                let {
                    children: t
                } = e, n = (0, a.useSyncExternalStore)(o, () => i, () => null);
                return n ? (0, s.createPortal)(t, n) : null
            }
        },
        29491: (e, t, n) => {
            "use strict";
            n.d(t, {
                J: () => a,
                v: () => s
            });
            var r = n(89678);

            function a(e, t) {
                return (!(t instanceof r.j$) || !(t.status < 500)) && e < 1
            }

            function s(e) {
                return e instanceof r.j$ && (403 === e.status || 404 === e.status)
            }
        },
        29757: (e, t, n) => {
            "use strict";
            n.d(t, {
                KW: () => b,
                Pz: () => x,
                T9: () => k,
                _t: () => v,
                _x: () => m,
                bO: () => u,
                bf: () => h,
                bh: () => c,
                d_: () => d,
                do: () => y,
                i8: () => N,
                nW: () => w,
                tU: () => g,
                uX: () => j
            });
            var r = n(95155),
                a = n(12115),
                s = n(47522),
                i = n(26195),
                l = n(87008),
                o = n(64269);
            let c = "rounded-[20px] border border-[var(--hg-line)]",
                d = "font-mono text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-[var(--hg-faint)]",
                u = "h-[44px] w-full min-w-0 rounded-[12px] sm:flex-1 border border-[var(--hg-line)] bg-transparent px-3.5 text-[16px] text-[var(--hg-ink)] outline-none placeholder:text-[var(--hg-faint)] focus:border-[var(--hg-line-strong)] sm:text-meta",
                h = "font-serif text-[28px] leading-9 tracking-[-0.01em] text-[var(--hg-ink)]";

            function m(e) {
                let {
                    children: t,
                    id: n
                } = e;
                return (0, r.jsx)("h2", {
                    id: n,
                    className: h,
                    children: t
                })
            }
            let x = "text-[15px] leading-6 text-[color-mix(in_oklab,var(--hg-ink)_86%,transparent)]",
                f = "420ms var(--hg-settle)",
                p = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            function g(e) {
                let {
                    label: t,
                    options: n,
                    value: s,
                    onChange: i,
                    quiet: c = !1
                } = e, d = (0, a.useRef)(null), u = (0, a.useRef)(null), h = (0, a.useRef)(!1), m = (0, a.useCallback)(e => {
                    let t = d.current,
                        n = u.current,
                        r = null == t ? void 0 : t.querySelector('[aria-selected="true"]');
                    t && n && r && (n.style.transition = e && !p() ? "transform ".concat(f, ", width ").concat(f) : "none", n.style.width = "".concat(r.offsetWidth, "px"), n.style.transform = "translateX(".concat(r.offsetLeft, "px)"), (r.offsetLeft < t.scrollLeft || r.offsetLeft + r.offsetWidth > t.scrollLeft + t.clientWidth) && t.scrollTo({
                        left: r.offsetLeft - 16,
                        behavior: p() ? "auto" : "smooth"
                    }))
                }, []);
                return (0, a.useLayoutEffect)(() => {
                    m(h.current), h.current = !0
                }, [s, m]), (0, a.useEffect)(() => {
                    let e = d.current;
                    if (!e) return;
                    let t = new ResizeObserver(() => m(!1));
                    return t.observe(e), () => t.disconnect()
                }, [m]), (0, r.jsxs)("div", {
                    ref: d,
                    role: "tablist",
                    "aria-label": t,
                    className: (0, o.cn)("relative flex overflow-x-auto [scrollbar-width:none]", c ? "gap-5" : "gap-6 border-b border-[var(--hg-line)]"),
                    children: [n.map(e => (0, r.jsxs)("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": e.value === s,
                        onClick: () => i(e.value),
                        className: (0, o.cn)("flex shrink-0 items-center gap-2 transition-colors duration-300", c ? "pb-1.5 text-meta" : "pb-3 text-[15px]", e.value === s ? "text-[var(--hg-ink)]" : "text-[var(--hg-faint)] hover:text-[var(--hg-ink)]", l.S),
                        children: [e.icon, e.label]
                    }, e.value)), (0, r.jsx)("span", {
                        ref: u,
                        "aria-hidden": !0,
                        className: (0, o.cn)("pointer-events-none absolute bottom-0 left-0 w-0", c ? "h-px bg-[var(--hg-line-strong)]" : "h-[2px] bg-[var(--hg-ink)]")
                    })]
                })
            }

            function v(e) {
                let t = (0, a.useRef)(null),
                    n = (0, a.useRef)(null),
                    r = (0, a.useCallback)(() => {
                        t.current && (n.current = t.current.getBoundingClientRect().height)
                    }, []);
                return (0, a.useLayoutEffect)(() => {
                    let e = t.current,
                        r = n.current;
                    if (n.current = null, !e || null === r || p()) return;
                    let a = e.getBoundingClientRect().height;
                    if (1 > Math.abs(a - r)) return;
                    e.style.overflow = "clip", e.style.height = "".concat(r, "px"), e.offsetHeight, e.style.transition = "height ".concat(f), e.style.height = "".concat(a, "px");
                    let s = () => {
                            e.style.height = "", e.style.overflow = "", e.style.transition = ""
                        },
                        i = window.setTimeout(s, 440);
                    return () => {
                        window.clearTimeout(i), s()
                    }
                }, [e]), {
                    ref: t,
                    capture: r
                }
            }

            function b(e) {
                let t = document.getElementById(e);
                t && (t.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                }), t.classList.remove("hg-flash"), t.offsetWidth, t.classList.add("hg-flash"), window.setTimeout(() => t.classList.remove("hg-flash"), 1700))
            }

            function w(e) {
                let {
                    tone: t,
                    children: n
                } = e;
                return (0, r.jsx)("span", {
                    className: (0, o.cn)("inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-caption font-medium", "good" === t && "bg-[color-mix(in_oklab,oklch(0.68_0.16_155)_15%,transparent)] text-[color-mix(in_oklab,oklch(0.68_0.16_155)_72%,var(--hg-ink))]", "bad" === t && "bg-[color-mix(in_oklab,var(--hg-danger)_14%,transparent)] text-[var(--hg-danger)]", "wait" === t && "bg-[var(--hg-line)] text-[var(--hg-dim)]"),
                    children: n
                })
            }
            let j = "shrink-0 rounded-[4px] text-caption text-[var(--hg-dim)] underline decoration-[var(--hg-line-strong)] underline-offset-4 transition-colors hover:text-[var(--hg-ink)] disabled:opacity-50";

            function y(e) {
                let {
                    answer: t
                } = e;
                return (0, r.jsx)("p", {
                    role: "status",
                    "aria-live": "polite",
                    className: (0, o.cn)("mt-2 min-h-5 text-caption", (null == t ? void 0 : t.tone) === "bad" ? "text-[var(--hg-danger)]" : "text-[var(--hg-signal)]"),
                    children: null == t ? void 0 : t.text
                })
            }

            function k() {
                let [e, t] = (0, a.useState)(null);
                return {
                    state: e,
                    copy: e => {
                        let n = e => {
                            t(e), setTimeout(() => t(null), 1800)
                        };
                        navigator.clipboard.writeText(e).then(() => n("copied"), () => n("failed"))
                    }
                }
            }

            function N(e) {
                let {
                    text: t,
                    label: n = "Copy"
                } = e, {
                    state: a,
                    copy: c
                } = k();
                return (0, r.jsxs)("button", {
                    type: "button",
                    onClick: () => c(t),
                    className: (0, o.cn)("inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[9px] border border-[var(--hg-line)] px-2.5 text-caption font-medium text-[var(--hg-dim)] transition-colors hover:border-[var(--hg-line-strong)] hover:text-[var(--hg-ink)]", l.S),
                    children: ["copied" === a ? (0, r.jsx)(s.A, {
                        "aria-hidden": !0,
                        className: "h-3.5 w-3.5 text-[var(--hg-signal)]",
                        stroke: 2.2
                    }) : (0, r.jsx)(i.A, {
                        "aria-hidden": !0,
                        className: "h-3.5 w-3.5",
                        stroke: 1.8
                    }), "copied" === a ? "Copied" : "failed" === a ? "Couldn’t copy" : n]
                })
            }
        },
        39564: (e, t, n) => {
            "use strict";
            n.d(t, {
                F3: () => l,
                It: () => s,
                KR: () => a,
                LF: () => d,
                Qu: () => p,
                Wr: () => o,
                XV: () => m,
                bj: () => c,
                hl: () => g,
                iB: () => r,
                p4: () => i
            });
            let r = [{
                tier: "bronze",
                name: "Bronze",
                points: 100
            }, {
                tier: "silver",
                name: "Silver",
                points: 200
            }, {
                tier: "gold",
                name: "Gold",
                points: 500
            }, {
                tier: "platinum",
                name: "Platinum",
                points: 1e3
            }];

            function a(e) {
                var t, n;
                return null != (n = null == (t = r.find(t => t.tier === e)) ? void 0 : t.name) ? n : e
            }

            function s(e) {
                let t = r.find(t => e < t.points);
                return t ? {
                    tier: t.tier,
                    name: t.name,
                    points: t.points,
                    progress: e / t.points
                } : null
            }
            let i = {
                    linkedin: "LinkedIn post",
                    x: "Post on X",
                    instagram_post: "Instagram post",
                    instagram_reel: "Instagram reel",
                    youtube_video: "YouTube video",
                    youtube_short: "YouTube Short",
                    reddit: "Reddit post"
                },
                l = {
                    conversion: "A friend converted",
                    return: "A friend came back",
                    burst_5: "5 friends converted in a day",
                    burst_10: "10 friends converted in a day",
                    pass: "A pass bought with your referral code",
                    post: "A post accepted"
                },
                o = {
                    day: "Day pass",
                    week: "Week pass",
                    month: "Month pass"
                };

            function c(e, t) {
                let n = "".concat(t.replace(/\/$/, ""), "/join/").concat(e);
                return {
                    text: n.replace(/^https?:\/\/(www\.)?/, ""),
                    href: n
                }
            }
            let d = [{
                    value: "all",
                    label: "All time"
                }, {
                    value: "week",
                    label: "Last 7 days"
                }],
                u = new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "short"
                }),
                h = new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                });

            function m(e) {
                if (!e) return "–";
                let t = new Date(e);
                return (t.getFullYear() === new Date().getFullYear() ? u : h).format(t)
            }
            let x = new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "short",
                    timeZone: "Asia/Kolkata"
                }),
                f = new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "Asia/Kolkata"
                });

            function p(e) {
                let t = new Date(e);
                return (t.getFullYear() === new Date().getFullYear() ? x : f).format(t)
            }

            function g(e, t) {
                return "/ambassador-card/".concat(e, "?v=").concat(new Date(t).getTime())
            }
        },
        40843: (e, t, n) => {
            "use strict";
            n.d(t, {
                C0: () => B,
                US: () => P,
                cE: () => p,
                n5: () => L,
                sX: () => C
            });
            var r = n(95155),
                a = n(12115),
                s = n(52619),
                i = n.n(s),
                l = n(20063),
                o = n(68595),
                c = n(16114),
                d = n(71140),
                u = n(64269),
                h = n(31508),
                m = n(92802),
                x = n(71720),
                f = n(69935);

            function p() {
                let {
                    data: e,
                    isPending: t
                } = (0, x.dp)(), n = (0, m.wJ)(e);
                if (t) return (0, r.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, u.cn)("invisible w-[131px]", g)
                });
                if (!n) return null;
                if ("pass" === n.kind) {
                    var a;
                    let t = null != (a = null == e ? void 0 : e.plans.find(e => e.code === n.pass.plan_code)) ? a : null;
                    return (0, r.jsx)(j, {
                        label: n.label,
                        expiresAt: n.expiresAt,
                        pass: n.pass,
                        plan: t
                    })
                }
                return "spent" === n.kind ? (0, r.jsx)(y, {
                    pass: n.pass
                }) : "free" === n.kind ? (0, r.jsx)(v, {
                    count: n.count
                }) : "ambassador" === n.kind ? (0, r.jsx)(b, {}) : (0, r.jsx)(w, {})
            }
            let g = "hg-standing -mr-[18px]";

            function v(e) {
                let {
                    count: t
                } = e, n = (0, a.useId)(), s = _("free"), l = (0, m.QX)(t);
                return (0, r.jsxs)(N, {
                    stub: s,
                    children: [(0, r.jsxs)(i(), {
                        href: "/pricing",
                        "aria-label": "Free pass, ".concat(l, ". See passes"),
                        "aria-describedby": n,
                        className: "hg-standing",
                        children: [(0, r.jsx)("span", {
                            className: "hg-standing-part",
                            children: "Free pass"
                        }), (0, r.jsx)("span", {
                            className: "hg-standing-stub",
                            children: (0, r.jsx)("span", {
                                className: "hg-standing-time",
                                children: t
                            })
                        })]
                    }), (0, r.jsxs)(E, {
                        id: n,
                        href: "/pricing",
                        head: ["FREE PASS", "HG \xb7 F".concat(String(t).padStart(2, "0"))],
                        children: [(0, r.jsx)(A, {
                            big: String(t),
                            unit: [1 === t ? "free interview" : "free interviews", "left"]
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-note",
                            children: m.Xp
                        })]
                    })]
                })
            }

            function b() {
                let e = (0, a.useId)(),
                    t = _("ambassador");
                return (0, r.jsxs)(N, {
                    stub: t,
                    children: [(0, r.jsxs)(i(), {
                        href: "/ambassador",
                        "aria-label": "Ambassador pass, unlimited interviews. Open your dashboard",
                        "aria-describedby": e,
                        className: "hg-standing",
                        children: [(0, r.jsx)("span", {
                            className: "hg-standing-part",
                            children: (0, r.jsxs)("span", {
                                children: ["Ambassador", (0, r.jsx)("span", {
                                    className: "max-[359px]:hidden",
                                    children: " pass"
                                })]
                            })
                        }), (0, r.jsx)("span", {
                            className: "hg-standing-stub",
                            children: (0, r.jsx)("span", {
                                className: "hg-standing-time",
                                children: "∞"
                            })
                        })]
                    }), (0, r.jsxs)(E, {
                        id: e,
                        href: "/ambassador",
                        wide: !0,
                        head: ["AMBASSADOR PASS", "CAMPUS"],
                        children: [(0, r.jsx)("span", {
                            className: "hg-stub-word",
                            children: "Unlimited"
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-sub",
                            children: "interviews, while you're an ambassador"
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-note",
                            children: "Full resume editing too. Your points and gifts are on your dashboard."
                        }), (0, r.jsx)(i(), {
                            href: "/ambassador",
                            "data-target": "dashboard",
                            className: "hg-stub-btn",
                            children: "Open your dashboard"
                        })]
                    })]
                })
            }

            function w() {
                let e = (0, a.useId)(),
                    t = _("get_a_pass");
                return (0, r.jsxs)(N, {
                    stub: t,
                    children: [(0, r.jsxs)(i(), {
                        href: "/pricing",
                        "data-state": "none",
                        "aria-describedby": e,
                        className: "hg-standing",
                        children: [(0, r.jsx)("span", {
                            className: "hg-standing-part",
                            children: "Get a pass"
                        }), (0, r.jsx)("span", {
                            className: "hg-standing-stub",
                            children: (0, r.jsx)(o.A, {
                                "aria-hidden": !0,
                                className: "h-3.5 w-3.5 text-[var(--s-time)]",
                                stroke: 2
                            })
                        })]
                    }), (0, r.jsxs)(E, {
                        id: e,
                        href: "/pricing",
                        wide: !0,
                        head: ["ALL ACCESS", "DAY \xb7 WEEK \xb7 MONTH"],
                        children: [(0, r.jsx)("span", {
                            className: "hg-stub-word",
                            children: "Unlimited"
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-sub",
                            children: "interviews until it ends"
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-note",
                            children: "Every round, every report. One payment, never renews."
                        }), (0, r.jsx)(i(), {
                            href: "/pricing",
                            "data-target": "see_passes",
                            className: "hg-stub-btn",
                            children: "See passes"
                        })]
                    })]
                })
            }

            function j(e) {
                var t, n, s;
                let {
                    label: l,
                    expiresAt: o,
                    pass: c,
                    plan: d
                } = e, u = (0, a.useId)(), h = _((null == (t = (0, m.Xl)(o)) ? void 0 : t.soon) && "public" === c.kind ? "last_hour" : "pass"), f = (0, x.Kn)(), [, p] = (0, a.useState)(0);
                (0, a.useEffect)(() => {
                    let e = setInterval(() => p(e => e + 1), 6e4);
                    return () => clearInterval(e)
                }, []);
                let g = (0, m.Xl)(o),
                    v = null === g;
                (0, a.useEffect)(() => {
                    v && f()
                }, [v, f]);
                let b = (0, m.pm)(c, d);
                return (0, r.jsxs)(N, {
                    stub: h,
                    children: [(0, r.jsxs)(i(), {
                        href: "/billing",
                        "aria-label": "".concat(l, ", ").concat(null != (n = (0, m.f$)(o)) ? n : "ending now"),
                        "aria-describedby": b ? u : void 0,
                        "data-soon": v || g.soon ? "" : void 0,
                        "data-fold": "",
                        className: "hg-standing",
                        children: [(0, r.jsx)("span", {
                            className: "hg-standing-part",
                            children: (0, r.jsx)("span", {
                                className: "max-w-[150px] truncate",
                                children: l
                            })
                        }), (0, r.jsx)("span", {
                            className: "hg-standing-stub",
                            children: (0, r.jsx)("span", {
                                className: "hg-standing-time",
                                children: null != (s = null == g ? void 0 : g.text) ? s : "0m"
                            })
                        })]
                    }), b ? (0, r.jsxs)(E, {
                        id: u,
                        href: "/billing",
                        wide: !0,
                        soon: b.soon,
                        head: b.head,
                        children: [(0, r.jsx)(A, {
                            big: b.big,
                            unit: b.unit
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-note",
                            children: b.note
                        }), b.soon && "public" === c.kind ? (0, r.jsx)(i(), {
                            href: "/pricing",
                            "data-target": "get_another_pass",
                            className: "hg-stub-btn",
                            children: "Get another pass"
                        }) : null]
                    }) : null]
                })
            }

            function y(e) {
                let {
                    pass: t
                } = e, n = (0, a.useId)(), s = _("expired" === t.state ? "ended" : "used_up"), {
                    data: i
                } = (0, x.dp)(), l = (0, m.K)(t);
                return (0, r.jsxs)(N, {
                    stub: s,
                    children: [(0, r.jsxs)("button", {
                        type: "button",
                        onClick: () => (0, f.aT)({
                            from: "header",
                            refusal: (null == i ? void 0 : i.signed_in) ? (0, m.Of)(i.access) : null
                        }),
                        "aria-label": "".concat(t.plan_name, ", ").concat(l.word.toLowerCase(), ". Request more"),
                        "aria-describedby": n,
                        "data-state": "spent",
                        "data-fold": "",
                        className: "hg-standing",
                        children: [(0, r.jsx)("span", {
                            className: "hg-standing-part",
                            children: (0, r.jsx)("span", {
                                className: "max-w-[150px] truncate",
                                children: t.plan_name
                            })
                        }), (0, r.jsx)("span", {
                            className: "hg-standing-stub",
                            children: (0, r.jsx)("span", {
                                className: "hg-standing-time",
                                children: l.word
                            })
                        })]
                    }), (0, r.jsxs)(E, {
                        id: n,
                        href: "/billing",
                        wide: !0,
                        head: l.head,
                        children: [l.count ? (0, r.jsx)(A, {
                            big: l.count.big,
                            unit: l.count.unit
                        }) : (0, r.jsx)("span", {
                            className: "hg-stub-title",
                            children: l.title
                        }), (0, r.jsx)("span", {
                            className: "hg-stub-note",
                            children: l.note
                        }), (0, r.jsx)(k, {
                            pass: t
                        })]
                    })]
                })
            }

            function k(e) {
                var t, n;
                let {
                    pass: s
                } = e, i = (0, x.Kn)(), [l, o] = (0, a.useState)("idle"), u = null != (n = null == (t = s.sponsor) ? void 0 : t.short_name) ? n : "your sponsor", m = async () => {
                    o("sending");
                    try {
                        var e, t;
                        await (0, h.JF)(), (0, d.u)("pass_more_requested", {
                            sponsor: null != (t = null == (e = s.sponsor) ? void 0 : e.slug) ? t : "sponsor",
                            state: s.state,
                            from: "header"
                        }), o("sent"), i()
                    } catch (e) {
                        o("failed")
                    }
                };
                return "sent" === l ? (0, r.jsxs)("span", {
                    role: "status",
                    className: "hg-stub-sent",
                    children: [(0, r.jsx)("span", {
                        "aria-hidden": !0,
                        className: "hg-stub-tick",
                        children: (0, r.jsx)("svg", {
                            viewBox: "0 0 24 24",
                            width: "13",
                            height: "13",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2.4,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: (0, r.jsx)("path", {
                                d: "M5 12.5l4.5 4.5L19 7.5"
                            })
                        })
                    }), (0, r.jsxs)("span", {
                        className: "flex flex-col gap-[3px]",
                        children: [(0, r.jsx)("span", {
                            className: "font-medium",
                            children: "Request sent"
                        }), (0, r.jsxs)("span", {
                            className: "hg-stub-small",
                            children: [u, " sees it on their dashboard."]
                        })]
                    })]
                }) : (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsxs)("button", {
                        type: "button",
                        onClick: m,
                        disabled: "sending" === l,
                        "aria-busy": "sending" === l,
                        "data-target": "request_more",
                        className: "hg-stub-btn",
                        children: [(0, r.jsx)(c.A, {
                            "aria-hidden": !0,
                            className: "h-[15px] w-[15px]",
                            stroke: 1.8
                        }), "sending" === l ? "Sending…" : "Request more"]
                    }), "failed" === l ? (0, r.jsx)("span", {
                        role: "status",
                        className: "hg-stub-small mt-2 text-red-400",
                        children: "That didn't send. Please try again."
                    }) : null]
                })
            }

            function N(e) {
                let {
                    stub: t,
                    children: n
                } = e;
                return (0, r.jsx)("span", {
                    ref: t.root,
                    "data-stub-seat": "",
                    "data-stub-open": t.open ? "" : void 0,
                    className: "relative -mr-[18px] flex shrink-0",
                    onFocus: e => {
                        e.target.matches(".hg-standing:focus-visible") && T(t.state, "keyboard")
                    },
                    onClickCapture: e => {
                        var n;
                        let r = e.target,
                            a = null == (n = r.closest("[data-target]")) ? void 0 : n.dataset.target,
                            s = null != a ? a : r.closest(".hg-standing") ? "chip" : r.closest(".hg-standing-tip") ? "stub" : null;
                        s && (0, d.u)("header_pass_pressed", {
                            state: t.state,
                            target: s
                        })
                    },
                    children: n
                })
            }
            let S = new Set;

            function T(e, t) {
                let n = "".concat(window.location.pathname, ":").concat(e);
                S.has(n) || (S.add(n), (0, d.u)("header_pass_opened", {
                    state: e,
                    by: t
                }))
            }

            function E(e) {
                let {
                    id: t,
                    href: n,
                    head: a,
                    wide: s = !1,
                    soon: i = !1,
                    children: o
                } = e, c = (0, l.useRouter)();
                return (0, r.jsxs)("span", {
                    id: t,
                    className: (0, u.cn)("hg-standing-tip", s && "hg-stub-wide"),
                    "data-soon": i ? "" : void 0,
                    onClick: e => {
                        e.target.closest("a, button") || c.push(n)
                    },
                    children: [(0, r.jsxs)("span", {
                        "aria-hidden": !0,
                        className: "hg-stub-head",
                        children: [(0, r.jsx)("span", {
                            children: a[0]
                        }), (0, r.jsx)("span", {
                            children: a[1]
                        })]
                    }), o]
                })
            }

            function A(e) {
                let {
                    big: t,
                    unit: n
                } = e;
                return (0, r.jsxs)("span", {
                    className: "hg-stub-count",
                    children: [(0, r.jsx)("b", {
                        children: t
                    }), (0, r.jsxs)("span", {
                        children: [n[0], (0, r.jsx)("br", {}), n[1]]
                    })]
                })
            }

            function _(e) {
                let t = (0, a.useRef)(null),
                    [n, r] = (0, a.useState)(!1),
                    s = (0, a.useRef)(e);
                return s.current = e, (0, a.useEffect)(() => {
                    var e;
                    let n, a = t.current,
                        i = null == a ? void 0 : a.querySelector(".hg-standing");
                    if (!a || !i) return;
                    let l = null != (e = a.closest("[data-account-seat]")) ? e : a,
                        o = e => {
                            "mouse" === e.pointerType && null === l.querySelector('[aria-expanded="true"]') && (clearTimeout(n), r(!0), T(s.current, "hand"))
                        },
                        c = () => clearTimeout(n),
                        d = () => {
                            clearTimeout(n), n = setTimeout(() => r(!1), 220)
                        },
                        u = e => {
                            var t;
                            null != (t = a.querySelector(".hg-standing-tip")) && t.contains(e.target) || (clearTimeout(n), r(!1))
                        },
                        h = a.querySelector(".hg-standing-tip"),
                        m = e => {
                            "mouse" === e.pointerType && (clearTimeout(n), r(!0))
                        };
                    return i.addEventListener("pointerenter", o), null == h || h.addEventListener("pointerenter", m), l.addEventListener("pointerenter", c), l.addEventListener("pointerleave", d), l.addEventListener("pointerdown", u), () => {
                        clearTimeout(n), i.removeEventListener("pointerenter", o), null == h || h.removeEventListener("pointerenter", m), l.removeEventListener("pointerenter", c), l.removeEventListener("pointerleave", d), l.removeEventListener("pointerdown", u)
                    }
                }, []), {
                    root: t,
                    open: n,
                    state: e
                }
            }

            function P() {
                let {
                    data: e
                } = (0, x.dp)(), t = (0, m.Mk)(e);
                return (0, r.jsx)("div", {
                    className: "mt-3 min-h-11 max-w-xl",
                    children: t ? (0, r.jsxs)("p", {
                        className: "flex flex-col gap-0.5 text-meta text-[var(--hg-dim)]",
                        children: [(0, r.jsx)("span", {
                            children: t.spends
                        }), t.note ? (0, r.jsx)("span", {
                            className: "text-caption text-[var(--hg-faint)]",
                            children: t.note
                        }) : null]
                    }) : null
                })
            }

            function L() {
                let {
                    data: e
                } = (0, x.dp)();
                if (!(0, m.wo)(e)) return null;
                if ("ambassador" === e.access.exempt_reason) return (0, r.jsxs)("div", {
                    className: "flex items-baseline justify-between gap-3 px-2.5 pb-3 pt-1 text-meta",
                    children: [(0, r.jsx)("span", {
                        className: "min-w-0 truncate font-medium text-[var(--hg-ink)]",
                        children: "Ambassador pass"
                    }), (0, r.jsx)("span", {
                        className: "shrink-0 text-[var(--hg-signal)]",
                        children: "Active"
                    })]
                });
                let {
                    pass: t
                } = e.access, n = e.paywall_enabled ? (0, m.vT)(e.access) : null;
                return (0, r.jsxs)("div", {
                    className: "flex flex-col gap-2 px-2.5 pb-3 pt-1 text-meta",
                    children: [t && (0, r.jsxs)("div", {
                        className: "flex flex-col gap-0.5",
                        children: [(0, r.jsxs)("div", {
                            className: "flex items-baseline justify-between gap-3",
                            children: [(0, r.jsx)("span", {
                                className: "min-w-0 truncate font-medium text-[var(--hg-ink)]",
                                children: t.plan_name
                            }), (0, r.jsx)("span", {
                                className: (0, u.cn)("shrink-0", "active" === t.state ? "text-[var(--hg-signal)]" : "text-[var(--hg-faint)]"),
                                children: (0, m.gg)(t.state)
                            })]
                        }), t.sponsor && (0, r.jsxs)("div", {
                            className: "text-[var(--hg-faint)]",
                            children: ["Provided by ", t.sponsor.name]
                        }), "active" === t.state && (0, r.jsxs)("div", {
                            className: "text-[var(--hg-faint)]",
                            children: ["Ends ", (0, m.Ws)(t.expires_at)]
                        })]
                    }), n && (0, r.jsxs)("div", {
                        className: "flex items-center justify-between gap-3",
                        children: [(0, r.jsx)("span", {
                            className: "text-[var(--hg-ink)]",
                            children: "Free interviews"
                        }), (0, r.jsx)("span", {
                            className: (0, u.cn)("tabular-nums", e.access.free_left > 0 ? "text-[var(--hg-ink)]" : "text-[var(--hg-faint)]"),
                            children: n
                        })]
                    })]
                })
            }

            function B() {
                let {
                    data: e
                } = (0, x.dp)();
                return (0, m.wo)(e)
            }

            function C() {
                let {
                    data: e
                } = (0, x.dp)();
                if (!(0, m.wo)(e) || "exempt" === e.access.decision) return null;
                let t = e.access.pass;
                if ((null == t ? void 0 : t.kind) !== "sponsored" || "active" === t.state) return null;
                let n = (0, m.Of)(e.access);
                return () => (0, f.aT)({
                    from: "menu",
                    refusal: n
                })
            }
        },
        42179: (e, t, n) => {
            "use strict";

            function r() {
                return null
            }
            n.d(t, {
                BillingStatePanelMount: () => r
            }), n(95155), n(67909)
        },
        42667: (e, t, n) => {
            "use strict";
            n.d(t, {
                Br: () => a,
                Fp: () => b,
                KR: () => m,
                OX: () => i,
                X6: () => u,
                fT: () => g,
                xC: () => d,
                yc: () => s
            });
            var r = n(12115);
            let a = "/resume/intro.mp4",
                s = "/resume/intro-poster.jpg",
                i = 56,
                l = null,
                o = new Set;

            function c(e) {
                l = e, o.forEach(e => e())
            }

            function d(e) {
                null === l && c(e)
            }

            function u() {
                null !== l && c(null)
            }

            function h(e) {
                return o.add(e), () => void o.delete(e)
            }

            function m() {
                return (0, r.useSyncExternalStore)(h, () => l, () => null)
            }
            let x = "hg:resume-intro:seen";

            function f() {
                try {
                    var e, t;
                    return null != (t = null == (e = window.localStorage.getItem(x)) ? void 0 : e.split(" ").filter(Boolean)) ? t : []
                } catch (e) {
                    return []
                }
            }

            function p(e) {
                return f().includes(e)
            }

            function g(e) {
                try {
                    let t = f();
                    t.includes(e) || window.localStorage.setItem(x, [...t, e].join(" "))
                } catch (e) {}
            }
            let v = !1;

            function b(e, t, n) {
                (0, r.useEffect)(() => {
                    let e = () => {
                        v = !0
                    };
                    return window.addEventListener("pointerdown", e, {
                        capture: !0,
                        once: !0
                    }), window.addEventListener("keydown", e, {
                        capture: !0,
                        once: !0
                    }), () => {
                        window.removeEventListener("pointerdown", e, {
                            capture: !0
                        }), window.removeEventListener("keydown", e, {
                            capture: !0
                        })
                    }
                }, []), (0, r.useEffect)(() => {
                    if (!t || v || "string" != typeof e || p(e)) return;
                    let r = setTimeout(() => {
                        v || p(e) || d("auto")
                    }, n);
                    return () => clearTimeout(r)
                }, [e, t, n])
            }
        },
        47428: (e, t, n) => {
            "use strict";
            n.d(t, {
                ThemedClerkProvider: () => d
            });
            var r = n(95155),
                a = n(48007),
                s = n(96311),
                i = n(29317),
                l = n(12115),
                o = n(66468);

            function c() {
                let [e, t] = (0, l.useState)(!1);
                return (0, o.h)(e), (0, l.useEffect)(() => {
                    let e = () => {
                            let e = document.querySelector(".cl-modalBackdrop");
                            (null == e ? void 0 : e.parentNode) && n.observe(e.parentNode, {
                                childList: !0
                            }), t(null !== e)
                        },
                        n = new MutationObserver(e);
                    return n.observe(document.body, {
                        childList: !0
                    }), e(), () => n.disconnect()
                }, []), null
            }

            function d(e) {
                let {
                    children: t,
                    ...n
                } = e, {
                    theme: l
                } = (0, i.DP)();
                return (0, r.jsxs)(a.lJ, { ...n,
                    appearance: (0, s.XE)(l),
                    children: [t, (0, r.jsx)(c, {})]
                })
            }
        },
        49853: (e, t, n) => {
            "use strict";
            n.d(t, {
                ReferralClaim: () => c
            });
            var r = n(94018),
                a = n(12115),
                s = n(89678),
                i = n(63621),
                l = n(9160);
            let o = [1500, 4e3, 1e4];

            function c() {
                let {
                    isLoaded: e,
                    isSignedIn: t
                } = (0, r.Jd)();
                return (0, a.useEffect)(() => {
                    let n;
                    if (!e || !t) return;
                    let r = (0, l.iF)();
                    if (!r) return;
                    let a = !1,
                        c = e => {
                            s.LV.post(i.vZ.referralClaim, {
                                code: r
                            }).then(l.Jc, t => {
                                let r = t instanceof s.j$ && t.status < 500;
                                a || r || e >= o.length || (n = setTimeout(() => c(e + 1), o[e]))
                            })
                        };
                    return c(0), () => {
                        a = !0, clearTimeout(n)
                    }
                }, [e, t]), null
            }
        },
        55968: (e, t, n) => {
            "use strict";
            n.d(t, {
                z: () => l
            });
            var r = n(95155),
                a = n(12115),
                s = n(61306),
                i = n(64269);

            function l(e) {
                let {
                    children: t,
                    containerClassName: n,
                    className: l,
                    as: o = "button",
                    duration: c = 1,
                    clockwise: d = !0,
                    underlineGlow: u = !0,
                    underlineGlowClassName: h,
                    ...m
                } = e, [x, f] = (0, a.useState)(!1), [p, g] = (0, a.useState)("TOP"), v = (0, a.useCallback)(e => {
                    let t = ["TOP", "LEFT", "BOTTOM", "RIGHT"],
                        n = t.indexOf(e),
                        r = d ? (n - 1 + t.length) % t.length : (n + 1) % t.length;
                    return t[r]
                }, [d]), b = {
                    TOP: "radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
                    LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
                    BOTTOM: "radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
                    RIGHT: "radial-gradient(16.2% 41.199999999999996% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)"
                };
                return (0, a.useEffect)(() => {
                    if (!x) {
                        let e = setInterval(() => {
                            g(e => v(e))
                        }, 1e3 * c);
                        return () => clearInterval(e)
                    }
                }, [x, c, v]), (0, r.jsxs)(o, {
                    onMouseEnter: () => {
                        f(!0)
                    },
                    onMouseLeave: () => f(!1),
                    className: (0, i.cn)("relative flex rounded-full border border-white/15 ring-1 ring-white/10 content-center bg-black/20 hover:bg-black/10 transition duration-500 dark:bg-white/10 items-center flex-col flex-nowrap gap-10 h-min justify-center overflow-visible p-px decoration-clone w-fit", n),
                    ...m,
                    children: [(0, r.jsx)("div", {
                        className: (0, i.cn)("relative w-auto text-white z-10 bg-black px-4 py-2 rounded-[inherit]", l),
                        children: t
                    }), (0, r.jsx)(s.PY1.div, {
                        className: (0, i.cn)("hg-runner flex-none inset-0 overflow-hidden absolute z-0 rounded-[inherit]"),
                        style: {
                            filter: "blur(2px)",
                            position: "absolute",
                            width: "100%",
                            height: "100%"
                        },
                        initial: {
                            background: b[p]
                        },
                        animate: {
                            background: x ? [b[p], "radial-gradient(75% 181.15942028985506% at 50% 50%, #3275F8 0%, rgba(255, 255, 255, 0) 100%)"] : b[p]
                        },
                        transition: {
                            ease: "linear",
                            duration: null != c ? c : 1
                        }
                    }), u && (0, r.jsx)("div", {
                        "aria-hidden": !0,
                        className: (0, i.cn)("pointer-events-none absolute -bottom-1 left-1/2 h-[6px] w-24 -translate-x-1/2 rounded-full bg-white/30 blur-[6px] opacity-70", h)
                    }), (0, r.jsx)("div", {
                        className: "bg-black absolute z-[1] flex-none inset-[2px] rounded-[100px]"
                    })]
                })
            }
        },
        56808: (e, t, n) => {
            "use strict";
            n.d(t, {
                y: () => a
            });
            var r = n(30926);
            let a = (0, r.createServerReference)("7fce85e7dadf368d42cd76bd45e9fea6dcdff1f53f", r.callServer, void 0, r.findSourceMapURL, "invalidateCacheAction")
        },
        59043: (e, t, n) => {
            "use strict";
            n.d(t, {
                D: () => l
            });
            var r = n(95155),
                a = n(85921),
                s = n(16036),
                i = n(64269);

            function l(e) {
                let {
                    onClick: t,
                    label: n = "Watch the 1-min tour",
                    className: l
                } = e;
                return (0, r.jsxs)(s.$, {
                    variant: "secondary",
                    size: "sm",
                    onClick: t,
                    "aria-label": n,
                    className: (0, i.cn)("shrink-0 border-[var(--hg-line)] hover:border-[var(--hg-line-strong)] max-lg:w-8 max-lg:px-0 @max-[240px]/bar-end:w-8 @max-[240px]/bar-end:px-0", l),
                    children: [(0, r.jsx)(a.A, {
                        className: "h-3.5 w-3.5 fill-current",
                        "aria-hidden": !0
                    }), (0, r.jsx)("span", {
                        className: "max-lg:hidden @max-[240px]/bar-end:hidden",
                        children: n
                    })]
                })
            }
        },
        61106: (e, t, n) => {
            "use strict";
            n.d(t, {
                S: () => s
            });
            var r = n(74852);
            let a = null;

            function s() {
                return a || (a = new r.E({
                    defaultOptions: {
                        queries: {
                            staleTime: 6e4,
                            gcTime: 3e5,
                            retry: 3,
                            retryDelay: e => Math.min(1e3 * 2 ** e, 3e4),
                            refetchOnWindowFocus: !1
                        }
                    }
                })), a
            }
        },
        64318: (e, t, n) => {
            "use strict";
            n.d(t, {
                AppToaster: () => s
            });
            var r = n(95155),
                a = n(18720);

            function s() {
                return (0, r.jsx)(a.l, {
                    richColors: !0,
                    position: "top-center",
                    toastOptions: {
                        style: {
                            backdropFilter: "blur(12px)",
                            borderRadius: "8px",
                            padding: "9px 14px",
                            fontSize: "14px",
                            fontWeight: "500",
                            minHeight: "unset",
                            width: "fit-content",
                            maxWidth: "500px"
                        }
                    }
                })
            }
        },
        64357: (e, t, n) => {
            "use strict";
            n.d(t, {
                AdTags: () => x
            });
            var r = n(95155),
                a = n(12115),
                s = n(94018),
                i = n(20063),
                l = n(19813),
                o = n(82847),
                c = n(78282),
                d = n(52619),
                u = n.n(d),
                h = n(16036);

            function m(e) {
                let {
                    onChoose: t
                } = e;
                return (0, r.jsxs)("div", {
                    role: "dialog",
                    "aria-label": "Ad cookies",
                    className: "hg-glass-flat fixed inset-x-4 bottom-4 z-[60] rounded-2xl bg-background p-4 text-meta text-[var(--hg-ink)] sm:right-auto sm:left-6 sm:bottom-6 sm:max-w-sm",
                    children: [(0, r.jsxs)("p", {
                        className: "text-[var(--hg-dim)]",
                        children: ["We use cookies to show you more relevant ads.", " ", (0, r.jsx)(u(), {
                            href: "/privacy",
                            className: "underline underline-offset-4 hover:text-[var(--hg-ink)]",
                            children: "Privacy policy"
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "mt-3 grid grid-cols-2 gap-2",
                        children: [(0, r.jsx)(h.$, {
                            variant: "secondary",
                            onClick: () => t("denied"),
                            children: "Decline"
                        }), (0, r.jsx)(h.$, {
                            variant: "secondary",
                            onClick: () => t("granted"),
                            children: "Allow"
                        })]
                    })]
                })
            }

            function x() {
                let e = (0, o.JC)(),
                    t = (0, i.usePathname)(),
                    n = (0, l.it)(t),
                    d = "granted" === e,
                    {
                        isLoaded: u,
                        isSignedIn: h,
                        user: x
                    } = (0, s.Jd)();
                return ((0, a.useEffect)(() => {
                    d && n ? (0, c.YC)() : (0, c.lO)(), "denied" === e && (0, c.Jx)()
                }, [d, n, e]), (0, a.useEffect)(() => {
                    d && u && h && x.createdAt && (Date.now() - x.createdAt.getTime() > 18e5 || (0, c.Ou)("sign_up", x.id))
                }, [d, u, h, x]), "undecided" === e && n) ? (0, r.jsx)(m, {
                    onChoose: o._o
                }) : null
            }
        },
        65710: (e, t, n) => {
            "use strict";
            n.d(t, {
                HI: () => d,
                IB: () => u,
                LO: () => m,
                US: () => i,
                Vb: () => h,
                Z: () => c,
                lH: () => x,
                tt: () => l,
                ys: () => o
            });
            var r = n(89678),
                a = n(63621);

            function s(e, t) {
                if (!(null == e ? void 0 : e.data)) throw Error("".concat(t, " missing from response"));
                return e.data
            }
            async function i() {
                return s(await r.LV.get(a.vZ.ambassador), "Dashboard")
            }
            async function l(e) {
                return s(await r.LV.post(a.vZ.ambassadorPosts, {
                    url: e
                }), "Post")
            }
            async function o(e) {
                await r.LV.post(a.vZ.ambassadorPostsDelete, {
                    id: e
                })
            }
            async function c(e, t) {
                return s(await r.LV.post(a.vZ.ambassadorGifts, {
                    plan_code: e,
                    email: t
                }), "Gift")
            }
            async function d(e) {
                await r.LV.post(a.vZ.ambassadorGiftsTakeBack, {
                    gift_id: e
                })
            }
            async function u() {
                return s(await r.LV.get(a.vZ.adminAmbassadors), "Ambassadors")
            }
            async function h(e) {
                return s(await r.LV.get("".concat(a.vZ.adminAmbassador("detail"), "?id=").concat(encodeURIComponent(e))), "Ambassador")
            }
            async function m(e, t) {
                return s(await r.LV.post(a.vZ.adminAmbassador(e), t), "Answer")
            }

            function x(e) {
                return m("add", {
                    email: e,
                    lookup: !0
                })
            }
        },
        72422: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 48642)), Promise.resolve().then(n.bind(n, 78543)), Promise.resolve().then(n.bind(n, 22004)), Promise.resolve().then(n.bind(n, 23618)), Promise.resolve().then(n.bind(n, 47471)), Promise.resolve().then(n.bind(n, 11526)), Promise.resolve().then(n.t.bind(n, 22311, 23)), Promise.resolve().then(n.t.bind(n, 13673, 23)), Promise.resolve().then(n.t.bind(n, 58530, 23)), Promise.resolve().then(n.t.bind(n, 32238, 23)), Promise.resolve().then(n.bind(n, 40235)), Promise.resolve().then(n.bind(n, 26652)), Promise.resolve().then(n.bind(n, 70396)), Promise.resolve().then(n.bind(n, 40950)), Promise.resolve().then(n.bind(n, 47428)), Promise.resolve().then(n.bind(n, 64318)), Promise.resolve().then(n.bind(n, 64357)), Promise.resolve().then(n.bind(n, 69935)), Promise.resolve().then(n.bind(n, 42179)), Promise.resolve().then(n.bind(n, 13539)), Promise.resolve().then(n.bind(n, 49853)), Promise.resolve().then(n.bind(n, 99989)), Promise.resolve().then(n.bind(n, 27672))
        },
        80383: (e, t, n) => {
            "use strict";
            n.d(t, {
                X: () => s
            });
            var r = n(89678),
                a = n(63621);
            async function s() {
                var e, t;
                let n = await r.LV.get(a.vZ.interviewTypes);
                return (null != (t = null == n || null == (e = n.data) ? void 0 : e.interview_type) ? t : []).map(e => ({ ...e,
                    requiresResume: "boolean" != typeof e.requiresResume || e.requiresResume,
                    hiddenFromSchedule: "boolean" == typeof e.hiddenFromSchedule && e.hiddenFromSchedule
                }))
            }
        },
        84915: (e, t, n) => {
            "use strict";
            n.d(t, {
                B: () => s
            });
            var r = n(95155),
                a = n(64269);

            function s(e) {
                let {
                    className: t
                } = e;
                return (0, r.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, a.cn)("mx-3 shrink-0 font-serif text-[17px] text-[var(--hg-faint)] sm:mx-4 sm:text-[20px]", t),
                    children: "/"
                })
            }
        },
        96194: (e, t, n) => {
            "use strict";
            n.d(t, {
                m: () => r
            });
            let r = {
                staleTime: 3e4,
                gcTime: 3e5,
                refetchOnWindowFocus: !1,
                retry: !1
            }
        },
        96311: (e, t, n) => {
            "use strict";
            n.d(t, {
                XE: () => i,
                rQ: () => a
            });
            let r = {
                baseTheme: n(98806).dark,
                variables: {
                    colorPrimary: "#ffffff",
                    colorTextOnPrimaryBackground: "#0a0a0a",
                    colorText: "#ffffff",
                    colorTextSecondary: "rgba(255,255,255,0.6)",
                    colorBackground: "#0b0b0d",
                    colorInputText: "#ffffff",
                    colorInputBackground: "rgba(255,255,255,0.04)",
                    colorNeutral: "#ffffff",
                    colorShimmer: "rgba(255,255,255,0.08)",
                    borderRadius: "0.7rem",
                    fontFamily: "var(--font-geist-sans)",
                    fontFamilyButtons: "var(--font-geist-sans)"
                },
                elements: {
                    formButtonPrimary: "bg-white text-black hover:bg-white/90 shadow-none border-0 font-medium normal-case",
                    socialButtonsBlockButton: "border border-white/12 bg-white/[0.02] text-white hover:bg-white/[0.06]",
                    socialButtonsIconButton: "border border-white/12 bg-white/[0.02] hover:bg-white/[0.06]",
                    footerActionLink: "text-white hover:text-white/70",
                    formFieldInput: "bg-white/[0.03] border border-white/12 focus:border-white/30",
                    dividerLine: "bg-white/10",
                    dividerText: "text-white/40"
                }
            };

            function a(e) {
                let {
                    start: t,
                    combined: n = !1
                } = e;
                return {
                    layout: {
                        socialButtonsVariant: "blockButton",
                        socialButtonsPlacement: "top",
                        unsafe_disableDevelopmentModeWarnings: !0
                    },
                    variables: {
                        colorBackground: "transparent"
                    },
                    elements: {
                        rootBox: "!w-full",
                        cardBox: "!w-full !max-w-none !overflow-visible !rounded-none !border-0 !bg-transparent !shadow-none",
                        card: "!m-0 !w-full !gap-6 !rounded-none !border-0 !bg-transparent !p-0 !shadow-none",
                        header: t ? "!hidden" : "items-start text-left",
                        headerTitle: "font-serif !text-[28px] !font-normal tracking-[-0.02em]",
                        socialButtonsBlockButton: "!h-12 !rounded-full !border !border-[#747775] !bg-[#ffffff] !shadow-none hover:!bg-[#f4f4f4] [&:has(.cl-lastAuthenticationStrategyBadge)>span:last-child]:!pr-[72px]",
                        socialButtonsBlockButtonText: "!text-[15px] !font-medium !text-[#1f1f1f]",
                        lastAuthenticationStrategyBadge: "!top-1/2 !right-5 ![transform:translateY(-50%)] !h-auto !border-0 !bg-transparent !bg-none !p-0 !text-[12px] !font-medium !text-[#5f6368] !shadow-none",
                        dividerText: "text-white/40",
                        formFieldLabel: "!text-[13px] !font-normal !text-white/60",
                        formFieldInput: "!h-12 !max-h-none !rounded-full !px-5 !text-[15px] !bg-white/[0.02] !border !border-white/20 !shadow-none focus:!border-white/60",
                        formButtonPrimary: "!h-12 !rounded-full !border !border-white/20 !bg-transparent !bg-none !text-[15px] !font-medium !text-white !shadow-none hover:!border-white/50 hover:!bg-white/[0.04] before:!hidden after:!hidden",
                        footer: "!bg-transparent !bg-none [&>*]:!bg-transparent [&>*]:!bg-none",
                        ...n ? {
                            footerAction: "!hidden"
                        } : {}
                    }
                }
            }
            let s = {
                    variables: {
                        colorPrimary: "#1a1a1a",
                        colorTextOnPrimaryBackground: "#f7f5ee",
                        colorText: "#1a1a1a",
                        colorTextSecondary: "#4a463f",
                        colorBackground: "#fffdf8",
                        colorInputText: "#1a1a1a",
                        colorInputBackground: "#ffffff",
                        colorNeutral: "#1a1a1a",
                        colorShimmer: "rgba(255,255,255,0.5)",
                        colorDanger: "#b42318",
                        colorModalBackdrop: "rgba(26,26,26,0.28)",
                        borderRadius: "0.7rem",
                        fontFamily: "var(--font-geist-sans)",
                        fontFamilyButtons: "var(--font-geist-sans)"
                    },
                    elements: { ...r.elements,
                        socialButtonsBlockButtonText: "text-[var(--hg-ink)]",
                        formFieldInput: "bg-white/[0.03] !border-transparent !shadow-[0_0_0_1px_rgba(26,26,26,0.34)] focus:!shadow-[0_0_0_1.5px_rgba(26,26,26,0.7)]"
                    }
                },
                i = e => "light" === e ? s : r
        },
        98822: (e, t, n) => {
            "use strict";
            n.d(t, {
                D: () => u,
                I: () => d
            });
            var r = n(12115),
                a = n(20063),
                s = n(98795);
            let i = null,
                l = new Set,
                o = e => (l.add(e), () => {
                    l.delete(e)
                }),
                c = e => {
                    for (let t of (i = e, l)) t()
                };

            function d(e) {
                let t = (0, r.useSyncExternalStore)(o, () => i, () => null);
                return (null == t ? void 0 : t.path) === e ? t.title : null
            }

            function u(e) {
                let t = (0, a.usePathname)();
                (0, r.useEffect)(() => {
                    if (!e) return;
                    let n = {
                        path: t,
                        title: e
                    };
                    c(n);
                    let r = document.title,
                        a = "".concat(e, " | ").concat(s.yy);
                    return document.title = a, () => {
                        i === n && c(null), document.title === a && (document.title = r)
                    }
                }, [t, e])
            }
        },
        99989: (e, t, n) => {
            "use strict";
            n.d(t, {
                PostHogIdentity: () => c
            });
            var r = n(12115),
                a = n(94018),
                s = n(20063),
                i = n(26614),
                l = n(64844);

            function o() {
                return "identified" === i.Ay.get_property("$user_state")
            }

            function c() {
                var e;
                let {
                    isLoaded: t,
                    isSignedIn: n,
                    user: c
                } = (0, a.Jd)(), d = (0, s.usePathname)(), u = (0, s.useSearchParams)(), h = "".concat(d, "?").concat(u.toString()), m = (0, r.useRef)(null);
                return (0, r.useEffect)(() => {
                    if (i.Ay.__loaded && t) {
                        if (n && c) {
                            var e, r;
                            let t = {
                                email: null == (e = c.primaryEmailAddress) ? void 0 : e.emailAddress,
                                name: null != (r = c.fullName) ? r : void 0
                            };
                            i.Ay.get_distinct_id() !== c.id ? i.Ay.identify(c.id, t) : i.Ay.setPersonProperties(t), i.Ay.startSessionRecording();
                            return
                        }
                        i.Ay.stopSessionRecording(), o() && i.Ay.reset()
                    }
                }, [t, n, c, null == c ? void 0 : c.fullName, null == c || null == (e = c.primaryEmailAddress) ? void 0 : e.emailAddress]), (0, r.useEffect)(() => {
                    !i.Ay.__loaded || !t && o() || m.current !== h && (m.current = h, i.Ay.capture("$pageview", {
                        $current_url: (0, l.SK)(window.location.href)
                    }))
                }, [t, h]), null
            }
        }
    },
    e => {
        e.O(0, [85662, 2978, 96659, 6756, 52619, 24909, 61306, 23276, 22454, 94018, 99299, 18720, 1060, 23953, 4004, 1330, 51880, 7904, 37151, 69935, 25681, 48885, 78488, 28441, 8229, 31255, 77358], () => e(e.s = 72422)), _N_E = e.O()
    }
]);