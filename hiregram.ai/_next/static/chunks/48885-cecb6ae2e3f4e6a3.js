(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [48885], {
        3637: (t, e, n) => {
            "use strict";
            n.d(e, {
                C1: () => l,
                VW: () => c,
                nO: () => i,
                sK: () => a,
                sV: () => r
            });
            let r = "hg-glass-tier",
                i = 1,
                a = 2592e6;

            function c(t, e, n) {
                let r = document.documentElement,
                    i = null;
                try {
                    let r = JSON.parse(localStorage.getItem(t) || "null"),
                        a = Date.now();
                    r && r.v === e && "number" == typeof r.at && r.at <= a && a - r.at < n && (i = r.tier)
                } catch (t) {}
                if ("lite" === i) return r.setAttribute("data-glass", "lite"), "lite";
                if ("full" === i) return "full";
                let a = navigator,
                    c = a.deviceMemory,
                    l = a.hardwareConcurrency;
                return c && (c <= 4 || l && l <= 4) ? (r.setAttribute("data-glass", "lite"), "lite") : "unsure" === i ? "unsure" : null
            }

            function l(t) {
                try {
                    localStorage.setItem(r, JSON.stringify({
                        v: i,
                        tier: t,
                        at: Date.now()
                    }))
                } catch (t) {}
            }
            "try{(".concat(c.toString(), ")(").concat(JSON.stringify(r), ",").concat(i, ",").concat(a, ")}catch(e){}")
        },
        13673: () => {},
        29317: (t, e, n) => {
            "use strict";
            n.d(e, {
                DP: () => h,
                R8: () => o,
                fU: () => g
            });
            var r = n(12115),
                i = n(90310);
            let a = new Set,
                c = null;

            function l() {
                return "light" === document.documentElement.getAttribute("data-theme") ? "light" : "dark"
            }

            function o() {
                (0, i.AZ)(i.k4, i._E.light, i._E.dark, c), a.forEach(t => t())
            }
            let u = () => "".concat("light" === document.documentElement.getAttribute("data-theme-choice") ? "light" : "dark", ":").concat(l());

            function d(t) {
                return a.add(t), () => {
                    a.delete(t)
                }
            }
            let s = 0;

            function m(t, e) {
                ! function(t, e) {
                    var n;
                    let r = document,
                        i = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    if (!e || !r.startViewTransition || i) return t();
                    let a = document.documentElement,
                        c = ++s;
                    a.setAttribute("data-theme-switching", "");
                    let l = r.startViewTransition(t);
                    null == (n = l.ready) || n.then(() => {
                        let t = Math.hypot(Math.max(e.x, innerWidth - e.x), Math.max(e.y, innerHeight - e.y)),
                            n = "".concat(e.x / innerWidth * 100, "% ").concat(e.y / innerHeight * 100, "%"),
                            r = t / (Math.hypot(innerWidth, innerHeight) / Math.SQRT2) * 100;
                        a.animate({
                            clipPath: ["circle(0% at ".concat(n, ")"), "circle(".concat(r, "% at ").concat(n, ")")]
                        }, {
                            duration: 650,
                            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                            pseudoElement: "::view-transition-new(root)"
                        })
                    }, () => {});
                    let o = () => {
                        c === s && a.removeAttribute("data-theme-switching")
                    };
                    l.finished ? l.finished.then(o, o) : o()
                }(() => {
                    try {
                        localStorage.setItem(i.k4, t), c = null
                    } catch (e) {
                        c = t
                    }
                    o()
                }, t !== l() ? e : null)
            }

            function h() {
                let [t, e] = (0, r.useSyncExternalStore)(d, u, () => "dark:dark").split(":");
                return {
                    choice: t,
                    theme: e,
                    setChoice: m
                }
            }
            let f = 0;

            function g() {
                (0, r.useLayoutEffect)(() => {
                    let t = document.documentElement;
                    return f += 1, t.setAttribute("data-theme-lock", "dark"), o(), () => {
                        (f -= 1) > 0 || (t.removeAttribute("data-theme-lock"), o())
                    }
                }, [])
            }
        },
        40235: (t, e, n) => {
            "use strict";
            n.d(e, {
                GlassTier: () => a
            });
            var r = n(12115),
                i = n(3637);

            function a() {
                return (0, r.useEffect)(() => {
                    var t, e;
                    let n = document.documentElement,
                        r = (0, i.VW)(i.sV, i.nO, i.sK);
                    if ("lite" === r || "full" === r || (null == (t = (e = window).matchMedia) ? void 0 : t.call(e, "(prefers-reduced-transparency: reduce)").matches)) return;
                    let a = 0,
                        c = 0,
                        l = 0,
                        o = !1,
                        u = [],
                        d = t => {
                            o || (l ? t - c < 100 && u.push(t - c) : l = t, c = t, t - l < 1e3 ? a = requestAnimationFrame(d) : (() => {
                                if (u.length < 10) return;
                                let t = [...u].sort((t, e) => t - e);
                                if (t[Math.floor(t.length / 2)] <= 22) return (0, i.C1)("full");
                                "unsure" === r ? (n.setAttribute("data-glass", "lite"), (0, i.C1)("lite")) : (0, i.C1)("unsure")
                            })())
                        },
                        s = () => {
                            "hidden" === document.visibilityState && (o = !0, cancelAnimationFrame(a))
                        };
                    document.addEventListener("visibilitychange", s);
                    let m = window.setTimeout(() => {
                        if ("hidden" === document.visibilityState) {
                            o = !0;
                            return
                        }
                        a = requestAnimationFrame(d)
                    }, 1200);
                    return () => {
                        o = !0, window.clearTimeout(m), cancelAnimationFrame(a), document.removeEventListener("visibilitychange", s)
                    }
                }, []), null
            }
        },
        40950: (t, e, n) => {
            "use strict";
            n.d(e, {
                ThemeController: () => l
            });
            var r = n(12115),
                i = n(20063),
                a = n(29317),
                c = n(90310);

            function l() {
                let t = (0, i.usePathname)();
                return (0, r.useLayoutEffect)(() => {
                    (0, a.R8)()
                }, [t]), (0, r.useEffect)(() => {
                    let t = t => {
                        (null === t.key || t.key === c.k4) && (0, a.R8)()
                    };
                    return window.addEventListener("storage", t), () => window.removeEventListener("storage", t)
                }, []), null
            }
        },
        70396: (t, e, n) => {
            "use strict";
            n.d(e, {
                StrayFileDrops: () => a
            });
            var r = n(12115);

            function i() {
                let t = t => {
                    var e;
                    !t.defaultPrevented && (null == (e = t.dataTransfer) ? void 0 : e.types.includes("Files")) && (t.target instanceof HTMLInputElement && "file" === t.target.type || (t.preventDefault(), t.dataTransfer.dropEffect = "none"))
                };
                return document.addEventListener("dragover", t), document.addEventListener("drop", t), () => {
                    document.removeEventListener("dragover", t), document.removeEventListener("drop", t)
                }
            }

            function a() {
                return (0, r.useEffect)(i, []), null
            }
        },
        90310: (t, e, n) => {
            "use strict";
            n.d(e, {
                AZ: () => a,
                _E: () => i,
                k4: () => r
            });
            let r = "hg-theme",
                i = {
                    dark: "#000000",
                    light: "#f7f5ee"
                };

            function a(t, e, n, r) {
                let i = document.documentElement,
                    a = r || "dark";
                if (!r) try {
                    let e = localStorage.getItem(t);
                    "light" === e || "dark" === e ? a = e : "system" === e && (a = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
                } catch (t) {}
                let c = "light" === a ? "light" : "dark",
                    l = window.location.pathname;
                ("/" === l || /^\/print(\/|$)/.test(l)) && (c = "dark"), "dark" === i.getAttribute("data-theme-lock") && (c = "dark"), i.getAttribute("data-theme") !== c && i.setAttribute("data-theme", c), i.getAttribute("data-theme-choice") !== a && i.setAttribute("data-theme-choice", a);
                let o = document.querySelector('meta[name="theme-color"]');
                return o && o.setAttribute("content", "light" === c ? e : n), c
            }
            "(".concat(a.toString(), ")(").concat(JSON.stringify(r), ",").concat(JSON.stringify(i.light), ",").concat(JSON.stringify(i.dark), ")")
        }
    }
]);