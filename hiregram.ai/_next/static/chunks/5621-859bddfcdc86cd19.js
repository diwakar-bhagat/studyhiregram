"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5621], {
        221: (e, t, n) => {
            n.d(t, {
                $e: () => p,
                Oq: () => f,
                Vq: () => u,
                lr: () => g
            });
            var l = n(95155),
                r = n(12115),
                i = n(1330),
                a = n(90368),
                o = n(27937),
                s = n(64269),
                c = n(21745),
                d = n(44421);
            let u = 232,
                f = 320,
                p = 34,
                h = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                m = ["M", "T", "W", "T", "F", "S", "S"];

            function g(e) {
                let {
                    value: t,
                    onPick: n,
                    onChange: u,
                    onClose: f,
                    what: p,
                    halves: g,
                    onSkip: x,
                    extra: v,
                    surface: y = "panel",
                    min: b,
                    max: j,
                    precision: w = "day"
                } = e, k = (0, r.useMemo)(() => (0, c.P$)(t), [t]), C = e => !!b && (0, c.Y8)((0, c.tK)(e), b) || !!j && (0, c.Y8)(j, (0, c.tK)(e)), E = new Date().getFullYear(), [S, A] = (0, r.useState)(null == k ? void 0 : k.year), [N, I] = (0, r.useState)(null == k ? void 0 : k.month), [M, T] = (0, r.useState)(null == k ? void 0 : k.day), [L, R] = (0, r.useState)("year"), P = E + 20, D = e => Math.max(1950, Math.min(e, P - 12 + 1)), [F, O] = (0, r.useState)(() => {
                    var e, t, n, l, r;
                    return D(Math.min(Math.max(null != (n = null == k ? void 0 : k.year) ? n : E, null != (l = null == (e = (0, c.P$)(null != b ? b : "")) ? void 0 : e.year) ? l : -1 / 0), null != (r = null == (t = (0, c.P$)(null != j ? j : "")) ? void 0 : t.year) ? r : 1 / 0) - 7)
                }), W = (0, r.useRef)(null), H = e => n((0, c.tK)(e));
                (0, r.useEffect)(() => {
                    var e;
                    null == (e = W.current) || e.focus({
                        preventScroll: !0
                    })
                }, []), (0, r.useEffect)(() => {
                    let e = e => {
                        "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), f())
                    };
                    return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0)
                }, [f]);
                let z = "grid h-8 place-items-center rounded-md text-caption text-white/75 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-30",
                    B = "bg-white/20 text-white",
                    q = "rounded-md px-2 py-1 text-caption text-white/70 transition-colors hover:text-white",
                    _ = "rounded-lg bg-white/[0.09] px-2.5 py-1 text-caption font-medium text-white/85 transition-colors hover:text-white",
                    $ = "Select ".concat(p ? "".concat(p, " ") : "").concat("year" === L ? "year" : "month" === L ? "month" : "date");
                return (0, l.jsxs)("div", {
                    ref: W,
                    className: (0, s.cn)("relative w-[232px] rounded-2xl p-2.5 outline-none", "pill" === y ? "rs-pillpop" : "rs-datepop glass-strong shadow-2xl"),
                    role: "dialog",
                    tabIndex: -1,
                    "aria-modal": "false",
                    "aria-label": "Date picker",
                    onKeyDown: e => e.stopPropagation(),
                    children: [(0, l.jsx)(i.J, {}), g && (0, l.jsx)("div", {
                        className: "mb-2",
                        children: (0, l.jsx)(d.$q, {
                            compact: !0,
                            options: [{
                                value: "start",
                                label: "Start"
                            }, {
                                value: "end",
                                label: "End"
                            }],
                            value: g.asking,
                            onChange: g.onAsk
                        })
                    }), "year" === L && (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsxs)("div", {
                            className: "mb-1.5 flex items-center justify-between gap-1",
                            children: [(0, l.jsx)("button", {
                                type: "button",
                                "aria-label": "Earlier years",
                                className: (0, s.cn)(q, F <= 1950 && "pointer-events-none opacity-30"),
                                disabled: F <= 1950,
                                onClick: () => O(e => D(e - 12)),
                                children: (0, l.jsx)(a.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }), (0, l.jsx)("span", {
                                className: "truncate text-caption font-medium text-white/60",
                                children: $
                            }), (0, l.jsx)("button", {
                                type: "button",
                                "aria-label": "Later years",
                                className: (0, s.cn)(q, F + 12 > P && "pointer-events-none opacity-30"),
                                disabled: F + 12 > P,
                                onClick: () => O(e => D(e + 12)),
                                children: (0, l.jsx)(o.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            })]
                        }), (0, l.jsx)("div", {
                            className: "grid grid-cols-4 gap-1",
                            children: Array.from({
                                length: 12
                            }, (e, t) => F + t).map(e => (0, l.jsx)("button", {
                                type: "button",
                                disabled: C({
                                    year: e
                                }),
                                className: (0, s.cn)(z, e === S && B),
                                onClick: () => {
                                    let t = e === S;
                                    if ("year" === w) return H({
                                        year: e
                                    });
                                    t || (I(void 0), T(void 0)), A(e), R("month"), null == u || u((0, c.tK)(t ? {
                                        year: e,
                                        month: N,
                                        day: M
                                    } : {
                                        year: e
                                    }))
                                },
                                children: e
                            }, e))
                        })]
                    }), "month" === L && void 0 !== S && (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsxs)("div", {
                            className: "mb-1.5 flex items-center justify-between gap-1",
                            children: [(0, l.jsxs)("button", {
                                type: "button",
                                "aria-label": "Back to years",
                                className: (0, s.cn)(q, "inline-flex items-center gap-1"),
                                onClick: () => R("year"),
                                children: [(0, l.jsx)(a.A, {
                                    className: "h-3.5 w-3.5"
                                }), S]
                            }), (0, l.jsx)("span", {
                                className: "truncate text-caption font-medium text-white/60",
                                children: $
                            })]
                        }), (0, l.jsx)("div", {
                            className: "grid grid-cols-4 gap-1",
                            children: h.map((e, t) => (0, l.jsx)("button", {
                                type: "button",
                                disabled: C({
                                    year: S,
                                    month: t + 1
                                }),
                                className: (0, s.cn)(z, t + 1 === N && B),
                                onClick: () => {
                                    let e = t + 1 === N;
                                    if ("month" === w) return H({
                                        year: S,
                                        month: t + 1
                                    });
                                    e || T(void 0), I(t + 1), R("day"), null == u || u((0, c.tK)(e ? {
                                        year: S,
                                        month: t + 1,
                                        day: M
                                    } : {
                                        year: S,
                                        month: t + 1
                                    }))
                                },
                                children: e
                            }, e))
                        })]
                    }), "day" === L && void 0 !== S && void 0 !== N && (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsxs)("div", {
                            className: "mb-1.5 flex items-center justify-between gap-1",
                            children: [(0, l.jsxs)("button", {
                                type: "button",
                                "aria-label": "Back to months",
                                className: (0, s.cn)(q, "inline-flex items-center gap-1"),
                                onClick: () => R("month"),
                                children: [(0, l.jsx)(a.A, {
                                    className: "h-3.5 w-3.5"
                                }), h[N - 1], " ", S]
                            }), (0, l.jsx)("span", {
                                className: "truncate text-caption font-medium text-white/60",
                                children: $
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "grid grid-cols-7 gap-0.5",
                            children: [m.map((e, t) => (0, l.jsx)("span", {
                                className: "grid h-6 place-items-center text-caption text-white/35",
                                children: e
                            }, "".concat(e).concat(t))), (function(e, t) {
                                let n = new Date(Date.UTC(e, t - 1, 1)).getUTCDay(),
                                    l = new Date(Date.UTC(e, t, 0)).getUTCDate();
                                return [...Array.from({
                                    length: (n + 6) % 7
                                }, () => null), ...Array.from({
                                    length: l
                                }, (e, t) => t + 1)]
                            })(S, N).map((e, t) => null === e ? (0, l.jsx)("span", {}, "pad".concat(t)) : (0, l.jsx)("button", {
                                type: "button",
                                disabled: C({
                                    year: S,
                                    month: N,
                                    day: e
                                }),
                                className: (0, s.cn)("grid h-7 place-items-center rounded-md text-caption text-white/75 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-30", e === M && B),
                                onClick: () => {
                                    T(e), H({
                                        year: S,
                                        month: N,
                                        day: e
                                    })
                                },
                                children: e
                            }, e))]
                        })]
                    }), (v || x || "year" !== L) && (0, l.jsxs)("div", {
                        className: "mt-2 flex items-center justify-end gap-1 border-t border-white/10 pt-2",
                        children: [v && (0, l.jsx)("button", {
                            type: "button",
                            className: _,
                            onClick: v.onClick,
                            children: v.label
                        }), "year" === L ? x && (0, l.jsxs)("button", {
                            type: "button",
                            className: _,
                            onClick: x,
                            children: ["Skip ", p ? "".concat(p, " ") : "", "date"]
                        }) : void 0 !== S && (0, l.jsx)("button", {
                            type: "button",
                            className: _,
                            onClick: () => H("month" === L ? {
                                year: S
                            } : {
                                year: S,
                                month: N
                            }),
                            children: "month" === L ? "Skip month" : "Skip day"
                        })]
                    })]
                })
            }
        },
        5621: (e, t, n) => {
            n.r(t), n.d(t, {
                ResumeDocument: () => lM
            });
            var l = n(95155),
                r = n(12115),
                i = n(17787),
                a = n(27587),
                o = n(49476),
                s = n(8229),
                c = n(66481),
                d = n(64269),
                u = n(16059),
                f = n(22102),
                p = n(35157),
                h = n(13042),
                m = n(44398),
                g = n(10944),
                x = n(41671),
                v = n(79232),
                y = n(74361),
                b = n(48264),
                j = n(41897);

            function w(e, t) {
                return (0, j.LU)(e, t).filter(e => (0, v.SP)(e))
            }

            function k(e, t) {
                var n;
                if (!t.list) return "row";
                let l = (0, v.X7)(e.node, e.def);
                return l ? "self" === l ? "row" : "items" : (null == (n = (0, j.MM)(e.def, t.list)) ? void 0 : n.of.fields.some(e => "date" === e.kind)) ? "items" : "row"
            }

            function C(e, t) {
                let n = function(e, t) {
                    var n;
                    let l = null == (n = (0, b.oT)(e.type)) ? void 0 : n.entries;
                    if (!l) return [];
                    let r = e.entries.filter(e => (0, v.SP)(e));
                    if (!t.each) return r.map(e => ({
                        node: e,
                        def: l
                    }));
                    let i = (0, j.MM)(l, t.each);
                    return i ? r.flatMap(e => w(e, i.name).map(e => ({
                        node: e,
                        def: i.of
                    }))) : []
                }(e, t);
                return t.columns.flatMap((e, t) => n.some(t => {
                    var n, l, r, i;
                    return n = t, (l = e).dates ? "row" === k(n, l) ? (0, v.C8)(n.node, "dates") : w(n.node, null != (r = l.list) ? r : "").some(e => (0, v.C8)(e, "dates")) : l.list ? w(n.node, l.list).length > 0 : (null != (i = l.fields) ? i : []).some(e => (0, v.C8)(n.node, e))
                }) ? [t] : []).join(",")
            }
            let E = e => "strip" === e.shape || !!e.band || !!e.head,
                S = (e, t) => {
                    var n;
                    return null != (n = t.name) ? n : String(e.columns.indexOf(t))
                };

            function A(e, t, n) {
                if (0 === n.size) return t;
                let l = new Set(t ? t.split(",").map(Number) : []);
                return e.columns.forEach((e, t) => {
                    var r;
                    ((null != (r = e.fields) ? r : []).some(e => n.has(e)) || e.dates && n.has("dates")) && l.add(t)
                }), [...l].sort((e, t) => e - t).join(",")
            }

            function N(e, t) {
                let n = new Set(t ? t.split(",").map(Number) : []);
                return e.columns.filter((e, t) => n.has(t))
            }

            function I(e, t) {
                let n = e.columns.filter(e => !t.includes(e)).reduce((e, t) => e + t.width, 0);
                return t.map(e => "minmax(0, ".concat(e.grow ? e.width + n : e.width, "fr)")).join(" ")
            }
            let M = {
                id: "header",
                kind: "header",
                marginTop: 0
            };

            function T(e, t) {
                var n;
                let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 13,
                    {
                        sectionSpacing: r,
                        entryGap: i = 10
                    } = t.layout,
                    a = e.sections.filter(e => !e.hidden),
                    o = "dashed" === t.entry.separator,
                    s = a.flatMap(e => (function(e, t, n, l, r, i) {
                        let a = r.skills,
                            o = [{
                                id: e.id,
                                kind: "section-header",
                                sectionId: e.id,
                                sectionType: e.type,
                                keepWithNext: !0,
                                marginTop: t
                            }],
                            s = {
                                sectionId: e.id,
                                sectionType: e.type
                            },
                            c = Math.max(4, Math.floor(t / 3)),
                            d = function(e) {
                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : n;
                                e.filter(e => !e.hidden).forEach((e, n) => {
                                    let l = i && n > 0;
                                    o.push({ ...s,
                                        id: e.id,
                                        kind: "entry",
                                        entryId: e.id,
                                        ...l && {
                                            rule: l
                                        },
                                        marginTop: 0 === n ? c : l ? Math.max(t, 6) : t
                                    })
                                })
                            };
                        switch (e.type) {
                            case "summary":
                                o.push({ ...s,
                                    id: "".concat(e.id, ":body"),
                                    kind: "body",
                                    marginTop: c
                                });
                                break;
                            case "experience":
                            case "projects":
                            case "education":
                            case "custom":
                            case "certifications":
                                d(e.entries);
                                break;
                            case "achievements":
                                {
                                    let t = e.entries.some(e => !e.hidden && ((0, v.C8)(e, "title") || (0, v.C8)(e, "dates")));d(e.entries, t ? n : 0);
                                    break
                                }
                            case "skills":
                                e.entries.filter(e => !e.hidden).forEach((t, n) => o.push({ ...s,
                                    id: "".concat(e.id, ":g:").concat(t.id),
                                    kind: "body",
                                    entryId: t.id,
                                    boxless: !0,
                                    marginTop: 0 === n ? c : ("rows" === (0, y.VI)("skills", a).id ? .3 : .45) * l
                                }));
                                break;
                            default:
                                {
                                    let t = (0, b.rj)(r, e.type);
                                    (null == t ? void 0 : t.shape) === "strip" && (o[0].keepWithNext = !1),
                                    t && E(t) && (o[0].tabled = !0),
                                    (null == t ? void 0 : t.shape) === "cells" && o.push(... function(e, t) {
                                        let n = {
                                                sectionId: e.id,
                                                sectionType: e.type,
                                                tabled: E(t)
                                            },
                                            l = [];
                                        for (let r of e.entries.filter(e => (0, v.SP)(e))) {
                                            if (!t.each) {
                                                l.push({ ...n,
                                                    id: r.id,
                                                    kind: "entry",
                                                    entryId: r.id,
                                                    marginTop: 0
                                                });
                                                continue
                                            }
                                            let e = w(r, t.each);
                                            for (let i of ((t.lead || t.strip) && l.push({ ...n,
                                                    id: r.id,
                                                    kind: "entry",
                                                    entryId: r.id,
                                                    keepWithNext: e.length > 0,
                                                    marginTop: 0
                                                }), e)) l.push({ ...n,
                                                id: i.id,
                                                kind: "entry",
                                                entryId: r.id,
                                                marginTop: 0
                                            })
                                        }
                                        return l
                                    }(e, t))
                                }
                        }
                        return o
                    })(e, r, i, l, t.arrangements, o)),
                    c = (null == (n = s[0]) ? void 0 : n.tabled) ? { ...M,
                        tabled: !0
                    } : M;
                if ("single" === t.layout.mode) return {
                    mode: "single",
                    blocks: [c, ...s]
                };
                let d = new Map(a.map(e => [e.id, (0, x.uV)(e)]));
                return {
                    mode: "two-flow",
                    header: c,
                    blocks: s.map(e => ({ ...e,
                        column: d.get(e.sectionId)
                    }))
                }
            }
            var L = n(56695),
                R = n(97203),
                P = n(65629),
                D = n(79665),
                F = n(26567);
            let O = (e, t, n) => n < e ? e - n : n > t ? n - t : 0;
            var W = n(61277);

            function H(e, t) {
                let n = 0,
                    l = 0,
                    r = e;
                for (; r && r !== t;) n += r.offsetTop, l += r.offsetLeft, r = r.offsetParent;
                if (r !== t) return null;
                let i = t.getBoundingClientRect(),
                    a = t.offsetWidth ? i.width / t.offsetWidth : 1;
                return {
                    top: i.top + n * a,
                    left: i.left + l * a,
                    bottom: i.top + (n + e.offsetHeight) * a,
                    right: i.left + (l + e.offsetWidth) * a
                }
            }

            function z(e) {
                return e.reduce((e, t) => ({
                    top: Math.min(e.top, t.top),
                    left: Math.min(e.left, t.left),
                    bottom: Math.max(e.bottom, t.bottom),
                    right: Math.max(e.right, t.right)
                }))
            }
            let B = e => e.closest(".resume-page");

            function q(e, t, n) {
                let l = (0, F.C1)(t, n);
                if (!l) return null;
                let r = $(t, n),
                    i = l.flatMap(t => V(e, r, t.id));
                return "section" === r && i.push(..._(e)), i.length ? z(i) : null
            }

            function _(e) {
                return W.El.flatMap(t => {
                    let n = e.querySelector('.resume-page [data-col="'.concat(t, '"]')),
                        l = n ? B(n) : null,
                        r = n && l ? H(n, l) : null;
                    return r ? [r] : []
                })
            }
            let $ = (e, t) => e.sections.some(e => e.id === t) ? "section" : e.basics.details.some(e => e.id === t) ? "detail" : "entry";

            function V(e, t, n) {
                var l, r;
                if ("section" === t) return X([...e.querySelectorAll('[data-flip][data-sec="'.concat(CSS.escape(n), '"]'))].map(e => [e, e.parentElement]));
                let i = e.querySelector('[data-drag-id="'.concat(CSS.escape(n), '"], [data-block-frame="').concat(CSS.escape(n), '"]')),
                    a = [...e.querySelectorAll('[data-entry="'.concat(CSS.escape(n), '"]'))];
                if (a.length > 0) return X([...i ? [
                    [i, null != (r = null == (l = i.closest("[data-flip]")) ? void 0 : l.parentElement) ? r : null]
                ] : [], ...a.map(e => [e, e.parentElement])]);
                let o = i ? B(i) : null,
                    s = i && o ? H(i, o) : null;
                return s ? [s] : []
            }

            function X(e) {
                let t = new Map;
                for (let [l, r] of e) {
                    var n;
                    let e = B(l),
                        i = e ? H(l, e) : null;
                    i && r && t.set(r, [...null != (n = t.get(r)) ? n : [], i])
                }
                return [...t.values()].map(z)
            }
            var U = n(44189),
                G = n(99601),
                Y = n(92054),
                J = n(1330),
                K = n(57828),
                Q = n(6191),
                Z = n(71360),
                ee = n(71629),
                et = n(34904),
                en = n(26145),
                el = n(30940),
                er = n(87855),
                ei = n(99265),
                ea = n(931),
                eo = n(66630),
                es = n(47650),
                ec = n(19938),
                ed = n(59902);

            function eu(e) {
                let t = e.closest(".resume-page");
                return t && H(e, t) || e.getBoundingClientRect()
            }

            function ef(e) {
                var t, n, i, a, o, c, d, u, f;
                let {
                    anchor: p,
                    owner: h,
                    align: m = "left",
                    group: g = !1,
                    snug: x = !1,
                    bare: v = !1,
                    children: y
                } = e, b = (0, r.useRef)(null), [j, w] = (0, r.useState)(null), [k, C] = (0, r.useState)(null), E = (0, ed.AI)(), S = (0, r.useRef)(null);
                (0, s.useEditor)(e => e.data), (0, s.useEditor)(e => e.theme), (0, G.lT)(), (0, r.useEffect)(() => C(document.body), []);
                let A = (0, r.useCallback)(() => {
                    var e, t, n, l, r, i, a, o, s, c, d, u, f, h, y, j;
                    let k = p.current ? eu(p.current) : null,
                        C = k && v ? {
                            top: k.top - 5,
                            left: k.left - 5,
                            right: k.right + 5,
                            bottom: k.bottom + 5
                        } : k,
                        E = b.current;
                    if (!C || !E) return;
                    let A = E.offsetWidth,
                        N = E.offsetHeight,
                        I = null == (t = p.current) || null == (e = t.closest(".re-canvas")) ? void 0 : e.getBoundingClientRect(),
                        M = window.innerWidth || document.documentElement.clientWidth,
                        T = I && I.width > 80 ? {
                            left: I.left,
                            right: I.right
                        } : M > 80 ? {
                            left: 0,
                            right: M
                        } : null,
                        P = null == (n = document.querySelector(".rs-sheet.is-shown")) ? void 0 : n.getBoundingClientRect();
                    T && P && P.width < T.right - T.left - 20 && (P.left - T.left < T.right - P.right ? T.left = Math.max(T.left, P.right) : T.right = Math.min(T.right, P.left)), T && E.style.setProperty("--rs-float-room", "".concat(T.right - T.left - 20, "px"));
                    let D = null == (r = p.current) || null == (l = r.closest(".resume-page")) ? void 0 : l.getBoundingClientRect(),
                        F = document.activeElement,
                        O = !!F && (F.isContentEditable || "INPUT" === F.tagName) && ((null == (i = p.current) ? void 0 : i.contains(F)) === !0 || E.contains(F)),
                        W = g && null != (c = null == (a = p.current) ? void 0 : a.closest(".re-grp")) ? c : null,
                        H = W ? function(e) {
                            let t = e.getAttribute("data-sec"),
                                n = e.closest(".resume-doc"),
                                l = t && n ? [...n.querySelectorAll('.re-grp[data-sec="'.concat(CSS.escape(t), '"]'))] : [];
                            return l.length > 0 ? l : [e]
                        }(W) : null,
                        z = x ? 2 : 9,
                        B = H ? function(e) {
                            let t = e[0],
                                n = parseFloat(getComputedStyle(t).getPropertyValue("--grp-top")) || 0;
                            return eu(t).top + n
                        }(H) : C.top,
                        q = null == (o = document.querySelector("[data-rs-topbar]")) ? void 0 : o.getBoundingClientRect(),
                        _ = Math.max(10, null != (d = null == q ? void 0 : q.bottom) ? d : 0),
                        $ = B - N - z,
                        V = $ < _,
                        X = B < _;
                    V && ($ = (H ? function(e) {
                        let t = e[e.length - 1],
                            n = parseFloat(getComputedStyle(t).getPropertyValue("--grp-bottom")) || 0;
                        return eu(t).bottom - n
                    }(H) : p.current ? function(e, t) {
                        let n = e.closest("[data-block-frame]");
                        if (!n) return t.bottom;
                        let l = t.bottom;
                        for (let e of n.querySelectorAll("[data-field-frame]")) {
                            let n = e.getBoundingClientRect();
                            n.top < t.bottom - 1 && n.bottom > t.top + 1 && (l = Math.max(l, n.bottom))
                        }
                        return l
                    }(p.current, C) : C.bottom) + z);
                    let U = O && null !== S.current && S.current.flipped === V,
                        G = U && S.current ? (null != (u = null == D ? void 0 : D.left) ? u : C.left) - S.current.pageX : "right" === m ? C.right - A : C.left;
                    V && W && H && !U && (G += eu(H[H.length - 1]).left - eu(W).left);
                    let Y = null;
                    if (T) {
                        let e = T.left + 10,
                            t = T.right - A - 10;
                        G = t > e ? Math.min(Math.max(e, G), t) : e, t > e && G >= t - .5 && (Y = document.documentElement.clientWidth - (G + A))
                    }
                    let J = C.left - G,
                        K = C.right - G,
                        Q = p.current ? (0, L.$v)(p.current) : null,
                        Z = (0, R.$$)(Q),
                        ee = B - $,
                        et = null != (f = null == (s = p.current) ? void 0 : s.offsetWidth) ? f : 0,
                        en = et > 0 && k ? (k.right - k.left) / et : 1,
                        el = null != (h = p.current ? function(e) {
                            let t, n = e.matches("[data-field-frame]") ? e : e.querySelector("[data-field-frame]");
                            if (!n) return null;
                            let l = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, {
                                acceptNode: e => {
                                    var t;
                                    return (null == (t = e.textContent) ? void 0 : t.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                                }
                            }).nextNode();
                            if (l) {
                                let e = document.createRange();
                                e.selectNodeContents(l), t = e.getClientRects()[0]
                            }
                            let r = null != t ? t : n.getBoundingClientRect();
                            return r.height > 0 ? r.top + r.height / 2 : null
                        }(p.current) : null) ? h : B + 12.5 * en,
                        er = (null != (y = null == D ? void 0 : D.left) ? y : C.left) - G,
                        ei = (null != (j = null == D ? void 0 : D.right) ? j : C.right) - G,
                        ea = (null == Q ? void 0 : Q.before) == null ? null : Q.before - G,
                        eo = (null == Q ? void 0 : Q.after) == null ? null : Q.after - G,
                        es = (0, R.y5)(Z, (0, R.F9)(en), {
                            boxX: J,
                            boxRight: K,
                            pageX: er,
                            pageRight: ei,
                            besideX: ea,
                            afterX: eo
                        });
                    w(e => {
                        var t, n, l;
                        return e && .5 > Math.abs(e.left - G) && .5 > Math.abs(e.top - $) && .5 > Math.abs(e.boxX - J) && .5 > Math.abs(e.boxRight - K) && .5 > Math.abs(e.pageRight - ei) && e.grab === Z && e.pair === es && .5 > Math.abs(e.boxY - ee) && .001 > Math.abs(e.boxZ - en) && .5 > Math.abs(e.lineY - (el - $)) && .5 > Math.abs(e.pageX - er) && null === e.besideX == (null === ea) && (null === ea || .5 > Math.abs((null != (t = e.besideX) ? t : 0) - ea)) && null === e.afterX == (null === eo) && (null === eo || .5 > Math.abs((null != (n = e.afterX) ? n : 0) - eo)) && e.flipped === V && e.under === X && null === e.right == (null === Y) && (null === Y || .5 > Math.abs((null != (l = e.right) ? l : 0) - Y)) ? e : {
                            left: G,
                            top: $,
                            flipped: V,
                            under: X,
                            boxX: J,
                            boxRight: K,
                            pageRight: ei,
                            grab: Z,
                            pair: es,
                            boxY: ee,
                            boxZ: en,
                            lineY: el - $,
                            pageX: er,
                            besideX: ea,
                            afterX: eo,
                            right: Y
                        }
                    })
                }, [p, m, g, x, v]);
                (0, r.useLayoutEffect)(() => {
                    S.current = j
                }, [j]), (0, r.useLayoutEffect)(() => {
                    A();
                    let e = setTimeout(A, 340);
                    return () => clearTimeout(e)
                }), (0, r.useEffect)(() => {
                    var e, t;
                    if (!k || E) return;
                    let n = 0,
                        l = () => {
                            n || (n = requestAnimationFrame(() => {
                                n = 0, A()
                            }))
                        };
                    window.addEventListener("scroll", l, {
                        capture: !0,
                        passive: !0
                    }), window.addEventListener("resize", l);
                    let r = new ResizeObserver(l);
                    b.current && r.observe(b.current), p.current && r.observe(p.current);
                    let i = null == (e = p.current) ? void 0 : e.closest(".re-canvas");
                    i && r.observe(i);
                    let a = null == (t = p.current) ? void 0 : t.closest(".re-page-wrap");
                    a && r.observe(a);
                    let o = e => {
                            0 !== e.buttons && l()
                        },
                        s = null,
                        c = () => {
                            s && clearTimeout(s), s = setTimeout(() => {
                                s = null, A()
                            }, 0)
                        };
                    return window.addEventListener("pointermove", o, {
                        capture: !0,
                        passive: !0
                    }), window.addEventListener("pointerup", c, {
                        capture: !0,
                        passive: !0
                    }), window.addEventListener("pointercancel", c, {
                        capture: !0,
                        passive: !0
                    }), () => {
                        window.removeEventListener("scroll", l, !0), window.removeEventListener("resize", l), window.removeEventListener("pointermove", o, {
                            capture: !0
                        }), window.removeEventListener("pointerup", c, {
                            capture: !0
                        }), window.removeEventListener("pointercancel", c, {
                            capture: !0
                        }), n && cancelAnimationFrame(n), s && clearTimeout(s), r.disconnect()
                    }
                }, [A, p, k, E]);
                let N = (0, r.useRef)(null);
                return ((0, r.useLayoutEffect)(() => (0, Y.nn)((e, t) => {
                    var n;
                    let l = p.current,
                        r = b.current;
                    if (!l || !r || !e.contains(l) || "rsDragging" in document.body.dataset) return;
                    let i = t.slideOf(l);
                    i && (null == (n = N.current) || n.cancel(), N.current = r.animate([{
                        transform: "translate(".concat(i.x * t.zoom, "px, ").concat(i.y * t.zoom, "px)")
                    }, {
                        transform: "none"
                    }], {
                        duration: t.duration,
                        easing: Y.Ux
                    }))
                }), [p]), !k || E) ? null : (0, es.createPortal)((0, l.jsx)("div", {
                    ref: b,
                    className: "rs-floating no-print",
                    "data-flipped": (null == j ? void 0 : j.flipped) ? "" : void 0,
                    "data-under": (null == j ? void 0 : j.under) ? "" : void 0,
                    "data-grab": null == j ? void 0 : j.grab,
                    "data-grab-pair": (null == j ? void 0 : j.pair) ? "" : void 0,
                    "data-held": (null == j ? void 0 : j.right) != null ? "right" : void 0,
                    style: { ...Y.Ie,
                        position: "fixed",
                        left: j ? null === j.right ? j.left : "auto" : -9999,
                        right: null != (t = null == j ? void 0 : j.right) ? t : void 0,
                        top: null != (n = null == j ? void 0 : j.top) ? n : -9999,
                        "--box-x": "".concat(null != (i = null == j ? void 0 : j.boxX) ? i : 0, "px"),
                        "--box-right": "".concat(null != (a = null == j ? void 0 : j.boxRight) ? a : 0, "px"),
                        "--page-right": "".concat(null != (o = null == j ? void 0 : j.pageRight) ? o : 0, "px"),
                        "--box-y": "".concat(null != (c = null == j ? void 0 : j.boxY) ? c : 0, "px"),
                        "--box-z": null != (d = null == j ? void 0 : j.boxZ) ? d : 1,
                        "--line-y": "".concat(null != (u = null == j ? void 0 : j.lineY) ? u : 0, "px"),
                        "--page-x": "".concat(null != (f = null == j ? void 0 : j.pageX) ? f : 0, "px"),
                        "--beside-x": (null == j ? void 0 : j.besideX) != null ? "".concat(j.besideX, "px") : void 0,
                        "--after-x": (null == j ? void 0 : j.afterX) != null ? "".concat(j.afterX, "px") : void 0,
                        visibility: j ? "visible" : "hidden",
                        zIndex: 60
                    },
                    onClick: e => e.stopPropagation(),
                    onMouseDown: e => e.stopPropagation(),
                    children: (0, l.jsx)(ec.x$.Provider, {
                        value: h,
                        children: y
                    })
                }), k)
            }
            var ep = n(79380),
                eh = n(12332),
                em = n(53198);

            function eg(e) {
                let {
                    entryId: t,
                    quiet: n,
                    inPill: r
                } = e, {
                    commit: i
                } = (0, G.VE)();
                if (!(0, s.useEditor)(e => (function(e, t) {
                        var n, l;
                        let r = (0, em.S)(e, t),
                            i = r ? e.find(e => e.id === r[0]) : void 0;
                        return !!r && !!i && (r.length > 2 || (0, eh._F)(i.type, null != (l = null == (n = (0, F.C4)(i)) ? void 0 : n.length) ? l : 0))
                    })(e.data.sections, t))) return null;
                let a = () => {
                    let e = null;
                    i(n => {
                        var l, r;
                        let {
                            data: i
                        } = n, a = null == (l = (0, em.S)(i.sections, t)) ? void 0 : l[0];
                        e = null != (r = a ? (0, F.An)(i, a, t) : null) ? r : (0, F.Yt)(i, t)
                    }), e && (0, D.yO)(e)
                };
                return r ? (0, l.jsx)(ep.O$, {
                    icon: (0, l.jsx)(Q.A, {
                        className: "h-4 w-4"
                    }),
                    label: "Add an entry below",
                    onClick: a
                }) : (0, l.jsx)("button", {
                    type: "button",
                    "aria-label": "Add an entry below",
                    "data-tip": "Add entry",
                    className: (0, d.cn)("rs-grab-add rs-tip no-print", n && "is-quiet"),
                    style: R.H9,
                    onClick: e => {
                        e.stopPropagation(), a()
                    },
                    children: (0, l.jsx)(Q.A, {
                        className: "h-[13px] w-[13px]",
                        strokeWidth: 2.25
                    })
                })
            }
            var ex = n(91988),
                ev = n(70532),
                ey = n(82280),
                eb = n(23186),
                ej = n(24228);

            function ew(e) {
                let {
                    sectionId: t,
                    quiet: n,
                    inPill: i
                } = e, {
                    commit: a
                } = (0, G.VE)(), o = eA(t), u = e => eE(e ? t : null), f = (0, r.useRef)(null), p = (0, r.useRef)(null), h = (0, r.useCallback)(() => eE(null), []);
                (0, ey.Wr)(p, h, o, f), (0, eb.e)(o, h);
                let m = function(e, t, n) {
                        let [l, i] = (0, r.useState)(null), a = (0, r.useCallback)(() => {
                            var n, l, r;
                            let a = null == (n = e.current) ? void 0 : n.getBoundingClientRect();
                            if (!a) return;
                            let o = window.innerHeight - a.bottom,
                                s = o < 360 && a.top > o,
                                c = null != (r = null == (l = t.current) ? void 0 : l.offsetWidth) ? r : 0,
                                d = Math.max(8, Math.min(a.left, window.innerWidth - c - 8)),
                                u = s ? a.top - 6 : a.bottom + 6;
                            i(e => e && e.left === d && e.top === u && e.above === s ? e : {
                                left: d,
                                top: u,
                                above: s
                            })
                        }, [e, t]);
                        (0, r.useLayoutEffect)(() => n ? (a(), window.addEventListener("scroll", a, {
                            capture: !0,
                            passive: !0
                        }), window.addEventListener("resize", a), () => {
                            window.removeEventListener("scroll", a, {
                                capture: !0
                            }), window.removeEventListener("resize", a)
                        }) : void i(null), [n, a]);
                        let o = null !== l;
                        return (0, r.useLayoutEffect)(() => {
                            n && o && a()
                        }, [n, o, a]), l
                    }(f, p, o),
                    g = (0, s.useEditor)(s.formatIdOf),
                    x = (0, s.useEditor)(e => e.data.sections.map(e => e.type).join(" ")),
                    y = (0, s.useEditor)(e => e.data.sections.filter(e => e.hidden).map(e => "".concat(e.id, "\0").concat(e.type, "\0").concat(e.title)).join("\x01")),
                    j = (0, r.useMemo)(() => (0, ej.q_)(g, x.split(" ")), [g, x]),
                    w = (0, r.useMemo)(() => y ? y.split("\x01").map(e => e.split("\0")) : [], [y]),
                    k = (0, s.useEditor)(e => e.theme.section.case);
                return (0, r.useEffect)(() => {
                    if (!o) return;
                    let e = e => {
                        var t;
                        "Escape" === e.key && (e.preventDefault(), eE(null), null == (t = f.current) || t.focus())
                    };
                    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                }, [o]), (0, l.jsxs)(l.Fragment, {
                    children: [i ? (0, l.jsx)("button", {
                        ref: f,
                        type: "button",
                        "aria-label": "Add a section below",
                        "aria-haspopup": "menu",
                        "aria-expanded": o,
                        "data-tip": o ? void 0 : "Add a section below",
                        className: (0, d.cn)("rs-epill-btn rs-tip", o && "is-on"),
                        onClick: () => u(!o),
                        children: (0, l.jsx)(ex.A, {
                            className: "h-4 w-4"
                        })
                    }) : (0, l.jsx)("button", {
                        ref: f,
                        type: "button",
                        "aria-label": "Add a section below",
                        "aria-haspopup": "menu",
                        "aria-expanded": o,
                        "data-tip": o ? void 0 : "Add section",
                        className: (0, d.cn)("rs-grab-add rs-tip no-print", n && !o && "is-quiet", o && "is-open"),
                        style: R.H9,
                        onClick: e => {
                            e.stopPropagation(), u(!o)
                        },
                        children: (0, l.jsx)(Q.A, {
                            className: "h-[13px] w-[13px]",
                            strokeWidth: 2.25
                        })
                    }), o && m && (0, es.createPortal)((0, l.jsxs)("div", {
                        ref: p,
                        role: "menu",
                        "aria-label": "Add a section below",
                        className: "rs-add-menu hg-glass no-print",
                        style: {
                            position: "fixed",
                            left: m.left,
                            top: m.top,
                            transform: m.above ? "translateY(-100%)" : void 0
                        },
                        onMouseDown: e => e.stopPropagation(),
                        children: [(0, l.jsx)(J.J, {}), (0, l.jsx)("span", {
                            className: "rs-add-menu-head",
                            children: "Add below"
                        }), j.map(e => {
                            let n = ej.pO[(0, b.hE)(e.type)];
                            return (0, l.jsxs)("button", {
                                type: "button",
                                role: "menuitem",
                                className: "rs-add-menu-row",
                                onClick: () => {
                                    var n;
                                    let l;
                                    return u(!1), l = null, void(a(n => {
                                        let {
                                            data: r
                                        } = n;
                                        l = (0, F.Bn)(r, (0, s.templateIdOf)(s.useEditor.getState()), e.type, e.title, t)
                                    }), l && (n = l, requestAnimationFrame(() => {
                                        let e = document.querySelector('.re-canvas .resume-doc:not(.re-measure) [data-block-frame="'.concat(CSS.escape(n), '"]'));
                                        e && (0, P.R_)(e), (0, D.IC)(n)
                                    })))
                                },
                                children: [(0, l.jsx)(n, {
                                    className: "h-4 w-4",
                                    "aria-hidden": !0
                                }), (0, l.jsx)("span", {
                                    children: e.label
                                }), (0, l.jsx)("span", {
                                    className: "rs-add-menu-hint",
                                    children: e.hint
                                })]
                            }, e.key)
                        }), w.length > 0 && (0, l.jsxs)(l.Fragment, {
                            children: [(0, l.jsx)("span", {
                                role: "separator",
                                className: "rs-add-menu-sep"
                            }), (0, l.jsx)("span", {
                                className: "rs-add-menu-head",
                                children: "Hidden"
                            }), w.map(e => {
                                var t;
                                let [n, r, i] = e;
                                return (0, l.jsxs)("button", {
                                    type: "button",
                                    role: "menuitem",
                                    className: "rs-add-menu-row",
                                    onClick: () => {
                                        u(!1), a(e => {
                                            let {
                                                data: t
                                            } = e, l = t.sections.find(e => e.id === n);
                                            l && (0, v.oN)(l, !0)
                                        }), requestAnimationFrame(() => {
                                            let e = document.querySelector('.re-canvas .resume-doc:not(.re-measure) [data-block-frame="'.concat(CSS.escape(n), '"]'));
                                            e && (0, P.R_)(e)
                                        })
                                    },
                                    children: [(0, l.jsx)(ev.A, {
                                        className: "h-4 w-4",
                                        "aria-hidden": !0
                                    }), (0, l.jsx)("span", {
                                        children: (0, c.tX)(i, k) || (null == (t = j.find(e => e.type === r)) ? void 0 : t.label) || "Untitled section"
                                    }), (0, l.jsx)("span", {
                                        className: "rs-add-menu-hint",
                                        children: "Show"
                                    })]
                                }, n)
                            })]
                        })]
                    }), document.body)]
                })
            }
            let ek = null,
                eC = new Set;

            function eE(e) {
                if (ek !== e)
                    for (let t of (ek = e, eC)) t()
            }
            let eS = e => (eC.add(e), () => void eC.delete(e)),
                eA = e => (0, r.useSyncExternalStore)(eS, () => ek === e, () => !1);

            function eN(e) {
                let {
                    anchor: t,
                    owner: n,
                    align: r,
                    group: i,
                    children: a
                } = e;
                return (0, l.jsx)(ef, {
                    anchor: t,
                    owner: n,
                    align: r,
                    group: i,
                    children: a
                })
            }

            function eI(e) {
                let {
                    id: t,
                    renderToolbar: n,
                    className: i,
                    style: a,
                    children: o,
                    toolbarAlign: s = "left",
                    plain: c
                } = e, {
                    editable: u,
                    select: f
                } = (0, G.VE)(), p = (0, G.Ti)(t), h = (0, r.useRef)(null);
                return c ? (0, l.jsx)("div", {
                    "data-block-frame": t,
                    className: i,
                    style: a,
                    onClick: e => {
                        u && (e.stopPropagation(), f(t))
                    },
                    children: o
                }) : (0, l.jsxs)("div", {
                    ref: h,
                    "data-block-frame": t,
                    className: (0, d.cn)("re-block", i),
                    style: a,
                    onClick: e => {
                        u && (e.stopPropagation(), f(t))
                    },
                    children: [u && p && n && (0, l.jsx)(eN, {
                        anchor: h,
                        owner: t,
                        align: s,
                        children: n(void 0)
                    }), o]
                })
            }

            function eM(e) {
                let {
                    measuring: t
                } = (0, G.VE)();
                return t ? (0, l.jsx)("div", {
                    "data-block-frame": e.id,
                    className: (0, d.cn)(!e.plain && "re-block", e.className),
                    style: e.style,
                    children: (0, l.jsx)("div", {
                        children: e.children
                    })
                }) : (0, l.jsx)(eT, { ...e
                })
            }

            function eT(e) {
                let {
                    id: t,
                    sortableId: n,
                    renderToolbar: a,
                    className: o,
                    style: s,
                    children: c,
                    toolbarAlign: u = "left",
                    group: f,
                    plain: p,
                    selects: h,
                    fixed: m
                } = e, {
                    editable: g,
                    select: x
                } = (0, G.VE)(), v = (0, G.Ti)(t), y = (0, r.useRef)(null), {
                    setNodeRef: b,
                    attributes: j,
                    listeners: w,
                    active: k
                } = (0, i.PM)({
                    id: n,
                    disabled: !g || m
                }), C = (0, G.AE)(), E = !f && !p, S = (0, G.o5)(t, f ? "title" : void 0), A = eA(t), N = S && !p || f && A, I = p && h || t, M = g && !m && (k ? k.id === n : C === t || N) && (p || !v && !!a);
                return (0, l.jsxs)("div", {
                    ref: e => {
                        b(e), y.current = e
                    },
                    "data-block-frame": t,
                    "data-drag-id": n,
                    className: (0, d.cn)(!p && "re-block", o),
                    style: s,
                    onClick: e => {
                        g && (e.stopPropagation(), x(I))
                    },
                    children: [g && v && a && (0, l.jsx)(eN, {
                        anchor: y,
                        owner: t,
                        align: u,
                        group: f,
                        children: a(m ? void 0 : {
                            attributes: j,
                            listeners: null != w ? w : void 0
                        })
                    }), M && (0, l.jsxs)(ef, {
                        anchor: y,
                        owner: t,
                        align: "left",
                        group: f,
                        bare: p,
                        children: [(0, l.jsx)(ep.IJ, {
                            label: "Drag to reorder this ".concat(f ? "section" : p ? "group" : "entry"),
                            id: n,
                            quiet: !0,
                            onPick: () => x(I),
                            drag: {
                                attributes: j,
                                listeners: null != w ? w : void 0
                            }
                        }), E && !k && (0, l.jsx)(eg, {
                            entryId: t,
                            quiet: !0
                        }), f && !k && (0, l.jsx)(ew, {
                            sectionId: t,
                            quiet: !0
                        })]
                    }), c]
                })
            }
            var eL = n(45106),
                eR = n(4788),
                eP = n(40583),
                eD = n(19408),
                eF = n(29633),
                eO = n(89442),
                eW = n(84114),
                eH = n(48800),
                ez = n(78435),
                eB = n(21873),
                eq = n(10383),
                e_ = n(19204),
                e$ = n(3538),
                eV = n(92927),
                eX = n(52472),
                eU = n(45345),
                eG = n(95740),
                eY = n(75426),
                eJ = n(47930),
                eK = n(42149),
                eQ = n(53398),
                eZ = n(40435),
                e0 = n(44309),
                e1 = n(72708);

            function e2(e) {
                let {
                    id: t
                } = e, n = (0, e1.RK)(), i = (0, r.useRef)(void 0);
                return n ? (0, l.jsx)("button", {
                    type: "button",
                    "aria-label": "Add to chat",
                    "data-tip": "Add to chat",
                    className: "rs-epill-btn rs-tip",
                    onMouseDown: e => {
                        e.preventDefault(), i.current = e4(t)
                    },
                    onMouseLeave: () => i.current = void 0,
                    onClick: () => {
                        var e;
                        (0, e1.hZ)({
                            id: t,
                            text: null != (e = i.current) ? e : e4(t)
                        }), i.current = void 0
                    },
                    children: (0, l.jsx)(e0.A, {
                        className: "h-4 w-4"
                    })
                }) : null
            }

            function e4(e) {
                var t, n, l;
                let r = window.getSelection();
                if (!r || r.isCollapsed || 0 === r.rangeCount) return;
                let i = r.getRangeAt(0).commonAncestorContainer,
                    a = i instanceof Element ? i : i.parentElement;
                if (!(null == a ? void 0 : a.closest(".resume-doc"))) return;
                let o = r.toString().trim();
                if (!o) return;
                let s = null == (t = a.closest("[data-field-frame]")) ? void 0 : t.dataset.fieldFrame;
                if (s === e || (null == s ? void 0 : s.startsWith("".concat(e, ":")))) return o;
                for (let t = a.closest("[data-block-frame]"); t; t = null != (l = null == (n = t.parentElement) ? void 0 : n.closest("[data-block-frame]")) ? l : null)
                    if (t.dataset.blockFrame === e) return o
            }
            var e5 = n(92319),
                e3 = n(61073),
                e6 = n(64983),
                e9 = n(69425),
                e8 = n(70749),
                e7 = n(29829),
                te = n(16485);
            let tt = {
                width: "0.95em",
                height: "0.95em",
                opacity: .75,
                flex: "none"
            };

            function tn(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
                return "none" === e ? null : "outline" === e ? (0, l.jsx)(te.A, {
                    "aria-hidden": !0,
                    style: t
                }) : (0, l.jsxs)("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": !0,
                    style: t,
                    fill: "currentColor",
                    children: [(0, l.jsx)("rect", {
                        x: "6.4",
                        y: "1",
                        width: "2.6",
                        height: "5.6",
                        rx: "1.3"
                    }), (0, l.jsx)("rect", {
                        x: "15",
                        y: "1",
                        width: "2.6",
                        height: "5.6",
                        rx: "1.3"
                    }), (0, l.jsx)("path", {
                        d: "M2.5 8a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v1.6h-19z"
                    }), (0, l.jsx)("path", {
                        d: "M2.5 11.8h19V19a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3z"
                    })]
                })
            }

            function tl(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
                return "none" === e ? null : "outline" === e ? (0, l.jsx)(eB.A, {
                    "aria-hidden": !0,
                    style: t
                }) : (0, l.jsx)("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": !0,
                    style: t,
                    fill: "currentColor",
                    children: (0, l.jsx)("path", {
                        fillRule: "evenodd",
                        d: "M12 1.5a8.25 8.25 0 0 0-8.25 8.25c0 5.44 6.18 11.3 7.34 12.35a1.35 1.35 0 0 0 1.82 0c1.16-1.05 7.34-6.91 7.34-12.35A8.25 8.25 0 0 0 12 1.5Zm0 11.25a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    })
                })
            }

            function tr(e, t, n) {
                return (0, l.jsxs)("span", {
                    style: {
                        display: "inline-flex",
                        alignItems: "baseline",
                        gap: "0.3em",
                        ...n
                    },
                    children: [tl(e, { ...tt,
                        alignSelf: "center"
                    }), t]
                })
            }
            let ti = [{
                    value: "none",
                    label: "No icons"
                }, {
                    value: "outline",
                    label: "Outline icons"
                }, {
                    value: "filled",
                    label: "Filled icons"
                }],
                ta = {
                    width: 16,
                    height: 16
                };

            function to(e) {
                let {
                    field: t
                } = e, n = "dates" === t ? "dateIcons" : "locationIcons", r = (0, s.useEditor)(e => e.theme.entry[n]), i = (0, s.useEditor)(e => e.commit);
                return (0, l.jsx)(ep.HO, {
                    icon: (0, l.jsx)(e7.A, {
                        className: "h-4 w-4"
                    }),
                    label: "Icons",
                    children: ti.map(e => {
                        var a;
                        return (0, l.jsx)(ep.at, {
                            label: e.label,
                            active: r === e.value,
                            icon: "none" !== (a = e.value) ? "dates" === t ? tn(a, ta) : tl(a, ta) : "dates" === t ? (0, l.jsx)(e9.A, {
                                "aria-hidden": !0,
                                style: ta
                            }) : (0, l.jsx)(e8.A, {
                                "aria-hidden": !0,
                                style: ta
                            }),
                            onClick: () => i(t => {
                                let {
                                    theme: l
                                } = t;
                                l.entry[n] = e.value
                            })
                        }, e.value)
                    })
                })
            }
            var ts = n(30911);

            function tc(e) {
                let {
                    fieldId: t
                } = e, [n, i] = (0, r.useState)(!1), [a, o] = (0, r.useState)(!1), [s, c] = (0, r.useState)(0), u = (0, r.useRef)(null), [f, p] = (0, r.useState)(!1);
                (0, r.useEffect)(() => {
                    if (!n) return void p(!1);
                    let e = setTimeout(() => p(!0), 300);
                    return () => clearTimeout(e)
                }, [n]);
                let h = (0, r.useRef)(null);
                return (0, r.useLayoutEffect)(() => {
                    let e = u.current;
                    if (!e) return;
                    let t = () => c(e.offsetWidth);
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, [a]), (0, r.useEffect)(() => {
                    let e = () => {
                        var e;
                        let n = [...document.querySelectorAll('[data-field-frame="'.concat(CSS.escape(t), '"]'))].find(e => !e.closest(".re-measure, .re-look-was")),
                            l = (null == n ? void 0 : n.matches("[data-rich='true']")) ? n : null != (e = null == n ? void 0 : n.querySelector("[data-rich='true']")) ? e : null;
                        h.current = l, i(!!l), l && o(l.classList.contains("re-rich-block"))
                    };
                    return e(), document.addEventListener("selectionchange", e), () => document.removeEventListener("selectionchange", e)
                }, [t]), (0, l.jsx)("span", {
                    className: (0, d.cn)("rs-epill-fanwrap", n && f && "is-settled"),
                    "data-open": n ? "" : void 0,
                    inert: !n,
                    style: {
                        "--rs-grow-w": "".concat(n ? s : 0, "px")
                    },
                    children: (0, l.jsxs)("span", {
                        ref: u,
                        className: "flex shrink-0 items-center gap-0.5 pl-0.5",
                        children: [(0, l.jsx)(ep.u1, {}), (0, l.jsx)(ts.Zm, {
                            block: a,
                            scope: h
                        })]
                    })
                })
            }
            let td = {
                    base: "body text",
                    name: "name",
                    sectionHeading: "section headings",
                    entryHeading: "entry headings"
                },
                tu = (e, t) => (0, eJ.wQ)(e, "type.size.".concat(t));

            function tf(e) {
                let t = (0, s.useEditor)(e => e.commit),
                    n = (0, s.useEditor)(t => t.theme.type.size[e]),
                    l = tu((0, s.useEditor)(s.templateIdOf), e),
                    r = n => {
                        l && t(t => {
                            let {
                                theme: r
                            } = t, i = Math.round((r.type.size[e] + n * l.step) * 100) / 100;
                            r.type.size[e] = Math.min(l.max, Math.max(l.min, i))
                        })
                    };
                return {
                    label: td[e],
                    onSmaller: () => r(-1),
                    onLarger: () => r(1),
                    canSmaller: !!l && n > l.min,
                    canLarger: !!l && n < l.max
                }
            }

            function tp(e) {
                let {
                    role: t
                } = e;
                return (0, l.jsx)(ep.Jr, { ...tf(t)
                })
            }

            function th(e) {
                let {
                    url: t,
                    onCommit: n
                } = e, [i, a] = (0, r.useState)(!1), [o, s] = (0, r.useState)(t), c = (0, r.useRef)(null), u = (0, r.useRef)(null), [f, p] = (0, r.useState)(0);
                (0, r.useLayoutEffect)(() => {
                    let e = c.current;
                    if (!e) return;
                    let t = () => p(e.offsetWidth);
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []), (0, r.useEffect)(() => {
                    var e;
                    i && (null == (e = u.current) || e.focus())
                }, [i]);
                let h = (0, r.useRef)(t),
                    [m, g] = (0, ey.wN)(),
                    x = (0, r.useRef)(null);
                (0, r.useEffect)(() => {
                    x.current !== t && (x.current = null, s(t), h.current = t)
                }, [t]);
                let v = e => {
                        x.current = e, n(e)
                    },
                    y = e => {
                        let n = e && !(0, e6.Vm)(o),
                            l = e && !n ? o.trim() : h.current;
                        l !== o.trim() && s(l), n && g(), l !== t && v(l), a(!1)
                    },
                    b = i || m,
                    j = t ? "Edit the link" : "Add a link";
                return (0, l.jsxs)("span", {
                    className: "inline-flex items-center",
                    children: [(0, l.jsx)("button", {
                        type: "button",
                        "aria-label": j,
                        "aria-expanded": i,
                        "data-tip": j,
                        onMouseDown: e => e.preventDefault(),
                        onClick: () => {
                            if (i) return void y(!0);
                            s(t), h.current = t, a(!0)
                        },
                        className: (0, d.cn)("rs-epill-btn rs-tip", (i || !!t) && "is-on"),
                        children: (0, l.jsx)(eR.A, {
                            className: "h-4 w-4"
                        })
                    }), (0, l.jsx)("span", {
                        className: "rs-epill-fanwrap",
                        "data-open": b ? "" : void 0,
                        inert: !i,
                        style: {
                            "--rs-grow-w": "".concat(b ? f : 0, "px")
                        },
                        children: (0, l.jsxs)("span", {
                            ref: c,
                            className: "relative shrink-0 pl-1",
                            children: [(0, l.jsx)("input", {
                                ref: u,
                                type: "url",
                                inputMode: "url",
                                spellCheck: !1,
                                value: o,
                                placeholder: "https://…",
                                "aria-invalid": m || void 0,
                                onChange: e => {
                                    s(e.target.value), v((0, e6.Vm)(e.target.value) ? e.target.value.trim() : h.current)
                                },
                                onKeyDown: e => {
                                    e.stopPropagation(), (0, e3.b)(e.nativeEvent) || ("Enter" === e.key && y(!0), "Escape" === e.key && y(!1))
                                },
                                onBlur: () => {
                                    i && y(!0)
                                },
                                className: (0, d.cn)("w-[168px] rounded-md bg-white/10 py-1 pl-2 pr-7 text-caption text-white outline-none placeholder:text-white/35", m && ey.Iu)
                            }), (0, l.jsx)(e5.b, {
                                url: t
                            })]
                        })
                    })]
                })
            }

            function tm(e) {
                let {
                    url: t,
                    onCommit: n
                } = e, [i, a] = (0, r.useState)(t), o = (0, r.useRef)(null), [s, c] = (0, r.useState)(!1), [u, f] = (0, ey.wN)(), p = s || !!t || u, h = (0, r.useRef)(t), m = (0, r.useRef)(null);
                (0, r.useEffect)(() => {
                    if (m.current === t) return;
                    m.current = null, a(t), h.current = t;
                    let e = o.current;
                    e && document.activeElement !== e && (e.scrollLeft = 0)
                }, [t]), (0, r.useEffect)(() => {
                    var e;
                    s && p && (null == (e = o.current) || e.focus())
                }, [s, p]);
                let g = e => {
                        let l = e.trim();
                        l !== t && (m.current = l, n(l))
                    },
                    x = (0, r.useRef)(!1);
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(ep._f, {
                        show: !p,
                        children: (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(eR.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Add a link",
                            onClick: () => c(!0)
                        })
                    }), (0, l.jsx)(ep._f, {
                        show: p,
                        children: (0, l.jsxs)("span", {
                            className: "relative flex items-center pl-1.5",
                            children: [(0, l.jsx)("input", {
                                ref: o,
                                type: "url",
                                inputMode: "url",
                                spellCheck: !1,
                                "aria-label": "Link address",
                                "aria-invalid": u || void 0,
                                value: i,
                                placeholder: "https://…",
                                onFocus: () => {
                                    h.current = t
                                },
                                onChange: e => {
                                    a(e.target.value), g((0, e6.Vm)(e.target.value) ? e.target.value : h.current)
                                },
                                onKeyDown: e => {
                                    e.stopPropagation(), (0, e3.b)(e.nativeEvent) || ("Escape" === e.key && (x.current = !0), ("Enter" === e.key || "Escape" === e.key) && e.currentTarget.blur())
                                },
                                onBlur: e => {
                                    var t = e.target.value;
                                    let n = !x.current && !(0, e6.Vm)(t),
                                        l = x.current || n ? h.current : t;
                                    x.current = !1, l !== t && a(l), n && f(), g(l), l.trim() || c(!1), o.current && (o.current.scrollLeft = 0)
                                },
                                className: (0, d.cn)("w-[186px] rounded-md bg-white/10 py-1 pl-2 pr-7 text-caption text-white outline-none placeholder:text-white/35", u && ey.Iu)
                            }), (0, l.jsx)(e5.b, {
                                url: t
                            })]
                        })
                    })]
                })
            }

            function tg(e) {
                let {
                    id: t,
                    scope: n,
                    rename: i,
                    controls: a,
                    children: o,
                    className: s
                } = e, {
                    editable: c,
                    select: u
                } = (0, G.VE)(), f = (0, G.MJ)() === t, p = (0, G.Ti)(t), h = (0, r.useRef)(null);
                return c ? (0, l.jsxs)("span", {
                    ref: h,
                    "data-field-frame": t,
                    "data-lens": f ? void 0 : "",
                    className: (0, d.cn)("re-field", f && "is-selected", s),
                    onClick: e => {
                        e.stopPropagation(), u(t)
                    },
                    onFocus: () => {
                        p || u(t)
                    },
                    children: [p && (0, l.jsx)(ef, {
                        anchor: h,
                        owner: t,
                        snug: !0,
                        children: (0, l.jsxs)(ep.ab, {
                            scope: n,
                            rename: i,
                            children: [a, (0, l.jsx)(tc, {
                                fieldId: t
                            }), (0, l.jsx)(ep.u1, {}), (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(eP.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Text & Layout",
                                onClick: () => (0, eZ.IR)(eZ.VZ)
                            }), (0, l.jsx)(e2, {
                                id: t
                            })]
                        })
                    }), o]
                }) : (0, l.jsx)(l.Fragment, {
                    children: o
                })
            }

            function tx(e, t, n) {
                var i;
                let a = null != (i = t.id) ? i : "header",
                    o = (0, s.useEditor)(s.templateIdOf);
                return (0, r.useCallback)((t, r, i, s, c) => {
                    var d;
                    if (!s) return s;
                    let u = null != (d = null == c ? void 0 : c.label) ? d : (0, eK.bk)(e, t),
                        f = (0, v.TF)(e, t),
                        p = r && tu(o, r) ? (0, l.jsx)(tp, {
                            role: r
                        }) : null;
                    return (0, l.jsx)(tg, {
                        id: "".concat(a, ":").concat(t),
                        scope: u,
                        className: "photo" === t ? "is-photo" : void 0,
                        controls: (0, l.jsxs)(l.Fragment, {
                            children: [f && (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(K.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Hide",
                                onClick: () => n(e => (0, v._5)(e, t, !1))
                            }), ("dates" === t || "location" === t) && (0, l.jsx)(to, {
                                field: t
                            }), i, p && (i || f) && (0, l.jsx)(ep.u1, {}), p, (null == c ? void 0 : c.after) && (i || f || p) && (0, l.jsx)(ep.u1, {}), null == c ? void 0 : c.after]
                        }),
                        children: s
                    })
                }, [e, a, n, o])
            }
            let tv = {
                    organization: eD.A,
                    position: eF.A,
                    institution: eO.A,
                    degree: eW.A,
                    name: eP.A,
                    title: eP.A,
                    subtitle: eH.A,
                    issuer: ez.A,
                    location: eB.A,
                    dates: eq.A,
                    gpa: e_.A,
                    description: e$.A,
                    board: eV.A,
                    remarks: eX.A,
                    label: eU.A,
                    headline: eG.A,
                    text: e$.A
                },
                ty = e => {
                    var t;
                    return null != (t = tv[e]) ? t : K.A
                },
                tb = e => e === e.toUpperCase() ? e : e.toLowerCase();

            function tj(e, t) {
                t(e), requestAnimationFrame(() => {
                    let t = document.querySelector('.re-canvas .resume-doc:not(.re-measure) [data-block-frame="'.concat(CSS.escape(e), '"]'));
                    t && !(0, P.Fm)(t) && (0, P.R_)(t)
                })
            }

            function tw(e) {
                let {
                    sectionId: t,
                    entryId: n,
                    hidden: r,
                    drag: i,
                    label: a = "Entry",
                    fields: o
                } = e, {
                    commit: c,
                    select: d
                } = (0, G.VE)(), u = (0, s.useEditor)(e => e.data.sections.find(e => e.id === t)), f = u && "entries" in u ? u.entries.find(e => e.id === n) : void 0, p = !!u && (0, b.if)(u.type), h = (0, s.useEditor)(s.templateIdOf), m = !!u && (0, eJ.wC)(h, u.type), g = u && !(0, b.if)(u.type) ? u.type : null, x = g ? (0, eK.QL)(g) : null, y = g && f ? function(e, t) {
                    let n = (0, eK.QL)(e);
                    return n ? eK.z1[n].filter(e => !(0, v.C8)(t, e)) : []
                }(g, f) : [];
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(ep.IJ, {
                        label: "Drag to reorder this ".concat(a.toLowerCase()),
                        drag: i,
                        id: n
                    }), (0, l.jsxs)(ep.ab, {
                        scope: a,
                        children: [(0, l.jsx)(ep.O$, {
                            icon: r ? (0, l.jsx)(ev.A, {
                                className: "h-4 w-4"
                            }) : (0, l.jsx)(K.A, {
                                className: "h-4 w-4"
                            }),
                            label: r ? "Show" : "Hide",
                            onClick: () => c(e => {
                                var l, r;
                                let {
                                    data: i
                                } = e, a = i.sections.find(e => e.id === t), o = a && "entries" in a ? a.entries : null, s = null != (r = null == o ? void 0 : o.find(e => e.id === n)) ? r : p ? null == (l = (0, eQ.TW)(i).get(n)) ? void 0 : l.node : void 0;
                                s && (0, v.oN)(s, !!s.hidden)
                            })
                        }), m && (0, l.jsx)(ep.HO, {
                            icon: (0, l.jsx)(el.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Arrange",
                            children: (0, l.jsx)(eL.I, {
                                sectionId: t
                            })
                        }), x && (0, l.jsxs)(l.Fragment, {
                            children: [(0, l.jsx)(ep._f, {
                                show: y.length > 0,
                                children: (0, l.jsx)(ep.u1, {})
                            }), eK.z1[x].map(e => {
                                let r = ty(e);
                                return (0, l.jsx)(ep._f, {
                                    show: y.includes(e),
                                    children: (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(r, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Show ".concat(tb((0, eK.bk)(x, e))),
                                        onClick: () => c(l => {
                                            let {
                                                data: r
                                            } = l, i = r.sections.find(e => e.id === t), a = i && "entries" in i ? i.entries.find(e => e.id === n) : null;
                                            a && (0, v._5)(a, e, !0)
                                        })
                                    })
                                }, e)
                            })]
                        }), o && (0, l.jsxs)(l.Fragment, {
                            children: [(0, l.jsx)(ep._f, {
                                show: o.some(e => e.hidden),
                                children: (0, l.jsx)(ep.u1, {})
                            }), o.map(e => {
                                let t = ty(e.name);
                                return (0, l.jsx)(ep._f, {
                                    show: e.hidden,
                                    children: (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(t, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Show ".concat(tb(e.label)),
                                        onClick: e.show
                                    })
                                }, e.name)
                            })]
                        }), (0, l.jsx)(ep.u1, {}), p && (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(Q.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Add ".concat((0, j.CC)(a)),
                            onClick: () => {
                                let e = null;
                                c(t => {
                                    let {
                                        data: l
                                    } = t;
                                    e = (0, F.Yt)(l, n)
                                }), e && (0, D.yO)(e)
                            }
                        }), !p && (0, l.jsx)(eg, {
                            entryId: n,
                            inPill: !0
                        }), (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(eY.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Duplicate",
                            onClick: () => {
                                let e = "";
                                c(l => {
                                    var r;
                                    let {
                                        data: i
                                    } = l;
                                    e = null != (r = (0, F.CT)(i, t, n)) ? r : ""
                                }), e && tj(e, d)
                            }
                        }), (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(Z.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Delete",
                            onClick: () => {
                                c(e => {
                                    let {
                                        data: l
                                    } = e;
                                    return (0, F.KB)(l, t, n)
                                }), (0, s.dropGoneSelection)()
                            }
                        }), (0, l.jsx)(ep.u1, {}), (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(eo.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Settings",
                            onClick: () => (0, eZ.IR)(n)
                        }), (0, l.jsx)(e2, {
                            id: n
                        })]
                    })]
                })
            }
            var tk = n(59314),
                tC = n(59616),
                tE = n(64705),
                tS = n(60263),
                tA = n(54978),
                tN = n(76085),
                tI = n(53323),
                tM = n(45946),
                tT = n(82243),
                tL = n(58359);

            function tR(e) {
                let {
                    value: t,
                    onChange: n,
                    placeholder: i,
                    className: a,
                    style: o,
                    multiline: s = !1,
                    as: c = "span",
                    ariaLabel: u,
                    editId: f,
                    onBackspaceEmpty: p,
                    onEnter: h,
                    display: m,
                    onPasteText: g,
                    pasteLines: x,
                    typing: v
                } = e, {
                    editable: y,
                    measuring: b,
                    picture: j
                } = (0, G.VE)(), w = (0, r.useRef)(null), k = (0, tL.IN)(v), C = (0, tA.No)(f, b || !!j), E = (0, r.useRef)(C);
                E.current = C;
                let S = (0, r.useRef)(!1);
                (0, r.useLayoutEffect)(() => {
                    let e = w.current;
                    if (!e) return;
                    let t = e => {
                        var t;
                        let n = null != (t = e.inputType) ? t : "",
                            l = !s && ("insertParagraph" === n || "insertLineBreak" === n);
                        (n.startsWith("format") || l) && (e.preventDefault(), e.stopPropagation())
                    };
                    return e.addEventListener("beforeinput", t), () => e.removeEventListener("beforeinput", t)
                }, [s]);
                let [A, N] = (0, r.useState)(!t), I = (0, r.useRef)(t), M = m && t ? m(t) : t;
                I.current = M;
                let T = e => m ? m(e) : e;
                if ((0, r.useLayoutEffect)(() => {
                        let e = w.current;
                        e && document.activeElement !== e && (null !== C ? (0, tS.g6)(e, C) : (0, tS.jS)(e) ? e.textContent = M : e.textContent !== M && (e.textContent = M), t || null !== C ? e.removeAttribute("data-empty") : e.setAttribute("data-empty", "true"), N(!t && null === C))
                    }), !(y && n)) return t ? (0, l.jsx)(c, {
                    className: a,
                    style: o,
                    children: M
                }) : null;
                let L = (e, l) => {
                    let r = (0, tS.Ru)(e).replace(/\u00a0/g, " ");
                    if (m && !l && !(0, tS.rZ)(e)) {
                        let t = m(r);
                        if (t !== r && t.length === r.length) {
                            var i, a;
                            let n = null != (a = null == (i = (0, D.R$)(e)) ? void 0 : i.offset) ? a : null;
                            e.textContent = t, null !== n && function(e, t) {
                                var n, l, r, i;
                                let a = e.firstChild,
                                    o = null == (n = (l = window).getSelection) ? void 0 : n.call(l);
                                if (!a || !o) return;
                                let s = document.createRange();
                                s.setStart(a, Math.min(t, null != (i = null == (r = a.textContent) ? void 0 : r.length) ? i : 0)), s.collapse(!0), o.removeAllRanges(), o.addRange(s)
                            }(e, n), r = t
                        }
                    }
                    N(!r && !(0, tS.rZ)(e));
                    let o = r.trim() ? r : "";
                    n && o !== t && n(o), (0, tS.I3)(e)
                };
                return (0, l.jsx)(c, {
                    ref: w,
                    role: "textbox",
                    "aria-label": u,
                    "data-edit-id": b ? void 0 : f,
                    className: (0, d.cn)("re-editable-text", a),
                    style: o,
                    contentEditable: !0,
                    suppressContentEditableWarning: !0,
                    "data-empty": A || void 0,
                    "data-placeholder": i,
                    spellCheck: !1,
                    ...k.typing,
                    onInput: e => {
                        L(e.currentTarget, !0 === e.nativeEvent.isComposing || S.current)
                    },
                    onCompositionStart: () => {
                        S.current = !0
                    },
                    onCompositionEnd: e => {
                        S.current = !1;
                        let t = e.currentTarget;
                        setTimeout(() => {
                            t.isConnected && document.activeElement === t && !S.current && L(t, !1)
                        })
                    },
                    onKeyDown: e => {
                        if ((0, tS.ub)(e.nativeEvent, e.currentTarget), (0, tN.b)(e)) {
                            let l = e.currentTarget,
                                r = (0, tS.Ru)(l).replace(/\u00a0/g, " ").trim();
                            n && T(r) !== T(t.trim()) && n(r), l.blur(), queueMicrotask(() => {
                                let e = w.current;
                                e && document.activeElement !== e && !(0, tS.rZ)(e) && e.textContent !== M && (e.textContent = M, N(!t))
                            });
                            return
                        }
                        if (p && "Backspace" === e.key && !(0, tS.Ru)(e.currentTarget).replace(/\u00a0/g, " ").trim()) {
                            e.preventDefault(), e.stopPropagation(), p();
                            return
                        }
                        if ((0, e3.b)(e.nativeEvent)) return void e.stopPropagation();
                        if (!s && "Enter" === e.key && (null == h ? void 0 : h())) {
                            e.preventDefault(), e.stopPropagation();
                            return
                        }
                        "Tab" === e.key && (0, D.Dc)(e.currentTarget, e.shiftKey ? -1 : 1) || !s && "Enter" === e.key && (0, D.l0)(e.currentTarget) ? e.preventDefault() : (s || "Enter" !== e.key) && "Escape" !== e.key || (e.preventDefault(), e.currentTarget.blur()), e.stopPropagation()
                    },
                    onPaste: e => {
                        let t = e.currentTarget;
                        (0, tI.C)(e, !s, e => {
                            var n;
                            return ((e, t) => {
                                let n = null == x ? void 0 : x.read(t);
                                if (!x || !(null == n ? void 0 : n.length)) return !1;
                                let l = (0, tT.E)(e),
                                    r = (0, tM.yh)(l.before.trimEnd(), n, l.after.trimStart());
                                return r ? ((0, tS.jS)(e), e.textContent = r.items[0], N(!r.items[0]), x.place(r.items, r.last)) : document.execCommand("insertText", !1, n[0]), !0
                            })(t, e) || null != (n = null == g ? void 0 : g(e)) && n
                        })
                    },
                    onFocus: e => {
                        k.hold();
                        let n = e.currentTarget;
                        (0, tS._f)(n, t, !1, () => {
                            n.textContent = M, t || n.setAttribute("data-empty", "true")
                        })
                    },
                    onBlur: e => {
                        k.release(), S.current = !1;
                        let l = (0, tS.Ru)(e.currentTarget).replace(/\u00a0/g, " ").trim(),
                            r = m ? m(l) : l,
                            i = r.length === l.length ? r : l;
                        i !== t && ("" === i || T(i) !== T(t.trim())) ? null == n || n(i) : "" !== i || (0, tS.rZ)(e.currentTarget) || N(!0);
                        let a = e.currentTarget;
                        if ((0, tS.Vg)(a, E, () => {
                                a.textContent = I.current, N(!I.current)
                            }), !i) {
                            let t = e.currentTarget;
                            queueMicrotask(() => {
                                document.activeElement === t || (0, tS.rZ)(t) || (t.textContent !== I.current && (t.textContent = I.current), N(!I.current))
                            })
                        }
                        if (!m) return;
                        let o = e.currentTarget;
                        queueMicrotask(() => {
                            if (document.activeElement === o || (0, tS.rZ)(o)) return;
                            let e = i ? m(i) : i;
                            o.textContent !== e && (o.textContent = e)
                        })
                    }
                })
            }
            var tP = n(49339),
                tD = n(50226);
            let tF = "0.66em";

            function tO(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                    i = arguments.length > 4 ? arguments[4] : void 0,
                    a = l.join("|"),
                    o = i ? [...i].sort().join("|") : "";
                return (0, r.useMemo)(() => (0, y.fD)(e, (0, y.VI)((0, y.c3)(e), t, n), a ? a.split("|") : [], new Set(o ? o.split("|") : [])), [e, t, n, a, o])
            }

            function tW(e) {
                let {
                    layout: t,
                    hidden: n,
                    struck: r,
                    skip: i,
                    render: a,
                    align: o = "left",
                    lineHeight: s = 1.3,
                    rowStyle: c,
                    flipId: d
                } = e, u = null != n ? n : new Set, f = (0, eK.pp)(t, u), p = [];
                return t.rows.forEach((e, t) => {
                    if (i && e.some(e => i.has(e.field) && !u.has(e.field))) return;
                    let n = [];
                    for (let t of e) {
                        if (u.has(t.field) || (null == i ? void 0 : i.has(t.field))) continue;
                        let e = a(t.field, t.field === f ? "primary" : "body", t);
                        null != e && !1 !== e && n.push({
                            box: t,
                            node: (null == r ? void 0 : r.has(t.field)) ? (0, l.jsx)("span", {
                                "data-mark": "gone",
                                inert: !0,
                                children: e
                            }) : e,
                            ...t.field === f && {
                                heading: !0
                            }
                        })
                    }
                    0 !== n.length && p.push((0, l.jsx)(tH, {
                        items: n,
                        align: o,
                        lineHeight: s,
                        style: null == c ? void 0 : c(n.map(e => e.box), 0 === p.length),
                        flip: d ? "".concat(d, ":").concat(t) : void 0,
                        node: d
                    }, t))
                }), (0, l.jsx)(l.Fragment, {
                    children: p
                })
            }

            function tH(e) {
                let {
                    items: t,
                    align: n,
                    lineHeight: r,
                    style: i,
                    flip: a,
                    node: o
                } = e, s = t.findIndex(e => "center" === e.box.anchor), c = s >= 0 ? t[s] : null, d = t.filter(e => "right" === e.box.anchor), u = t.filter((e, t) => "flow" === e.box.anchor && (s < 0 || t < s)), f = s < 0 ? [] : t.filter((e, t) => "flow" === e.box.anchor && t > s), p = d.length > 0 && (0, eK.ez)(d[0].box);
                return c ? (0, eK.ez)(c.box) ? (0, l.jsxs)("div", {
                    "data-flip": a,
                    style: {
                        display: "grid",
                        gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
                        alignItems: "baseline",
                        columnGap: "1em",
                        lineHeight: r,
                        ...i
                    },
                    children: [(0, l.jsx)(tq, {
                        items: u,
                        flip: o,
                        style: {
                            minWidth: 0
                        }
                    }), (0, l.jsx)("span", {
                        "data-flip": tB(o, c.box.field),
                        "data-entry-heading": c.heading || void 0,
                        style: {
                            textAlign: "center",
                            minWidth: 0
                        },
                        children: c.node
                    }), (0, l.jsxs)("span", {
                        style: {
                            display: "flex",
                            alignItems: "baseline",
                            columnGap: "1em",
                            rowGap: 0,
                            minWidth: 0
                        },
                        children: [f.length > 0 && (0, l.jsx)(tq, {
                            items: f,
                            flip: o,
                            style: {
                                minWidth: 0
                            }
                        }), d.length > 0 && (0, l.jsx)(t_, {
                            items: d,
                            flip: o,
                            cap: "100%"
                        })]
                    })]
                }) : (0, l.jsx)(tz, {
                    before: u,
                    center: c,
                    after: f,
                    rights: d,
                    lineHeight: r,
                    style: i,
                    flip: a,
                    node: o
                }) : (0, l.jsxs)("div", {
                    "data-flip": a,
                    style: {
                        display: "flex",
                        alignItems: "baseline",
                        columnGap: "1em",
                        rowGap: 0,
                        lineHeight: r,
                        flexWrap: d.length > 0 && !p ? "wrap" : "nowrap",
                        ...i
                    },
                    children: [u.length > 0 && (0, l.jsx)(tq, {
                        flip: o,
                        items: u,
                        style: {
                            flex: d.length > 0 && !p ? "0 0 auto" : "1 1 0%",
                            maxWidth: "100%",
                            justifyContent: "center" === n && 0 === d.length ? "center" : "flex-start"
                        }
                    }), d.length > 0 && (0, l.jsx)(t_, {
                        items: d,
                        flip: o
                    })]
                })
            }

            function tz(e) {
                let {
                    before: t,
                    center: n,
                    after: i,
                    rights: a,
                    lineHeight: o,
                    style: s,
                    flip: c,
                    node: d
                } = e, u = (0, r.useRef)(null), f = (0, r.useRef)(null), p = (0, r.useRef)(null), h = (0, r.useCallback)(() => {
                    let e = u.current,
                        t = p.current;
                    if (!e || !t) return;
                    t.style.marginLeft = "";
                    let n = e.clientWidth,
                        l = f.current ? f.current.offsetWidth : 0,
                        r = t.offsetWidth,
                        i = parseFloat(getComputedStyle(e).fontSize) || 0,
                        a = Math.floor(Math.max(0, (n - r) / 2 - (l > 0 ? l + i : 0)));
                    t.style.marginLeft = a > 0 ? "".concat(a, "px") : ""
                }, []), m = (0, r.useRef)(null), g = (0, r.useRef)(null);
                return (0, r.useLayoutEffect)(() => {
                    h();
                    let e = m.current,
                        t = f.current;
                    e && t !== g.current && (g.current && e.unobserve(g.current), t && e.observe(t), g.current = t)
                }), (0, r.useLayoutEffect)(() => {
                    let e = u.current,
                        t = p.current;
                    if (!e || !t || "undefined" == typeof ResizeObserver) return;
                    let n = new ResizeObserver(() => h());
                    n.observe(e), n.observe(t);
                    let l = f.current;
                    return l && n.observe(l), m.current = n, g.current = l, () => {
                        n.disconnect(), m.current = null, g.current = null
                    }
                }, [h]), (0, l.jsxs)("div", {
                    ref: u,
                    "data-flip": c,
                    style: {
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "baseline",
                        columnGap: "1em",
                        rowGap: 0,
                        lineHeight: o,
                        ...s
                    },
                    children: [t.length > 0 && (0, l.jsx)(tq, {
                        ref: f,
                        items: t,
                        flip: d,
                        style: {
                            flex: "0 0 auto",
                            maxWidth: "100%"
                        }
                    }), (0, l.jsx)("span", {
                        ref: p,
                        "data-flip": tB(d, n.box.field),
                        "data-entry-heading": n.heading || void 0,
                        style: {
                            flex: "0 1 auto",
                            minWidth: 0,
                            textAlign: "center"
                        },
                        children: n.node
                    }), (i.length > 0 || a.length > 0) && (0, l.jsxs)("span", {
                        style: {
                            display: "flex",
                            flex: "1 0 auto",
                            maxWidth: "100%",
                            minWidth: 0,
                            alignItems: "baseline",
                            columnGap: "1em",
                            rowGap: 0
                        },
                        children: [i.length > 0 && (0, l.jsx)(tq, {
                            items: i,
                            flip: d,
                            style: {
                                minWidth: 0
                            }
                        }), a.length > 0 && (0, l.jsx)(t_, {
                            items: a,
                            flip: d,
                            cap: "100%"
                        })]
                    })]
                })
            }

            function tB(e, t) {
                return e ? "".concat(e, "#").concat(t) : void 0
            }

            function tq(e) {
                let {
                    items: t,
                    style: n,
                    ref: r,
                    flip: i
                } = e;
                return (0, l.jsx)("span", {
                    ref: r,
                    style: {
                        display: "inline-flex",
                        flexWrap: "wrap",
                        alignItems: "baseline",
                        columnGap: function(e) {
                            let t = e.slice(1);
                            return t.length > 0 && t.every(e => e.box.sep) ? tF : "1em"
                        }(t),
                        rowGap: 0,
                        minWidth: 0,
                        marginTop: "var(--rs-flow-gap, 0px)",
                        ...n
                    },
                    children: t.map((e, t) => {
                        let n = e.box.sep && t > 0;
                        return (0, l.jsxs)("span", {
                            "data-flip": tB(i, e.box.field),
                            "data-entry-heading": e.heading || void 0,
                            style: n ? {
                                display: "inline-flex",
                                alignItems: "flex-start",
                                columnGap: tF,
                                minWidth: 0
                            } : {
                                minWidth: 0
                            },
                            children: [n && (0, l.jsx)("span", {
                                "aria-hidden": !0,
                                style: {
                                    opacity: .75
                                },
                                children: "–"
                            }), (0, l.jsx)("span", {
                                style: {
                                    minWidth: 0
                                },
                                children: e.node
                            })]
                        }, e.box.field)
                    })
                })
            }

            function t_(e) {
                let {
                    items: t,
                    flip: n,
                    cap: r = "50%"
                } = e;
                return (0, l.jsx)("span", {
                    "data-anchor": "right",
                    style: {
                        display: "inline-flex",
                        flexDirection: "row-reverse",
                        alignItems: "baseline",
                        columnGap: "1em",
                        rowGap: 0,
                        flex: "0 0 auto",
                        minWidth: 0,
                        maxWidth: r,
                        marginLeft: "auto",
                        textAlign: "right"
                    },
                    children: t.map(e => (0, l.jsx)("span", {
                        "data-flip": tB(n, e.box.field),
                        "data-entry-heading": e.heading || void 0,
                        style: {
                            minWidth: 0
                        },
                        children: e.node
                    }, e.box.field))
                })
            }

            function t$(e, t) {
                let {
                    measuring: n,
                    picture: l
                } = (0, G.VE)(), r = (0, tA.l_)(t, n || !!l), i = tX(e);
                for (let e of r) i.delete(e);
                return {
                    hidden: i,
                    struck: r
                }
            }
            let tV = (e, t) => e.has(t) ? {
                "data-mark": "gone",
                inert: !0
            } : {};

            function tX(e) {
                var t;
                let n = new Set;
                for (let [l, r] of Object.entries(null != (t = e.hiddenFields) ? t : {})) r && n.add(l);
                return n
            }
            var tU = n(90430);
            let tG = {
                    xlri: {
                        src: "/resume/logos/xlri.jpg",
                        widthPt: 75,
                        heightPt: 32,
                        roomBelowPt: 4
                    }
                },
                tY = new Set(["photo"]),
                tJ = new Map;

            function tK(e) {
                let {
                    id: t,
                    children: n
                } = e, {
                    setNodeRef: a,
                    isDragging: o,
                    attributes: s,
                    listeners: c,
                    transform: d,
                    node: u
                } = (0, i.PM)({
                    id: t
                }), f = (0, r.useRef)(null);
                return (0, r.useLayoutEffect)(() => {
                    let e = f.current,
                        n = u.current;
                    if (!e || !n) return;
                    if (!o || !d) {
                        tJ.delete(t), e.style.transform = "";
                        return
                    }
                    let l = n.getBoundingClientRect(),
                        r = n.offsetWidth ? l.width / n.offsetWidth : 1,
                        i = tJ.get(t);
                    i || (i = {
                        left: l.left,
                        top: l.top
                    }, tJ.set(t, i));
                    let a = (i.left + d.x - l.left) / r,
                        s = (i.top + d.y - l.top) / r;
                    e.style.transform = "translate(".concat(a, "px, ").concat(s, "px) scale(1.03)")
                }), (0, l.jsx)(l.Fragment, {
                    children: n({
                        ref: a,
                        lift: f,
                        lifted: o,
                        handle: { ...s,
                            ...null != c ? c : {}
                        }
                    })
                })
            }
            var tQ = n(20508),
                tZ = n(53842),
                t0 = n(58734),
                t1 = n(6613),
                t2 = n(39347),
                t4 = n(93341),
                t5 = n(41073),
                t3 = n(1084),
                t6 = n(39807),
                t9 = n(2092);
            let t8 = (e, t) => {
                var n;
                return (null == (n = e.text.bulletIndent) ? void 0 : n[t]) === !0
            };

            function t7(e) {
                let {
                    commit: t
                } = (0, G.VE)(), n = (0, s.useEditor)(t => null !== (0, eJ.Sb)((0, s.templateIdOf)(t), "text.bulletIndent.".concat(e)));
                return {
                    open: n,
                    on: (0, s.useEditor)(t => t8(t.theme, e)),
                    set: n => t(t => {
                        let {
                            theme: l
                        } = t;
                        l.text.bulletIndent[e] = n
                    }, "text:bulletIndent:".concat(e))
                }
            }

            function ne(e, t) {
                var n;
                let l = t7(e);
                return {
                    style: (null == (n = t.text.bulletIndent) ? void 0 : n[e]) ? {
                        "--rs-list-indent": "var(--rs-bullet-step)"
                    } : void 0,
                    onFirstBulletTab: t => {
                        let n = 1 === t;
                        return !!l.open && t8(s.useEditor.getState().theme, e) !== n && (l.set(n), !0)
                    }
                }
            }
            var nt = n(74576),
                nn = n(50591);

            function nl(e) {
                let {
                    sectionId: t
                } = e, {
                    measuring: n,
                    picture: i
                } = (0, G.VE)(), a = (0, tA._L)(t, n || !!i), o = (0, nn.oU)(), [s, c] = (0, r.useState)(null), d = (0, r.useRef)(null), u = (0, r.useCallback)(() => {
                    var e;
                    null == (e = d.current) || e.call(d), d.current = null, c(null)
                }, []);
                if ((0, r.useEffect)(() => u, [u]), (0, r.useEffect)(() => {
                        if (s) return window.addEventListener("scroll", u, !0), () => window.removeEventListener("scroll", u, !0)
                    }, [s, u]), 0 === a.length) return null;
                let f = (e, t) => {
                    var n, l, r, i;
                    if ((null == s ? void 0 : s.tag) === e.key && d.current) return;
                    u();
                    let a = null == (n = e.peek) ? void 0 : n.call(e);
                    if (!a) return;
                    d.current = a;
                    let o = t.getBoundingClientRect();
                    c({
                        tag: e.key,
                        preview: null != (r = null == (l = (0, nn.bd)()) ? void 0 : l.key) ? r : "",
                        label: "Before: ".concat(null != (i = e.before) ? i : "another layout"),
                        box: o,
                        scale: o.height / (t.offsetHeight || 1)
                    })
                };
                return (0, l.jsxs)("span", {
                    className: "re-tags no-print",
                    onClick: e => e.stopPropagation(),
                    children: [a.map(e => e.peek ? (0, l.jsx)("button", {
                        type: "button",
                        className: "re-tag",
                        "data-kind": e.kind,
                        "aria-label": "".concat(e.text).concat(e.before ? ", from ".concat(e.before) : "", ". Hold to see the page as it was."),
                        onPointerEnter: t => f(e, t.currentTarget),
                        onPointerLeave: u,
                        onFocus: t => f(e, t.currentTarget),
                        onBlur: u,
                        children: e.text
                    }, e.key) : (0, l.jsx)("span", {
                        className: "re-tag",
                        "data-kind": e.kind,
                        children: e.text
                    }, e.key)), s && (null == o ? void 0 : o.key) === s.preview && (0, es.createPortal)((0, l.jsx)("span", {
                        className: "re-tag is-held",
                        "aria-hidden": !0,
                        style: {
                            left: s.box.right,
                            top: s.box.top,
                            transform: "translateX(-100%) scale(".concat(s.scale, ")")
                        },
                        children: s.label
                    }), document.body)]
                })
            }
            var nr = n(46446),
                ni = n(90192);
            let na = {
                lead: "100% 50%",
                trail: "0 50%",
                over: "0 50%",
                under: "0 50%"
            };
            var no = n(21745),
                ns = n(13049),
                nc = n(51035);

            function nd(e) {
                let {
                    value: t,
                    placeholder: n,
                    color: r,
                    fontPx: i,
                    icon: a
                } = e, {
                    editable: o,
                    measuring: s
                } = (0, G.VE)(), c = t.trim(), d = c.indexOf(" – "), [u, f] = d < 0 ? [c, ""] : [c.slice(0, d + 2), c.slice(d + 3)];
                return (0, l.jsx)("span", { ...o && !s && {
                        [D.yb]: "",
                        tabIndex: 0,
                        role: "button",
                        "aria-haspopup": "dialog",
                        "aria-label": "".concat(n, ": ").concat(t.trim() || "not set"),
                        onKeyDown: e => {
                            "Tab" === e.key && (0, D.Dc)(e.currentTarget, e.shiftKey ? -1 : 1) && e.preventDefault()
                        }
                    },
                    style: {
                        display: "inline-flex",
                        color: r,
                        fontSize: i
                    },
                    children: (0, l.jsxs)("span", {
                        style: {
                            minWidth: 0
                        },
                        children: [(0, l.jsxs)("span", {
                            style: {
                                whiteSpace: "nowrap"
                            },
                            children: [a && (0, l.jsx)("span", {
                                style: {
                                    display: "inline-flex",
                                    verticalAlign: "-0.125em",
                                    marginRight: "0.3em"
                                },
                                children: a
                            }), c ? u : (0, l.jsx)("span", {
                                className: "re-ghost",
                                children: n
                            })]
                        }), f && (0, l.jsxs)(l.Fragment, {
                            children: [" ", (0, l.jsx)("span", {
                                style: {
                                    whiteSpace: "nowrap"
                                },
                                children: f
                            })]
                        })]
                    })
                })
            }
            var nu = n(221);

            function nf(e) {
                return document.querySelector('.resume-doc:not(.re-measure) [data-field-frame="'.concat(CSS.escape(e), '"] [').concat(D.yb, "]"))
            }
            let np = 0,
                nh = () => ++np;

            function nm(e) {
                let {
                    field: t,
                    start: n,
                    end: i,
                    current: a,
                    onCommit: o,
                    label: s = "Date",
                    icon: c,
                    range: u = !0,
                    precision: f
                } = e, [p, h] = (0, ec.Ht)((0, ec.di)("date-open"), () => {
                    var e;
                    return !(null == (e = nf(t)) ? void 0 : e.matches(":focus-visible"))
                }), [m, g] = (0, ec.Ht)((0, ec.di)("date-step"), "start"), [x, v] = (0, ec.Ht)((0, ec.di)("date-opening"), nh), y = (0, r.useRef)(null), b = (0, r.useRef)(null), j = (0, r.useMemo)(() => ({
                    get current() {
                        return nf(t)
                    }
                }), [t]), w = (0, r.useMemo)(() => [y, j], [j]);
                (0, ey.Wr)(b, () => h(!1), p, w);
                let k = (0, r.useRef)(p);
                k.current = p, (0, r.useEffect)(() => {
                    let e = e => {
                        let n = nf(t);
                        if (n && e.target instanceof Node && n.contains(e.target)) {
                            if (e instanceof KeyboardEvent) {
                                if ("Enter" !== e.key && " " !== e.key) return;
                                e.preventDefault()
                            }
                            k.current || (g("start"), v(nh())), h(!0)
                        }
                    };
                    return document.addEventListener("keydown", e, !0), document.addEventListener("click", e, !0), () => {
                        document.removeEventListener("keydown", e, !0), document.removeEventListener("click", e, !0)
                    }
                }, [t, h, g, v]), (0, r.useEffect)(() => {
                    let e = nf(t);
                    return null == e || e.setAttribute("aria-expanded", String(p)), () => null == e ? void 0 : e.removeAttribute("aria-expanded")
                }, [t, p]);
                let C = (0, ey.U_)(y, p, t, {
                        w: nu.Vq,
                        h: nu.Oq + (u ? nu.$e : 0),
                        under: 2
                    }, m),
                    E = "start" === m ? "start" : "end",
                    S = () => {
                        var e, n;
                        h(!1), null == (e = null != (n = nf(t)) ? n : y.current) || e.focus({
                            preventScroll: !0
                        })
                    };
                (0, eb.e)(p, S);
                let A = e => o(e, "date:".concat(t, ":").concat(x, ":").concat(E));
                return (0, l.jsxs)("span", {
                    className: "relative inline-flex",
                    children: [(0, l.jsx)("button", {
                        ref: y,
                        type: "button",
                        "aria-label": s,
                        "data-tip": s,
                        "aria-expanded": p,
                        "aria-haspopup": "dialog",
                        onClick: () => {
                            g("start"), v(nh()), h(e => !e)
                        },
                        className: (0, d.cn)("rs-epill-btn rs-tip", p && "is-on"),
                        children: null != c ? c : (0, l.jsx)(eq.A, {
                            className: "h-4 w-4"
                        })
                    }), p && C && (0, es.createPortal)((0, l.jsx)("div", {
                        ref: b,
                        className: "no-print",
                        style: {
                            position: "fixed",
                            left: C.left,
                            top: C.top,
                            transform: C.above ? "translateY(-100%)" : void 0,
                            zIndex: "var(--rs-layer-popover)"
                        },
                        children: (0, l.jsx)(nu.lr, {
                            surface: "pill",
                            precision: f,
                            what: u ? E : void 0,
                            halves: u ? {
                                asking: E,
                                onAsk: g
                            } : void 0,
                            value: "start" === E ? n : a ? "" : i,
                            min: "end" === E ? n : void 0,
                            max: u && "start" === E && !a ? i : void 0,
                            extra: u && "end" === E ? {
                                label: "Present",
                                onClick: () => {
                                    A({
                                        current: !0,
                                        end: ""
                                    }), S()
                                }
                            } : void 0,
                            onSkip: () => "start" === E && u ? g("end") : S(),
                            onChange: e => A("start" === E ? {
                                start: e
                            } : {
                                end: e,
                                current: !1
                            }),
                            onPick: e => {
                                if ("start" === E) return (A({
                                    start: e
                                }), u) ? void g("end") : void S();
                                A({
                                    end: e,
                                    current: !1
                                }), S()
                            },
                            onClose: S
                        }, E)
                    }), document.body)]
                })
            }
            let ng = "0 ".concat(3, "px");

            function nx(e, t, n) {
                let l = e * u.e_;
                return "".concat(t ? l : 0, "px ").concat(3, "px ").concat(n ? l : 0, "px")
            }
            let nv = e => "".concat(1, "px solid ").concat(e),
                ny = {
                    WebkitPrintColorAdjust: "exact",
                    printColorAdjust: "exact"
                };

            function nb(e, t, n) {
                return (0, l.jsxs)("div", {
                    style: {
                        position: "relative",
                        borderTop: nv(e),
                        borderLeft: nv(e),
                        borderRight: nv(e),
                        ...ny,
                        ...n
                    },
                    children: [t, (0, l.jsx)("span", {
                        "aria-hidden": !0,
                        style: {
                            position: "absolute",
                            left: -1,
                            right: -1,
                            bottom: -1,
                            borderTop: nv(e)
                        }
                    })]
                })
            }
            let nj = {
                    display: "inline-block",
                    maxWidth: "100%"
                },
                nw = (e, t) => t ? {} : {
                    borderLeft: nv(e)
                };

            function nk(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return "distribute" !== e.align ? {
                    textAlign: e.align
                } : {
                    textAlign: "justify",
                    textAlignLast: t ? "start" : "justify"
                }
            }
            let nC = (e, t) => ({
                background: e.strip,
                color: e.stripInk,
                fontWeight: 700,
                fontSize: t.px.body,
                lineHeight: t.lineHeight,
                textAlign: "center",
                padding: ng
            });

            function nE(e, t) {
                return (0, l.jsx)(ep.O$, {
                    icon: (0, l.jsx)(Z.A, {
                        className: "h-4 w-4"
                    }),
                    label: "Delete",
                    onClick: () => {
                        e(e => {
                            let {
                                data: n
                            } = e;
                            return (0, F.bf)(n, t)
                        }), (0, s.dropGoneSelection)()
                    }
                })
            }

            function nS(e, t, n, l) {
                e(e => {
                    let {
                        data: l
                    } = e, r = (0, eQ.TW)(l).get(t);
                    (null == r ? void 0 : r.kind) === "node" && n(r.node)
                }, l, {
                    held: void 0 !== l
                })
            }

            function nA(e, t, n, l) {
                let r = n => e(e => {
                    let {
                        data: l
                    } = e, r = l.sections.find(e => e.id === t);
                    r && (0, b.jT)(r) && n(r.entries)
                });
                return {
                    hide: t => () => l ? r(e => (0, v._p)(e, t, !1)) : nS(e, n.id, e => (0, v._5)(e, t, !1)),
                    show: t => l ? r(e => {
                        let l = e.find(e => e.id === n.id);
                        l && ((0, v.UX)(e, t) ? (0, v._5)(l, t, !0) : (0, v._p)(e, t, !0))
                    }) : nS(e, n.id, e => (0, v._5)(e, t, !0))
                }
            }

            function nN(e, t, n) {
                let l = (0, j.NM)(t).find(e => e.sharesDates),
                    r = !!l && (0, j.LU)(e, l).some(e => (0, v.SP)(e) && (0, v.C8)(e, "dates"));
                return t.fields.flatMap(t => "list" === t.kind || "date" === t.kind && r ? [] : [{
                    name: t.name,
                    label: t.ghost,
                    hidden: !(0, v.C8)(e, t.name),
                    show: () => n(t.name)
                }])
            }

            function nI(e, t) {
                let {
                    id: n,
                    scope: r,
                    hide: i,
                    extra: a,
                    after: o,
                    trail: s,
                    fill: c
                } = e;
                return (0, l.jsx)(tg, {
                    id: n,
                    scope: r,
                    className: c ? "is-fill" : void 0,
                    controls: (0, l.jsxs)(l.Fragment, {
                        children: [i && (0, l.jsx)(ep.O$, {
                            icon: (0, l.jsx)(K.A, {
                                className: "h-4 w-4"
                            }),
                            label: "Hide",
                            onClick: i
                        }), a, o && (i || a) && (0, l.jsx)(ep.u1, {}), o, s]
                    }),
                    children: t
                })
            }

            function nM(e, t, n) {
                var r;
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    a = String(null != (r = e[t.name]) ? r : ""),
                    o = "".concat(e.id, ":").concat(t.name);
                return "inline" === t.kind ? (0, l.jsx)(nc.y, {
                    value: a,
                    editId: o,
                    live: !0,
                    lines: t.lines,
                    onChange: l => nS(n, e.id, e => e[t.name] = (0, ns.$)(l, !0 === t.lines)),
                    placeholder: t.ghost,
                    emptyAs: i.startsBold ? "<strong><br></strong>" : void 0
                }) : (0, l.jsx)(tR, {
                    value: a,
                    editId: o,
                    onChange: l => nS(n, e.id, e => e[t.name] = l),
                    placeholder: t.ghost
                })
            }

            function nT(e, t, n, r, i) {
                var a, o;
                let s = "".concat(e.id, ":dates");
                return nI({
                    id: s,
                    scope: t.ghost,
                    hide: r,
                    extra: (0, l.jsx)(nm, {
                        field: s,
                        start: String(null != (a = e.startDate) ? a : ""),
                        end: String(null != (o = e.endDate) ? o : ""),
                        current: !0 === e.current,
                        range: "range" === t.shape,
                        precision: t.precision,
                        label: t.ghost,
                        onCommit: (t, l) => nS(n, e.id, e => (0, no.Zb)(e, t), l)
                    })
                }, (0, l.jsx)(nd, {
                    value: i.text,
                    placeholder: t.ghost,
                    color: i.color,
                    fontPx: i.fontPx
                }))
            }
            let nL = {
                    summary: tQ.A,
                    experience: eF.A,
                    education: eO.A,
                    skills: tZ.A,
                    projects: t0.A,
                    achievements: t1.A,
                    certifications: eX.A,
                    custom: t2.A
                },
                nR = {
                    flex: "0 1 auto",
                    minWidth: 0
                },
                nP = {
                    flex: 1,
                    minWidth: "1.5em"
                },
                nD = {
                    width: "0.86em",
                    height: "0.86em",
                    flex: "0 0 auto",
                    position: "relative",
                    top: "0.02em"
                },
                nF = {
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%"
                },
                nO = {
                    summary: ["M7.6 13.2a6 6 0 0 0 8.8 0"],
                    experience: ["M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M2.6 12.4h18.8"],
                    projects: ["m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20"],
                    achievements: ["M7.2 5.2h9.6", "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18"],
                    certifications: ["M12 5.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2"]
                },
                nW = "M12 1.2 23.4 7 12 12.8 .6 7z",
                nH = (0, l.jsxs)("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": !0,
                    style: nD,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, l.jsx)("path", {
                        d: "M4.6 10.4v6.8a7.4 3.6 0 0 0 14.8 0v-6.8z",
                        fill: "currentColor",
                        stroke: "currentColor",
                        strokeWidth: 1
                    }), (0, l.jsx)("path", {
                        d: nW,
                        fill: "none",
                        stroke: "#fff",
                        strokeWidth: 2.6
                    }), (0, l.jsx)("path", {
                        d: nW,
                        fill: "currentColor",
                        stroke: "currentColor",
                        strokeWidth: .8
                    }), (0, l.jsx)("path", {
                        d: "M22.4 7.4v7.4",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.8
                    }), (0, l.jsx)("circle", {
                        cx: "22.4",
                        cy: "15.4",
                        r: "1.3",
                        fill: "currentColor"
                    })]
                });

            function nz(e) {
                let {
                    type: t
                } = e, {
                    open: n,
                    on: r,
                    set: i
                } = t7(t);
                return n ? (0, l.jsx)(ep.O$, {
                    icon: (0, l.jsx)(t9.A, {
                        className: "h-4 w-4"
                    }),
                    label: r ? "Remove bullet indent" : "Indent bullets",
                    active: r,
                    onClick: () => i(!r)
                }) : null
            }
            var nB = n(7013),
                nq = n(84112);

            function n_(e) {
                let {
                    url: t,
                    rs: n,
                    children: r
                } = e;
                return (null == t ? void 0 : t.trim()) ? (0, l.jsxs)("a", {
                    href: (0, nq.jd)(t),
                    target: "_blank",
                    rel: "noreferrer",
                    style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.2em",
                        maxWidth: "100%",
                        color: "inherit",
                        textDecoration: "none"
                    },
                    children: [r, (0, l.jsx)(nB.A, {
                        "aria-hidden": !0,
                        style: {
                            width: "0.85em",
                            height: "0.85em",
                            flex: "0 0 auto",
                            color: n.color(n.text.linkColor)
                        }
                    })]
                }) : (0, l.jsx)(l.Fragment, {
                    children: r
                })
            }

            function n$(e) {
                let {
                    value: t,
                    editId: n,
                    onChange: r,
                    rs: i,
                    type: a,
                    placeholder: o
                } = e, s = ne(a, i);
                return (0, l.jsx)(nc.y, {
                    block: !0,
                    live: !0,
                    emptyAs: "<ul><li><br></li></ul>",
                    value: t,
                    editId: n,
                    onChange: r,
                    placeholder: o,
                    onFirstBulletTab: s.onFirstBulletTab,
                    style: {
                        marginTop: "0.2em",
                        fontSize: i.px.body,
                        color: i.colors.text,
                        lineHeight: i.lineHeight,
                        "--rs-bullet": '"'.concat(i.text.bulletChar, '"'),
                        "--rs-bullet-color": i.color(i.entry.orgColor),
                        ...s.style
                    }
                })
            }
            let nV = new Set(["description"]),
                nX = new Set(["description"]),
                nU = new Set(["description"]),
                nG = new Set(["description"]),
                nY = new Set(["description"]);
            var nJ = n(55033),
                nK = n(75159);
            let nQ = "Group name",
                nZ = (e, t) => "".concat(e, ":skill:").concat(t),
                n0 = e => "".concat(e, ":name");

            function n1(e) {
                let {
                    section: t,
                    group: n,
                    groups: i,
                    rs: a
                } = e, o = (0, y.VI)("skills", a.arrangements.skills).id, {
                    commit: s,
                    select: c,
                    measuring: d,
                    picture: u
                } = (0, G.VE)(), f = (0, tA.JS)(n.id, d || !!u), p = e => f.filter(t => t.after === e).map(e => (0, l.jsx)("li", {
                    "data-mark": "gone",
                    inert: !0,
                    children: (0, l.jsx)("span", {
                        style: { ...m.skills,
                            display: "inline"
                        },
                        children: e.name
                    })
                }, "gone:".concat(e.key))), [h] = (0, r.useState)(() => eJ.Jx.map(e => ({
                    id: (0, nJ.Ld)("sk"),
                    name: "",
                    ghost: e
                }))), m = function(e) {
                    let t = {
                        display: "block",
                        fontSize: e.px.body,
                        color: e.colors.text,
                        lineHeight: e.lineHeight
                    };
                    return {
                        skills: t,
                        name: { ...t,
                            fontWeight: 700,
                            marginBottom: "0.05em"
                        }
                    }
                }(a), g = (e, l) => s(l => {
                    let {
                        data: r
                    } = l, i = r.sections.find(e => e.id === t.id);
                    if ((null == i ? void 0 : i.type) !== "skills") return;
                    let a = i.entries.find(e => e.id === n.id);
                    a && e(a)
                }, void 0, l), x = tx("skills", n, g), b = i.filter(e => (0, v.C8)(e, "name")), j = "rows" === o && b.length > 1 ? (0, l.jsx)("div", {
                    "aria-hidden": !0,
                    style: {
                        height: 0,
                        overflow: "hidden",
                        visibility: "hidden",
                        pointerEvents: "none"
                    },
                    children: b.map(e => (0, l.jsx)("div", {
                        style: { ...m.name,
                            marginBottom: 0,
                            whiteSpace: "nowrap"
                        },
                        children: e.name || nQ
                    }, e.id))
                }) : null, w = e => (0, l.jsx)(ep._f, {
                    show: !(0, v.C8)(n, e),
                    children: (0, l.jsx)(ep.O$, {
                        icon: "name" === e ? (0, l.jsx)(eU.A, {
                            className: "h-4 w-4"
                        }) : (0, l.jsx)(nK.A, {
                            className: "h-4 w-4"
                        }),
                        label: "Show the ".concat((0, eK.bk)("skills", e).toLowerCase()),
                        onClick: () => {
                            g(t => (0, v._5)(t, e, !0)), c("".concat(n.id, ":").concat(e)), "name" === e && (0, D.FB)(n0(n.id))
                        }
                    })
                }), k = (e, t) => x("name", "base", w("skills"), (0, v.C8)(n, "name") ? (0, l.jsx)(tR, {
                    value: n.name,
                    editId: n0(n.id),
                    onChange: e => g(t => t.name = e),
                    onEnter: t,
                    placeholder: nQ,
                    style: e
                }) : null), C = e => x("skills", "base", w("name"), (0, v.C8)(n, "skills") ? e : null), E = e => C((0, l.jsx)(tR, {
                    value: n.skills.map(e => e.name).join(", "),
                    editId: "".concat(n.id, ":skills"),
                    onChange: e => g(t => t.skills = (0, F.br)(t.skills, (0, F.es)(e))),
                    onPasteText: tM.QV,
                    placeholder: eJ.Jx.join(", "),
                    style: e
                })), S = "".concat(t.id, ":g:").concat(n.id), A = "".concat(n.id, "#name"), N = "".concat(n.id, "#list:").concat(o);
                if ("rows" === o && (0, v.C8)(n, "name")) return (0, l.jsx)(eM, {
                    id: S,
                    sortableId: n.id,
                    plain: !0,
                    selects: t.id,
                    children: (0, l.jsxs)("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "fit-content(".concat("40%", ") minmax(0, 1fr)"),
                            columnGap: "1em",
                            rowGap: "0.3em"
                        },
                        children: [(0, l.jsxs)("div", {
                            "data-flip": A,
                            style: {
                                minWidth: 0
                            },
                            children: [k({ ...m.name,
                                marginBottom: 0,
                                overflowWrap: "anywhere"
                            }), j]
                        }), (0, l.jsx)("div", {
                            "data-flip": N,
                            style: {
                                minWidth: 0
                            },
                            children: E({ ...m.skills,
                                overflowWrap: "anywhere"
                            })
                        })]
                    })
                });
                if ("bullets" === o) {
                    let e = n.skills.length ? n.skills : h,
                        i = e[0];
                    return (0, l.jsxs)(eM, {
                        id: S,
                        sortableId: n.id,
                        plain: !0,
                        selects: t.id,
                        children: [(0, l.jsx)("div", {
                            "data-flip": A,
                            children: k(m.name, () => ((0, D.FB)(nZ(n.id, i.id), !1), !0))
                        }), (0, l.jsx)("div", {
                            "data-flip": N,
                            children: C((0, l.jsxs)("ul", {
                                className: "re-rich-block",
                                style: {
                                    margin: 0,
                                    ...m.skills,
                                    "--rs-bullet": '"'.concat(a.text.bulletChar, '"'),
                                    "--rs-bullet-color": a.color(a.entry.orgColor)
                                },
                                children: [p(null), e.map(e => {
                                    var t;
                                    let i;
                                    return (0, l.jsxs)(r.Fragment, {
                                        children: [(0, l.jsx)("li", {
                                            onBlur: () => g(t => {
                                                let n = t.skills.find(t => t.id === e.id);
                                                n && !n.name.trim() && (t.skills = t.skills.filter(t => t.id !== e.id))
                                            }, {
                                                tidy: !0
                                            }),
                                            children: (0, l.jsx)(tR, {
                                                value: e.name,
                                                editId: nZ(n.id, e.id),
                                                onChange: t => g(n => {
                                                    let l = n.skills.find(t => t.id === e.id);
                                                    l ? l.name = t : t.trim() && n.skills.push({
                                                        id: e.id,
                                                        name: t
                                                    })
                                                }),
                                                onEnter: () => {
                                                    let t = (0, nJ.Ld)("sk");
                                                    return g(n => {
                                                        let l = n.skills.findIndex(t => t.id === e.id);
                                                        n.skills.splice(l < 0 ? 0 : l + 1, 0, {
                                                            id: t,
                                                            name: ""
                                                        })
                                                    }), (0, D.FB)(nZ(n.id, t), !1), !0
                                                },
                                                onBackspaceEmpty: void 0 === e.ghost ? () => {
                                                    let t, l;
                                                    g(n => {
                                                        var r, i;
                                                        let a = n.skills.findIndex(t => t.id === e.id);
                                                        a < 0 || (t = null == (r = n.skills[a - 1]) ? void 0 : r.id, l = null == (i = n.skills[a + 1]) ? void 0 : i.id, n.skills.splice(a, 1))
                                                    }), t ? (0, D.FB)(nZ(n.id, t)) : (0, v.C8)(n, "name") ? (0, D.FB)(n0(n.id)) : (0, D.FB)(nZ(n.id, null != l ? l : h[0].id), !1)
                                                } : void 0,
                                                pasteLines: (i = e.id, {
                                                    read: tM.yd,
                                                    place: (e, t) => {
                                                        let l = e.map((e, t) => ({
                                                            id: 0 === t ? i : (0, nJ.Ld)("sk"),
                                                            name: e
                                                        }));
                                                        g(t => {
                                                            let n = t.skills.findIndex(e => e.id === i);
                                                            n < 0 ? t.skills.splice(0, 0, ...l) : (t.skills[n].name = e[0], t.skills.splice(n + 1, 0, ...l.slice(1)))
                                                        }), (0, D.FB)(nZ(n.id, l[t].id))
                                                    }
                                                }),
                                                placeholder: null != (t = e.ghost) ? t : eJ.MI,
                                                style: { ...m.skills,
                                                    display: "inline"
                                                }
                                            })
                                        }), p(e.id)]
                                    }, e.id)
                                })]
                            }))
                        })]
                    })
                }
                return (0, l.jsxs)(eM, {
                    id: S,
                    sortableId: n.id,
                    plain: !0,
                    selects: t.id,
                    children: [(0, l.jsx)("div", {
                        "data-flip": A,
                        children: k(m.name)
                    }), (0, l.jsx)("div", {
                        "data-flip": N,
                        children: E(m.skills)
                    })]
                })
            }
            let n2 = new Set(["description"]);
            var n4 = n(98507),
                n5 = n(12757),
                n3 = n(55957);
            let n6 = (0, r.memo)(function(e) {
                    var t, n;
                    let {
                        basics: i,
                        format: a,
                        rs: o
                    } = e, c = (0, b.Lj)(a).header, {
                        commit: f,
                        editable: p,
                        measuring: h,
                        picture: m,
                        select: g
                    } = (0, G.VE)(), [x, j] = (0, r.useState)(null), w = (0, s.useEditor)(e => m ? null : e.selectedId), k = (0, s.useEditor)(e => !m && "page" === e.selectedOn);
                    (0, r.useEffect)(() => {
                        x && (!k || w !== "header:".concat(x.id)) && j(null)
                    }, [x, k, w]);
                    let C = (0, eJ.wC)((0, s.useEditor)(s.templateIdOf), "header"),
                        E = (0, eh.bh)(a, i.details.length),
                        S = (0, v.C8)(i, "photo"),
                        A = (0, v.C8)(i, "name"),
                        N = (0, v.C8)(i, "role"),
                        I = !0 === c.details.plain,
                        M = e => {
                            var t, n;
                            return (null == (t = e.label) ? void 0 : t.trim()) || (null == (n = c.details.labels) ? void 0 : n[i.details.indexOf(e)]) || "Detail"
                        },
                        T = o.header,
                        L = (0, tk.l)(i.details),
                        {
                            hidden: R,
                            struck: P
                        } = t$(i, "header"),
                        O = "center" === T.align,
                        W = tO("basics", o.arrangements.header, O, L.map(e => e.id), R),
                        H = (0, y.ZE)(W, O),
                        z = (e, t) => f(t => {
                            let {
                                data: n
                            } = t;
                            return e(n.basics)
                        }, t),
                        B = {
                            width: "0.95em",
                            height: "0.95em",
                            flex: "0 0 auto",
                            color: o.colors.text
                        },
                        q = (0, tU.F)(.95),
                        _ = {
                            display: "inline-flex",
                            alignItems: "baseline",
                            gap: "0.32em",
                            color: o.colors.text,
                            fontSize: o.px.body,
                            fontWeight: 400
                        },
                        $ = {
                            fontSize: o.px.title,
                            color: o.color(T.titleColor),
                            textTransform: T.titleUpper ? "uppercase" : "none"
                        },
                        V = (e, t, n) => z(n => {
                            let l = n.details.find(t => t.id === e);
                            l && t(l)
                        }, n),
                        X = e => {
                            let t = null;
                            z(n => {
                                t = (0, F.B_)(n, a, e)
                            }), t && (g("header:".concat(t)), (0, D.FB)("".concat(t, ":value")))
                        },
                        U = e => {
                            let t = L.findIndex(t => t.id === e),
                                n = t > 0 ? L[t - 1] : L[t + 1];
                            z(t => (0, F.cR)(t, e)), n ? (g("header:".concat(n.id)), (0, D.FB)("".concat(n.id, ":value"))) : g("header")
                        },
                        Y = e => {
                            V(e, e => {
                                e.hidden = !0
                            }), g("header")
                        },
                        J = e => {
                            z(t => (0, v._5)(t, e, !0)), g("header:".concat(e)), (0, D.FB)("header:".concat(e))
                        },
                        es = function(e) {
                            var t, n, r, i, a;
                            let o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (I) return ec(e, o);
                            let s = (0, tk.Fk)(e),
                                u = (0, tP.M1)(e) || "Detail",
                                f = (0, l.jsx)(tR, {
                                    value: e.value,
                                    editId: "".concat(e.id, ":value"),
                                    onChange: t => V(e.id, e => e.value = t),
                                    typing: (0, tL.JF)(e),
                                    onBackspaceEmpty: e.label || e.url || e.icon ? void 0 : () => U(e.id),
                                    placeholder: null != (r = null == (t = (0, tL._m)(e.label)) ? void 0 : t.name) ? r : e.label && (null == (n = c.details.labels) ? void 0 : n.includes(e.label)) ? e.label : "Detail"
                                }),
                                m = (0, tL.LQ)(e) ? (0, l.jsx)("span", {
                                    style: {
                                        display: "contents"
                                    },
                                    onClick: p ? () => j(t => {
                                        var n;
                                        return {
                                            id: e.id,
                                            n: (null != (n = null == t ? void 0 : t.n) ? n : 0) + 1
                                        }
                                    }) : void 0,
                                    children: (0, l.jsx)(tL.Jg, {
                                        detail: e,
                                        style: B,
                                        alignRef: q
                                    })
                                }) : null,
                                g = (0, l.jsx)("span", {
                                    style: o ? { ..._,
                                        ...$
                                    } : _,
                                    children: s ? (0, l.jsxs)("a", {
                                        href: s,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        style: {
                                            display: "inline-flex",
                                            alignItems: "baseline",
                                            gap: "0.32em",
                                            color: "inherit",
                                            textDecoration: "none"
                                        },
                                        children: [m, f]
                                    }) : (0, l.jsxs)(l.Fragment, {
                                        children: [m, f]
                                    })
                                });
                            if (!p) return g;
                            let v = (0, l.jsx)(tg, {
                                id: "header:".concat(e.id),
                                scope: u,
                                rename: {
                                    value: null != (i = e.label) ? i : "",
                                    placeholder: (0, tP.M1)({
                                        value: e.value,
                                        url: e.url
                                    }) || "Detail",
                                    label: "Rename this detail",
                                    onRename: t => V(e.id, e => {
                                        t.trim() ? e.label = t : delete e.label
                                    }, "panel:".concat(e.id, ":label"))
                                },
                                controls: (0, l.jsxs)(l.Fragment, {
                                    children: [(0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(K.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Hide",
                                        onClick: () => Y(e.id)
                                    }), (0, l.jsx)(tD.XL, {
                                        field: "header:".concat(e.id),
                                        openKey: (null == x ? void 0 : x.id) === e.id ? x.n : 0,
                                        value: e.icon,
                                        fallback: (0, tL.LQ)((0, tL.wz)(e)) ? (0, l.jsx)(tL.Jg, {
                                            detail: (0, tL.wz)(e),
                                            style: {
                                                width: 16,
                                                height: 16
                                            }
                                        }) : void 0,
                                        onPick: t => V(e.id, e => {
                                            t ? e.icon = t : delete e.icon
                                        })
                                    }), (0, l.jsx)(tm, {
                                        url: null != (a = e.url) ? a : "",
                                        onCommit: t => V(e.id, e => {
                                            t ? e.url = t : delete e.url
                                        }, "panel:".concat(e.id, ":url"))
                                    }), (0, l.jsx)(ep.u1, {}), E && (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(Q.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Add a new detail",
                                        onClick: () => X(e.id)
                                    }), (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(Z.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Delete",
                                        onClick: () => U(e.id)
                                    })]
                                }),
                                children: g
                            });
                            return h ? v : (0, l.jsx)(tK, {
                                id: e.id,
                                children: t => (0, l.jsx)("span", {
                                    ref: t.ref,
                                    "data-drag-id": e.id,
                                    "data-flip": "header#".concat(e.id),
                                    "data-lifted": t.lifted || void 0,
                                    className: "re-link-drag",
                                    children: (0, l.jsxs)("span", {
                                        ref: t.lift,
                                        className: (0, d.cn)("re-link-lift", t.lifted && "is-lifted"),
                                        children: [v, (0, l.jsx)("span", {
                                            className: "re-link-bar no-print",
                                            "aria-label": "Drag to reorder ".concat(u),
                                            ...t.handle
                                        })]
                                    })
                                })
                            })
                        },
                        ec = (e, t) => {
                            let n = M(e),
                                r = (0, l.jsx)("span", {
                                    style: t ? { ..._,
                                        ...$
                                    } : _,
                                    children: (0, l.jsx)(tR, {
                                        value: e.value,
                                        editId: "".concat(e.id, ":value"),
                                        onChange: t => V(e.id, e => e.value = t),
                                        placeholder: n,
                                        typing: (0, tL.JF)(e)
                                    })
                                });
                            return p ? (0, l.jsx)(tg, {
                                id: "header:".concat(e.id),
                                scope: n,
                                controls: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(K.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Hide",
                                    onClick: () => Y(e.id)
                                }),
                                children: r
                            }) : r
                        },
                        ed = (e, t, n) => {
                            switch (e) {
                                case "name":
                                    return (0, l.jsx)("span", {
                                        "data-flip": "header#name:words",
                                        style: {
                                            display: "block"
                                        },
                                        children: (0, l.jsx)(tR, {
                                            value: i.name,
                                            editId: "header:name",
                                            onChange: e => z(t => t.name = e),
                                            placeholder: "Your Name",
                                            style: {
                                                display: "block",
                                                fontSize: o.px.name,
                                                fontWeight: T.nameWeight,
                                                textTransform: T.nameUpper ? "uppercase" : "none",
                                                letterSpacing: "-0.004em",
                                                lineHeight: 1.05,
                                                color: o.color(T.nameColor)
                                            }
                                        })
                                    });
                                case "role":
                                    return (0, l.jsx)("span", {
                                        "data-flip": "header#role:words",
                                        style: {
                                            display: "block"
                                        },
                                        children: (0, l.jsx)(tR, {
                                            value: i.role,
                                            editId: "header:role",
                                            onChange: e => z(t => t.role = e),
                                            placeholder: c.role.ghost,
                                            style: {
                                                display: "block",
                                                ...$
                                            }
                                        })
                                    });
                                default:
                                    {
                                        let t = L.find(t => t.id === e);
                                        return t ? es(t, (null == n ? void 0 : n.as) === "role") : null
                                    }
                            }
                        },
                        eu = "none" === T.logo ? null : tG[T.logo],
                        ef = null == (t = W.rows[0]) ? void 0 : t[0],
                        em = (null == ef ? void 0 : ef.anchor) === "center",
                        eg = (null == ef ? void 0 : ef.anchor) === "right" ? "right" : "left",
                        ex = y._i,
                        ev = i.photo,
                        ey = !!ev && (1 !== ev.zoom || 50 !== ev.x || 50 !== ev.y),
                        eb = (e, t) => z(t => {
                            t.photo && e(t.photo)
                        }, t),
                        ej = tx("basics", i, z),
                        ew = (0, r.useRef)(null),
                        ek = "header:photo" === w,
                        eC = (0, r.useRef)(null),
                        eE = e => Math.min(100, Math.max(0, Math.round(e))),
                        eS = ek ? {
                            style: {
                                touchAction: "none"
                            },
                            onPointerDown: e => {
                                ev && (eC.current = {
                                    x: e.clientX,
                                    y: e.clientY,
                                    px: ev.x,
                                    py: ev.y
                                }, e.currentTarget.setPointerCapture(e.pointerId))
                            },
                            onPointerMove: e => {
                                let t = eC.current;
                                if (!t) return;
                                let n = e.currentTarget.getBoundingClientRect();
                                eb(l => {
                                    l.x = eE(t.px - (e.clientX - t.x) / n.width * 100), l.y = eE(t.py - (e.clientY - t.y) / n.height * 100)
                                }, "panel:basics:photo-pan")
                            },
                            onPointerUp: e => {
                                eC.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId)
                            }
                        } : {},
                        eA = !R.has("photo") && ev ? (0, l.jsx)("div", { ...eS,
                            className: (0, d.cn)("re-photo", ek && "is-pannable"),
                            style: {
                                width: ex,
                                height: ex,
                                flex: "0 0 auto",
                                overflow: "hidden",
                                borderRadius: (0, tC.T5)(ev.shape),
                                ...null != (n = eS.style) ? n : {}
                            },
                            children: (0, l.jsx)("img", {
                                src: ev.url,
                                alt: (0, v.HD)(i),
                                draggable: !1,
                                style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    objectPosition: "".concat(ev.x, "% ").concat(ev.y, "%"),
                                    transform: ev.zoom > 1 ? "scale(".concat(ev.zoom, ")") : void 0,
                                    transformOrigin: "".concat(ev.x, "% ").concat(ev.y, "%"),
                                    display: "block"
                                }
                            })
                        }) : null,
                        eN = eA ? ej("photo", null, (0, l.jsxs)(l.Fragment, {
                            children: [(0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(ee.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Zoom out",
                                disabled: !ev || ev.zoom <= 1,
                                onClick: () => eb(e => e.zoom = Math.max(1, Math.round((e.zoom - .1) * 10) / 10))
                            }), (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(et.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Zoom in",
                                disabled: !ev || ev.zoom >= 3,
                                onClick: () => eb(e => e.zoom = Math.min(3, Math.round((e.zoom + .1) * 10) / 10))
                            }), (0, l.jsx)(ep._f, {
                                show: ey,
                                children: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(en.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Recentre the photo",
                                    onClick: () => eb(e => {
                                        e.zoom = 1, e.x = 50, e.y = 50
                                    })
                                })
                            }), tC.WV.map(e => (0, l.jsx)(ep.O$, {
                                label: e.label,
                                active: (null == ev ? void 0 : ev.shape) === e.value,
                                onClick: () => eb(t => t.shape = e.value),
                                icon: (0, l.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: "block border-[1.5px] border-current",
                                    style: {
                                        width: 12 * e.optical,
                                        height: 12 * e.optical,
                                        borderRadius: e.radius
                                    }
                                })
                            }, e.value))]
                        }), eA, {
                            after: (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(Z.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Delete",
                                onClick: () => {
                                    z(e => {
                                        delete e.photo, (0, v._5)(e, "photo", !0)
                                    }), g("header")
                                }
                            })
                        }) : null,
                        eM = (0, l.jsx)("div", {
                            style: {
                                minWidth: 0,
                                flex: eu ? "0 0 auto" : "1 1 auto",
                                width: em ? "100%" : void 0
                            },
                            children: (0, l.jsx)(tW, {
                                layout: W,
                                hidden: R,
                                struck: P,
                                skip: tY,
                                render: (e, t, n) => {
                                    if (eK.iU.test(e)) return ed(e, t, n);
                                    let r = ej(e, "name" === e ? "name" : null, null, ed(e, t, n), "role" === e ? {
                                        label: c.role.label
                                    } : void 0);
                                    return "name" === e && eu ? (0, l.jsx)("div", {
                                        style: {
                                            position: "absolute",
                                            left: 0,
                                            right: 0,
                                            top: (eu.heightPt * u.e_ - 1.05 * o.px.name) / 2,
                                            display: "flex",
                                            justifyContent: "center",
                                            pointerEvents: "none"
                                        },
                                        children: (0, l.jsx)("div", {
                                            style: {
                                                maxWidth: "50%",
                                                pointerEvents: "auto"
                                            },
                                            children: r
                                        })
                                    }) : r
                                },
                                flipId: "header",
                                align: H ? "center" : "left",
                                lineHeight: 1.25,
                                rowStyle: (e, t) => {
                                    let n = e.map(e => e.field);
                                    if (n.includes("name")) return;
                                    if (n.includes("role")) return t ? void 0 : {
                                        marginTop: "0.15em"
                                    };
                                    let l = T.gapBelow ? "".concat(Math.min(T.gapBelow, 10), "px") : "0.4em";
                                    return !t && e.some(e => "right" === e.anchor) ? {
                                        marginTop: "0.15em",
                                        rowGap: "0.2em",
                                        alignItems: "flex-start",
                                        "--rs-flow-gap": l
                                    } : {
                                        marginTop: t ? void 0 : l,
                                        rowGap: "0.2em"
                                    }
                                }
                            })
                        });
                    return (0, l.jsxs)(eI, {
                        id: "header",
                        renderToolbar: () => (0, l.jsxs)(ep.ab, {
                            scope: "Personal Details",
                            children: [C && (0, l.jsxs)(l.Fragment, {
                                children: [(0, l.jsx)(ep.HO, {
                                    icon: (0, l.jsx)(el.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Arrange",
                                    children: (0, l.jsx)(eL.I, {
                                        sectionId: "basics"
                                    })
                                }), (0, l.jsx)(ep.u1, {})]
                            }), (0, l.jsx)(ep._f, {
                                show: !!c.photo && (!ev || !S),
                                children: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(er.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: ev ? "Show the photo" : "Add a photo",
                                    onClick: () => {
                                        var e;
                                        if (ev) return void z(e => (0, v._5)(e, "photo", !0), "panel:basics:photo-eye");
                                        null == (e = ew.current) || e.click()
                                    }
                                })
                            }), (0, l.jsx)(ep._f, {
                                show: !A,
                                children: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(ei.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Show the name",
                                    onClick: () => J("name")
                                })
                            }), (0, l.jsx)(ep._f, {
                                show: !N,
                                children: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(ea.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Show the ".concat(c.role.label.toLowerCase()),
                                    onClick: () => J("role")
                                })
                            }), I && i.details.map(e => (0, l.jsx)(ep._f, {
                                show: !!e.hidden,
                                children: (0, l.jsx)(ep.O$, {
                                    icon: (0, l.jsx)(ea.A, {
                                        className: "h-4 w-4"
                                    }),
                                    label: "Show the ".concat(M(e).toLowerCase()),
                                    onClick: () => {
                                        V(e.id, e => {
                                            delete e.hidden
                                        }), g("header:".concat(e.id)), (0, D.FB)("".concat(e.id, ":value"))
                                    }
                                })
                            }, e.id)), E && (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(Q.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Add a new detail",
                                onClick: () => X()
                            }), C || c.photo || E ? (0, l.jsx)(ep.u1, {}) : (0, l.jsx)(ep._f, {
                                show: !A || !N || I && i.details.some(e => e.hidden),
                                children: (0, l.jsx)(ep.u1, {})
                            }), (0, l.jsx)(ep.O$, {
                                icon: (0, l.jsx)(eo.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Settings",
                                onClick: () => (0, eZ.IR)("header")
                            }), (0, l.jsx)(e2, {
                                id: "header"
                            })]
                        }),
                        children: [p && !h && (0, l.jsx)("input", {
                            ref: ew,
                            type: "file",
                            accept: "image/*",
                            className: "hidden",
                            onChange: e => {
                                var t, n, l;
                                (l = null != (n = null == (t = e.target.files) ? void 0 : t[0]) ? n : null) && (0, tC.Ni)(l).then(e => z(t => {
                                    t.photo = {
                                        shape: "circle",
                                        zoom: 1,
                                        x: 50,
                                        y: 50,
                                        ...t.photo,
                                        url: e
                                    }, (0, v._5)(t, "photo", !0)
                                }, "page:basics:photo")).catch(e => (0, tE.KK)((0, tC.TY)(e))), e.target.value = ""
                            }
                        }), (0, l.jsxs)("div", {
                            style: {
                                display: "flex",
                                ...eu && {
                                    position: "relative",
                                    minHeight: (eu.heightPt + eu.roomBelowPt) * u.e_,
                                    justifyContent: "center"
                                },
                                flexDirection: em ? "column" : "right" === eg ? "row-reverse" : "row",
                                alignItems: em ? H ? "center" : "flex-start" : "center",
                                gap: eN ? "0.9em" : 0
                            },
                            children: [(0, l.jsx)("div", {
                                "data-flip": "header#photo",
                                style: {
                                    display: "flex",
                                    flex: "0 0 auto"
                                },
                                children: eN
                            }), eu && (0, l.jsx)("img", {
                                src: eu.src,
                                alt: "",
                                loading: "eager",
                                draggable: !1,
                                width: eu.widthPt * u.e_,
                                height: eu.heightPt * u.e_,
                                style: {
                                    position: "absolute",
                                    left: 0,
                                    top: 0,
                                    display: "block"
                                }
                            }), eM]
                        }), T.rule && (0, l.jsx)("div", {
                            style: {
                                borderBottom: "1.5px solid ".concat(o.color(T.ruleColor)),
                                marginTop: "0.5em",
                                opacity: .6
                            }
                        })]
                    })
                }),
                n9 = (0, r.memo)(function(e) {
                    var t;
                    let n, i, {
                            section: a,
                            rs: o
                        } = e,
                        {
                            commit: d,
                            select: u,
                            measuring: f,
                            picture: p
                        } = (0, G.VE)(),
                        h = (0, tA.l_)(a.id, f || !!p),
                        m = (0, s.useEditor)(s.templateIdOf),
                        g = tf("sectionHeading"),
                        y = null !== tu(m, "sectionHeading"),
                        w = o.section,
                        k = o.sectionHeadingStyle,
                        M = (0, r.useRef)(null),
                        T = (0, r.useRef)(null);
                    (0, r.useLayoutEffect)(() => {
                        var e, t, n, l;
                        let r = M.current;
                        if (!r) return;
                        let i = [r, ...r.querySelectorAll("[data-heading-chrome]")].filter(e => e.dataset.headingChrome),
                            a = {
                                style: k,
                                slots: new Set(i.map(e => {
                                    var t;
                                    return null != (t = e.dataset.headingChrome) ? t : ""
                                }))
                            },
                            o = T.current;
                        if (T.current = a, !(!o || o.style === k || null != (n = null == (e = (t = window).matchMedia) ? void 0 : e.call(t, "(prefers-reduced-motion: reduce)").matches) && n))
                            for (let e of i) {
                                let t = null != (l = e.dataset.headingChrome) ? l : "";
                                if (o.slots.has(t)) continue;
                                let n = "band" === t ? [{
                                    backgroundColor: "transparent"
                                }, {
                                    backgroundColor: getComputedStyle(e).backgroundColor
                                }] : [{
                                    opacity: 0,
                                    transform: "scaleX(0)",
                                    transformOrigin: na[t]
                                }, {
                                    opacity: 1,
                                    transform: "none",
                                    transformOrigin: na[t]
                                }];
                                e.animate(n, {
                                    duration: Y.ft,
                                    easing: Y.Ux
                                })
                            }
                    });
                    let L = o.color(w.color),
                        R = "summary" !== a.type && (0, eh._F)(a.type, "entries" in a ? a.entries.length : 0),
                        P = (0, F.i_)(a),
                        O = (0, eJ.wC)(m, a.type),
                        W = (0, eh.t)((0, s.useEditor)(s.formatIdOf), a.type, !0),
                        H = (0, s.useEditor)(e => (0, x.n0)(e.theme)) && !(0, b.jT)(a),
                        z = (0, x.uV)(a),
                        B = (0, b.jT)(a) ? (0, b.rj)(o.arrangements, a.type) : null,
                        q = function(e, t) {
                            if ("none" === t.sectionHeadingIcons) return null;
                            let n = nL[e];
                            if ("filled" !== t.sectionHeadingIcons) return (0, l.jsx)(n, {
                                style: nD,
                                fill: "none",
                                strokeWidth: 2
                            });
                            if ("education" === e) return nH;
                            let r = nO[e],
                                i = (0, l.jsx)(n, {
                                    style: r ? nF : nD,
                                    fill: "currentColor",
                                    strokeWidth: 1.6
                                });
                            return r ? (0, l.jsxs)("span", {
                                style: { ...nD,
                                    display: "inline-block"
                                },
                                children: [i, (0, l.jsx)("svg", {
                                    viewBox: "0 0 24 24",
                                    "aria-hidden": !0,
                                    style: nF,
                                    fill: "none",
                                    stroke: "#fff",
                                    strokeWidth: 1.5,
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: r.map(e => (0, l.jsx)("path", {
                                        d: e
                                    }, e))
                                })]
                            }) : i
                        }((0, b.hE)(a.type), o),
                        _ = (0, l.jsx)(tR, {
                            className: "rs-section-title",
                            value: a.title,
                            editId: "".concat(a.id, ":title"),
                            onChange: e => d(t => {
                                let {
                                    data: n
                                } = t, l = n.sections.find(e => e.id === a.id);
                                l && (l.title = e)
                            }),
                            placeholder: nr.LF,
                            display: null != (t = (0, c.zX)(o.sectionCase)) ? t : void 0,
                            style: {
                                fontSize: o.px.section,
                                fontWeight: w.weight,
                                color: L,
                                textTransform: o.sectionUpper ? "uppercase" : "none",
                                letterSpacing: "".concat(w.letterSpacingEm, "em"),
                                lineHeight: 1.15
                            }
                        }),
                        $ = (e, t) => (0, l.jsx)("div", {
                            "data-heading-chrome": e,
                            style: {
                                borderBottom: "".concat(o.sectionRulePx, "px solid ").concat(L),
                                ...t
                            }
                        }),
                        V = (0, l.jsxs)("span", {
                            "data-empty-section": (0, nr.A_)(a) || void 0,
                            onFocus: () => {
                                s.useEditor.getState().selectedId !== a.id && u(a.id)
                            },
                            style: q ? {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.4em",
                                fontSize: o.px.section
                            } : {
                                display: "inline-block"
                            },
                            children: [(0, r.isValidElement)(q) ? (0, r.cloneElement)(q, {
                                "data-flip": "".concat(a.id, "#icon")
                            }) : q, (0, l.jsx)("span", {
                                "data-flip": "".concat(a.id, "#title"),
                                style: {
                                    display: q ? "inline-flex" : "inline-block"
                                },
                                children: _
                            })]
                        }),
                        X = !1;
                    switch (k) {
                        case "centered-rule":
                            n = {
                                display: "flex",
                                alignItems: "center",
                                gap: "0.6em",
                                justifyContent: "center"
                            }, i = (0, l.jsxs)(l.Fragment, {
                                children: [$("lead", nP), (0, l.jsx)("span", {
                                    style: { ...nR,
                                        textAlign: "center"
                                    },
                                    children: V
                                }), $("trail", nP)]
                            });
                            break;
                        case "trailing-rule":
                            n = {
                                display: "flex",
                                alignItems: "center",
                                gap: "0.6em"
                            }, i = (0, l.jsxs)(l.Fragment, {
                                children: [(0, l.jsx)("span", {
                                    style: nR,
                                    children: V
                                }), $("trail", nP)]
                            });
                            break;
                        case "rule-above":
                            n = {
                                textAlign: "center"
                            }, i = (0, l.jsxs)(l.Fragment, {
                                children: [$("over", {
                                    marginBottom: "0.24em"
                                }), V, $("under", {
                                    marginTop: "0.24em"
                                })]
                            });
                            break;
                        case "band":
                            X = !0, n = {
                                background: "rgba(0,0,0,0.06)",
                                padding: "0.22em 0.5em",
                                WebkitPrintColorAdjust: "exact",
                                printColorAdjust: "exact",
                                textAlign: "center" === w.align ? "center" : void 0
                            }, i = V;
                            break;
                        case "plain":
                            i = V;
                            break;
                        default:
                            i = (0, l.jsxs)(l.Fragment, {
                                children: [V, $("under", {
                                    marginTop: "0.2em"
                                })]
                            })
                    }
                    let U = (0, b.jT)(a) ? function(e, t, n, r) {
                        let i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Set,
                            a = (0, b.rj)(t.arrangements, e.type);
                        return a ? "strip" === a.shape ? function(e, t, n, r) {
                            var i;
                            let a = null == (i = (0, b.oT)(e.type)) ? void 0 : i.entries,
                                o = a ? (0, j.OB)(a).find(e => e.name === t.field) : void 0,
                                s = (0, eh.fF)(e.type),
                                c = e.entries.filter(n => {
                                    var l;
                                    return (s || (0, v.SP)(n)) && (0, v.C8)(n, t.field) && (!s || 1 === e.entries.length || String(null != (l = n[t.field]) ? l : "").trim())
                                });
                            return nb(t.fills.rule, (0, l.jsx)("div", {
                                style: nC(t.fills, n),
                                children: c.map((n, i) => (0, l.jsxs)("span", {
                                    children: [i > 0 && t.join, o && nI({
                                        id: "".concat(n.id, ":").concat(o.name),
                                        scope: o.ghost,
                                        hide: s ? void 0 : () => nS(r, n.id, e => (0, v.oN)(e, !1)),
                                        after: (0, eh.RW)(e.type, e.entries.length) ? nE(r, n.id) : void 0
                                    }, nM(n, o, r))]
                                }, n.id))
                            }))
                        }(e, a, t, r) : function(e, t, n, r, i) {
                            if (!E(t)) return null;
                            let {
                                fills: a
                            } = t, o = C(e, t), s = new Set(N(t, o)), c = t.head ? N(t, A(t, o, i)) : [];
                            return nb(a.rule, (0, l.jsxs)(l.Fragment, {
                                children: [t.band && (0, l.jsx)("div", {
                                    style: {
                                        background: a.band,
                                        padding: ng,
                                        textAlign: "center",
                                        fontSize: n.px.section,
                                        lineHeight: n.lineHeight
                                    },
                                    children: r
                                }), t.head && (0, l.jsx)("div", {
                                    style: {
                                        display: "grid",
                                        gridTemplateColumns: I(t, c),
                                        background: a.head,
                                        fontWeight: 700,
                                        fontSize: n.px.body,
                                        lineHeight: n.lineHeight,
                                        color: n.colors.text,
                                        ...t.band && {
                                            borderTop: nv(a.rule)
                                        }
                                    },
                                    children: c.map((n, r) => {
                                        let i = S(t, n);
                                        return (0, l.jsx)("div", {
                                            "data-flip": "".concat(e.id, ":head#").concat(i),
                                            style: {
                                                padding: ng,
                                                textAlign: "center",
                                                ...nw(a.rule, 0 === r)
                                            },
                                            children: (0, l.jsx)("span", {
                                                "data-flip": "".concat(e.id, ":head#").concat(i, ":words"),
                                                style: nj,
                                                ...!s.has(n) && {
                                                    "data-mark": "gone"
                                                },
                                                children: n.name
                                            })
                                        }, i)
                                    })
                                })]
                            }))
                        }(e, a, t, n, i) : null
                    }(a, o, V, d, h) : null;
                    return (0, l.jsxs)(eM, {
                        id: a.id,
                        sortableId: a.id,
                        group: !0,
                        fixed: (0, b.Ag)(a),
                        renderToolbar: e => {
                            var t, n;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [e && (0, l.jsx)(ep.IJ, {
                                    label: "Drag to reorder this section",
                                    drag: e,
                                    id: a.id
                                }), (0, l.jsxs)(ep.ab, {
                                    scope: (0, c.tX)(a.title, o.sectionCase) || nr.LF,
                                    rename: {
                                        value: (0, c.tX)(a.title, o.sectionCase),
                                        placeholder: nr.LF,
                                        label: "Rename this section",
                                        onRename: e => d(t => {
                                            let {
                                                data: n
                                            } = t, l = n.sections.find(e => e.id === a.id);
                                            l && (l.title = (0, c.tX)(e, o.sectionCase))
                                        }, "".concat(a.id, ":title"))
                                    },
                                    children: [(0, l.jsx)(ep.O$, {
                                        icon: a.hidden ? (0, l.jsx)(ev.A, {
                                            className: "h-4 w-4"
                                        }) : (0, l.jsx)(K.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: a.hidden ? "Show" : "Hide",
                                        onClick: () => d(e => {
                                            let {
                                                data: t
                                            } = e, n = t.sections.find(e => e.id === a.id);
                                            n && (0, v.oN)(n, !!n.hidden)
                                        })
                                    }), O && (0, l.jsx)(ep.HO, {
                                        icon: (0, l.jsx)(el.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Arrange",
                                        children: (0, l.jsx)(eL.I, {
                                            sectionId: a.id
                                        })
                                    }), (0, nt.fS)(a.type) && (0, l.jsx)(nz, {
                                        type: a.type
                                    }), (0, l.jsx)(ep._f, {
                                        show: P,
                                        children: (0, l.jsx)(ep.O$, {
                                            icon: (0, l.jsx)(t4.A, {
                                                className: "h-4 w-4"
                                            }),
                                            label: "Sort by date",
                                            onClick: () => d(e => {
                                                let {
                                                    data: t
                                                } = e;
                                                return (0, F.sO)(t, a.id)
                                            })
                                        })
                                    }), H && (0, l.jsx)(ep.O$, {
                                        icon: "side" === z ? (0, l.jsx)(t5.A, {
                                            className: "h-4 w-4"
                                        }) : (0, l.jsx)(t3.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Move to ".concat(x.HS[(0, x.Tu)(z)], " column"),
                                        onClick: () => d(e => {
                                            let {
                                                data: t
                                            } = e;
                                            (0, F.PE)(t, a.id, (0, x.Tu)(z))
                                        })
                                    }), y && (0, l.jsxs)(l.Fragment, {
                                        children: [(0, l.jsx)(ep.u1, {}), (0, l.jsx)(ep.Jr, { ...g
                                        })]
                                    }), (0, l.jsx)(ep.u1, {}), R && (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(Q.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Add ".concat("skills" === a.type ? "a group" : (0, b.jT)(a) ? (0, j.CC)(null != (n = null == (t = (0, b.oT)(a.type)) ? void 0 : t.entries.noun) ? n : "") : "an entry"),
                                        onClick: () => {
                                            let e = null;
                                            d(t => {
                                                let {
                                                    data: n
                                                } = t;
                                                e = (0, F.An)(n, a.id)
                                            }), e && ((null == B ? void 0 : B.shape) === "strip" ? (0, D.FB)("".concat(e, ":").concat(B.field)) : (0, D.yO)("skills" === a.type ? "".concat(a.id, ":g:").concat(e) : e))
                                        }
                                    }), (0, l.jsx)(ew, {
                                        sectionId: a.id,
                                        inPill: !0
                                    }), W && (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(eY.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Duplicate",
                                        onClick: () => {
                                            let e = null;
                                            d(t => {
                                                let {
                                                    data: n
                                                } = t;
                                                e = (0, F.pk)(n, a.id, (0, s.formatIdOf)(s.useEditor.getState()))
                                            }), e && tj(e, u)
                                        }
                                    }), (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(Z.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Delete",
                                        onClick: () => {
                                            d(e => {
                                                let {
                                                    data: t
                                                } = e;
                                                return (0, F.tA)(t, a.id)
                                            }), u(null)
                                        }
                                    }), (0, l.jsx)(ep.u1, {}), (0, ni.I)(m) && (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(t6.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Section Headings",
                                        onClick: () => (0, eZ.IR)(eZ.oo)
                                    }), (0, l.jsx)(ep.O$, {
                                        icon: (0, l.jsx)(eo.A, {
                                            className: "h-4 w-4"
                                        }),
                                        label: "Settings",
                                        onClick: () => (0, eZ.IR)(a.id)
                                    }), (0, l.jsx)(e2, {
                                        id: a.id
                                    })]
                                })]
                            })
                        },
                        children: [(0, l.jsx)("div", {
                            ref: M,
                            style: U ? void 0 : n,
                            "data-heading-chrome": X && !U ? "band" : void 0,
                            "data-empty-section": U && (0, nr.A_)(a) || void 0,
                            children: null != U ? U : i
                        }), (0, l.jsx)(nl, {
                            sectionId: a.id
                        })]
                    })
                }),
                n8 = (0, r.memo)(function(e) {
                    let {
                        section: t,
                        rs: n
                    } = e, {
                        commit: r
                    } = (0, G.VE)(), i = ne("summary", n);
                    return (0, l.jsx)(eI, {
                        id: "".concat(t.id, ":body"),
                        children: (0, l.jsx)(tg, {
                            id: "".concat(t.id, ":description"),
                            scope: "Summary",
                            controls: (0, l.jsx)(tp, {
                                role: "base"
                            }),
                            children: (0, l.jsx)(nc.y, {
                                block: !0,
                                live: !0,
                                value: t.description,
                                editId: "".concat(t.id, ":body"),
                                onChange: e => r(n => {
                                    let {
                                        data: l
                                    } = n, r = l.sections.find(e => e.id === t.id);
                                    (null == r ? void 0 : r.type) === "summary" && (r.description = e)
                                }),
                                placeholder: eJ.QI.summary,
                                onFirstBulletTab: i.onFirstBulletTab,
                                style: {
                                    fontSize: n.px.body,
                                    color: n.colors.text,
                                    lineHeight: n.lineHeight,
                                    ...i.style
                                }
                            })
                        })
                    })
                }),
                n7 = (0, r.memo)(function(e) {
                    let {
                        section: t,
                        rs: n,
                        groupId: r
                    } = e, i = t.entries.filter(e => !e.hidden), a = i.find(e => e.id === r);
                    return a ? (0, l.jsx)(n1, {
                        section: t,
                        group: a,
                        groups: i,
                        rs: n
                    }) : null
                }),
                le = (0, r.memo)(function(e) {
                    let {
                        item: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, {
                        hidden: o,
                        struck: s
                    } = t$(t, t.id), c = tO("achievements", r.arrangements.achievements, !1, [], o), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "achievements") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("achievements", t, d), f = (e, n) => u(e, "primary" === n ? "entryHeading" : "base", "title" === e ? (0, l.jsx)(th, {
                        url: t.url,
                        onCommit: e => d(t => t.url = e)
                    }) : "dates" === e ? (0, l.jsx)(nm, {
                        field: "".concat(t.id, ":dates"),
                        start: t.startDate,
                        end: "",
                        current: !1,
                        range: !1,
                        onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                    }) : null, ((e, n) => {
                        let i = "primary" === n;
                        switch (e) {
                            case "title":
                                return (0, l.jsx)(n_, {
                                    url: t.url,
                                    rs: r,
                                    children: (0, l.jsx)(tR, {
                                        value: t.title,
                                        editId: "".concat(t.id, ":title"),
                                        onChange: e => d(t => t.title = e),
                                        placeholder: "Achievement",
                                        style: {
                                            fontWeight: i ? 700 : 400,
                                            color: i ? r.color(a.orgColor) : r.colors.text,
                                            fontSize: i ? r.px.primary : r.px.secondary
                                        }
                                    })
                                });
                            case "dates":
                                return (0, l.jsx)(nd, {
                                    value: (0, no.Yq)(t.startDate, r.dateFormat),
                                    placeholder: "Date",
                                    color: r.colors.text,
                                    fontPx: r.px.body,
                                    icon: tn(r.entry.dateIcons)
                                });
                            default:
                                return null
                        }
                    })(e, n));
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: "Achievement"
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: c,
                            hidden: o,
                            struck: s,
                            skip: n2,
                            render: f,
                            flipId: t.id
                        }), !o.has("description") && (() => {
                            var e, n;
                            let i = u("description", "base", null, (0, l.jsx)(n$, {
                                    type: "achievements",
                                    value: t.description,
                                    editId: "".concat(t.id, ":description"),
                                    onChange: e => d(t => t.description = e),
                                    rs: r,
                                    placeholder: eJ.QI.achievements
                                })),
                                a = null != (n = null == (e = c.rows[c.rows.length - 1]) ? void 0 : e.filter(e => "description" !== e.field && !o.has(e.field))) ? n : [];
                            return 0 === a.length ? (0, l.jsx)("div", {
                                "data-flip": "".concat(t.id, ":body"),
                                ...tV(s, "description"),
                                children: i
                            }) : (0, l.jsxs)("div", {
                                "data-flip": "".concat(t.id, ":body"),
                                ...tV(s, "description"),
                                style: {
                                    display: "flex",
                                    alignItems: "flex-start",
                                    columnGap: "1em"
                                },
                                children: [(0, l.jsx)("div", {
                                    style: {
                                        flex: "1 1 auto",
                                        minWidth: 0
                                    },
                                    children: i
                                }), (0, l.jsx)("div", {
                                    style: {
                                        flex: "0 0 auto",
                                        textAlign: "right",
                                        marginTop: "0.2em"
                                    },
                                    children: a.map(e => (0, l.jsx)("span", {
                                        "data-flip": "".concat(t.id, "#").concat(e.field),
                                        children: f(e.field, "body")
                                    }, e.field))
                                })]
                            })
                        })()]
                    })
                }),
                lt = (0, r.memo)(function(e) {
                    let {
                        entry: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, o = tO("experience", r.arrangements.experience), {
                        hidden: s,
                        struck: c
                    } = t$(t, t.id), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "experience") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("experience", t, d);
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: "Entry"
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: o,
                            hidden: s,
                            struck: c,
                            skip: nV,
                            render: (e, n) => u(e, "primary" === n ? "entryHeading" : "base", "organization" === e ? (0, l.jsx)(th, {
                                url: t.url,
                                onCommit: e => d(t => t.url = e)
                            }) : "dates" === e ? (0, l.jsx)(nm, {
                                field: "".concat(t.id, ":dates"),
                                start: t.startDate,
                                end: t.endDate,
                                current: t.current,
                                onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                            }) : null, ((e, n) => {
                                let i = "primary" === n,
                                    o = {
                                        fontWeight: i ? 700 : 400,
                                        color: i ? r.color(a.orgColor) : r.colors.text,
                                        fontSize: i ? r.px.primary : r.px.secondary
                                    };
                                switch (e) {
                                    case "organization":
                                        return (0, l.jsx)(n_, {
                                            url: t.url,
                                            rs: r,
                                            children: (0, l.jsx)(tR, {
                                                value: t.organization,
                                                editId: "".concat(t.id, ":organization"),
                                                onChange: e => d(t => t.organization = e),
                                                placeholder: "Company",
                                                style: o
                                            })
                                        });
                                    case "position":
                                        return (0, l.jsx)(tR, {
                                            value: t.position,
                                            editId: "".concat(t.id, ":position"),
                                            onChange: e => d(t => t.position = e),
                                            placeholder: "Position title",
                                            style: o
                                        });
                                    case "location":
                                        return tr(r.entry.locationIcons, (0, l.jsx)(tR, {
                                            value: t.location,
                                            editId: "".concat(t.id, ":location"),
                                            onChange: e => d(t => t.location = e),
                                            placeholder: "Location"
                                        }), {
                                            color: r.colors.text,
                                            fontSize: r.px.body
                                        });
                                    case "dates":
                                        return (0, l.jsx)(nd, {
                                            value: (0, no.tX)(t.startDate, t.endDate, t.current, r.dateFormat),
                                            placeholder: "Date",
                                            color: r.colors.text,
                                            fontPx: r.px.body,
                                            icon: tn(r.entry.dateIcons)
                                        });
                                    default:
                                        return null
                                }
                            })(e, n)),
                            flipId: t.id
                        }), !s.has("description") && (0, l.jsx)("div", {
                            "data-flip": "".concat(t.id, ":body"),
                            ...tV(c, "description"),
                            children: u("description", "base", null, (0, l.jsx)(n$, {
                                type: "experience",
                                value: t.description,
                                editId: "".concat(t.id, ":description"),
                                onChange: e => d(t => t.description = e),
                                rs: r,
                                placeholder: eJ.QI.experience
                            }))
                        })]
                    })
                }),
                ln = (0, r.memo)(function(e) {
                    let {
                        entry: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, o = tO("education", r.arrangements.education), {
                        hidden: s,
                        struck: c
                    } = t$(t, t.id), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "education") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("education", t, d);
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: o,
                            hidden: s,
                            struck: c,
                            skip: nX,
                            render: (e, n) => {
                                let i = "primary" === n,
                                    o = i ? "entryHeading" : "base",
                                    s = {
                                        fontWeight: i ? 700 : 400,
                                        color: i ? r.color(a.orgColor) : r.colors.text,
                                        fontSize: i ? r.px.primary : r.px.secondary
                                    };
                                switch (e) {
                                    case "institution":
                                        return u(e, o, (0, l.jsx)(th, {
                                            url: t.url,
                                            onCommit: e => d(t => t.url = e)
                                        }), (0, l.jsx)(n_, {
                                            url: t.url,
                                            rs: r,
                                            children: (0, l.jsx)(tR, {
                                                value: t.institution,
                                                editId: "".concat(t.id, ":institution"),
                                                onChange: e => d(t => t.institution = e),
                                                placeholder: "Institution",
                                                style: s
                                            })
                                        }));
                                    case "degree":
                                        return u(e, o, null, (0, l.jsx)(tR, {
                                            value: t.degree,
                                            editId: "".concat(t.id, ":degree"),
                                            onChange: e => d(t => t.degree = e),
                                            placeholder: "Degree",
                                            style: s
                                        }));
                                    case "gpa":
                                        return u(e, "base", null, (0, l.jsx)("span", {
                                            style: {
                                                color: r.colors.text,
                                                fontSize: r.px.body
                                            },
                                            children: (0, l.jsx)(tR, {
                                                value: t.gpa,
                                                editId: "".concat(t.id, ":gpa"),
                                                onChange: e => d(t => t.gpa = e),
                                                placeholder: "CGPA 8.9/10"
                                            })
                                        }));
                                    case "location":
                                        return u(e, "base", null, tr(r.entry.locationIcons, (0, l.jsx)(tR, {
                                            value: t.location,
                                            editId: "".concat(t.id, ":location"),
                                            onChange: e => d(t => t.location = e),
                                            placeholder: "Location"
                                        }), {
                                            color: r.colors.text,
                                            fontSize: r.px.body
                                        }));
                                    case "dates":
                                        return u(e, "base", (0, l.jsx)(nm, {
                                            field: "".concat(t.id, ":dates"),
                                            start: t.startDate,
                                            end: t.endDate,
                                            current: t.current,
                                            onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                                        }), (0, l.jsx)(nd, {
                                            value: (0, no.tX)(t.startDate, t.endDate, t.current, r.dateFormat),
                                            placeholder: "Date",
                                            color: r.colors.text,
                                            fontPx: r.px.body,
                                            icon: tn(r.entry.dateIcons)
                                        }));
                                    default:
                                        return null
                                }
                            },
                            flipId: t.id
                        }), !s.has("description") && (0, l.jsx)("div", {
                            "data-flip": "".concat(t.id, ":body"),
                            ...tV(c, "description"),
                            children: u("description", "base", null, (0, l.jsx)(n$, {
                                type: "education",
                                value: t.description,
                                editId: "".concat(t.id, ":description"),
                                onChange: e => d(t => t.description = e),
                                rs: r,
                                placeholder: eJ.QI.education
                            }))
                        })]
                    })
                }),
                ll = (0, r.memo)(function(e) {
                    let {
                        entry: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, o = tO("projects", r.arrangements.projects), {
                        hidden: s,
                        struck: c
                    } = t$(t, t.id), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "projects") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("projects", t, d);
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: "Entry"
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: o,
                            hidden: s,
                            struck: c,
                            skip: nU,
                            render: (e, n) => u(e, "primary" === n ? "entryHeading" : "base", "name" === e ? (0, l.jsx)(th, {
                                url: t.url,
                                onCommit: e => d(t => t.url = e)
                            }) : "dates" === e ? (0, l.jsx)(nm, {
                                field: "".concat(t.id, ":dates"),
                                start: t.startDate,
                                end: t.endDate,
                                current: t.current,
                                onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                            }) : null, ((e, n) => {
                                let i = "primary" === n;
                                switch (e) {
                                    case "name":
                                        return (0, l.jsx)(n_, {
                                            url: t.url,
                                            rs: r,
                                            children: (0, l.jsx)(tR, {
                                                value: t.name,
                                                editId: "".concat(t.id, ":name"),
                                                onChange: e => d(t => t.name = e),
                                                placeholder: "Project name",
                                                style: {
                                                    fontWeight: i ? 700 : 400,
                                                    color: i ? r.color(a.orgColor) : r.colors.text,
                                                    fontSize: i ? r.px.primary : r.px.secondary
                                                }
                                            })
                                        });
                                    case "dates":
                                        return (0, l.jsx)(nd, {
                                            value: (0, no.tX)(t.startDate, t.endDate, t.current, r.dateFormat),
                                            placeholder: "Date",
                                            color: r.colors.text,
                                            fontPx: r.px.body,
                                            icon: tn(r.entry.dateIcons)
                                        });
                                    default:
                                        return null
                                }
                            })(e, n)),
                            flipId: t.id
                        }), !s.has("description") && (0, l.jsx)("div", {
                            "data-flip": "".concat(t.id, ":body"),
                            ...tV(c, "description"),
                            children: u("description", "base", null, (0, l.jsx)(n$, {
                                type: "projects",
                                value: t.description,
                                editId: "".concat(t.id, ":description"),
                                onChange: e => d(t => t.description = e),
                                rs: r,
                                placeholder: eJ.QI.projects
                            }))
                        })]
                    })
                }),
                lr = (0, r.memo)(function(e) {
                    let {
                        entry: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, o = tO("certifications", r.arrangements.certifications), {
                        hidden: s,
                        struck: c
                    } = t$(t, t.id), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "certifications") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("certifications", t, d);
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: "Entry"
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: o,
                            hidden: s,
                            struck: c,
                            skip: nG,
                            render: (e, n) => u(e, "primary" === n ? "entryHeading" : "base", "name" === e ? (0, l.jsx)(th, {
                                url: t.url,
                                onCommit: e => d(t => t.url = e)
                            }) : "dates" === e ? (0, l.jsx)(nm, {
                                field: "".concat(t.id, ":dates"),
                                start: t.startDate,
                                end: "",
                                current: !1,
                                range: !1,
                                onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                            }) : null, ((e, n) => {
                                let i = "primary" === n,
                                    o = {
                                        fontWeight: i ? 700 : 400,
                                        color: i ? r.color(a.orgColor) : r.colors.text,
                                        fontSize: i ? r.px.primary : r.px.secondary
                                    };
                                switch (e) {
                                    case "name":
                                        return (0, l.jsx)(n_, {
                                            url: t.url,
                                            rs: r,
                                            children: (0, l.jsx)(tR, {
                                                value: t.name,
                                                editId: "".concat(t.id, ":name"),
                                                onChange: e => d(t => t.name = e),
                                                placeholder: "Certification",
                                                style: o
                                            })
                                        });
                                    case "issuer":
                                        return (0, l.jsx)(tR, {
                                            value: t.issuer,
                                            editId: "".concat(t.id, ":issuer"),
                                            onChange: e => d(t => t.issuer = e),
                                            placeholder: "Issuer",
                                            style: o
                                        });
                                    case "dates":
                                        return (0, l.jsx)(nd, {
                                            value: (0, no.Yq)(t.startDate, r.dateFormat),
                                            placeholder: "Date",
                                            color: r.colors.text,
                                            fontPx: r.px.body,
                                            icon: tn(r.entry.dateIcons)
                                        });
                                    default:
                                        return null
                                }
                            })(e, n)),
                            flipId: t.id
                        }), !s.has("description") && (0, l.jsx)("div", {
                            "data-flip": "".concat(t.id, ":body"),
                            ...tV(c, "description"),
                            children: u("description", "base", null, (0, l.jsx)(n$, {
                                type: "certifications",
                                value: t.description,
                                editId: "".concat(t.id, ":description"),
                                onChange: e => d(t => t.description = e),
                                rs: r,
                                placeholder: eJ.QI.certifications
                            }))
                        })]
                    })
                }),
                li = (0, r.memo)(function(e) {
                    let {
                        entry: t,
                        sectionId: n,
                        rs: r
                    } = e, {
                        commit: i
                    } = (0, G.VE)(), a = r.entry, o = tO("custom", r.arrangements.custom), {
                        hidden: s,
                        struck: c
                    } = t$(t, t.id), d = (e, l) => i(l => {
                        let {
                            data: r
                        } = l, i = r.sections.find(e => e.id === n);
                        if ((null == i ? void 0 : i.type) !== "custom") return;
                        let a = i.entries.find(e => e.id === t.id);
                        a && e(a)
                    }, l, {
                        held: void 0 !== l
                    }), u = tx("custom", t, d);
                    return (0, l.jsxs)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: n,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: "Entry"
                        }),
                        children: [(0, l.jsx)(tW, {
                            layout: o,
                            hidden: s,
                            struck: c,
                            skip: nY,
                            render: (e, n) => u(e, "primary" === n ? "entryHeading" : "base", "title" === e ? (0, l.jsx)(th, {
                                url: t.url,
                                onCommit: e => d(t => t.url = e)
                            }) : "dates" === e ? (0, l.jsx)(nm, {
                                field: "".concat(t.id, ":dates"),
                                start: t.startDate,
                                end: t.endDate,
                                current: t.current,
                                onCommit: (e, t) => d(t => (0, no.db)(t, e), t)
                            }) : null, ((e, n) => {
                                let i = "primary" === n,
                                    o = {
                                        fontWeight: i ? 700 : 400,
                                        color: i ? r.color(a.orgColor) : r.colors.text,
                                        fontSize: i ? r.px.primary : r.px.secondary
                                    };
                                switch (e) {
                                    case "title":
                                        return (0, l.jsx)(n_, {
                                            url: t.url,
                                            rs: r,
                                            children: (0, l.jsx)(tR, {
                                                value: t.title,
                                                editId: "".concat(t.id, ":title"),
                                                onChange: e => d(t => t.title = e),
                                                placeholder: "Title",
                                                style: o
                                            })
                                        });
                                    case "subtitle":
                                        return (0, l.jsx)(tR, {
                                            value: t.subtitle,
                                            editId: "".concat(t.id, ":subtitle"),
                                            onChange: e => d(t => t.subtitle = e),
                                            placeholder: "Subtitle",
                                            style: o
                                        });
                                    case "location":
                                        return tr(r.entry.locationIcons, (0, l.jsx)(tR, {
                                            value: t.location,
                                            editId: "".concat(t.id, ":location"),
                                            onChange: e => d(t => t.location = e),
                                            placeholder: "Location"
                                        }), {
                                            color: r.colors.text,
                                            fontSize: r.px.body
                                        });
                                    case "dates":
                                        return (0, l.jsx)(nd, {
                                            value: (0, no.tX)(t.startDate, t.endDate, t.current, r.dateFormat),
                                            placeholder: "Date",
                                            color: r.colors.text,
                                            fontPx: r.px.body,
                                            icon: tn(r.entry.dateIcons)
                                        });
                                    default:
                                        return null
                                }
                            })(e, n)),
                            flipId: t.id
                        }), !s.has("description") && (0, l.jsx)("div", {
                            "data-flip": "".concat(t.id, ":body"),
                            ...tV(c, "description"),
                            children: u("description", "base", null, (0, l.jsx)(n$, {
                                type: "custom",
                                value: t.description,
                                editId: "".concat(t.id, ":description"),
                                onChange: e => d(t => t.description = e),
                                rs: r,
                                placeholder: eJ.QI.custom
                            }))
                        })]
                    })
                }),
                la = (0, r.memo)(function(e) {
                    var t, n, r;
                    let {
                        node: i,
                        def: a,
                        layout: o,
                        drawn: c,
                        sectionId: d,
                        rs: u
                    } = e, {
                        commit: f,
                        measuring: p,
                        picture: h
                    } = (0, G.VE)(), {
                        fills: m
                    } = o, g = (0, tA.l_)(String(i.id), p || !!h), x = N(o, A(o, c, (0, tA.l_)(d, p || !!h))), y = {
                        node: i,
                        def: a
                    }, b = null == (t = x.find(e => e.list)) ? void 0 : t.list, C = b ? w(i, b) : [], E = (0, tA.sX)("".concat(String(i.id), ".").concat(null != b ? b : ""), p || !!h), M = e => E.filter(t => t.after === e).map(e => ({
                        gone: e
                    })), T = [...M(null), ...C.flatMap(e => [{
                        item: e
                    }, ...M(String(e.id))])], L = Math.max(1, T.length), R = b ? null == (n = (0, j.MM)(a, b)) ? void 0 : n.of : void 0, P = o.columns.find(e => e.dates && e.list === b), O = R ? (0, j.Ii)(R) : null, W = !!O && !!P && "items" === k(y, P), H = u.px.body * u.lineHeight, z = null != (r = o.padY) ? r : 0, B = nA(f, d, i, (0, n4.Z)(o)), q = (e, t) => e === i ? B.hide(t) : nA(f, d, e, !1).hide(t), _ = (e, t, n) => {
                        var r, a, o;
                        let s = (0, j.Ii)(t),
                            c = e === i && !(0, v.C8)(e, "dates") && g.has("dates") && (0, v.PU)(e, "dates");
                        if (!s || !(0, v.C8)(e, "dates") && !c) return null;
                        let d = (0, no.tN)(String(null != (r = e.startDate) ? r : ""), String(null != (a = e.endDate) ? a : ""), !0 === e.current),
                            p = nT(e, s, f, q(e, "dates"), {
                                text: d,
                                color: u.colors.text,
                                fontPx: u.px.body * (null != (o = n.sizeEm) ? o : 1)
                            });
                        return c ? (0, l.jsx)("span", { ...tV(g, "dates"),
                            children: p
                        }) : p
                    }, $ = (e, t) => {
                        let n = null;
                        f(t => {
                            let {
                                data: l
                            } = t;
                            n = e(l)
                        });
                        let l = n;
                        l && (0, D.FB)("".concat(l, ":").concat(t), !1)
                    }, V = (e, t, n) => {
                        var l, r, i;
                        let a = C[C.indexOf(e) - 1],
                            o = a && null != (i = null == (r = document.querySelector('[data-edit-id="'.concat(a.id, ":").concat(t, '"]'))) || null == (l = r.textContent) ? void 0 : l.length) ? i : 0,
                            c = null;
                        f(l => {
                            let {
                                data: r
                            } = l;
                            c = (0, F.zV)(r, e.id, t, n)
                        });
                        let d = c;
                        d && ((0, s.dropGoneSelection)(), (0, D.FB)("".concat(d, ":").concat(t), d === (null == a ? void 0 : a.id) ? o : 0))
                    }, X = (e, t) => "".concat(e.id, "#col:").concat(S(o, t)), U = x.flatMap((e, t) => {
                        var n;
                        let r = {
                                gridColumn: t + 1,
                                minWidth: 0,
                                ...nw(m.rule, 0 === t),
                                ...e.fill && {
                                    background: m[e.fill]
                                }
                            },
                            s = { ...r,
                                padding: nx(z, !0, !0),
                                gridRow: "1 / span ".concat(L + 1),
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center"
                            },
                            c = e.list && (!e.dates || "items" === k(y, e));
                        if (c && T.length > 0) {
                            let t = (0, l.jsx)("div", {
                                style: { ...r,
                                    gridRow: L + 1
                                }
                            }, "room:".concat(S(o, e)));
                            return [...T.map((t, n) => {
                                var i;
                                let a = { ...r,
                                    padding: nx(z, 0 === n, n === T.length - 1),
                                    gridRow: n + 1
                                };
                                if ("gone" in t) return (0, l.jsx)("div", {
                                    style: a,
                                    children: !e.dates && (0, l.jsxs)("div", {
                                        "data-mark": "gone",
                                        inert: !0,
                                        style: {
                                            display: "grid",
                                            gridTemplateColumns: "auto minmax(0, 1fr)",
                                            columnGap: "0.35em"
                                        },
                                        children: [(0, l.jsx)("span", {
                                            "aria-hidden": !0,
                                            children: u.text.bulletChar
                                        }), (0, l.jsx)("div", {
                                            style: nk(e),
                                            dangerouslySetInnerHTML: {
                                                __html: (0, n3.W)(t.gone.words)
                                            }
                                        })]
                                    })
                                }, "gone:".concat(t.gone.key, ":").concat(S(o, e)));
                                let {
                                    item: s
                                } = t;
                                return (0, l.jsx)("div", {
                                    "data-flip": X(s, e),
                                    style: a,
                                    children: e.dates ? (0, l.jsx)("div", {
                                        style: { ...nk(e),
                                            fontSize: u.px.body * (null != (i = e.sizeEm) ? i : 1),
                                            lineHeight: "".concat(H, "px")
                                        },
                                        children: R && _(s, R, e)
                                    }) : ((e, t) => {
                                        var n;
                                        if (!R) return null;
                                        let r = t.listField ? (0, j.OB)(R).find(e => e.name === t.listField) : (0, j.OB)(R)[0];
                                        if (!r) return null;
                                        let i = r.name,
                                            a = String(null != (n = e[i]) ? n : ""),
                                            o = (0, l.jsx)(nc.y, {
                                                value: a,
                                                editId: "".concat(e.id, ":").concat(i),
                                                live: !0,
                                                lines: r.lines,
                                                onChange: t => nS(f, e.id, e => e[i] = (0, ns.$)(t, !0 === r.lines)),
                                                placeholder: r.ghost,
                                                onSplit: (t, n) => $(l => (0, F.be)(l, e.id, i, t, n), i),
                                                onPasteItems: (t, n) => ((e, t, n, l) => {
                                                    let r = null;
                                                    f(l => {
                                                        let {
                                                            data: i
                                                        } = l;
                                                        r = (0, F.zd)(i, e.id, t, n)
                                                    });
                                                    let i = r;
                                                    i && (0, D.FB)("".concat([e.id, ...i][l], ":").concat(t))
                                                })(e, i, t, n),
                                                onBackspaceEmpty: () => V(e, i, ""),
                                                onBackspaceAtStart: t => V(e, i, t)
                                            });
                                        return (0, l.jsxs)("div", {
                                            style: {
                                                display: "grid",
                                                gridTemplateColumns: "auto minmax(0, 1fr)",
                                                columnGap: "0.35em"
                                            },
                                            children: [(0, l.jsx)("span", {
                                                "aria-hidden": !0,
                                                children: u.text.bulletChar
                                            }), (0, l.jsx)("div", {
                                                style: nk(t, (0, n5.lS)(a)),
                                                children: nI({
                                                    id: "".concat(e.id, ":").concat(i),
                                                    scope: R.noun,
                                                    fill: !0,
                                                    after: (0, l.jsxs)(l.Fragment, {
                                                        children: [(0, l.jsx)(ep.O$, {
                                                            icon: (0, l.jsx)(Q.A, {
                                                                className: "h-4 w-4"
                                                            }),
                                                            label: "Add ".concat((0, j.CC)(R.noun)),
                                                            onClick: () => $(t => (0, F.Yt)(t, e.id), i)
                                                        }), C.length > 1 && nE(f, e.id)]
                                                    }),
                                                    trail: W ? (0, l.jsxs)(ep._f, {
                                                        show: !(0, v.C8)(e, "dates"),
                                                        children: [(0, l.jsx)(ep.u1, {}), (0, l.jsx)(ep.O$, {
                                                            icon: (0, l.jsx)(eq.A, {
                                                                className: "h-4 w-4"
                                                            }),
                                                            label: "Show ".concat(O.ghost.toLowerCase()),
                                                            onClick: () => nA(f, d, e, !1).show("dates")
                                                        })]
                                                    }) : void 0
                                                }, o)
                                            })]
                                        })
                                    })(s, e)
                                }, X(s, e))
                            }), t]
                        }
                        return c ? [(0, l.jsx)("div", {
                            "data-flip": X(i, e),
                            style: s
                        }, X(i, e))] : [(0, l.jsx)("div", {
                            "data-flip": X(i, e),
                            style: s,
                            children: (0, l.jsx)("div", {
                                style: nk(e),
                                children: e.dates ? _(i, a, e) : (null != (n = e.fields) ? n : []).map(t => ((e, t, n, r) => {
                                    let a = (0, j.OB)(t).find(e => e.name === n),
                                        o = e === i && !(0, v.C8)(e, n) && g.has(n) && (0, v.PU)(e, n);
                                    return a && ((0, v.C8)(e, n) || o) ? (0, l.jsx)("span", {
                                        "data-flip": "".concat(e.id, "#").concat(n),
                                        style: nj,
                                        ...o && tV(g, n),
                                        children: nI({
                                            id: "".concat(e.id, ":").concat(n),
                                            scope: a.ghost,
                                            hide: q(e, n)
                                        }, nM(e, a, f, {
                                            startsBold: r
                                        }))
                                    }, n) : null
                                })(i, a, t, e.startsBold))
                            })
                        }, X(i, e))]
                    });
                    return (0, l.jsx)(eM, {
                        id: i.id,
                        sortableId: i.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: d,
                            entryId: i.id,
                            hidden: i.hidden,
                            drag: e,
                            label: a.noun,
                            fields: nN(i, a, B.show)
                        }),
                        children: nb(m.rule, (0, l.jsx)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: I(o, x),
                                gridTemplateRows: "repeat(".concat(L, ", auto) 1fr"),
                                fontSize: u.px.body,
                                lineHeight: u.lineHeight,
                                color: u.colors.text,
                                overflowWrap: "anywhere"
                            },
                            children: U
                        }))
                    })
                }),
                lo = (0, r.memo)(function(e) {
                    let {
                        node: t,
                        def: n,
                        layout: i,
                        sectionId: a,
                        rs: o
                    } = e, {
                        commit: s
                    } = (0, G.VE)(), {
                        fills: c
                    } = i, {
                        hidden: d,
                        struck: u
                    } = t$(t, String(t.id)), f = (0, r.useMemo)(() => i.lead ? {
                        rows: i.lead.map(e => [...e])
                    } : null, [i.lead]), p = i.strip ? (0, j.OB)(n).find(e => e.name === i.strip) : void 0, {
                        hide: h,
                        show: m
                    } = nA(s, a, t, !1), g = e => {
                        let l = (0, j.OB)(n).find(t => t.name === e);
                        return l ? nI({
                            id: "".concat(t.id, ":").concat(e),
                            scope: l.ghost,
                            hide: h(e)
                        }, nM(t, l, s)) : null
                    };
                    return (0, l.jsx)(eM, {
                        id: t.id,
                        sortableId: t.id,
                        renderToolbar: e => (0, l.jsx)(tw, {
                            sectionId: a,
                            entryId: t.id,
                            hidden: t.hidden,
                            drag: e,
                            label: n.noun,
                            fields: nN(t, n, m)
                        }),
                        children: nb(c.rule, (0, l.jsxs)(l.Fragment, {
                            children: [f && (0, l.jsx)("div", {
                                style: {
                                    background: c.lead,
                                    padding: ng,
                                    fontWeight: 700,
                                    fontSize: o.px.primary,
                                    color: o.colors.text
                                },
                                children: (0, l.jsx)(tW, {
                                    layout: f,
                                    hidden: d,
                                    struck: u,
                                    render: e => {
                                        var l, r;
                                        if ("dates" !== e) return g(e);
                                        let a = (0, j.Ii)(n);
                                        if (!a) return null;
                                        let [c, d, u] = [String(null != (l = t.startDate) ? l : ""), String(null != (r = t.endDate) ? r : ""), !0 === t.current], f = "year" === i.leadDates ? (0, no.tN)(c, d, u) : (0, no.oP)(c, d, u);
                                        return nT(t, a, s, h("dates"), {
                                            text: f,
                                            color: o.colors.text,
                                            fontPx: o.px.primary
                                        })
                                    },
                                    flipId: t.id,
                                    lineHeight: o.lineHeight
                                })
                            }), p && ((0, v.C8)(t, p.name) || u.has(p.name)) && (0, l.jsx)("div", {
                                style: { ...f && {
                                        borderTop: nv(c.rule)
                                    },
                                    ...nC(c, o)
                                },
                                children: (0, l.jsx)("span", { ...tV(u, p.name),
                                    children: g(p.name)
                                })
                            })]
                        }))
                    })
                });

            function ls(e) {
                var t;
                let {
                    block: n,
                    data: r,
                    rs: i
                } = e, {
                    format: a
                } = (0, G.VE)();
                if ("header" === n.kind) return (0, l.jsx)(n6, {
                    basics: r.basics,
                    format: null != a ? a : (0, b.FB)(r),
                    rs: i
                });
                let o = r.sections.find(e => e.id === n.sectionId);
                if (!o) return null;
                if ("section-header" === n.kind) return (0, l.jsx)(n9, {
                    section: o,
                    rs: i
                });
                let s = null != (t = n.entryId) ? t : n.id;
                switch (o.type) {
                    case "summary":
                        return (0, l.jsx)(n8, {
                            section: o,
                            rs: i
                        });
                    case "skills":
                        return (0, l.jsx)(n7, {
                            section: o,
                            rs: i,
                            groupId: s
                        });
                    case "achievements":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(le, {
                                item: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    case "experience":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(lt, {
                                entry: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    case "education":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(ln, {
                                entry: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    case "projects":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(ll, {
                                entry: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    case "certifications":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(lr, {
                                entry: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    case "custom":
                        {
                            let e = o.entries.find(e => e.id === s);
                            return e ? (0, l.jsx)(li, {
                                entry: e,
                                sectionId: o.id,
                                rs: i
                            }) : null
                        }
                    default:
                        return function(e, t, n) {
                            var r;
                            let i = null == (r = (0, b.oT)(t.type)) ? void 0 : r.entries,
                                a = (0, b.rj)(n.arrangements, t.type),
                                o = t.entries.find(t => t.id === e.entryId);
                            if (!i || (null == a ? void 0 : a.shape) !== "cells" || !o) return null;
                            let s = C(t, a);
                            if (!a.each) return (0, l.jsx)(la, {
                                node: o,
                                def: i,
                                layout: a,
                                drawn: s,
                                sectionId: t.id,
                                rs: n
                            });
                            if (e.id === o.id) return (0, l.jsx)(lo, {
                                node: o,
                                def: i,
                                layout: a,
                                sectionId: t.id,
                                rs: n
                            });
                            let c = (0, j.MM)(i, a.each),
                                d = w(o, a.each).find(t => t.id === e.id);
                            return c && d ? (0, l.jsx)(la, {
                                node: d,
                                def: c.of,
                                layout: a,
                                drawn: s,
                                sectionId: t.id,
                                rs: n
                            }) : null
                        }(n, o, i)
                }
            }

            function lc(e, t, n, l) {
                return !e.hidden && !(l <= 1) && (n > 0 || t)
            }

            function ld(e, t) {
                return Math.max(10, t - 10 - Math.ceil(1.4 * e.px.small))
            }

            function lu(e) {
                let {
                    data: t,
                    rs: n,
                    firstPage: r,
                    marginX: i,
                    marginY: a,
                    pageIndex: o,
                    pageCount: s
                } = e, c = t.footer, d = tO("footer", n.arrangements.footer);
                if (!lc(c, r, o, s)) return null;
                let u = tX(c);
                return (0, l.jsx)("div", {
                    className: "re-footer",
                    style: {
                        position: "absolute",
                        left: i,
                        right: i,
                        bottom: ld(n, a),
                        fontSize: n.px.small,
                        color: n.colors.text,
                        opacity: .85
                    },
                    children: (0, l.jsx)(tW, {
                        layout: d,
                        hidden: u,
                        render: e => {
                            switch (e) {
                                case "name":
                                    {
                                        let e = (0, v.HD)(t.basics);
                                        return e ? (0, l.jsx)("span", {
                                            children: e
                                        }) : null
                                    }
                                case "email":
                                    {
                                        var n;
                                        let e = null == (n = (0, tk.si)(t.basics.details)) ? void 0 : n.value.trim();
                                        return e ? (0, l.jsx)("span", {
                                            children: e
                                        }) : null
                                    }
                                case "pageNumber":
                                    return (0, l.jsxs)("span", {
                                        children: [o + 1, " / ", s]
                                    });
                                default:
                                    return null
                            }
                        },
                        lineHeight: 1.4,
                        flipId: "footer@".concat(o)
                    })
                })
            }
            let lf = e => e.startsWith("column:"),
                lp = {
                    added: new Set,
                    ghosts: new Map
                },
                lh = (0, r.createContext)(lp);

            function lm(e) {
                let {
                    place: t,
                    rs: n
                } = e, {
                    ghosts: i
                } = (0, r.useContext)(lh), a = (0, G.VE)(), o = (0, r.useMemo)(() => ({ ...a,
                    editable: !1,
                    measuring: !0
                }), [a]), s = (0, r.useRef)(null);
                (0, r.useLayoutEffect)(() => {
                    s.current && (0, Y.p1)(s.current)
                });
                let c = i.get(t);
                return c ? (0, l.jsx)(G.jq.Provider, {
                    value: o,
                    children: (0, l.jsx)("div", {
                        ref: s,
                        style: {
                            display: "contents"
                        },
                        children: c.map((e, r) => {
                            var i, a;
                            return (0, l.jsx)("div", {
                                className: "re-ghost-block",
                                "data-mark": "gone",
                                "data-ghost": e.key,
                                inert: !0,
                                style: {
                                    marginTop: 0 === r && lf(t) ? 0 : null != (a = null == (i = e.blocks[0]) ? void 0 : i.marginTop) ? a : 0
                                },
                                children: e.blocks.map((t, r) => (0, l.jsx)("div", {
                                    style: {
                                        marginTop: 0 === r ? 0 : t.marginTop
                                    },
                                    children: (0, l.jsx)(ls, {
                                        block: t,
                                        data: e.data,
                                        rs: n
                                    })
                                }, t.id))
                            }, "ghost:".concat(e.key))
                        })
                    })
                }) : null
            }
            let lg = {
                    activationConstraint: {
                        distance: 5
                    }
                },
                lx = () => [],
                lv = null,
                ly = null;

            function lb() {
                ly = null, lv = null, lj = null
            }
            let lj = null,
                lw = [e => {
                    let {
                        transform: t,
                        activatorEvent: n,
                        activeNodeRect: l,
                        draggingNodeRect: r
                    } = e;
                    if (!n || !l) return t;
                    if (!lv || lv.event !== n) {
                        let e, r, i = {
                            x: l.left,
                            y: l.top
                        };
                        if (ly && ly.event === n) e = ly.left - i.x, r = ly.top - i.y;
                        else {
                            let l = (0, a.e_)(n);
                            if (!l) return t;
                            e = l.x - i.x + 14, r = l.y - i.y + 14
                        }
                        lv = {
                            event: n,
                            origin: i,
                            dx: e,
                            dy: r
                        }
                    }
                    let {
                        origin: i,
                        dx: o,
                        dy: s
                    } = lv, c = i.x + t.x + o, d = i.y + t.y + s;
                    return lj && r && (c = Math.max(lj.left, Math.min(lj.right - r.width, c)), d = Math.max(lj.top, Math.min(lj.bottom - r.height, d))), { ...t,
                        x: c - i.x,
                        y: d - i.y
                    }
                }],
                lk = {
                    pointerEvents: "none"
                },
                lC = (0, r.createContext)({
                    hover: null,
                    setHover: () => {},
                    beside: null,
                    setBeside: () => {}
                }),
                lE = (0, r.createContext)({
                    setHover: () => {},
                    setBeside: () => {}
                });

            function lS(e) {
                let {
                    children: t
                } = e, [n, i] = (0, r.useState)(null), [a, o] = (0, r.useState)(null), s = (0, r.useMemo)(() => ({
                    setHover: i,
                    setBeside: o
                }), []), c = (0, r.useMemo)(() => ({
                    hover: n,
                    setHover: i,
                    beside: a,
                    setBeside: o
                }), [n, a]);
                return (0, l.jsx)(lE.Provider, {
                    value: s,
                    children: (0, l.jsx)(lC.Provider, {
                        value: c,
                        children: t
                    })
                })
            }

            function lA(e, t) {
                let n = t.target;
                if (!e.contains(n)) return !0;
                let l = n.closest("[data-flip]");
                return !!l && e.contains(l)
            }
            let lN = e => 5 + Math.min(4, Math.max(0, e - 10) / 2);

            function lI(e) {
                let {
                    picture: t,
                    children: n
                } = e, i = (0, s.useEditor)(e => t ? null : e.selectedId), a = (0, s.useEditor)(e => !t && "page" === e.selectedOn), o = (0, r.useMemo)(() => ({
                    id: i,
                    onPage: a
                }), [i, a]);
                return (0, l.jsx)(G.uW.Provider, {
                    value: o,
                    children: n
                })
            }
            let lM = (0, r.memo)(function(e) {
                var t, n, a;
                let {
                    preview: d
                } = e, v = (0, s.useEditor)(e => (null == d ? void 0 : d.data) ? null : e.data), y = null != (t = null == d ? void 0 : d.data) ? t : v, b = (0, s.useEditor)(e => d ? null : e.theme), j = (0, s.useEditor)(e => e.select), w = (0, s.useEditor)(e => e.commit), k = d ? d.theme : b, C = d ? d.zoom : s.useEditor.getState().zoom, E = (0, r.useCallback)(() => {}, []), S = d ? E : j, A = d ? E : w, N = (0, r.useMemo)(() => ({
                    type: k.type,
                    colors: k.colors,
                    header: k.header,
                    section: k.section,
                    entry: k.entry,
                    text: k.text,
                    dates: k.dates,
                    arrangements: k.arrangements
                }), [k.type, k.colors, k.header, k.section, k.entry, k.text, k.dates, k.arrangements]), I = (0, r.useMemo)(() => (function(e) {
                    let t = (0, u.pY)(e, "base"),
                        n = {
                            text: e.colors.text,
                            accent: e.colors.accent,
                            muted: "#6b7280"
                        };
                    return {
                        fontFamily: (0, f.U3)(e.type.fontFamily),
                        basePx: t,
                        lineHeight: e.type.lineHeight,
                        textAlign: e.type.textAlign,
                        dateFormat: e.dates.format,
                        sectionHeadingStyle: e.section.style,
                        sectionRulePx: "thin" === e.section.ruleWeight ? 1 : "thick" === e.section.ruleWeight ? 2.5 : 1.6,
                        sectionUpper: "uppercase" === e.section.case,
                        sectionCase: e.section.case,
                        sectionHeadingIcons: e.section.icons,
                        colors: n,
                        color: e => n[e],
                        arrangements: e.arrangements,
                        header: e.header,
                        section: e.section,
                        entry: e.entry,
                        text: e.text,
                        px: {
                            name: (0, u.pY)(e, "name"),
                            title: t * e.header.titleSizeEm,
                            section: (0, u.pY)(e, "sectionHeading"),
                            primary: (0, u.pY)(e, "entryHeading"),
                            secondary: t,
                            sub: t,
                            body: t,
                            small: .86 * t
                        }
                    }
                })(N), [N]), M = k.entry.separator, L = (0, r.useMemo)(() => ({
                    layout: k.layout,
                    arrangements: k.arrangements,
                    entry: {
                        separator: M
                    }
                }), [k.layout, k.arrangements, M]), R = (0, r.useMemo)(() => T(y, L, I.basePx), [y, L, I.basePx]), W = (0, r.useMemo)(() => {
                    var e, t, n;
                    let {
                        paperSize: l,
                        margins: r,
                        twoFlow: i
                    } = k.layout, a = null != (e = p.tu[l]) ? e : p.tu.A4, o = a.pageWidth - 2 * r.horizontal, s = a.pageHeight - 2 * r.vertical, c = null != (t = null == i ? void 0 : i.gutter) ? t : 0, d = Math.round((o - c) * (null != (n = null == i ? void 0 : i.split) ? n : .5));
                    return {
                        pageWidth: a.pageWidth,
                        pageHeight: a.pageHeight,
                        marginX: r.horizontal,
                        marginY: r.vertical,
                        contentW: o,
                        contentH: s,
                        gutter: c,
                        colW: d,
                        colWRight: o - c - d
                    }
                }, [k.layout]), H = (0, r.useRef)(null), [z, B] = (0, r.useState)({}), [X, K] = (0, r.useState)(0), Q = (0, r.useMemo)(() => {
                    let e = [];
                    return "single" === R.mode ? R.blocks.forEach(t => e.push({
                        id: t.id,
                        block: t,
                        width: W.contentW,
                        rs: I
                    })) : (e.push({
                        id: R.header.id,
                        block: R.header,
                        width: W.contentW,
                        rs: I
                    }), R.blocks.forEach(t => e.push({
                        id: t.id,
                        block: t,
                        width: "side" === t.column ? W.colWRight : W.colW,
                        rs: I
                    }))), e
                }, [R, W, I]), Z = (0, s.useEditor)(s.formatIdOf), ee = null != (n = null == d ? void 0 : d.format) ? n : (null == d ? void 0 : d.data) ? void 0 : Z, et = !!d, en = (0, r.useMemo)(() => ({
                    editable: !0,
                    measuring: !0,
                    picture: et,
                    select: () => {},
                    commit: () => {},
                    textAlign: k.type.textAlign,
                    format: ee
                }), [et, k.type.textAlign, ee]), el = (0, r.useMemo)(() => ({
                    editable: !0,
                    measuring: et,
                    picture: et,
                    select: S,
                    commit: A,
                    textAlign: k.type.textAlign,
                    format: ee
                }), [et, S, A, k.type.textAlign, ee]), er = (0, r.useCallback)(() => {
                    let e = H.current;
                    if (!e) return;
                    let t = {},
                        n = [...e.querySelectorAll("[data-mid]")].map(e => {
                            var t;
                            let n = e.getBoundingClientRect();
                            return {
                                id: null != (t = e.getAttribute("data-mid")) ? t : "",
                                top: n.top,
                                height: n.height
                            }
                        }),
                        l = e.querySelector("[data-mid-end]"),
                        r = l ? l.getBoundingClientRect().top : null,
                        i = (0, m._)(e);
                    Object.assign(t, function(e, t, n) {
                        let l = {},
                            r = n > 0 ? n : 1;
                        return e.forEach((n, i) => {
                            if (!n.id) return;
                            let a = i + 1 < e.length ? e[i + 1].top : t,
                                o = null == a ? n.height : a - n.top;
                            l[n.id] = Math.max(0, o / r)
                        }), l
                    }(n, r, i));
                    let a = e.querySelector("[data-footer-probe] .re-footer"),
                        o = a ? a.getBoundingClientRect().height / i : 0;
                    K(e => .5 > Math.abs(e - o) ? e : o), B(e => {
                        let n = Object.keys(t);
                        return n.length === Object.keys(e).length && n.every(n => {
                            var l;
                            return .5 > Math.abs((null != (l = e[n]) ? l : -1) - t[n])
                        }) ? e : t
                    })
                }, []), ei = (0, r.useRef)(null), ea = (0, r.useRef)(new Set);
                (0, r.useLayoutEffect)(() => {
                    let e = new ResizeObserver(() => er()),
                        t = ea.current;
                    ei.current = e;
                    let n = document.fonts;
                    return null == n || n.ready.then(() => er()), () => {
                        e.disconnect(), ei.current = null, t.clear()
                    }
                }, [er]), (0, r.useLayoutEffect)(() => {
                    let e = H.current,
                        t = ei.current;
                    if (!e || !t) return;
                    let n = ea.current;
                    for (let e of n) e.isConnected || (t.unobserve(e), n.delete(e));
                    e.querySelectorAll("[data-mid], [data-footer-probe] .re-footer").forEach(e => {
                        n.has(e) || (n.add(e), t.observe(e))
                    }), er()
                }, [y, W, I, Q, er]);
                let [eo, es] = (0, r.useState)(null), ec = (0, r.useRef)(null), ed = (0, r.useRef)([]), eu = (0, r.useMemo)(() => eo && y.sections.some(e => e.id === eo) ? eo : null, [eo, y.sections]), ef = (0, r.useMemo)(() => {
                    var e;
                    let t = Math.max(0, ld(I, e = W.marginY) + X + 10 - e);
                    return e => W.contentH - (lc(y.footer, k.footer.firstPage, e, 2) ? t : 0)
                }, [W, I, X, y.footer, k.footer.firstPage]), ep = (0, r.useCallback)(e => {
                    var t;
                    return null != (t = z[e]) ? t : 0
                }, [z]), eh = (0, r.useMemo)(() => {
                    let e = new Map(R.blocks.map(e => [e.id, e.marginTop]));
                    return t => {
                        var n;
                        return null != (n = e.get(t)) ? n : 0
                    }
                }, [R]), em = null == d ? void 0 : d.breaks, eg = (0, r.useMemo)(() => {
                    if (0 === Object.keys(z).length) return null;
                    let e = e => ({
                        id: e.id,
                        height: ep(e.id),
                        marginTop: e.marginTop,
                        keepWithNext: e.keepWithNext
                    });
                    return "single" === R.mode ? {
                        mode: "single",
                        blocks: R.blocks.map(e),
                        contentHeight: W.contentH,
                        contentHeightFor: ef
                    } : {
                        mode: "two-flow",
                        header: e(R.header),
                        main: R.blocks.filter(e => "main" === e.column).map(e),
                        side: R.blocks.filter(e => "side" === e.column).map(e),
                        contentHeight: W.contentH,
                        contentHeightFor: ef
                    }
                }, [z, ep, R, W, ef]), ex = (0, r.useMemo)(() => {
                    var e;
                    if (!eg) return [{
                        columns: [{
                            stream: "full",
                            blockIds: []
                        }],
                        room: W.contentH
                    }];
                    let t = new Set(R.blocks.filter(e => e.id === eo || e.entryId === eo || !!eu && e.sectionId === eu).map(e => e.id));
                    return eo && ec.current ? (0, p.En)({ ...eg,
                        hold: {
                            shape: ec.current,
                            carried: t
                        }
                    }) : null != (e = em && (0, p.Gz)(eg, em, (e, t) => lc(y.footer, k.footer.firstPage, e, t) ? 5 : W.marginY / 2)) ? e : (0, p.En)(eg)
                }, [eg, R, W, eo, eu, em, y.footer, k.footer.firstPage]);
                ed.current = ex;
                let ev = !!d && !d.allPages,
                    ey = ev ? Math.min(null != (a = null == d ? void 0 : d.page) ? a : 0, ex.length - 1) : 0,
                    eb = (0, r.useMemo)(() => d || eo || 0 === Object.keys(z).length ? null : (0, h.Y)({
                        pages: ex,
                        height: ep,
                        marginTop: eh,
                        slack: e => W.marginY + W.contentH - ef(e) - (lc(y.footer, k.footer.firstPage, e, ex.length) ? ld(I, W.marginY) + X : 0)
                    }), [d, eo, ex, z, ep, eh, W, ef, y.footer, k.footer.firstPage, X, I]),
                    ej = (0, r.useMemo)(() => (0, p.F5)(ex).columns, [ex]);
                (0, r.useLayoutEffect)(() => {
                    eb && (0, g.RW)({
                        data: y,
                        theme: k,
                        pages: eb,
                        breaks: ej
                    })
                }, [eb, ej, y, k]);
                let ew = null == d ? void 0 : d.onBreaks;
                (0, r.useLayoutEffect)(() => {
                    ew && Object.keys(z).length > 0 && ew(ej)
                }, [ew, ej, z]);
                let ek = null == d ? void 0 : d.onPages;
                (0, r.useLayoutEffect)(() => {
                    ek && Object.keys(z).length > 0 && ek(ex.length)
                }, [ek, ex.length, z]);
                let eC = null == d ? void 0 : d.onMeasured;
                (0, r.useLayoutEffect)(() => {
                    eC && eg && eC({
                        input: eg,
                        blocks: R.blocks
                    })
                }, [eC, eg, R.blocks]);
                let eE = (0, r.useMemo)(() => {
                        if (!eb) return null;
                        let e = (0, h.u)(eb);
                        return eb.map((t, n) => {
                            if (t.over) return {
                                kind: "over",
                                unit: t.columns ? "column" : "page"
                            };
                            let l = e[n];
                            return null === l ? null : {
                                kind: "short",
                                ... function(e, t, n, l) {
                                    var r, i, a, o, s;
                                    let c = e.columns.length > 1 && 1 === l;
                                    return {
                                        top: n.marginY + (null != (o = null == (r = e.span) ? void 0 : r.height) ? o : 0) + (null != (s = null == (a = t.columns) || null == (i = a[l]) ? void 0 : i.used) ? s : t.used),
                                        left: n.marginX + (c ? n.colW + n.gutter : 0),
                                        width: e.columns.length > 1 ? c ? n.colWRight : n.colW : n.contentW
                                    }
                                }(ex[n], t, W, l)
                            }
                        })
                    }, [eb, ex, W]),
                    eS = (0, r.useMemo)(() => {
                        let e = new Map;
                        return "two-flow" === R.mode && e.set(R.header.id, R.header), R.blocks.forEach(t => e.set(t.id, t)), e
                    }, [R]),
                    eA = function(e, t, n, l, i) {
                        let a = (0, tA.MZ)(e),
                            o = (0, tA.QH)(e),
                            s = (0, r.useRef)(t);
                        s.current = t;
                        let c = (0, r.useMemo)(() => new Map([...o].map(e => {
                                let [t, r] = e;
                                return [t, r.map(e => (function(e, t, n, l) {
                                    let r = { ...t,
                                            sections: [e.section]
                                        },
                                        i = T(r, n, l).blocks.filter(t => "header" !== t.kind && (e.whole || "section-header" !== t.kind) && (!e.only || t.id === e.only));
                                    return {
                                        key: e.key,
                                        blocks: i,
                                        data: r
                                    }
                                })(e, s.current, n, l))]
                            })), [o, n, l]),
                            d = (0, r.useMemo)(() => {
                                let e = new Map;
                                if (0 === c.size) return e;
                                let t = [...i.values()];
                                for (let [d, u] of c) {
                                    var n, l, r, a, o, s;
                                    if (lf(d)) {
                                        e.set(d, [...null != (r = e.get(d)) ? r : [], ...u]);
                                        continue
                                    }
                                    let c = d.indexOf(":"),
                                        f = d.slice(c + 1),
                                        p = d.startsWith("end:") ? null != (a = null == (n = t.filter(e => e.sectionId === f).at(-1)) ? void 0 : n.id) ? a : "" : d.startsWith("after:") && null != (o = null == (l = t.filter(e => e.id === f || e.entryId === f).at(-1)) ? void 0 : l.id) ? o : f;
                                    if (!i.has(p)) continue;
                                    let h = "".concat(d.startsWith("before:") ? "before" : "after", ":").concat(p);
                                    e.set(h, [...null != (s = e.get(h)) ? s : [], ...u])
                                }
                                return e
                            }, [c, i]);
                        return (0, r.useMemo)(() => 0 === a.size && 0 === d.size ? lp : {
                            added: a,
                            ghosts: d
                        }, [a, d])
                    }(!!d, y, L, I.basePx, eS),
                    eN = (0, tA.iw)(!!d),
                    eI = (0, r.useRef)(null),
                    eM = (0, r.useRef)(null);
                (0, r.useEffect)(() => {
                    if (d) return;
                    let e = () => {
                            var e, t, n;
                            let l = window.getSelection(),
                                r = l && l.rangeCount > 0 ? l.getRangeAt(0).startContainer : null,
                                i = r && (null == (e = r instanceof Element ? r : r.parentElement) ? void 0 : e.closest("[data-edit-id]")),
                                a = i && (null == (t = eI.current) ? void 0 : t.contains(i)) ? (0, D.R$)(i) : null;
                            if (!i || !a) {
                                eM.current = null;
                                return
                            }
                            eM.current = {
                                el: i,
                                editId: null != (n = i.dataset.editId) ? n : "",
                                ...a
                            }
                        },
                        t = e => {
                            var t;
                            let n = e.target;
                            n instanceof HTMLElement && n === (null == (t = eM.current) ? void 0 : t.el) && queueMicrotask(() => {
                                var e;
                                n.isConnected && (null == (e = eM.current) ? void 0 : e.el) === n && (eM.current = null)
                            })
                        },
                        n = t => {
                            var n;
                            t.target instanceof Node && (null == (n = eI.current) ? void 0 : n.contains(t.target)) && e()
                        };
                    return document.addEventListener("selectionchange", e), document.addEventListener("input", n, !0), document.addEventListener("focusout", t, !0), () => {
                        document.removeEventListener("selectionchange", e), document.removeEventListener("input", n, !0), document.removeEventListener("focusout", t, !0)
                    }
                }, [d]), (0, r.useLayoutEffect)(() => {
                    var e;
                    let t = eM.current;
                    if (d || eo || !t || t.el.isConnected || document.activeElement !== document.body) return;
                    eM.current = null;
                    let n = null == (e = eI.current) ? void 0 : e.querySelector('[data-edit-id="'.concat(CSS.escape(t.editId), '"]'));
                    n && (n.focus({
                        preventScroll: !0
                    }), (0, D.NA)(n, t), (0, P.c8)())
                }, [ex, d, eo]);
                let eT = (0, i.FR)((0, i.MS)(i.AN, lg)),
                    eL = (0, s.useEditor)(e => e.undo),
                    eR = (0, r.useRef)(null),
                    eP = (0, r.useRef)(!1),
                    eD = (0, r.useRef)(y);
                eD.current = y;
                let eF = (0, r.useRef)(null),
                    eO = (0, r.useCallback)(e => {
                        let t = eI.current;
                        if (!t) return;
                        let n = null,
                            l = () => {
                                var l, r, i;
                                if (!n) return;
                                lj = q(t, eD.current, e);
                                let a = eD.current.sections.some(t => t.id === e) && null != (l = function(e, t) {
                                        let [n, l] = _(e);
                                        return n && l ? t < (n.right + l.left) / 2 ? "main" : "side" : null
                                    }(t, n.x)) ? l : void 0,
                                    o = function(e, t, n, l) {
                                        let r = (0, F.C1)(t, n);
                                        if (!r) return null;
                                        let i = $(t, n),
                                            a = r.findIndex(e => e.id === n),
                                            o = [];
                                        return r.filter(e => e.id !== n).forEach((n, r) => {
                                            let a;
                                            a = n.id, (void 0 === l || "section" !== i || (0, x.uV)(t.sections.find(e => e.id === a)) === l) && V(e, i, n.id).forEach((e, t) => o.push({
                                                index: r,
                                                ...e,
                                                first: 0 === t
                                            }))
                                        }), {
                                            slabs: o,
                                            axis: "detail" === i ? "x" : "y",
                                            index: a
                                        }
                                    }(t, eD.current, e, a);
                                if (!o) return;
                                let s = null != (r = function(e, t, n) {
                                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "y";
                                    if (0 === e.length) return null;
                                    let r = e => "y" === l ? [e.top, e.bottom] : [e.left, e.right],
                                        i = e => "y" === l ? [e.left, e.right] : [e.top, e.bottom],
                                        a = "y" === l ? n : t,
                                        o = "y" === l ? t : n,
                                        s = e.filter(e => 0 === O(...i(e), o)),
                                        c = s.length > 0 ? s : e,
                                        d = null,
                                        u = 1 / 0;
                                    for (let e of c) {
                                        let t = s.length > 0 ? O(...r(e), a) : Math.hypot(O(...r(e), a), O(...i(e), o));
                                        t < u && (u = t, d = e)
                                    }
                                    if (!d) return null;
                                    let [f, p] = r(d), h = d.first && a < (f + p) / 2;
                                    return d.index + +!h
                                }(o.slabs, n.x, n.y, o.axis)) ? r : a ? o.index : null;
                                null !== s && (0, F.NU)(eD.current, e, s, a) && (eP.current = !0, A(t => {
                                    let {
                                        data: n
                                    } = t;
                                    (0, F.Q2)(n, e, s, a)
                                }, null != (i = eR.current) ? i : void 0, {
                                    held: !0
                                }))
                            },
                            r = e => {
                                n = {
                                    x: e.clientX,
                                    y: e.clientY
                                }, l()
                            };
                        window.addEventListener("pointermove", r, {
                            capture: !0,
                            passive: !0
                        }), window.addEventListener("scroll", l, {
                            capture: !0,
                            passive: !0
                        }), eF.current = () => {
                            window.removeEventListener("pointermove", r, {
                                capture: !0
                            }), window.removeEventListener("scroll", l, {
                                capture: !0
                            }), eF.current = null
                        }
                    }, [A]),
                    eW = (0, r.useCallback)(e => {
                        ! function(e) {
                            if (ly = null, !e) return;
                            let t = e.target,
                                n = t instanceof Element ? t.closest(".re-drag-handle") : null;
                            if (!n) return;
                            let l = n.getBoundingClientRect();
                            (l.width || l.height) && (ly = {
                                event: e,
                                left: l.left,
                                top: l.top
                            })
                        }(e.activatorEvent);
                        let t = String(e.active.id);
                        lj = eI.current ? q(eI.current, eD.current, t) : null, eR.current = "drag:".concat(t, ":").concat(Date.now()), eP.current = !1, ec.current = (0, p.F5)(ed.current), eO(t), es(t), s.useEditor.getState().setDragging(!0)
                    }, [eO]);
                (0, r.useEffect)(() => {
                    if (eo) return document.body.dataset.rsDragging = "", () => {
                        delete document.body.dataset.rsDragging
                    }
                }, [eo]), (0, r.useEffect)(() => () => {
                    var e;
                    null == (e = eF.current) || e.call(eF), s.useEditor.getState().setDragging(!1)
                }, []);
                let eH = (0, r.useCallback)(e => {
                        var t;
                        null == (t = eF.current) || t.call(eF), es(null), eR.current = null, lb(), s.useEditor.getState().setDragging(!1);
                        let n = String(e.active.id);
                        if (eD.current.basics.details.some(e => e.id === n)) return;
                        let l = R.blocks.find(e => e.entryId === n || e.id === n);
                        l && S(l.id)
                    }, [S, R]),
                    ez = (0, r.useCallback)(() => {
                        var e;
                        null == (e = eF.current) || e.call(eF), eP.current && eL(), eP.current = !1, es(null), eR.current = null, lb(), s.useEditor.getState().setDragging(!1)
                    }, [eL]),
                    eB = (0, Y.rZ)(y, k),
                    eq = (0, s.useEditor)(e => e.dragging),
                    {
                        resettle: e_
                    } = (0, Y.fp)(eI, eo ? "".concat(eB, "|held") : eB, C, {
                        quiet: null !== eo || eq,
                        mode: k.layout.mode
                    });
                (0, r.useEffect)(() => {
                    if (d || "undefined" == typeof document || !document.fonts) return;
                    let e = document.fonts,
                        t = () => e_(s.useEditor.getState().zoom);
                    return e.addEventListener("loadingdone", t), () => e.removeEventListener("loadingdone", t)
                }, [d, e_]);
                let e$ = { ...Y.Ie,
                    fontFamily: I.fontFamily,
                    fontSize: I.basePx,
                    lineHeight: I.lineHeight,
                    "--re-text": I.colors.text
                };
                return (0, l.jsxs)(i.Mp, {
                    sensors: eT,
                    collisionDetection: lx,
                    accessibility: U.nV,
                    onDragStart: eW,
                    onDragEnd: eH,
                    onDragCancel: ez,
                    children: [(0, l.jsx)(G.jq.Provider, {
                        value: el,
                        children: (0, l.jsx)(lI, {
                            picture: !!d,
                            children: (0, l.jsx)(G.xe.Provider, {
                                value: ex,
                                children: (0, l.jsx)(lS, {
                                    children: (0, l.jsxs)("div", {
                                        ref: eI,
                                        className: "resume-doc editable",
                                        style: d ? { ...e$,
                                            pointerEvents: "none"
                                        } : e$,
                                        inert: !!d,
                                        onClick: e => {
                                            let t = window.getSelection();
                                            t && !t.isCollapsed && e.currentTarget.contains(t.anchorNode) || S(null)
                                        },
                                        onClickCapture: e => {
                                            let t = e.target;
                                            !d && e.currentTarget.contains(t) && t.closest("a[href]") && e.preventDefault()
                                        },
                                        onDragStart: e => {
                                            d || e.preventDefault()
                                        },
                                        children: [!d && (0, l.jsx)(J.J, {
                                            ink: !0
                                        }), !d && (0, l.jsx)(lT, {
                                            doc: eI,
                                            landed: e_
                                        }), (0, l.jsx)(lh.Provider, {
                                            value: eA,
                                            children: (ev ? ex.slice(ey, ey + 1) : ex).map((e, t) => {
                                                var n;
                                                let r = ey + t;
                                                return (0, l.jsxs)(lR, {
                                                    geo: W,
                                                    zoom: C,
                                                    index: t,
                                                    note: null != (n = null == eE ? void 0 : eE[r]) ? n : null,
                                                    grows: eN,
                                                    children: [(0, l.jsx)(lP, {
                                                        page: e,
                                                        streams: R,
                                                        geo: W,
                                                        blockMap: eS,
                                                        data: y,
                                                        rsLight: I,
                                                        carrying: eo,
                                                        carryingSection: eu
                                                    }), (0, l.jsx)(lu, {
                                                        data: y,
                                                        rs: I,
                                                        firstPage: k.footer.firstPage,
                                                        marginX: W.marginX,
                                                        marginY: W.marginY,
                                                        pageIndex: r,
                                                        pageCount: ex.length
                                                    })]
                                                }, r)
                                            })
                                        })]
                                    })
                                })
                            })
                        })
                    }), (0, l.jsx)(i.Hd, {
                        dropAnimation: null,
                        modifiers: lw,
                        style: lk,
                        children: eo && !y.basics.details.some(e => e.id === eo) ? (0, l.jsxs)("span", {
                            className: "rs-drag-chip no-print",
                            children: [(0, l.jsx)(o.A, {
                                className: "h-3.5 w-3.5 shrink-0"
                            }), function(e, t, n) {
                                let l = e.sections.find(e => e.id === n);
                                if (l) return (0, c.tX)(l.title.trim(), t.section.case) || "Section";
                                for (let t of e.sections) {
                                    var r;
                                    let e = null == (r = (0, F.C4)(t)) ? void 0 : r.find(e => e.id === n);
                                    if (e) return e.position || e.organization || e.institution || e.name || e.title || "Entry";
                                    if ("skills" === t.type)
                                        for (let e of t.entries) {
                                            let t = e.skills.find(e => e.id === n);
                                            if (t) return t.name || "Skill"
                                        }
                                }
                                return "Block"
                            }(y, k, eo)]
                        }) : null
                    }), (0, l.jsxs)("div", {
                        ref: H,
                        "aria-hidden": !0,
                        className: "resume-doc re-measure editable",
                        style: {
                            position: "absolute",
                            visibility: "hidden",
                            pointerEvents: "none",
                            left: -1e5,
                            top: 0,
                            zIndex: -1,
                            ...e$
                        },
                        children: [(0, l.jsx)(G.jq.Provider, {
                            value: en,
                            children: (0, l.jsxs)(i.Mp, {
                                children: [Q.map(e => {
                                    let {
                                        id: t,
                                        block: n,
                                        width: r,
                                        rs: i
                                    } = e;
                                    return (0, l.jsx)("div", {
                                        "data-mid": t,
                                        className: n.tabled ? "re-tabled" : void 0,
                                        style: {
                                            width: r
                                        },
                                        children: (0, l.jsx)(ls, {
                                            block: n,
                                            data: y,
                                            rs: i
                                        })
                                    }, t)
                                }), (0, l.jsx)("div", {
                                    "data-mid-end": "",
                                    style: {
                                        height: 0
                                    }
                                })]
                            })
                        }), (0, l.jsx)("div", {
                            "data-footer-probe": "",
                            style: {
                                position: "relative",
                                width: W.contentW,
                                height: 0
                            },
                            children: (0, l.jsx)(lu, {
                                data: y,
                                rs: I,
                                firstPage: !0,
                                marginX: 0,
                                marginY: W.marginY,
                                pageIndex: 1,
                                pageCount: 2
                            })
                        })]
                    })]
                })
            });

            function lT(e) {
                let {
                    doc: t,
                    landed: n
                } = e, l = (0, s.useEditor)(e => e.zoom);
                return (0, r.useLayoutEffect)(() => {
                    let e = t.current;
                    if (!e) return;
                    e.querySelectorAll(":scope > .re-page-wrap, :scope > .re-page-break, :scope > .re-page-wrap > .resume-page").forEach(e => e.style.setProperty("--rs-z", String(l)));
                    let r = e.querySelector(":scope > .re-page-wrap"),
                        i = 0,
                        a = () => {
                            cancelAnimationFrame(i), i = requestAnimationFrame(() => n(l))
                        },
                        o = r && Math.abs(parseFloat(getComputedStyle(r).getPropertyValue("--rs-z")) - l) > 1e-4;
                    if (!r || !o) return a(), () => cancelAnimationFrame(i);
                    let s = e => {
                        e.target === r && "--rs-z" === e.propertyName && a()
                    };
                    return r.addEventListener("transitionend", s), r.addEventListener("transitioncancel", s), () => {
                        cancelAnimationFrame(i), r.removeEventListener("transitionend", s), r.removeEventListener("transitioncancel", s)
                    }
                }, [t, l, n]), null
            }

            function lL(e) {
                let {
                    room: t,
                    next: n
                } = e, r = (0, s.useEditor)(e => e.zoom);
                return t.width * r < 90 ? null : (0, l.jsxs)("p", {
                    className: "no-print re-page-note is-in-room",
                    role: "note",
                    style: {
                        "--rs-z": r,
                        top: "calc(".concat(t.top + 16, "px * var(--rs-z))"),
                        left: "calc(".concat(t.left, "px * var(--rs-z))"),
                        width: "calc(".concat(t.width, "px * var(--rs-z))")
                    },
                    children: ["What comes next is too long for the space left here, so it starts on page ", n, ". Shorten it, or split it in two, to use this space."]
                })
            }

            function lR(e) {
                let {
                    geo: t,
                    zoom: n,
                    index: i,
                    note: a = null,
                    grows: o = !1,
                    children: s
                } = e, c = {
                    "--rs-z": n
                }, d = (0, r.useRef)(null), [u, f] = (0, r.useState)(null);
                return (0, r.useLayoutEffect)(() => {
                    let e = d.current;
                    if (!o || !e) return f(null);
                    let n = () => f(e.offsetHeight > t.pageHeight + .5 ? e.offsetHeight : null);
                    n();
                    let l = new ResizeObserver(n);
                    return l.observe(e), () => l.disconnect()
                }, [o, t.pageHeight]), (0, l.jsxs)(l.Fragment, {
                    children: [i > 0 && (0, l.jsxs)("div", {
                        className: "no-print re-page-break",
                        "aria-hidden": !0,
                        "data-flip": "page:".concat(i, "#break"),
                        style: { ...c,
                            width: "calc(".concat(t.pageWidth, "px * var(--rs-z))"),
                            marginInline: "auto",
                            marginBottom: "calc(24px * var(--rs-z))"
                        },
                        children: [(0, l.jsx)("span", {}), (0, l.jsxs)("span", {
                            className: "re-page-break-label",
                            children: ["Page ", i + 1]
                        }), (0, l.jsx)("span", {})]
                    }), (0, l.jsxs)("div", {
                        className: "re-page-wrap no-print-mb",
                        "data-flip": "page:".concat(i),
                        style: { ...c,
                            width: "calc(".concat(t.pageWidth, "px * var(--rs-z))"),
                            height: "calc(".concat(null != u ? u : t.pageHeight, "px * var(--rs-z))"),
                            marginInline: "auto",
                            marginBottom: "calc(28px * var(--rs-z))",
                            position: "relative"
                        },
                        children: [(0, l.jsx)("div", {
                            ref: d,
                            className: "resume-page",
                            style: { ...c,
                                width: t.pageWidth,
                                height: o ? "auto" : t.pageHeight,
                                minHeight: t.pageHeight,
                                transform: "scale(var(--rs-z))",
                                transformOrigin: "top left",
                                position: "relative"
                            },
                            children: s
                        }), (null == a ? void 0 : a.kind) === "over" && (0, l.jsxs)("p", {
                            className: "no-print re-page-note",
                            role: "note",
                            "data-page-over": !0,
                            children: ["Something on this page is taller than a ", a.unit, ", and its end is cut off. Shorten it, or split it into two."]
                        }), (null == a ? void 0 : a.kind) === "short" && (0, l.jsx)(lL, {
                            room: a,
                            next: i + 2
                        })]
                    })]
                })
            }

            function lP(e) {
                var t, n, i, a, o, s;
                let {
                    page: c,
                    streams: d,
                    geo: u,
                    blockMap: f,
                    data: p,
                    rsLight: h,
                    carrying: m,
                    carryingSection: g
                } = e, x = {
                    carrying: m,
                    carryingSection: g
                }, {
                    setHover: v,
                    setBeside: y
                } = (0, r.useContext)(lE), b = {
                    onMouseMove: e => {
                        let t = e.currentTarget;
                        y(function(e, t) {
                            var n, l, r, i, a;
                            if (lA(e, t)) return null;
                            let o = t => !!t && e.contains(t),
                                s = t.clientX,
                                c = (0, L.PL)(e);
                            if (c.some(e => e.left <= s && s <= e.right)) return null;
                            let d = null,
                                u = null;
                            for (let r of e.querySelectorAll("[data-flip]")) {
                                if (o(null != (l = null == (n = r.parentElement) ? void 0 : n.closest("[data-flip]")) ? l : null)) continue;
                                let e = r.getBoundingClientRect();
                                t.clientY < e.top || t.clientY > e.bottom || (e.left > s && (!d || e.left < d.edge) && (d = {
                                    wrap: r,
                                    edge: e.left
                                }), e.right < s && (!u || e.right > u.edge) && (u = {
                                    wrap: r,
                                    edge: e.right
                                }))
                            }
                            let f = (e, t) => c.some(n => n.left > e && n.right < t);
                            d && f(s, d.edge) && (d = null), u && f(u.edge, s) && (u = null);
                            let p = e => (0, R.$$)((0, L.$v)(e, c));
                            return d && "left" === p(d.wrap) ? null != (r = d.wrap.dataset.flip) ? r : null : u && "right" === p(u.wrap) ? null != (i = u.wrap.dataset.flip) ? i : null : null != (a = null == d ? void 0 : d.wrap.dataset.flip) ? a : null
                        }(t, e)), lA(t, e) || function(e, t) {
                            let n = t => !!t && e.contains(t),
                                l = !1,
                                r = !1;
                            for (let o of e.querySelectorAll("[data-flip]")) {
                                var i, a;
                                if (n(null != (a = null == (i = o.parentElement) ? void 0 : i.closest("[data-flip]")) ? a : null)) continue;
                                let e = o.getBoundingClientRect();
                                if (!(t.clientX < e.left) && !(t.clientX > e.right) && (e.bottom <= t.clientY ? l = !0 : e.top >= t.clientY && (r = !0), l && r)) return !0
                            }
                            return !1
                        }(t, e) || v(null)
                    },
                    onMouseLeave: () => {
                        y(null), v(null)
                    }
                };
                if ("single" === d.mode) return (0, l.jsx)("div", {
                    "data-col": "full",
                    style: {
                        padding: "".concat(u.marginY, "px ").concat(u.marginX, "px"),
                        height: "100%"
                    },
                    ...b,
                    children: (0, l.jsx)(lF, {
                        ids: null != (a = null == (i = c.columns[0]) ? void 0 : i.blockIds) ? a : [],
                        blockMap: f,
                        data: p,
                        rs: h,
                        ...x
                    })
                });
                let j = null != (o = null == (t = c.columns.find(e => "main" === e.stream)) ? void 0 : t.blockIds) ? o : [],
                    w = null != (s = null == (n = c.columns.find(e => "side" === e.stream)) ? void 0 : n.blockIds) ? s : [],
                    {
                        span: k
                    } = c;
                return (0, l.jsxs)("div", {
                    style: {
                        padding: "".concat(u.marginY, "px ").concat(u.marginX, "px"),
                        height: "100%"
                    },
                    ...b,
                    children: [k && (0, l.jsx)("div", {
                        "data-col": "span",
                        style: {
                            minHeight: k.height - k.gap,
                            marginBottom: k.gap
                        },
                        children: (0, l.jsx)(lF, {
                            ids: k.blockIds,
                            blockMap: f,
                            data: p,
                            rs: h,
                            ...x
                        })
                    }), (0, l.jsxs)("div", {
                        style: {
                            display: "flex",
                            gap: u.gutter,
                            alignItems: "flex-start"
                        },
                        children: [(0, l.jsxs)("div", {
                            "data-col": "main",
                            style: {
                                width: u.colW
                            },
                            children: [k && (0, l.jsx)(lm, {
                                place: "column:main",
                                rs: h
                            }), (0, l.jsx)(lF, {
                                ids: j,
                                blockMap: f,
                                data: p,
                                rs: h,
                                ...x
                            }), lD(k, p, "main", g)]
                        }), (0, l.jsxs)("div", {
                            "data-col": "side",
                            style: {
                                width: u.colWRight
                            },
                            children: [k && (0, l.jsx)(lm, {
                                place: "column:side",
                                rs: h
                            }), (0, l.jsx)(lF, {
                                ids: w,
                                blockMap: f,
                                data: p,
                                rs: h,
                                ...x
                            }), lD(k, p, "side", g)]
                        })]
                    })]
                })
            }

            function lD(e, t, n, r) {
                return !e || !r || t.sections.some(e => !e.hidden && (0, x.uV)(e) === n) ? null : (0, l.jsx)("div", {
                    className: "re-column-drop",
                    "aria-hidden": !0,
                    children: "Drop here to move it to this column"
                })
            }

            function lF(e) {
                var t, n;
                let {
                    ids: i,
                    blockMap: a,
                    data: o,
                    rs: s,
                    carrying: c,
                    carryingSection: u
                } = e, f = (0, G.MJ)(), {
                    hover: p,
                    setHover: h,
                    beside: m
                } = (0, r.useContext)(lC), g = (0, r.useContext)(lh), x = f && (null == (t = a.get(f)) ? void 0 : t.kind) === "section-header" ? a.get(f).sectionId : null, v = (0, r.useRef)(null), y = (0, r.useRef)(null), b = (e, t, n) => {
                    var l, r, o;
                    let s, d, u, p;
                    if (!e) return;
                    let h = () => {
                        e.classList.remove("is-on"), delete e.dataset.on, e.style.transitionDuration = ""
                    };
                    if (!t || c || !n && t.sectionId && t.sectionId === x) return h();
                    let m = e.closest(".resume-page");
                    if (!m) return h();
                    let g = e => m.querySelector('[data-flip="'.concat(CSS.escape(e), '"]')),
                        v = e => {
                            let t = 0,
                                n = 0,
                                l = e;
                            for (; l && l !== m;) t += l.offsetTop, n += l.offsetLeft, l = l.offsetParent;
                            return l === m ? {
                                top: t,
                                left: n,
                                width: e.offsetWidth,
                                height: e.offsetHeight
                            } : null
                        },
                        y = !n && ("section-header" === t.kind || !!t.boxless),
                        b = !!t.tabled;
                    if (n && ("section-header" === t.kind || t.boxless)) return h();
                    if (y && t.sectionId) {
                        let e = i.filter(e => {
                                var n;
                                return (null == (n = a.get(e)) ? void 0 : n.sectionId) === t.sectionId
                            }),
                            n = e.length ? g(e[0]) : null,
                            o = e.length ? g(e[e.length - 1]) : null,
                            c = n && v(n),
                            f = o && v(o);
                        if (!c || !f) return h();
                        let m = a.get(i[i.indexOf(e[e.length - 1]) + 1]);
                        b ? (s = c.top, d = f.top + f.height + 1, u = c.left, p = c.width) : (s = c.top - lN(null != (r = null == (l = a.get(e[0])) ? void 0 : l.marginTop) ? r : 0), d = f.top + f.height + (m ? lN(m.marginTop) : 9), u = c.left - 5, p = c.width + 10)
                    } else {
                        if (!i.includes(t.id)) return h();
                        let e = null == (o = g(t.id)) ? void 0 : o.querySelector(":scope > .re-block");
                        if (!e || !n && t.id === f || e.querySelector(".re-field.is-selected")) return h();
                        let l = v(e);
                        if (!l) return h();
                        s = l.top, d = l.top + l.height + (b && "header" !== t.kind ? 1 : 0), u = l.left, p = l.width
                    }
                    e.classList.toggle("is-tabled", b), e.classList.toggle("is-unruled", b && !y && "header" === t.kind);
                    let j = !e.classList.contains("is-on");
                    j && (e.style.transition = "none");
                    let w = y ? "sec:".concat(t.sectionId) : "blk:".concat(t.id);
                    e.style.transitionDuration = e.dataset.on === w ? "".concat(300, "ms") : "", e.dataset.on = w, e.classList.add("is-on"), e.style.transform = "translate(".concat(u, "px, ").concat(s, "px)"), e.style.width = "".concat(p, "px"), e.style.height = "".concat(Math.max(0, d - s), "px"), j && (e.offsetHeight, e.style.transition = "")
                };
                (0, r.useEffect)(() => {
                    b(v.current, p, !1)
                }), (0, r.useEffect)(() => {
                    b(y.current, f && a.get(f) || null, !0)
                });
                let j = null,
                    w = i.map((e, t) => {
                        var n;
                        let f, m = a.get(e);
                        if (!m) return null;
                        let v = 0 === t,
                            y = !v && !!m.rule && (null == j ? void 0 : j.kind) === "entry" && j.sectionId === m.sectionId,
                            b = v ? 0 : m.marginTop,
                            w = null !== ((f = m.sectionId) && f === x ? "selected" : null),
                            k = w ? a.get(i[t + 1]) : void 0,
                            C = w && (!j || j.sectionId !== m.sectionId),
                            E = w && (!k || k.sectionId !== m.sectionId),
                            S = w && m.tabled ? {
                                "--grp-top": "0px",
                                "--grp-bottom": E ? "".concat(-1, "px") : "0px"
                            } : w ? {
                                "--grp-top": C ? "".concat(-lN(m.marginTop), "px") : "".concat(-b / 2, "px"),
                                "--grp-bottom": E ? "".concat(-(k ? lN(k.marginTop) : 9), "px") : "".concat(-(null != (n = null == k ? void 0 : k.marginTop) ? n : 0) / 2, "px")
                            } : {},
                            A = (0, l.jsxs)("div", {
                                "data-flip": e,
                                "data-sec": m.sectionId,
                                "data-entry": "entry" === m.kind && m.entryId !== e ? m.entryId : void 0,
                                className: (0, d.cn)((null == p ? void 0 : p.id) === e && "re-hovered", m.tabled && "re-tabled", w && "re-grp", w && C && "re-grp-first", w && E && "re-grp-last", (c === e || !!c && m.entryId === c || !!u && m.sectionId === u) && "re-carrying"),
                                "data-mark": ((e, t) => {
                                    let {
                                        added: n
                                    } = e;
                                    return n.has(t.id) || !!t.entryId && n.has(t.entryId) || !!t.sectionId && n.has(t.sectionId)
                                })(g, m) ? "new" : void 0,
                                onMouseOver: e => {
                                    e.stopPropagation(), h(m)
                                },
                                style: {
                                    position: w || y ? "relative" : void 0,
                                    ...S,
                                    marginTop: b
                                },
                                children: [y && (0, l.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: "re-sep",
                                    style: {
                                        top: -b / 2,
                                        borderTopColor: "rgba(0,0,0,0.16)"
                                    }
                                }), (0, l.jsx)(ls, {
                                    block: m,
                                    data: o,
                                    rs: s
                                })]
                            }, e);
                        return j = m, (0, l.jsxs)(r.Fragment, {
                            children: [(0, l.jsx)(lm, {
                                place: "before:".concat(e),
                                rs: s
                            }), A, (0, l.jsx)(lm, {
                                place: "after:".concat(e),
                                rs: s
                            })]
                        }, e)
                    });
                return (0, l.jsxs)(G.Mr.Provider, {
                    value: null != (n = null == p ? void 0 : p.id) ? n : m,
                    children: [w, (0, l.jsx)("div", {
                        ref: v,
                        className: "re-hl-box no-print",
                        "aria-hidden": !0
                    }), (0, l.jsx)("div", {
                        ref: y,
                        className: "re-hl-box re-sel-box no-print",
                        "aria-hidden": !0
                    })]
                })
            }
        },
        19938: (e, t, n) => {
            n.d(t, {
                Ht: () => c,
                Oo: () => d,
                di: () => i,
                x$: () => r
            });
            var l = n(12115);
            let r = (0, l.createContext)(null);

            function i(e) {
                let t = (0, l.useContext)(r);
                return null === t ? null : "".concat(t, "\0").concat(e)
            }
            let a = new Map;

            function o(e, t) {
                let n = {
                    value: t
                };
                a.set(e, n), setTimeout(() => {
                    a.get(e) === n && a.delete(e)
                }, 300)
            }

            function s(e) {
                let t = a.get(e);
                return t ? (a.delete(e), t) : null
            }

            function c(e, t) {
                let [n, r] = (0, l.useState)(t), i = (0, l.useRef)(n);
                return (0, l.useLayoutEffect)(() => {
                    i.current = n
                }, [n]), (0, l.useLayoutEffect)(() => {
                    if (null === e) return;
                    let t = s("state\0".concat(e));
                    return t && (i.current = t.value, r(t.value)), () => o("state\0".concat(e), i.current)
                }, [e]), [n, r]
            }

            function d(e, t) {
                (0, l.useLayoutEffect)(() => {
                    if (null === t) return;
                    let n = e.current,
                        l = () => !document.activeElement || document.activeElement === document.body,
                        r = 0;
                    return n && s("focus\0".concat(t)) && l() && (n.focus({
                        preventScroll: !0
                    }), document.activeElement !== n && (r = requestAnimationFrame(() => {
                        r = 0, l() && n.focus({
                            preventScroll: !0
                        })
                    }))), () => {
                        cancelAnimationFrame(r), n && (0 !== r || document.activeElement === n && n.matches(":focus-visible")) && o("focus\0".concat(t), !0)
                    }
                }, [e, t])
            }
        },
        22102: (e, t, n) => {
            n.d(t, {
                G6: () => v.a,
                Id: () => j,
                U3: () => k,
                aJ: () => w,
                cQ: () => b.a,
                fw: () => r.a,
                hr: () => g.a
            });
            var l = n(91256),
                r = n.n(l),
                i = n(84016),
                a = n.n(i),
                o = n(62209),
                s = n.n(o),
                c = n(36697),
                d = n.n(c),
                u = n(74242),
                f = n.n(u),
                p = n(38091),
                h = n.n(p),
                m = n(3983),
                g = n.n(m),
                x = n(50788),
                v = n.n(x),
                y = n(32922),
                b = n.n(y);
            let j = [r().variable, a().variable, s().variable, d().variable, f().variable, h().variable, g().variable, v().variable, b().variable].join(" "),
                w = [{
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

            function k(e) {
                var t, n;
                return null != (n = null == (t = w.find(t => t.id === e)) ? void 0 : t.stack) ? n : w[0].stack
            }
        },
        24228: (e, t, n) => {
            n.d(t, {
                Oc: () => h,
                pO: () => p,
                q_: () => g
            });
            var l = n(48264),
                r = n(12332),
                i = n(3538),
                a = n(29633),
                o = n(89442),
                s = n(53842),
                c = n(24533),
                d = n(6613),
                u = n(78435),
                f = n(29829);
            let p = {
                    summary: i.A,
                    experience: a.A,
                    education: o.A,
                    skills: s.A,
                    projects: c.A,
                    achievements: d.A,
                    certifications: u.A,
                    custom: f.A
                },
                h = "Untitled section",
                m = [{
                    type: "summary",
                    label: "Summary",
                    hint: "Short professional intro"
                }, {
                    type: "experience",
                    label: "Experience",
                    hint: "Roles & accomplishments"
                }, {
                    type: "education",
                    label: "Education",
                    hint: "Degrees & schools"
                }, {
                    type: "projects",
                    label: "Projects",
                    hint: "Personal or work projects"
                }, {
                    type: "skills",
                    label: "Skills",
                    hint: "Skills & languages"
                }, {
                    type: "achievements",
                    label: "Achievements",
                    hint: "Awards & highlights"
                }, {
                    type: "certifications",
                    label: "Certifications",
                    hint: "Licenses & courses"
                }, {
                    type: "custom",
                    label: "Custom",
                    hint: "Anything else"
                }];

            function g(e, t) {
                let n = (0, l.Lj)(e);
                return "standard" === n.id ? m.map(e => ({
                    key: e.type,
                    ...e
                })) : n.presets.filter(n => (0, r.t)(e, n.type, t.includes(n.type))).map((e, t) => {
                    var n, r;
                    return {
                        key: "".concat(t, ":").concat(e.title),
                        type: e.type,
                        title: e.title,
                        label: e.title,
                        hint: null != (r = null == (n = (0, l.oT)(e.type)) ? void 0 : n.label) ? r : ""
                    }
                })
            }
        },
        30794: (e, t, n) => {
            n.d(t, {
                RQ: () => i,
                W_: () => l,
                jK: () => r
            });
            let l = e => "https://www.google.com/s2/favicons?domain=".concat(encodeURIComponent(e), "&sz=64"),
                r = "printReady",
                i = (e, t) => "".concat(e, ":").concat(t)
        },
        30911: (e, t, n) => {
            n.d(t, {
                Zm: () => T
            });
            var l = n(95155),
                r = n(12115),
                i = n(67048),
                a = n(44615),
                o = n(3829),
                s = n(80003),
                c = n(97239),
                d = n(3538),
                u = n(80430),
                f = n(61283),
                p = n(64689),
                h = n(64269);

            function m(e) {
                var t, n;
                if (!e || 0 === e.rangeCount) return null;
                let l = e.anchorNode,
                    r = l instanceof Element ? l : null != (t = null == l ? void 0 : l.parentElement) ? t : null;
                return null != (n = null == r ? void 0 : r.closest("[data-rich='true']")) ? n : null
            }

            function g(e) {
                let t = null == e ? void 0 : e.current;
                return t ? t.matches("[data-rich='true']") ? t : t.querySelector("[data-rich='true']") : null
            }

            function x(e) {
                let t = window.getSelection();
                if (m(t) === e) return;
                e.focus();
                let n = document.createRange();
                n.selectNodeContents(e), n.collapse(!1), null == t || t.removeAllRanges(), null == t || t.addRange(n)
            }

            function v(e) {
                let {
                    children: t,
                    onClick: n,
                    label: r,
                    active: i,
                    disabled: a,
                    className: o
                } = e;
                return (0, l.jsx)("button", {
                    type: "button",
                    "aria-label": r,
                    "data-tip": r,
                    "aria-pressed": i,
                    disabled: a,
                    onClick: n,
                    className: (0, h.cn)("rs-tip grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors disabled:opacity-35", i ? "bg-white/15 text-white" : "text-white/80 hover:text-white", o),
                    children: t
                })
            }
            var y = n(91008),
                b = n(4788),
                j = n(84112),
                w = n(92319),
                k = n(3070),
                C = n(61073),
                E = n(82280),
                S = n(64983);
            let A = "#rs-link";

            function N(e, t) {
                let n = [...e.querySelectorAll("a")];
                return {
                    host: e,
                    places: t.map(e => n.indexOf(e)),
                    count: n.length
                }
            }

            function I(e) {
                let {
                    host: t,
                    places: n,
                    count: l
                } = e, r = t.querySelectorAll("a");
                return r.length === l ? n.flatMap(e => {
                    var t;
                    return null != (t = r[e]) ? t : []
                }) : []
            }

            function M(e) {
                let {
                    scope: t,
                    link: n,
                    linkable: i
                } = e, [a, o] = (0, r.useState)(!1), [s, c] = (0, r.useState)(""), d = (0, r.useRef)(null), u = (0, r.useRef)(null), [f, p] = (0, r.useState)(0), h = (0, r.useRef)(null), x = (0, r.useRef)(null), y = (0, r.useRef)(null), [M, T] = (0, E.wN)();
                (0, r.useLayoutEffect)(() => {
                    let e = u.current;
                    if (!e) return;
                    let t = () => p(e.offsetWidth);
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []), (0, r.useEffect)(() => {
                    var e;
                    a && (null == (e = d.current) || e.focus())
                }, [a]);
                let L = a || !!n;
                (0, r.useEffect)(() => {
                    var e;
                    if (a) return;
                    c(null != (e = null == n ? void 0 : n.getAttribute("href")) ? e : "");
                    let t = null == n ? void 0 : n.closest("[data-rich='true']");
                    x.current = n && t ? N(t, [n]) : null
                }, [n, a]);
                let R = e => {
                        let t = h.current;
                        t && (I(t).forEach(t => t.setAttribute("href", e)), t.host.dispatchEvent(new Event("input", {
                            bubbles: !0
                        })))
                    },
                    P = () => {
                        let e = h.current;
                        e && (I(e).forEach(e => e.replaceWith(...e.childNodes)), e.host.dispatchEvent(new Event("input", {
                            bubbles: !0
                        })))
                    },
                    D = (e, t) => {
                        h.current = e, y.current = t, e.host.setAttribute(k._, ""), o(!0)
                    },
                    F = e => {
                        var t;
                        let n = e && s !== (null != (t = y.current) ? t : "") && !(0, S.Vm)(s);
                        n && T();
                        let l = h.current;
                        l && (e && !n ? s.trim() || P() : null === y.current ? P() : R(y.current), l.host.removeAttribute(k._)), h.current = null, o(!1)
                    },
                    O = (0, r.useRef)(F);
                return O.current = F, (0, r.useEffect)(() => () => {
                    h.current && O.current(!0)
                }, []), (0, l.jsxs)("span", {
                    className: "inline-flex items-center",
                    children: [(0, l.jsx)(v, {
                        label: L ? "Edit the link" : "Add a link",
                        active: L,
                        disabled: !L && !i,
                        className: M ? E.Iu : void 0,
                        onClick: () => {
                            var e;
                            a ? F(!0) : n ? null == (e = d.current) || e.focus() : (() => {
                                let e = g(t);
                                if (t && !e) return;
                                let n = window.getSelection(),
                                    l = null != e ? e : m(n);
                                if (!l || !n || n.isCollapsed || m(n) !== l) return;
                                document.execCommand("createLink", !1, A);
                                let r = [...l.querySelectorAll('a[href="'.concat(A, '"]'))];
                                r.length && (c(""), D(N(l, r), null), R(""))
                            })()
                        },
                        children: (0, l.jsx)(b.A, {
                            className: "h-3.5 w-3.5"
                        })
                    }), (0, l.jsx)("span", {
                        className: "rs-epill-fanwrap",
                        "data-open": L ? "" : void 0,
                        inert: !L,
                        style: {
                            "--rs-grow-w": "".concat(L ? f : 0, "px")
                        },
                        children: (0, l.jsxs)("span", {
                            ref: u,
                            className: "relative shrink-0 pl-1",
                            children: [(0, l.jsx)("input", {
                                ref: d,
                                type: "url",
                                inputMode: "url",
                                spellCheck: !1,
                                "aria-label": "Link address",
                                [k.D]: "",
                                value: s,
                                placeholder: "https://…",
                                onMouseDown: e => e.stopPropagation(),
                                onFocus: () => {
                                    var e;
                                    if (a || !n) return;
                                    let t = n.closest("[data-rich='true']"),
                                        l = n.isConnected && t ? N(t, [n]) : x.current;
                                    l && D(l, null != (e = n.getAttribute("href")) ? e : "")
                                },
                                onChange: e => {
                                    var t, n;
                                    c(e.target.value);
                                    let l = e.target.value.trim();
                                    R((0, S.Vm)(l) ? l ? null != (n = (0, j.jd)(l)) ? n : l : "" : null != (t = y.current) ? t : "")
                                },
                                onKeyDown: e => {
                                    e.stopPropagation(), (0, C.b)(e.nativeEvent) || ("Enter" === e.key && F(!0), "Escape" === e.key && F(!1))
                                },
                                onBlur: () => {
                                    a && F(!0)
                                },
                                className: "w-[168px] rounded-md bg-white/10 py-1 pl-2 pr-7 text-caption text-white outline-none placeholder:text-white/35"
                            }), (0, l.jsx)(w.b, {
                                url: s
                            })]
                        })
                    })]
                })
            }

            function T(e) {
                let {
                    block: t,
                    className: n,
                    scope: b
                } = e, j = function(e) {
                    let [t, n] = (0, r.useState)(() => ({
                        bold: !1,
                        italic: !1,
                        underline: !1,
                        link: null,
                        linkable: !1,
                        list: null,
                        align: "left"
                    }));
                    return (0, r.useEffect)(() => {
                        let t = () => {
                            let t = function(e) {
                                let t = e => {
                                        try {
                                            return document.queryCommandState(e)
                                        } catch (e) {
                                            return !1
                                        }
                                    },
                                    n = window.getSelection(),
                                    l = m(n),
                                    r = g(e),
                                    i = r ? l === r : null != l,
                                    a = null != r ? r : l,
                                    o = a ? function(e) {
                                        var t;
                                        let n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
                                            acceptNode: e => e.nodeType === Node.TEXT_NODE || "BR" === e.tagName ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                                        });
                                        for (let l = null == (t = n.nextNode()) ? void 0 : t.parentElement; l && l !== e; l = l.parentElement)
                                            if (l.style.textAlign) return l.style.textAlign;
                                        return ""
                                    }(a) : void 0;
                                return {
                                    bold: i && t("bold"),
                                    italic: i && t("italic"),
                                    underline: i && t("underline"),
                                    link: i ? function(e, t) {
                                        var n, l;
                                        if (!e || !t || 0 === e.rangeCount) return null;
                                        let r = e.anchorNode,
                                            i = r instanceof Element ? r : null != (n = null == r ? void 0 : r.parentElement) ? n : null,
                                            a = null != (l = null == i ? void 0 : i.closest("a")) ? l : null;
                                        return a && t.contains(a) ? a : null
                                    }(n, a) : null,
                                    linkable: i && !!n && !n.isCollapsed,
                                    list: i ? t("insertUnorderedList") ? "bullet" : t("insertOrderedList") ? "ordered" : null : null,
                                    align: "center" === o || "right" === o || "justify" === o ? o : "left"
                                }
                            }(e);
                            n(e => e.bold === t.bold && e.italic === t.italic && e.underline === t.underline && e.link === t.link && e.linkable === t.linkable && e.list === t.list && e.align === t.align ? e : t)
                        };
                        return t(), document.addEventListener("selectionchange", t), () => document.removeEventListener("selectionchange", t)
                    }, [e]), t
                }(b), w = (e, t) => (function(e, t, n) {
                    let l = g(n);
                    if (n && !l) return;
                    l && x(l);
                    let r = m(window.getSelection()),
                        i = "insertUnorderedList" === e ? "UL" : "insertOrderedList" === e ? "OL" : null;
                    r && i && (0, y.ft)(r, i) || document.execCommand(e, !1, t), null == r || r.dispatchEvent(new Event("input", {
                        bubbles: !0
                    }))
                })(e, t, b);
                return (0, l.jsxs)("div", {
                    onMouseDown: e => e.preventDefault(),
                    className: (0, h.cn)("flex items-center gap-0.5", n),
                    children: [(0, l.jsx)(v, {
                        label: "Bold",
                        active: j.bold,
                        onClick: () => w("bold"),
                        children: (0, l.jsx)(i.A, {
                            className: "h-3.5 w-3.5"
                        })
                    }), (0, l.jsx)(v, {
                        label: "Italic",
                        active: j.italic,
                        onClick: () => w("italic"),
                        children: (0, l.jsx)(a.A, {
                            className: "h-3.5 w-3.5"
                        })
                    }), (0, l.jsx)(v, {
                        label: "Underline",
                        active: j.underline,
                        onClick: () => w("underline"),
                        children: (0, l.jsx)(o.A, {
                            className: "h-3.5 w-3.5"
                        })
                    }), (0, l.jsx)(M, {
                        scope: b,
                        link: j.link,
                        linkable: j.linkable
                    }), t && (0, l.jsxs)(l.Fragment, {
                        children: [(0, l.jsx)(R, {}), (0, l.jsx)(L, {
                            resting: "bullet",
                            value: j.list,
                            options: [{
                                value: "bullet",
                                label: "Bullet list",
                                icon: (0, l.jsx)(s.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }, {
                                value: "ordered",
                                label: "Numbered list",
                                icon: (0, l.jsx)(c.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }],
                            onPick: e => w("bullet" === e ? "insertUnorderedList" : "insertOrderedList")
                        }), (0, l.jsx)(R, {}), (0, l.jsx)(L, {
                            resting: "left",
                            value: j.align,
                            options: [{
                                value: "left",
                                label: "Align left",
                                icon: (0, l.jsx)(d.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }, {
                                value: "center",
                                label: "Align center",
                                icon: (0, l.jsx)(u.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }, {
                                value: "right",
                                label: "Align right",
                                icon: (0, l.jsx)(f.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }, {
                                value: "justify",
                                label: "Justify",
                                icon: (0, l.jsx)(p.A, {
                                    className: "h-3.5 w-3.5"
                                })
                            }],
                            onPick: e => (function(e, t) {
                                let n = g(t);
                                if (t && !n) return;
                                n && x(n);
                                let l = window.getSelection(),
                                    r = m(l);
                                if (!r) return;
                                let i = function(e) {
                                    let t = 1 === e.childNodes.length ? e.firstElementChild : null;
                                    return t && "DIV" === t.tagName && t.style.textAlign ? t : null
                                }(r);
                                for (let e of r.querySelectorAll("[style]")) {
                                    var a;
                                    e !== i && e.style.textAlign && (e.style.removeProperty("text-align"), (null == (a = e.getAttribute("style")) ? void 0 : a.trim()) || e.removeAttribute("style"))
                                }
                                if (i) {
                                    i.style.textAlign = e, r.dispatchEvent(new Event("input", {
                                        bubbles: !0
                                    }));
                                    return
                                }
                                let o = l && l.rangeCount > 0 ? l.getRangeAt(0) : null,
                                    s = o ? {
                                        sc: o.startContainer,
                                        so: o.startOffset,
                                        ec: o.endContainer,
                                        eo: o.endOffset
                                    } : null,
                                    c = document.createElement("div");
                                for (c.style.textAlign = e; r.firstChild;) c.appendChild(r.firstChild);
                                if (r.appendChild(c), r.dispatchEvent(new Event("input", {
                                        bubbles: !0
                                    })), s && l) {
                                    let e = document.createRange();
                                    e.setStart(s.sc === r ? c : s.sc, s.so), e.setEnd(s.ec === r ? c : s.ec, s.eo), l.removeAllRanges(), l.addRange(e)
                                }
                            })(e, b)
                        })]
                    })]
                })
            }

            function L(e) {
                let {
                    value: t,
                    resting: n,
                    options: r,
                    onPick: i
                } = e, a = null != t ? t : n;
                return (0, l.jsx)("div", {
                    className: "rs-toolgroup flex items-center",
                    children: r.map(e => (0, l.jsx)("button", {
                        type: "button",
                        "aria-label": e.label,
                        "data-tip": e.label,
                        "aria-pressed": t === e.value,
                        "data-resting": e.value === a || void 0,
                        onClick: () => i(e.value),
                        className: (0, h.cn)("rs-toolgroup-item rs-tip grid h-7 place-items-center rounded-lg transition-colors", t === e.value ? "bg-white/15 text-white" : "text-white/80 hover:text-white"),
                        children: e.icon
                    }, e.value))
                })
            }

            function R() {
                return (0, l.jsx)("div", {
                    className: "mx-0.5 h-5 w-px shrink-0 bg-white/15"
                })
            }
        },
        40435: (e, t, n) => {
            n.d(t, {
                Cg: () => a,
                H5: () => s,
                IR: () => o,
                VZ: () => r,
                oo: () => i
            });
            let l = "rs:open-panel",
                r = "design:typography",
                i = "design:headings",
                a = "panel:add-section";

            function o(e, t) {
                window.dispatchEvent(new CustomEvent(l, {
                    detail: {
                        id: e,
                        field: t
                    }
                }))
            }

            function s(e) {
                let t = t => {
                    let {
                        id: n,
                        field: l
                    } = t.detail;
                    e(n, l)
                };
                return window.addEventListener(l, t), () => window.removeEventListener(l, t)
            }
        },
        44189: (e, t, n) => {
            n.d(t, {
                Hk: () => s,
                Xu: () => o,
                Y0: () => d,
                nV: () => u
            });
            var l = n(17787),
                r = n(61277),
                i = n(26567),
                a = n(8229);
            let o = e => "column:".concat(e);

            function s(e) {
                var t;
                return null != (t = r.El.find(t => o(t) === e)) ? t : null
            }

            function c(e, t) {
                if (e.sections.some(e => e.id === t) || s(t)) return "sections";
                if (e.basics.details.some(e => e.id === t)) return "details";
                for (let l of e.sections) {
                    var n;
                    if (null == (n = (0, i.C4)(l)) ? void 0 : n.some(e => e.id === t)) return "entries:".concat(l.id);
                    if ("skills" === l.type) {
                        let e = l.entries.find(e => e.skills.some(e => e.id === t));
                        if (e) return "skills:".concat(e.id)
                    }
                }
                return null
            }
            let d = e => {
                    let t = a.useEditor.getState().data,
                        n = c(t, String(e.active.id));
                    if (!n) return (0, l.fp)(e);
                    let r = e.droppableContainers.filter(e => c(t, String(e.id)) === n);
                    return (0, l.fp)({ ...e,
                        droppableContainers: r
                    })
                },
                u = {
                    screenReaderInstructions: {
                        draggable: "Press the up or down arrow key to move this one place. Drag it with the pointer to put it anywhere."
                    }
                }
        },
        44421: (e, t, n) => {
            n.d(t, {
                $q: () => c,
                wy: () => s
            });
            var l = n(95155),
                r = n(12115),
                i = n(1330),
                a = n(64269),
                o = n(76085);

            function s(e) {
                let {
                    label: t,
                    children: n,
                    value: s,
                    min: c,
                    max: d,
                    step: u,
                    suffix: f,
                    onChange: p,
                    format: h,
                    parse: m
                } = e, g = h ? h(s) : "".concat(s).concat(null != f ? f : ""), [x, v] = (0, r.useState)(null), y = (0, r.useRef)(null), b = (0, r.useRef)({}), j = (0, r.useRef)(s);
                j.current = s;
                let w = e => Math.round(1e3 * Math.min(d, Math.max(c, e))) / 1e3,
                    k = e => m ? m(e) : parseFloat(e.replace(/[^0-9.-]/g, "")),
                    C = (e, t) => {
                        let n = w(e + t * u);
                        return n !== j.current && (p(n), !0)
                    };
                (0, r.useLayoutEffect)(() => {
                    var e;
                    null === x && document.activeElement === y.current && (null == (e = y.current) || e.select())
                }, [g, x]);
                let E = (0, r.useRef)(!1),
                    S = (0, r.useRef)({
                        x: 0,
                        y: 0
                    }),
                    A = e => ({
                        onPointerDown: t => {
                            E.current = !1, S.current = {
                                x: t.clientX,
                                y: t.clientY
                            };
                            var n = "mouse" === t.pointerType;
                            N();
                            let l = () => {
                                E.current = !0, C(j.current, e) || N()
                            };
                            w(j.current + e * u) !== j.current && (n && l(), b.current.t = setTimeout(() => {
                                n || l(), b.current.i = setInterval(l, 55)
                            }, 380))
                        },
                        onPointerMove: e => {
                            "mouse" === e.pointerType || 8 > Math.hypot(e.clientX - S.current.x, e.clientY - S.current.y) || (N(), E.current = !0)
                        },
                        onClick: t => {
                            let n = E.current;
                            E.current = !1, n && 0 !== t.detail || C(j.current, e)
                        }
                    }),
                    N = () => {
                        b.current.t && clearTimeout(b.current.t), b.current.i && clearInterval(b.current.i), b.current = {}
                    };
                (0, r.useEffect)(() => N, []);
                let I = (0, r.useRef)(!1),
                    M = "grid h-7 w-7 [@media(hover:none)]:h-9 [@media(hover:none)]:w-9 shrink-0 place-items-center rounded-md text-[15px] leading-none text-white/50 transition-colors hover:text-white disabled:opacity-30";
                return (0, l.jsxs)("div", {
                    className: "flex items-center justify-between gap-3 py-1.5",
                    children: [(0, l.jsx)("div", {
                        className: "min-w-0 flex-1",
                        children: null != n ? n : (0, l.jsx)("span", {
                            className: "text-caption text-white/75",
                            children: t
                        })
                    }), (0, l.jsxs)("div", {
                        className: "relative flex shrink-0 items-center rounded-lg bg-white/[0.06] p-0.5",
                        children: [(0, l.jsx)(i.J, {}), (0, l.jsx)("button", {
                            type: "button",
                            "aria-label": "Decrease ".concat(t),
                            disabled: s <= c,
                            ...A(-1),
                            onPointerUp: N,
                            onPointerLeave: N,
                            onPointerCancel: N,
                            className: M,
                            children: "−"
                        }), (0, l.jsx)("input", {
                            type: "text",
                            inputMode: "decimal",
                            "aria-label": "".concat(t, " value"),
                            ref: y,
                            value: null != x ? x : g,
                            onChange: e => v(e.target.value),
                            onFocus: e => e.currentTarget.select(),
                            onBlur: () => {
                                if (v(null), I.current) {
                                    I.current = !1;
                                    return
                                }
                                if (null === x) return;
                                let e = k(x);
                                if (!Number.isFinite(e)) return;
                                let t = w(e);
                                t !== s && p(t)
                            },
                            onKeyDown: e => {
                                if ((0, o.q)(e, null !== x && x !== g), "Enter" === e.key) e.preventDefault(), e.currentTarget.blur();
                                else if ("Escape" === e.key) e.preventDefault(), v(null), I.current = !0, e.currentTarget.blur();
                                else if ("ArrowUp" === e.key || "ArrowDown" === e.key) {
                                    e.preventDefault();
                                    let t = null === x ? NaN : k(x);
                                    v(null), C(Number.isFinite(t) ? w(t) : j.current, "ArrowUp" === e.key ? 1 : -1)
                                }
                            },
                            className: (0, a.cn)("w-[46px] rounded-md bg-transparent px-0 py-0.5 text-center text-caption tabular-nums", "text-white/70 outline-none transition-colors", "hover:text-white focus:bg-white/10 focus:text-white")
                        }), (0, l.jsx)("button", {
                            type: "button",
                            "aria-label": "Increase ".concat(t),
                            disabled: s >= d,
                            ...A(1),
                            onPointerUp: N,
                            onPointerLeave: N,
                            onPointerCancel: N,
                            className: M,
                            children: "+"
                        })]
                    })]
                })
            }

            function c(e) {
                let {
                    options: t,
                    value: n,
                    onChange: r,
                    compact: o = !1
                } = e;
                return (0, l.jsxs)("div", {
                    className: (0, a.cn)("relative flex bg-white/5", o ? "gap-0.5 rounded-lg p-0.5" : "gap-1 rounded-xl p-1"),
                    children: [(0, l.jsx)(i.J, {}), t.map(e => (0, l.jsx)("button", {
                        type: "button",
                        title: e.title,
                        onClick: () => r(e.value),
                        className: (0, a.cn)("flex flex-1 items-center justify-center text-caption font-medium transition", o ? "rounded-md px-2 py-[3px]" : "rounded-lg px-2 py-1.5", n === e.value ? "bg-white/15 text-white shadow-sm" : "text-white/55 hover:text-white/80"),
                        children: e.label
                    }, e.value))]
                })
            }
        },
        45106: (e, t, n) => {
            n.d(t, {
                H: () => b,
                I: () => j
            });
            var l = n(95155),
                r = n(12115),
                i = n(8229),
                a = n(74361),
                o = n(26567),
                s = n(59314),
                c = n(14644),
                d = n(40435),
                u = n(99601),
                f = n(79380),
                p = n(48264);

            function h(e) {
                var t;
                let {
                    rows: n
                } = e, r = n.length > 3 ? 4 : 5, i = (null != (t = n[0]) ? t : []).some(e => "center" === e.align);
                return (0, l.jsx)("svg", {
                    viewBox: "0 0 24 18",
                    width: "20",
                    height: "15",
                    "aria-hidden": !0,
                    fill: "none",
                    children: n.map((e, t) => {
                        var a;
                        let o = e.filter(e => "flow" === e.align),
                            s = 2 === o.length && o.length === e.length && t === n.length - 1,
                            c = s || i && o.length === e.length,
                            d = c ? [] : o,
                            u = null != (a = e.find(e => "center" === e.align)) ? a : null,
                            f = e.filter(e => "right" === e.align),
                            p = c ? o : [...d, ...u ? [u] : [], ...f],
                            h = p.reduce((e, t) => e + t.w, 0) + 2 * Math.max(0, p.length - 1),
                            m = h > 22 ? 22 / h : 1,
                            g = e => e.w * m,
                            x = [],
                            v = 1;
                        for (let e of d) x.push({
                            x: v,
                            bar: e
                        }), v += g(e) + 2;
                        if (u && x.push({
                                x: (24 - g(u)) / 2,
                                bar: u
                            }), c)
                            if (s || 2 === o.length) {
                                let e = Math.min(1, 10 / Math.max(o[0].w, o[1].w)),
                                    t = o[0].w * e,
                                    n = o[1].w * e;
                                x.push({
                                    x: 11 - t,
                                    bar: { ...o[0],
                                        w: t
                                    }
                                }), x.push({
                                    x: 13,
                                    bar: { ...o[1],
                                        w: n
                                    }
                                })
                            } else {
                                let e = (24 - (o.reduce((e, t) => e + g(t), 0) + 2 * Math.max(0, o.length - 1))) / 2;
                                for (let t of o) x.push({
                                    x: e,
                                    bar: t
                                }), e += g(t) + 2
                            }
                        let y = 23;
                        for (let e of [...f].reverse()) y -= g(e), x.push({
                            x: y,
                            bar: e
                        }), y -= 2;
                        let b = c && 2 === o.length;
                        return x.map((e, n) => (0, l.jsx)("rect", {
                            x: e.x,
                            y: t * r + 1.5,
                            width: b ? e.bar.w : g(e.bar),
                            height: 0 === t ? 2.6 : 2,
                            rx: 1,
                            fill: "currentColor",
                            opacity: 0 === t ? .95 : .6
                        }, "".concat(t, "-").concat(n)))
                    })
                })
            }
            let m = (e, t, n) => (0, l.jsx)("rect", {
                    x: e,
                    y: t,
                    width: n,
                    height: 2.6,
                    rx: 1,
                    fill: "currentColor",
                    opacity: .95
                }),
                g = (e, t, n) => (0, l.jsx)("rect", {
                    x: e,
                    y: t,
                    width: n,
                    height: 2,
                    rx: 1,
                    fill: "currentColor",
                    opacity: .6
                }),
                x = e => (0, l.jsx)("circle", {
                    cx: 3,
                    cy: e,
                    r: 1,
                    fill: "currentColor",
                    opacity: .55
                }),
                v = {
                    grouped: (0, l.jsxs)(l.Fragment, {
                        children: [m(1, 1.5, 9), g(1, 6, 22), m(1, 10.5, 7), g(1, 15, 18)]
                    }),
                    rows: (0, l.jsxs)(l.Fragment, {
                        children: [m(1, 2, 7), g(10, 2.3, 13), m(1, 7.5, 7), g(10, 7.8, 13), m(1, 13, 7), g(10, 13.3, 13)]
                    }),
                    bullets: (0, l.jsxs)(l.Fragment, {
                        children: [m(1, 1.5, 9), x(8), g(6, 7, 14), x(13.5), g(6, 12.5, 11)]
                    })
                };

            function y(e) {
                let {
                    shape: t
                } = e;
                return (0, l.jsx)("svg", {
                    viewBox: "0 0 24 18",
                    width: "20",
                    height: "15",
                    "aria-hidden": !0,
                    fill: "none",
                    children: v[t]
                })
            }

            function b(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                return "skills" === e ? (0, l.jsx)(y, {
                    shape: t.id
                }) : (0, l.jsx)(h, {
                    rows: (0, a.fD)("header" === e ? "basics" : e, t, n).rows.filter(e => e.some(e => "photo" !== e.field)).slice(0, 4).map(e => e.filter(e => "photo" !== e.field).slice(0, 2).map(e => {
                        var t;
                        let n;
                        return {
                            w: "description" === (t = e.field) ? 20 : "dates" === t || "gpa" === t || "location" === t ? 6 : 12,
                            align: "right" === (n = e.anchor) ? "right" : "center" === n ? "center" : "flow"
                        }
                    }))
                })
            }

            function j(e) {
                let {
                    sectionId: t
                } = e, {
                    commit: n
                } = (0, u.VE)(), h = (0, i.useEditor)(i.templateIdOf), m = (0, i.useEditor)(e => "center" === e.theme.header.align), g = "basics" === t, x = (0, i.useEditor)(e => g ? void 0 : e.data.sections.find(e => e.id === t)), v = g ? "header" : x && !(0, p.if)(x.type) ? (0, a.cQ)(x.type) : null, y = (0, i.useEditor)(e => v ? e.theme.arrangements[v] : void 0), j = (0, i.useEditor)(e => g ? (0, s.l)(e.data.basics.details).map(e => e.id).join(",") : ""), w = (0, r.useMemo)(() => j ? j.split(",") : [], [j]), k = (0, r.useMemo)(() => v && y ? (0, a.VI)(v, y, m) : null, [v, y, m]), C = (0, r.useMemo)(() => x && y ? (0, c.O)(x, y, h) : void 0, [x, y, h]);
                return (g || x) && v ? (0, l.jsx)(l.Fragment, {
                    children: (0, a.f)(v, h, m).map(e => {
                        let t = null == C ? void 0 : C.get(e.id);
                        return (0, l.jsx)(f.at, {
                            label: e.label,
                            active: (null == k ? void 0 : k.id) === e.id,
                            idle: t && "header" !== v ? (0, c.M)(t, v) : void 0,
                            icon: b(v, e, w),
                            onClick: () => t ? (0, d.IR)(t.entryId, t.needs[0]) : n(t => {
                                let {
                                    theme: n
                                } = t;
                                return (0, o.Fk)(n, v, e.id, h)
                            }, "arrangement:".concat(e.id, ":").concat(v))
                        }, e.id)
                    })
                }) : null
            }
        },
        45946: (e, t, n) => {
            n.d(t, {
                A7: () => i,
                QV: () => f,
                b7: () => a,
                qm: () => c,
                yd: () => u,
                yh: () => d
            });
            var l = n(26567);
            let r = /^\s*(?:[•◦▪▫●○■□‣⁃∙·➢➤►▸▶◆◇♦❖✓✔→\uF0B7\uF0A7\uF076\uF0D8\uF0FC\uF06E\uF06C]\uFE0F?\s*|(?:[*\-–]|(\d{1,2}[.)]))\s+)/;

            function i(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                    n = document.createElement("template");
                n.innerHTML = e;
                let l = function e(t) {
                        let n = [],
                            l = null;
                        for (let r of [...t.childNodes]) {
                            if (r instanceof HTMLElement && /^(DIV|P|UL|OL)$/.test(r.tagName)) {
                                l = null, !s(r) && [...r.children].some(e => "BR" === e.tagName && e !== r.lastElementChild) ? n.push(...e(r)) : n.push(r);
                                continue
                            }
                            if (r instanceof HTMLBRElement) {
                                l || n.push(document.createElement("div")), l = null;
                                continue
                            }
                            l || (l = document.createElement("div"), n.push(l)), l.append(r)
                        }
                        return n
                    }(n.content),
                    i = l.some(e => {
                        var t;
                        return !s(e) && r.test(null != (t = e.textContent) ? t : "")
                    }),
                    a = l.filter(e => {
                        var t;
                        return !s(e) && (null != (t = e.textContent) ? t : "").trim()
                    }).length;
                if (!(i || t && (a > 1 || l.some(s)))) return null;
                let c = document.createElement("div"),
                    d = null,
                    u = null;
                for (let e of l) {
                    var f;
                    if (s(e)) {
                        t ? (d = o(c, d, t)).append(...e.children) : (c.append(e), d = null), u = null;
                        continue
                    }
                    let n = null != (f = e.textContent) ? f : "",
                        l = r.exec(n),
                        i = u && function(e, t) {
                            var n;
                            return /^[a-z]/.test(t.trimStart()) && !/[.!?:;]\s*$/.test(null != (n = e.textContent) ? n : "")
                        }(u, n) ? u : null;
                    if (l || t && n.trim() && !i) {
                        l && function(e, t) {
                            let n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                                l = t;
                            for (let e = n.nextNode(); e && l > 0; e = n.nextNode()) {
                                let t = Math.min(l, e.data.length);
                                e.data = e.data.slice(t), l -= t
                            }
                        }(e, l[0].length);
                        let n = document.createElement("li");
                        n.append(...e.childNodes), (d = o(c, d, null != t ? t : (null == l ? void 0 : l[1]) ? "OL" : "UL")).append(n), u = n;
                        continue
                    }
                    if (!d && !t || n.trim()) {
                        if (i) {
                            i.append(" ", ...e.childNodes);
                            continue
                        }
                        d = null, u = null, c.append(e)
                    }
                }
                return c.innerHTML
            }

            function a(e) {
                return e.split(/\r?\n/).map(e => "<div>".concat(e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") || "<br>", "</div>")).join("")
            }

            function o(e, t, n) {
                if ((null == t ? void 0 : t.tagName) === n) return t;
                let l = document.createElement(n);
                return e.append(l), l
            }

            function s(e) {
                return "UL" === e.tagName || "OL" === e.tagName
            }

            function c(e) {
                let t = i(e, "UL");
                if (null === t) return null;
                let n = document.createElement("template");
                n.innerHTML = t;
                let l = [];
                for (let e of n.content.querySelectorAll("li")) {
                    var r;
                    let t = e.cloneNode(!0);
                    for (let e of t.querySelectorAll("ul, ol")) e.remove();
                    (null != (r = t.textContent) ? r : "").trim() && l.push(t.innerHTML)
                }
                return l.length > 0 ? l : null
            }

            function d(e, t, n) {
                let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e => !e.trim();
                if (t.length < 2) return null;
                let r = l(e) ? [] : [e];
                return {
                    items: [...r, ...t, ...l(n) ? [] : [n]],
                    last: r.length + t.length - 1
                }
            }

            function u(e) {
                if (!/\n/.test(e.trim())) return null;
                let t = e.split(/\r?\n/).flatMap(e => (0, l.es)(e.replace(r, "")));
                return t.length > 0 ? t : null
            }

            function f(e) {
                let t = u(e);
                return !!t && (document.execCommand("insertText", !1, t.join(", ")), !0)
            }
        },
        46446: (e, t, n) => {
            n.d(t, {
                A_: () => h,
                Dz: () => p,
                GN: () => g,
                LF: () => d,
                _v: () => m,
                sF: () => f
            });
            var l = n(79232),
                r = n(42149),
                i = n(12757),
                a = n(41897),
                o = n(47930),
                s = n(84112),
                c = n(48264);
            let d = "Section title",
                u = e => "string" == typeof e.id ? e.id : null;

            function f(e) {
                let t = e.basics;
                return !(t.name.trim() || t.role.trim() || t.details.some(e => e.value.trim())) && e.sections.every(e => {
                    if ("summary" === e.type) return (0, i.lS)(e.description);
                    let t = (0, c.oT)(e.type);
                    return t ? e.entries.every(e => (0, l.hU)(e, t.entries)) : e.entries.every(t => (0, l.D)(e.type, t))
                })
            }

            function p(e) {
                let t = JSON.parse(JSON.stringify(e));
                return function(e) {
                    let t = new Set(e.sections.filter(h));
                    for (let t of function(e, t) {
                            let n = [],
                                f = e.basics;
                            for (let e of ["name", "role"]) {
                                let t = (0, r.bk)("basics", e);
                                (0, l.C8)(f, e) && !f[e].trim() && n.push({
                                    label: t,
                                    owner: null,
                                    hide: () => (0, l._5)(f, e, !1)
                                })
                            }
                            for (let e of f.details) {
                                var p;
                                if (!(0, l.SP)(e) || e.value.trim()) continue;
                                let t = (0, s.Dw)(null != (p = e.url) ? p : "");
                                n.push({
                                    label: (0, r.bk)("basics", e.id, f.details),
                                    owner: e.id,
                                    hide: t ? () => void(e.value = t) : () => (0, l.oN)(e, !1)
                                })
                            }
                            for (let t of e.sections) {
                                if (!(0, l.SP)(t)) continue;
                                t.title.trim() || n.push({
                                    label: d,
                                    owner: t.id,
                                    hide: () => {
                                        t.title = (0, c.eR)(t)
                                    }
                                });
                                let e = (0, c.oT)(t.type);
                                if (e) {
                                    ! function e(t, n, r, i) {
                                        let o = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                                        for (let s of t) {
                                            if (!(0, l.SP)(s)) continue;
                                            let t = (0, l.X7)(s, n),
                                                c = function e(t, n) {
                                                    return (0, a.OB)(n).every(e => !(0, l.PU)(t, e.name)) && (0, a.NM)(n).every(n => (0, a.LU)(t, n).every(t => !(0, l.SP)(t) || e(t, n.of)))
                                                }(s, n);
                                            for (let e of n.fields) {
                                                let n = (0, l.C8)(s, e.name) || o && "date" !== e.kind;
                                                !("list" === e.kind || !n || (0, l.PU)(s, e.name)) && ("date" === e.kind && (r || "children" === t) || i.push({
                                                    label: e.ghost,
                                                    owner: s.id,
                                                    hide: c ? () => (0, l.oN)(s, !1) : () => (0, l._5)(s, e.name, !1)
                                                }))
                                            }
                                            for (let l of (0, a.NM)(n)) e((0, a.LU)(s, l), l.of, !!l.sharesDates && "self" === t, i, 0 === (0, a.NM)(l.of).length)
                                        }
                                    }(t.entries, e.entries, !1, n);
                                    continue
                                }
                                if ("summary" === t.type) {
                                    (0, i.lS)(t.description) && n.push({
                                        label: t.title.trim() || "Summary",
                                        owner: t.id,
                                        hide: () => (0, l.oN)(t, !1)
                                    });
                                    continue
                                }
                                let s = l.Rv[t.type];
                                for (let e of t.entries) {
                                    if (!(0, l.SP)(e)) continue;
                                    let i = (0, l.D)(t.type, e);
                                    for (let a of s) !(0, l.C8)(e, a) || (0, l.PU)(e, a) || n.push({
                                        label: (0, r.bk)(t.type, a),
                                        owner: u(e),
                                        hide: i ? () => (0, l.oN)(e, !1) : () => (0, l._5)(e, a, !1)
                                    });
                                    if ("skills" === t.type && (0, l.C8)(e, "skills") && (0, l.PU)(e, "skills")) {
                                        let t = e;
                                        for (let e of t.skills) e.name.trim() || n.push({
                                            label: o.MI,
                                            owner: t.id,
                                            hide: () => void(t.skills = t.skills.filter(t => t !== e))
                                        })
                                    }
                                }
                            }
                            return n
                        }(e)) t.hide();
                    for (let n of e.sections) h(n) && !t.has(n) && (0, l.oN)(n, !1)
                }(t), t
            }

            function h(e) {
                return !!(0, l.SP)(e) && "summary" !== e.type && e.entries.every(e => !(0, l.SP)(e))
            }

            function m(e) {
                return e.sections.filter(h).map(e => ({
                    id: e.id,
                    title: e.title.trim() || (0, c.eR)(e)
                }))
            }

            function g(e) {
                for (let t of e.sections) h(t) && (0, l.oN)(t, !1)
            }
        },
        47109: (e, t, n) => {
            n.d(t, {
                SJ: () => g,
                Sz: () => c,
                Wf: () => d,
                _f: () => m,
                bT: () => a,
                h3: () => s,
                kq: () => h,
                o9: () => i,
                ob: () => u,
                sS: () => f,
                vJ: () => p,
                xm: () => o
            });
            var l = n(71847);
            let r = "translate(-2.58 -3.09) scale(1.26)",
                i = (0, l.A)("BrandLinkedin", [
                    ["path", {
                        d: "M7.119 20.452H3.555V9h3.564v11.452z",
                        fill: "currentColor",
                        stroke: "none",
                        transform: r,
                        key: "0"
                    }],
                    ["path", {
                        d: "M5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125z",
                        fill: "currentColor",
                        stroke: "none",
                        transform: r,
                        key: "1"
                    }],
                    ["path", {
                        d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z",
                        fill: "currentColor",
                        stroke: "none",
                        transform: r,
                        key: "2"
                    }]
                ]),
                a = (0, l.A)("BrandGithub", [
                    ["path", {
                        d: "M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5",
                        key: "0"
                    }]
                ]),
                o = (0, l.A)("BrandGitlab", [
                    ["path", {
                        d: "M21 14l-9 7l-9 -7l3 -11l3 7h6l3 -7z",
                        key: "0"
                    }]
                ]),
                s = (0, l.A)("BrandYoutube", [
                    ["path", {
                        d: "M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8z",
                        key: "0"
                    }],
                    ["path", {
                        d: "M10 9l5 3l-5 3z",
                        key: "1"
                    }]
                ]),
                c = (0, l.A)("BrandInstagram", [
                    ["path", {
                        d: "M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z",
                        key: "0"
                    }],
                    ["path", {
                        d: "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",
                        key: "1"
                    }],
                    ["path", {
                        d: "M16.5 7.5v.01",
                        key: "2"
                    }]
                ]),
                d = (0, l.A)("BrandFacebook", [
                    ["path", {
                        d: "M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3",
                        key: "0"
                    }]
                ]),
                u = (0, l.A)("BrandDribbble", [
                    ["path", {
                        d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
                        key: "0"
                    }],
                    ["path", {
                        d: "M9 3.6c5 6 7 10.5 7.5 16.2",
                        key: "1"
                    }],
                    ["path", {
                        d: "M6.4 19c3.5 -3.5 6 -6.5 14.5 -6.4",
                        key: "2"
                    }],
                    ["path", {
                        d: "M3.1 10.75c5 0 9.814 -.38 15.314 -5",
                        key: "3"
                    }]
                ]),
                f = (0, l.A)("BrandFigma", [
                    ["path", {
                        d: "M15 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
                        key: "0"
                    }],
                    ["path", {
                        d: "M6 3m0 3a3 3 0 0 1 3 -3h6a3 3 0 0 1 3 3v0a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3z",
                        key: "1"
                    }],
                    ["path", {
                        d: "M9 9a3 3 0 0 0 0 6h3m-3 0a3 3 0 1 0 3 3v-15",
                        key: "2"
                    }]
                ]),
                p = (0, l.A)("BrandTwitch", [
                    ["path", {
                        d: "M4 5v11a1 1 0 0 0 1 1h2v4l4 -4h5.584c.266 0 .52 -.105 .707 -.293l2.415 -2.414c.187 -.188 .293 -.442 .293 -.708v-8.585a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1z",
                        key: "0"
                    }],
                    ["path", {
                        d: "M16 8l0 4",
                        key: "1"
                    }],
                    ["path", {
                        d: "M12 8l0 4",
                        key: "2"
                    }]
                ]),
                h = (0, l.A)("BrandSlack", [
                    ["path", {
                        d: "M12 12v-6a2 2 0 0 1 4 0v6m0 -2a2 2 0 1 1 2 2h-6",
                        key: "0"
                    }],
                    ["path", {
                        d: "M12 12h6a2 2 0 0 1 0 4h-6m2 0a2 2 0 1 1 -2 2v-6",
                        key: "1"
                    }],
                    ["path", {
                        d: "M12 12v6a2 2 0 0 1 -4 0v-6m0 2a2 2 0 1 1 -2 -2h6",
                        key: "2"
                    }],
                    ["path", {
                        d: "M12 12h-6a2 2 0 0 1 0 -4h6m-2 0a2 2 0 1 1 2 -2v6",
                        key: "3"
                    }]
                ]),
                m = (0, l.A)("BrandCodepen", [
                    ["path", {
                        d: "M3 15l9 6l9 -6l-9 -6l-9 6",
                        key: "0"
                    }],
                    ["path", {
                        d: "M3 9l9 6l9 -6l-9 -6l-9 6",
                        key: "1"
                    }],
                    ["path", {
                        d: "M3 9l0 6",
                        key: "2"
                    }],
                    ["path", {
                        d: "M21 9l0 6",
                        key: "3"
                    }],
                    ["path", {
                        d: "M12 3l0 6",
                        key: "4"
                    }],
                    ["path", {
                        d: "M12 15l0 6",
                        key: "5"
                    }]
                ]),
                g = (0, l.A)("BrandX", [
                    ["path", {
                        d: "M4 4l11.733 16h4.267l-11.733 -16z",
                        key: "0"
                    }],
                    ["path", {
                        d: "M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772",
                        key: "1"
                    }]
                ])
        },
        49339: (e, t, n) => {
            n.d(t, {
                M1: () => m,
                SN: () => p,
                jh: () => g,
                pe: () => v
            });
            var l = n(95155),
                r = n(12115),
                i = n(90430),
                a = n(30794),
                o = n(39068),
                s = n(47109),
                c = n(84112),
                d = n(59314);

            function u(e) {
                let t = (0, c.jd)(e);
                if (!t) return "";
                try {
                    return new URL(t).hostname
                } catch (e) {
                    return ""
                }
            }
            let f = [
                ["linkedin", s.o9, "LinkedIn"],
                [/(^|[\s/.])x\.com(?=[\s/]|$)/, s.SJ, "X"],
                ["twitter", s.SJ, "X"],
                ["github", s.bT, "GitHub"],
                ["gitlab", s.xm, "GitLab"],
                ["youtube", s.h3, "YouTube"],
                ["instagram", s.Sz, "Instagram"],
                ["facebook", s.Wf, "Facebook"],
                ["dribbble", s.ob, "Dribbble"],
                ["figma", s.sS, "Figma"],
                ["twitch", s.vJ, "Twitch"],
                ["slack", s.kq, "Slack"],
                ["codepen", s._f, "Codepen"]
            ];

            function p(e) {
                let t = e.trim().toLowerCase();
                return f.some(e => {
                    let [n, , l] = e;
                    return t === n || t === l.toLowerCase()
                })
            }

            function h(e) {
                var t, n;
                let l = "".concat(null != (t = e.label) ? t : "", " ").concat(null != (n = e.url) ? n : "").toLowerCase();
                return f.find(e => {
                    let [t] = e;
                    return "string" == typeof t ? l.includes(t) : t.test(l)
                })
            }

            function m(e) {
                var t, n;
                let l = null == (t = e.label) ? void 0 : t.trim();
                if (l) return l;
                let r = e.value.trim();
                return (0, d.Eb)(r) ? "Email" : (0, d.on)(r) ? "Phone" : function(e) {
                    var t, n, l;
                    let r = h(e);
                    if (r) return r[2];
                    let i = u(null != (t = e.url) ? t : "") || u("https://".concat(null != (n = e.url) ? n : ""));
                    if (!i) return "";
                    let a = null != (l = i.split(".").filter(e => e && !/^(www\d?|m|en)$/i.test(e))[0]) ? l : "";
                    return a ? a.charAt(0).toUpperCase() + a.slice(1) : ""
                }({
                    url: null != (n = e.url) ? n : (0, d.Qd)(r) ? r : "",
                    label: p(r) ? r : ""
                })
            }

            function g(e) {
                var t, n;
                let {
                    link: a,
                    style: s,
                    baseline: c = !1
                } = e, d = (0, i.F)(.95), f = c ? d : void 0, p = function(e) {
                    let [t, n] = (0, r.useState)(e);
                    return (0, r.useEffect)(() => {
                        if (t === e) return;
                        let l = setTimeout(() => n(e), 250);
                        return () => clearTimeout(l)
                    }, [e, t]), t
                }(u(null != (t = a.url) ? t : "") || u(null != (n = a.label) ? n : "")), m = h(a);
                if (m) {
                    let e = m[1];
                    return (0, l.jsx)(e, {
                        ref: f,
                        style: s
                    })
                }
                return p ? (0, l.jsx)(y, {
                    host: p,
                    style: s,
                    alignRef: f
                }, p) : (0, l.jsx)(o.A, {
                    ref: f,
                    style: s
                })
            }
            let x = new Set;

            function v() {
                x.clear()
            }

            function y(e) {
                let {
                    host: t,
                    style: n,
                    alignRef: i
                } = e, [s, c] = (0, r.useState)(() => x.has(t));
                return s ? (0, l.jsx)(o.A, {
                    ref: i,
                    style: n
                }) : (0, l.jsx)("img", {
                    ref: i,
                    src: (0, a.W_)(t),
                    alt: "",
                    draggable: !1,
                    onError: () => {
                        x.add(t), c(!0)
                    },
                    style: { ...n,
                        objectFit: "contain",
                        borderRadius: 2,
                        filter: "grayscale(1) contrast(1.1)",
                        opacity: .85
                    }
                })
            }
        },
        50226: (e, t, n) => {
            n.d(t, {
                XL: () => x,
                ar: () => v
            });
            var l = n(95155),
                r = n(12115),
                i = n(1330),
                a = n(47650),
                o = n(29829),
                s = n(86651),
                c = n(65229),
                d = n(64269),
                u = n(82280),
                f = n(23186),
                p = n(5761),
                h = n(59902),
                m = n(72362);

            function g(e) {
                let {
                    at: t,
                    popRef: n,
                    children: r
                } = e;
                return (0, a.createPortal)((0, l.jsx)("div", {
                    ref: n,
                    className: "no-print",
                    style: {
                        position: "fixed",
                        left: t.left,
                        top: t.top,
                        transform: t.above ? "translateY(-100%)" : void 0,
                        zIndex: "var(--rs-layer-popover)"
                    },
                    children: r
                }), document.body)
            }

            function x(e) {
                let {
                    field: t,
                    value: n,
                    onPick: i,
                    fallback: a,
                    openKey: s = 0
                } = e, [c, p] = (0, r.useState)(!1);
                (0, r.useEffect)(() => {
                    s && p(!0)
                }, [s]);
                let h = (0, r.useRef)(null),
                    x = (0, r.useRef)(null);
                (0, u.Wr)(x, () => p(!1), c, h), (0, f.e)(c, () => {
                    var e;
                    p(!1), null == (e = h.current) || e.focus()
                });
                let v = (0, u.U_)(h, c, t, {
                        w: 236,
                        h: 320,
                        under: 6
                    }),
                    b = (0, m.XL)(n),
                    j = null == b ? void 0 : b.Icon,
                    w = n === m.ww ? void 0 : a,
                    k = b ? "Pick an icon. Currently ".concat(b.name) : "Pick an icon";
                return (0, l.jsxs)("span", {
                    className: "relative inline-flex",
                    children: [(0, l.jsx)("button", {
                        ref: h,
                        type: "button",
                        "aria-label": k,
                        "data-tip": "Pick an icon",
                        "aria-expanded": c,
                        "aria-haspopup": "dialog",
                        onClick: () => p(e => !e),
                        className: (0, d.cn)("rs-epill-btn rs-tip", c && "is-on"),
                        children: j ? (0, l.jsx)(j, {
                            className: "h-4 w-4"
                        }) : null != w ? w : (0, l.jsx)(o.A, {
                            className: "h-4 w-4"
                        })
                    }), c && v && (0, l.jsx)(g, {
                        at: v,
                        popRef: x,
                        children: (0, l.jsx)(y, {
                            surface: "pill",
                            value: n,
                            derived: !!a,
                            onPick: e => {
                                var t;
                                p(!1), i(e), null == (t = h.current) || t.focus()
                            },
                            onClose: () => {
                                var e;
                                p(!1), null == (e = h.current) || e.focus()
                            }
                        })
                    })]
                })
            }

            function v(e) {
                let {
                    value: t,
                    onPick: n,
                    label: i,
                    fallback: a
                } = e, [s, c] = (0, r.useState)(!1), p = (0, r.useRef)(null), x = (0, r.useRef)(null);
                (0, u.Wr)(x, () => c(!1), s, p), (0, f.e)(s, () => {
                    var e;
                    c(!1), null == (e = p.current) || e.focus()
                }), (0, h.AI)() && s && c(!1);
                let v = function(e, t) {
                        let [n, l] = (0, r.useState)(null), i = (0, r.useCallback)(() => {
                            var t;
                            let n = null == (t = e.current) ? void 0 : t.getBoundingClientRect();
                            if (!n) return;
                            let r = window.innerHeight - n.bottom,
                                i = r < 320 && n.top > r,
                                a = Math.min(Math.max(8, n.left + n.width / 2 - 118), window.innerWidth - 236 - 8),
                                o = i ? n.top - 9 : n.bottom + 9;
                            l(e => e && e.left === a && e.top === o && e.above === i ? e : {
                                left: a,
                                top: o,
                                above: i
                            })
                        }, [e]);
                        return (0, r.useEffect)(() => t ? (i(), window.addEventListener("scroll", i, {
                            capture: !0,
                            passive: !0
                        }), window.addEventListener("resize", i), () => {
                            window.removeEventListener("scroll", i, {
                                capture: !0
                            }), window.removeEventListener("resize", i)
                        }) : void l(null), [t, i]), n
                    }(p, s),
                    b = (0, m.XL)(t),
                    j = null == b ? void 0 : b.Icon,
                    w = t === m.ww ? void 0 : a;
                return (0, l.jsxs)("span", {
                    className: "relative flex shrink-0",
                    children: [(0, l.jsx)("button", {
                        ref: p,
                        type: "button",
                        "aria-label": b ? "".concat(i, " icon: ").concat(b.name, ". Change it") : "Pick an icon for ".concat(i),
                        "data-tip": b ? b.name : "Pick an icon",
                        "aria-expanded": s,
                        onClick: e => {
                            e.stopPropagation(), c(e => !e)
                        },
                        className: (0, d.cn)("rs-tip rs-iconpick", !(null == v ? void 0 : v.above) && "rs-tip-up", s && "is-open", !b && !w && "is-empty"),
                        children: j ? (0, l.jsx)(j, {
                            className: "h-[14px] w-[14px]"
                        }) : null != w ? w : (0, l.jsx)(o.A, {
                            className: "h-[13px] w-[13px]"
                        })
                    }), s && v && (0, l.jsx)(g, {
                        at: v,
                        popRef: x,
                        children: (0, l.jsx)(y, {
                            value: t,
                            derived: !!a,
                            onPick: e => {
                                var t;
                                c(!1), n(e), null == (t = p.current) || t.focus()
                            },
                            onClose: () => {
                                var e;
                                c(!1), null == (e = p.current) || e.focus()
                            }
                        })
                    })]
                })
            }

            function y(e) {
                var t;
                let {
                    value: n,
                    onPick: a,
                    onClose: o,
                    derived: u = !1,
                    surface: f = "panel"
                } = e, [h, g] = (0, r.useState)(""), [x, v] = (0, r.useState)(null), y = (0, r.useRef)(null), b = (0, r.useMemo)(() => m.x.filter(e => (0, m.IC)(e, h)), [h]), j = null != (t = (0, m.XL)(null != x ? x : void 0)) ? t : (0, m.XL)(n), w = (0, p.useTouch)();
                return (0, r.useEffect)(() => {
                    var e, t;
                    w || null == (t = y.current) || null == (e = t.querySelector("input")) || e.focus()
                }, [w]), (0, r.useEffect)(() => {
                    let e = e => {
                        "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), o())
                    };
                    return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0)
                }, [o]), (0, l.jsxs)("div", {
                    ref: y,
                    role: "dialog",
                    "aria-modal": "false",
                    "aria-label": "Pick an icon",
                    className: (0, d.cn)("pop-in relative w-[236px] rounded-2xl p-2.5", "pill" === f ? "rs-pillpop" : "rs-datepop glass-strong shadow-2xl"),
                    onKeyDown: e => e.stopPropagation(),
                    children: [(0, l.jsx)(i.J, {}), (0, l.jsxs)("div", {
                        className: "mb-2 flex items-center gap-1.5 rounded-lg bg-white/[0.07] px-2",
                        children: [(0, l.jsx)(s.A, {
                            "aria-hidden": !0,
                            className: "h-3 w-3 shrink-0 text-white/40"
                        }), (0, l.jsx)("input", {
                            type: "text",
                            value: h,
                            onChange: e => g(e.target.value),
                            placeholder: "Search",
                            "aria-label": "Search icons",
                            autoComplete: "off",
                            className: "min-w-0 flex-1 border-0 bg-transparent py-[6px] text-caption text-white outline-none placeholder:text-white/30"
                        }), h && (0, l.jsx)("button", {
                            type: "button",
                            "aria-label": "Clear the search",
                            onClick: () => g(""),
                            className: "grid h-4 w-4 shrink-0 place-items-center rounded text-white/40 transition-colors hover:text-white",
                            children: (0, l.jsx)(c.A, {
                                className: "h-3 w-3"
                            })
                        })]
                    }), 0 === b.length ? (0, l.jsx)("p", {
                        className: "px-1 py-3 text-center text-caption text-white/40",
                        children: "Nothing called that"
                    }) : (0, l.jsxs)("div", {
                        className: "glass-scrollbar relative grid max-h-[196px] grid-cols-7 gap-0.5 overflow-y-auto",
                        children: [(0, l.jsx)(i.J, {}), b.map(e => {
                            let {
                                key: t,
                                Icon: r,
                                name: i
                            } = e;
                            return (0, l.jsx)("button", {
                                type: "button",
                                "aria-label": i,
                                "aria-pressed": t === n,
                                onMouseEnter: () => v(t),
                                onMouseLeave: () => v(e => e === t ? null : e),
                                onFocus: () => v(t),
                                onBlur: () => v(e => e === t ? null : e),
                                onClick: () => a(t === n ? void 0 : t),
                                className: (0, d.cn)("rs-iconcell", t === n && "is-on"),
                                children: (0, l.jsx)(r, {
                                    className: "h-[15px] w-[15px]"
                                })
                            }, t)
                        })]
                    }), (0, l.jsx)("p", {
                        className: "rs-iconname",
                        children: j ? j.name : "Pick an icon"
                    }), n !== m.ww && (n || u) && (0, l.jsx)("button", {
                        type: "button",
                        onClick: () => a(u ? m.ww : void 0),
                        className: "mt-2 w-full rounded-lg border border-dashed border-white/12 py-[5px] text-caption font-medium text-white/45 transition hover:border-white/25 hover:text-white/80",
                        children: "No icon"
                    })]
                })
            }
        },
        51035: (e, t, n) => {
            n.d(t, {
                y: () => S
            });
            var l = n(95155),
                r = n(12115),
                i = n(60263),
                a = n(54978),
                o = n(12757),
                s = n(13049),
                c = n(64269),
                d = n(55957),
                u = n(76085),
                f = n(61073),
                p = n(3070),
                h = n(15466);
            let m = [{
                key: ">",
                endsWith: "-",
                insert: "→"
            }, {
                key: "-",
                endsWith: "<",
                insert: "←"
            }, {
                key: "-",
                endsWith: "-",
                insert: "—"
            }];

            function g(e, t) {
                let n = (0, h.$)(t, {
                    atEnd: !0
                }).exec(e);
                return n ? {
                    whole: n[2],
                    inner: n[3]
                } : null
            }

            function x(e, t) {
                let n = t instanceof Element ? t : t.parentElement,
                    l = null == n ? void 0 : n.closest("li, div, p");
                return l && e.contains(l) && l !== e ? l : e
            }

            function v(e) {
                var t;
                let n = window.getSelection();
                if (!n || 0 === n.rangeCount || !n.isCollapsed) return !1;
                let l = n.getRangeAt(0);
                if (!e.contains(l.startContainer)) return !1;
                let r = x(e, l.startContainer),
                    i = (null != (t = r.textContent) ? t : "").replace(/\u00a0/g, " ").trim();
                if (!i || [...r.querySelectorAll("b, strong")].filter(e => {
                        var t;
                        return !(null == (t = e.parentElement) ? void 0 : t.closest("b, strong")) || e.parentElement === r
                    }).map(e => {
                        var t;
                        return null != (t = e.textContent) ? t : ""
                    }).join("").replace(/\u00a0/g, " ").trim() !== i) return !1;
                let a = document.createRange();
                return a.selectNodeContents(r), a.setStart(l.startContainer, l.startOffset), 0 === a.toString().replace(/\u00a0/g, " ").trim().length
            }
            var y = n(45946),
                b = n(82243),
                j = n(91008),
                w = n(99601),
                k = n(79665);
            let C = new Set(["Shift", "Control", "Alt", "Meta"]);

            function E(e) {
                let t = (function(e) {
                    let t = e.split(/(<[^>]*>|&nbsp;)/),
                        n = (e, n) => {
                            for (let l = e + n; l >= 0 && l < t.length; l += n)
                                if (t[l] && !t[l].startsWith("<")) return t[l];
                            return ""
                        };
                    return t.map((e, t) => {
                        if ("&nbsp;" !== e) return e;
                        let l = n(t, -1),
                            r = n(t, 1);
                        return "&nbsp;" === l || "&nbsp;" === r || /\s$/.test(l) || /^\s/.test(r) ? e : " "
                    }).join("")
                })((0, d.W)((0, j.rt)(e))).trim();
                return (0, o.lS)(t) ? "" : t
            }

            function S(e) {
                let {
                    value: t,
                    onChange: n,
                    placeholder: h,
                    className: S,
                    style: A,
                    editId: N,
                    onEnter: I,
                    onSplit: M,
                    onPasteItems: T,
                    onBackspaceEmpty: L,
                    onBackspaceAtStart: R,
                    onFirstBulletTab: P,
                    block: D,
                    lines: F,
                    live: O,
                    emptyAs: W = ""
                } = e, {
                    editable: H,
                    measuring: z,
                    picture: B,
                    textAlign: q
                } = (0, w.VE)(), _ = (0, r.useRef)(null), $ = (0, a.No)(N, z || !!B), V = (0, r.useRef)($);
                V.current = $;
                let [X, U] = (0, r.useState)((0, o.lS)(t)), G = (0, r.useRef)(null), Y = H && !!n, J = (0, r.useMemo)(() => E(t), [t]), K = J || W, Q = {
                    textAlign: q,
                    ...A
                };
                if ((0, r.useLayoutEffect)(() => {
                        let e = _.current;
                        if (!e || document.activeElement === e || e.hasAttribute(p._)) return;
                        null !== $ ? (0, i.g6)(e, $) : ((0, i.jS)(e), e.innerHTML !== K && (e.innerHTML = K));
                        let n = (0, o.lS)(t) && null === $;
                        n ? e.setAttribute("data-empty", "true") : e.removeAttribute("data-empty"), U(n)
                    }), (0, r.useEffect)(() => {
                        let e = _.current;
                        if (!e || !Y || z) return;
                        let t = !1,
                            n = n => {
                                if ("insertParagraph" === n.inputType || "insertLineBreak" === n.inputType) {
                                    D || F || n.preventDefault(), t = !!D && v(e);
                                    return
                                }
                                "insertText" === n.inputType && n.data && 1 === n.data.length && function(e, t, n) {
                                    let l = window.getSelection();
                                    if (!l || 0 === l.rangeCount || !l.isCollapsed) return !1;
                                    let r = l.getRangeAt(0);
                                    if (!e.contains(r.startContainer)) return !1;
                                    let i = x(e, r.startContainer),
                                        a = document.createRange();
                                    a.selectNodeContents(i), a.setEnd(r.startContainer, r.startOffset);
                                    let o = function(e) {
                                        let {
                                            textBefore: t,
                                            key: n,
                                            inList: l,
                                            block: r
                                        } = e, i = t.replace(/ /g, " ");
                                        if (" " === n) {
                                            if (r && !l) {
                                                if ("-" === i || "*" === i || "+" === i) return {
                                                    kind: "list",
                                                    ordered: !1,
                                                    markerLength: 1
                                                };
                                                if (/^\d{1,2}\.$/.test(i)) return {
                                                    kind: "list",
                                                    ordered: !0,
                                                    markerLength: i.length
                                                };
                                                if ("#" === i || "##" === i || "###" === i) return {
                                                    kind: "boldLine",
                                                    markerLength: i.length
                                                }
                                            }
                                            return "[]" === i ? {
                                                kind: "text",
                                                replaceLength: 2,
                                                insert: "☐ "
                                            } : i.endsWith("☐ ") ? {
                                                kind: "swallow"
                                            } : null
                                        }
                                        if ("]" === n && "[" === i) return {
                                            kind: "text",
                                            replaceLength: 1,
                                            insert: "☐ "
                                        };
                                        for (let e of m)
                                            if (n === e.key && i.endsWith(e.endsWith)) return {
                                                kind: "text",
                                                replaceLength: 1,
                                                insert: e.insert
                                            };
                                        if ("*" === n) {
                                            let e = g(i + "*", "**");
                                            if (e) return {
                                                kind: "wrap",
                                                replaceLength: e.whole.length - 1,
                                                text: e.inner,
                                                tag: "strong"
                                            };
                                            let t = g(i + "*", "*");
                                            if (t) return {
                                                kind: "wrap",
                                                replaceLength: t.whole.length - 1,
                                                text: t.inner,
                                                tag: "em"
                                            }
                                        }
                                        if ("_" === n) {
                                            let e = g(i + "_", "_");
                                            if (e) return {
                                                kind: "wrap",
                                                replaceLength: e.whole.length - 1,
                                                text: e.inner,
                                                tag: "em"
                                            }
                                        }
                                        return null
                                    }({
                                        textBefore: function(e) {
                                            var t;
                                            let n = e.cloneContents();
                                            return n.querySelectorAll("br").forEach(e => e.replaceWith("\n")), null != (t = n.textContent) ? t : ""
                                        }(a),
                                        key: t,
                                        inList: "LI" === i.tagName || !!i.closest("li"),
                                        block: n
                                    });
                                    if (!o) return !1;
                                    if ("swallow" === o.kind) return !0;
                                    let s = (e, t) => document.execCommand(e, !1, t);
                                    if ("list" === o.kind || "boldLine" === o.kind) return l.removeAllRanges(), l.addRange(a), s("delete"), "list" === o.kind ? s(o.ordered ? "insertOrderedList" : "insertUnorderedList") : document.queryCommandState("bold") || s("bold"), !0;
                                    let c = r.startContainer;
                                    if (c.nodeType !== Node.TEXT_NODE || r.startOffset < o.replaceLength) return !1;
                                    let d = document.createRange();
                                    if (d.setStart(c, r.startOffset - o.replaceLength), d.setEnd(c, r.startOffset), l.removeAllRanges(), l.addRange(d), "text" === o.kind) return s("insertText", o.insert), !0;
                                    s("insertHTML", "<".concat(o.tag, ">").concat(o.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "</").concat(o.tag, ">"));
                                    let u = "strong" === o.tag ? "bold" : "italic";
                                    return document.queryCommandState(u) && s(u), !0
                                }(e, n.data, !!D) && (n.preventDefault(), e.dispatchEvent(new Event("input", {
                                    bubbles: !0
                                })))
                            },
                            l = n => {
                                let l = n.inputType;
                                t && ("insertParagraph" === l || "insertLineBreak" === l) && (t = !1, function(e) {
                                    var t;
                                    let n = window.getSelection();
                                    if (!n || 0 === n.rangeCount || !n.isCollapsed || !n.anchorNode || !e.contains(n.anchorNode)) return;
                                    let l = x(e, n.anchorNode);
                                    if (l !== e && "" === (null != (t = l.textContent) ? t : "").replace(/\u00a0/g, " ").trim()) {
                                        if (l.querySelector("b, strong")) {
                                            l.replaceChildren(document.createElement("br"));
                                            let e = document.createRange();
                                            e.setStart(l, 0), e.collapse(!0), n.removeAllRanges(), n.addRange(e)
                                        }
                                        document.queryCommandState("bold") && document.execCommand("bold")
                                    }
                                }(e))
                            };
                        return e.addEventListener("beforeinput", n), e.addEventListener("input", l), () => {
                            e.removeEventListener("beforeinput", n), e.removeEventListener("input", l)
                        }
                    }, [Y, z, D, F]), !Y) {
                    if ((0, o.lS)(t)) return null;
                    let e = {
                        className: (0, c.cn)("re-rich", D && "re-rich-block", S),
                        style: Q,
                        dangerouslySetInnerHTML: {
                            __html: J
                        }
                    };
                    return D ? (0, l.jsx)("div", { ...e
                    }) : (0, l.jsx)("span", { ...e
                    })
                }
                let Z = {
                    "data-rich": "true",
                    "data-edit-id": z ? void 0 : N,
                    role: "textbox",
                    className: (0, c.cn)("re-editable-text re-rich", D && "re-rich-block", S),
                    style: Q,
                    contentEditable: !0,
                    suppressContentEditableWarning: !0,
                    "data-empty": X || void 0,
                    "data-placeholder": h,
                    spellCheck: !1,
                    onInput: e => {
                        var t;
                        if ((0, i.I3)(e.currentTarget), U(!e.currentTarget.textContent), !O || !n) return;
                        let l = E((0, i.Fj)(e.currentTarget));
                        l !== (null != (t = G.current) ? t : J) && (G.current = l, n(l))
                    },
                    onKeyDown: e => {
                        if ((0, i.ub)(e.nativeEvent, e.currentTarget), (0, u.b)(e)) {
                            let l = e.currentTarget,
                                r = E((0, i.Fj)(l));
                            r !== J && r !== G.current && (null == n || n(r)), G.current = r, l.blur(), queueMicrotask(() => {
                                let e = _.current;
                                e && document.activeElement !== e && !(0, i.rZ)(e) && e.innerHTML !== K && (e.innerHTML = K, U((0, o.lS)(t)))
                            });
                            return
                        }
                        if (e.stopPropagation(), !(0, f.b)(e.nativeEvent) || "Backspace" === e.key) {
                            if ("Tab" === e.key || C.has(e.key) || (0, k.P)(), "Tab" === e.key) {
                                let t = (0, k.qy)(e.currentTarget);
                                D && !t && (0, j.Bm)(e.currentTarget, e.shiftKey ? -1 : 1) ? (e.preventDefault(), e.currentTarget.dispatchEvent(new Event("input", {
                                    bubbles: !0
                                }))) : D && !t && P && (0, j.sN)(e.currentTarget) && P(e.shiftKey ? -1 : 1) ? e.preventDefault() : (0, k.Dc)(e.currentTarget, e.shiftKey ? -1 : 1) && e.preventDefault()
                            } else if ("Enter" === e.key) {
                                let t = D && !e.shiftKey ? (0, j.nJ)(e.currentTarget) : null;
                                if (t && !t.textContent && (0, j._$)(t)) {
                                    e.preventDefault(), (0, j.Bm)(e.currentTarget, -1), e.currentTarget.dispatchEvent(new Event("input", {
                                        bubbles: !0
                                    }));
                                    return
                                }
                                if (D && !M && !I) return;
                                if (e.preventDefault(), F && (e.shiftKey || !M && !I)) {
                                    let t = v(e.currentTarget);
                                    document.execCommand("insertLineBreak"), t && function(e) {
                                        var t, n;
                                        let l = window.getSelection(),
                                            r = null == l ? void 0 : l.anchorNode;
                                        if (!l || !r || !e.contains(r)) return;
                                        let i = null != (n = null == (t = r instanceof Element ? r : r.parentElement) ? void 0 : t.closest("b, strong")) ? n : null;
                                        for (;
                                            (null == i ? void 0 : i.parentElement) && e.contains(i.parentElement) && i.parentElement.closest("b, strong");) i = i.parentElement.closest("b, strong");
                                        if (!i || !e.contains(i)) return;
                                        let a = [...i.querySelectorAll("br")].filter(e => {
                                            let t = document.createRange();
                                            return t.selectNodeContents(i), t.setStartBefore(e), "" === t.toString().replace(/\u00a0/g, " ").trim()
                                        });
                                        if (!a.length) return;
                                        i.after(...a);
                                        let o = document.createRange();
                                        o.setStartAfter(a[0]), o.collapse(!0), l.removeAllRanges(), l.addRange(o), document.queryCommandState("bold") && document.execCommand("bold")
                                    }(e.currentTarget);
                                    return
                                }
                                if (M) {
                                    let t = (0, b.m)(e.currentTarget),
                                        n = (0, d.W)(t.before),
                                        l = (0, d.W)(t.after);
                                    (0, i.jS)(e.currentTarget), e.currentTarget.innerHTML = n, U((0, o.lS)(n)), M(n, l)
                                } else {
                                    let t = E((0, i.Fj)(e.currentTarget));
                                    t !== J && (null == n || n(t)), I ? I() : e.currentTarget.blur()
                                }
                            } else if ("Escape" === e.key) e.preventDefault(), e.currentTarget.blur();
                            else if ("Backspace" === e.key) {
                                if (L && (0, o.lS)((0, i.Fj)(e.currentTarget))) {
                                    e.preventDefault(), L();
                                    return
                                }
                                if (R && function(e) {
                                        let t = window.getSelection();
                                        if (!t || 0 === t.rangeCount || !t.isCollapsed || !e.contains(t.anchorNode)) return !1;
                                        let n = document.createRange();
                                        return n.selectNodeContents(e), n.setEnd(t.anchorNode, t.anchorOffset), 0 === n.toString().length && !n.cloneContents().querySelector("br")
                                    }(e.currentTarget)) {
                                    e.preventDefault(), R(E((0, i.Fj)(e.currentTarget)));
                                    return
                                }
                                let t = (0, j.nJ)(e.currentTarget);
                                if (t) {
                                    e.preventDefault(), (0, j._$)(t) ? (0, j.Bm)(e.currentTarget, -1) : (0, j.T2)(e.currentTarget, t), e.currentTarget.dispatchEvent(new Event("input", {
                                        bubbles: !0
                                    }));
                                    return
                                }
                            }
                        }
                    },
                    onPaste: e => {
                        e.preventDefault();
                        let t = e.clipboardData.getData("text/html"),
                            n = t ? (0, d.W)(t) : "",
                            l = (0, o.lS)(n) ? "" : n,
                            r = e.clipboardData.getData("text/plain");
                        if (!D) {
                            let t = l || (0, y.b7)(r),
                                n = T ? (0, y.qm)(t) : null,
                                a = e => (0, s.$)((0, d.W)(e), !!F);
                            if (T && n) {
                                let t = e.currentTarget,
                                    l = (0, b.m)(t),
                                    r = (0, y.yh)(a(l.before), n.map(a), a(l.after), o.lS);
                                return r ? ((0, i.jS)(t), t.innerHTML = r.items[0], U((0, o.lS)(r.items[0])), void T(r.items, r.last)) : void document.execCommand("insertHTML", !1, a(n[0]))
                            }
                            let c = (0, s.$)(t, !!F);
                            return void(c && document.execCommand("insertHTML", !1, c))
                        }
                        let a = l || r ? (0, y.A7)(l || (0, y.b7)(r), function(e) {
                                var t;
                                let n = window.getSelection();
                                if (!n || 0 === n.rangeCount) return null;
                                let l = n.anchorNode,
                                    r = l instanceof Element ? l : null != (t = null == l ? void 0 : l.parentElement) ? t : null,
                                    i = null == r ? void 0 : r.closest("li");
                                if (!i || !e.contains(i)) return null;
                                let a = i.parentElement;
                                return a instanceof HTMLUListElement ? "UL" : a instanceof HTMLOListElement ? "OL" : null
                            }(e.currentTarget)) : null,
                            c = a ? (0, d.W)(a) : "";
                        c ? document.execCommand("insertHTML", !1, c) : l && !a ? document.execCommand("insertHTML", !1, l) : r && document.execCommand("insertText", !1, r)
                    },
                    onPointerDown: k.P,
                    onFocus: e => {
                        let n = e.currentTarget;
                        (0, i._f)(n, J, !0, () => {
                            n.innerHTML = K, (0, o.lS)(t) && n.setAttribute("data-empty", "true")
                        })
                    },
                    onBlur: e => {
                        let l = e.currentTarget;
                        (0, k.qy)(l) && (0, k.P)();
                        let r = E((0, i.Fj)(l)),
                            a = r !== J && r !== G.current;
                        a && (null == n || n(r)), G.current = null, a || (0, i.rZ)(l) || l.innerHTML === K || (l.innerHTML = K), (0, i.Vg)(l, V, () => {
                            l.innerHTML = K, U((0, o.lS)(t))
                        })
                    }
                };
                return D ? (0, l.jsx)("div", {
                    ref: _,
                    ...Z
                }) : (0, l.jsx)("span", {
                    ref: _,
                    ...Z
                })
            }
        },
        53323: (e, t, n) => {
            n.d(t, {
                C: () => l
            });

            function l(e, t, n) {
                e.preventDefault();
                let l = e.clipboardData.getData("text/plain");
                !l || (null == n ? void 0 : n(l)) || document.execCommand("insertText", !1, t ? l.replace(/\s+/g, " ") : l)
            }
        },
        58359: (e, t, n) => {
            n.d(t, {
                IN: () => m,
                JF: () => h,
                Jg: () => v,
                LQ: () => x,
                _m: () => u,
                r1: () => p,
                wz: () => g
            });
            var l = n(95155),
                r = n(12115),
                i = n(23664),
                a = n(69141),
                o = n(59314),
                s = n(72362),
                c = n(49339);

            function d(e) {
                let t = e.value.trim();
                return !!e.url || (0, o.Qd)(t) || (0, c.SN)(t)
            }

            function u(e) {
                let t = null == e ? void 0 : e.trim().toLowerCase();
                return t ? s.x.find(e => e.name.toLowerCase() === t) : void 0
            }
            let f = e => ({
                    inputMode: e,
                    autoCapitalize: "none",
                    autoCorrect: "off"
                }),
                p = f("url");

            function h(e) {
                var t, n, l;
                let r = e.value.trim(),
                    i = null == (t = null != (n = (0, s.XL)(e.icon)) ? n : u(e.label)) ? void 0 : t.typed,
                    a = null != (l = "url" === i && e.url ? void 0 : i) ? l : (0, o.Eb)(r) ? "email" : (0, o.on)(r) ? "tel" : (0, o.Qd)(r) ? "url" : void 0;
                return a ? f(a) : {}
            }

            function m(e) {
                let [t, n] = (0, r.useState)(null);
                return {
                    typing: null != t ? t : e,
                    hold: () => {
                        e && n(e)
                    },
                    release: () => {
                        t && n(null)
                    }
                }
            }

            function g(e) {
                return { ...e,
                    icon: void 0
                }
            }

            function x(e) {
                if (e.icon === s.ww) return !1;
                if ((0, s.XL)(e.icon)) return !0;
                let t = e.value.trim();
                return d(e) || (0, o.Eb)(t) || (0, o.on)(t) || !!u(e.label)
            }

            function v(e) {
                let {
                    detail: t,
                    style: n,
                    alignRef: r
                } = e;
                if (t.icon === s.ww) return null;
                if ((0, s.XL)(t.icon)) return (0, l.jsx)(s.af, {
                    icon: t.icon,
                    style: n,
                    alignRef: r
                });
                let f = t.value.trim();
                if (d(t)) return (0, l.jsx)(c.jh, {
                    link: {
                        label: f,
                        url: t.url || f
                    },
                    style: n,
                    baseline: !!r
                });
                if ((0, o.Eb)(f)) return (0, l.jsx)(i.A, {
                    ref: r,
                    style: n,
                    "aria-hidden": !0
                });
                if ((0, o.on)(f)) return (0, l.jsx)(a.A, {
                    ref: r,
                    style: n,
                    "aria-hidden": !0
                });
                let p = u(t.label);
                return p ? (0, l.jsx)(s.af, {
                    icon: p.key,
                    style: n,
                    alignRef: r
                }) : null
            }
        },
        59616: (e, t, n) => {
            n.d(t, {
                Ni: () => o,
                T5: () => s,
                TY: () => a,
                WV: () => c
            });
            var l = n(71620);
            let r = [{
                edge: 1400,
                quality: .85
            }, {
                edge: 1400,
                quality: .78
            }, {
                edge: 1400,
                quality: .7
            }, {
                edge: 1200,
                quality: .7
            }, {
                edge: 1e3,
                quality: .7
            }];
            class i extends Error {
                constructor(e = "too-large") {
                    super("too-large" === e ? "The photo does not fit under the cap." : "The file cannot be read as a photo."), this.kind = e, this.name = "PhotoTooLargeError"
                }
            }

            function a(e) {
                return e instanceof i ? e.kind : "unreadable"
            }
            async function o(e) {
                var t, n;
                let a, o = await (t = e, new Promise((e, n) => {
                    let l = new FileReader;
                    l.onload = () => e("string" == typeof l.result ? l.result : ""), l.onerror = () => n(l.error), l.readAsDataURL(t)
                }));
                try {
                    a = await (n = o, new Promise((e, t) => {
                        let l = new Image;
                        l.onload = () => e(l), l.onerror = () => t(Error("photo decode failed")), l.src = n
                    }))
                } catch (e) {
                    throw new i("unreadable")
                }
                let s = Math.max(a.width, a.height);
                if (!s) throw new i("unreadable");
                if (s <= 1400 && (0, l.e1)(o) <= l.WH && /^data:image\/(?:jpeg|png|webp|gif);/i.test(o)) return o;
                let c = document.createElement("canvas"),
                    d = c.getContext("2d");
                if (!d) throw new i("unreadable");
                for (let {
                        edge: e,
                        quality: t
                    } of [{
                        edge: 1400,
                        quality: .92
                    }, ...r]) {
                    let n = Math.min(1, e / s);
                    c.width = Math.round(a.width * n), c.height = Math.round(a.height * n), d.fillStyle = "#ffffff", d.fillRect(0, 0, c.width, c.height), d.drawImage(a, 0, 0, c.width, c.height);
                    let r = c.toDataURL("image/jpeg", t);
                    if ((0, l.e1)(r) <= l.WH) return r
                }
                throw new i
            }

            function s(e) {
                return "circle" === e ? "9999px" : "rounded" === e ? "6px" : "0px"
            }
            let c = [{
                value: "circle",
                label: "Circle",
                radius: "9999px",
                optical: 1.1
            }, {
                value: "rounded",
                label: "Rounded",
                radius: "4px",
                optical: 1.05
            }, {
                value: "square",
                label: "Square",
                radius: "0px",
                optical: 1
            }]
        },
        60263: (e, t, n) => {
            n.d(t, {
                Fj: () => m,
                I3: () => k,
                Ru: () => g,
                Vg: () => N,
                _f: () => h,
                e7: () => b,
                g6: () => u,
                jS: () => f,
                rZ: () => d,
                ub: () => E
            });
            var l = n(98736),
                r = n(56272),
                i = n(3070);
            let a = "data-marked",
                o = "del, [data-rl='gone']",
                s = "ins:not([data-rl='format'])",
                c = "rs-typed",
                d = e => e.hasAttribute(a);

            function u(e, t) {
                e.removeAttribute("data-empty");
                let n = t.replaceAll("<del>", '<del contenteditable="false">').replaceAll('data-rl="gone"', 'data-rl="gone" contenteditable="false"');
                d(e) && e.innerHTML === n || (e.innerHTML = n, e.setAttribute(a, ""))
            }

            function f(e) {
                return !!d(e) && (e.removeAttribute(a), !0)
            }
            let p = new WeakMap;

            function h(e, t, n, l) {
                if (!d(e)) return;
                let i = n ? x(e) : v(e);
                if (!/<(del|ins)\b|data-rl=/.test(n ? (0, r.iT)(t, i) : (0, r.Dh)(t, i))) return void p.set(e, {
                    rich: n,
                    value: t,
                    read: i,
                    before: C(e, s).map(e => e.text)
                });
                f(e), l();
                let a = document.createRange();
                a.selectNodeContents(e), a.collapse(!1);
                let o = window.getSelection();
                null == o || o.removeAllRanges(), null == o || o.addRange(a)
            }

            function m(e) {
                return d(e) ? y(e, x(e), !0) : e.innerHTML
            }

            function g(e) {
                var t;
                return d(e) ? y(e, v(e), !1) : null != (t = e.textContent) ? t : ""
            }
            let x = e => b(e.cloneNode(!0)).innerHTML,
                v = e => {
                    var t;
                    return null != (t = b(e.cloneNode(!0)).textContent) ? t : ""
                };

            function y(e, t, n) {
                let l = p.get(e);
                return l && l.rich === n && l.read === t ? l.value : t
            }

            function b(e) {
                for (let t of e.querySelectorAll(o)) {
                    let e = t.nextSibling;
                    (!t.previousSibling || "BR" === t.previousSibling.nodeName) && e instanceof Text && (e.data = e.data.replace(/^ /, "")), t.remove()
                }
                for (let t of e.querySelectorAll("ins")) t.replaceWith(...t.childNodes);
                for (let t of e.querySelectorAll("[data-rl]")) t.removeAttribute("data-rl");
                for (let t of e.querySelectorAll(j))
                    if (t.parentNode)
                        for (let e = w(t); e; e = w(t)) e.gap && t.append(e.gap), t.append(...e.next.childNodes), e.next.remove();
                return e
            }
            let j = "strong, em, u, a";

            function w(e) {
                let t = e.nextSibling instanceof Text && !e.nextSibling.data.trim() ? e.nextSibling : null,
                    n = t ? t.nextSibling : e.nextSibling;
                return n instanceof Element && e.cloneNode(!1).outerHTML === n.cloneNode(!1).outerHTML ? {
                    gap: t,
                    next: n
                } : null
            }

            function k(e) {
                var t;
                let n = null == (t = p.get(e)) ? void 0 : t.before;
                if (!n || !d(e) || "undefined" == typeof Highlight) return;
                let r = C(e, o),
                    i = [],
                    a = 0;
                for (let e of (0, l.zx)(n, r.map(e => e.text))) {
                    if ("gone" === e.kind) continue;
                    let t = r[a++];
                    "new" !== e.kind || t.came || i.push(t.range)
                }
                CSS.highlights.set(c, new Highlight(...i))
            }

            function C(e, t) {
                let n = [],
                    l = (t, n) => {
                        var l;
                        let r = null == (l = t.parentElement) ? void 0 : l.closest(n);
                        return !!r && e.contains(r)
                    },
                    r = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
                for (let e = r.nextNode(); e; e = r.nextNode()) {
                    if (l(e, t)) continue;
                    let r = l(e, s);
                    for (let t of e.data.matchAll(/\S+/g)) {
                        let l = document.createRange();
                        l.setStart(e, t.index), l.setEnd(e, t.index + t[0].length), n.push({
                            text: t[0],
                            range: l,
                            came: r
                        })
                    }
                }
                return n
            }

            function E(e, t) {
                let n = "Backspace" === e.key;
                if (!d(t) || !n && "Delete" !== e.key) return;
                let l = window.getSelection();
                if (!(null == l ? void 0 : l.isCollapsed) || !l.anchorNode || !t.contains(l.anchorNode)) return;
                let r = {
                    node: l.anchorNode,
                    offset: l.anchorOffset
                };
                for (let e = S(r, n, t); e; e = S(r, n, t)) {
                    let t = e.parentNode,
                        l = Array.prototype.indexOf.call(t.childNodes, e);
                    r = {
                        node: t,
                        offset: n ? l : l + 1
                    }
                }(r.node !== l.anchorNode || r.offset !== l.anchorOffset) && l.collapse(r.node, r.offset)
            }

            function S(e, t, n) {
                var l;
                let {
                    node: r,
                    offset: i
                } = e;
                if (r instanceof Text && (t ? i > 0 : i < r.length)) return null;
                let a = r instanceof Text ? null : null != (l = r.childNodes[t ? i - 1 : i]) ? l : null,
                    s = r;
                for (;;) {
                    if (a instanceof Text && 0 === a.length && (s = a, a = null), a) return a instanceof Element && a.matches(o) && !A.has(a.nodeName) ? a : null;
                    if (s === n || A.has(s.nodeName) || !s.parentNode) return null;
                    (a = t ? s.previousSibling : s.nextSibling) || (s = s.parentNode)
                }
            }
            let A = new Set(["LI", "DIV", "UL", "OL", "P"]);

            function N(e, t, n) {
                p.delete(e), "undefined" != typeof Highlight && CSS.highlights.delete(c), window.setTimeout(() => {
                    !(!e.isConnected || document.activeElement === e || e.hasAttribute(i._)) && (null !== t.current ? u(e, t.current) : f(e) && n())
                })
            }
        },
        66481: (e, t, n) => {
            function l(e) {
                return e.toLowerCase().replace(RegExp("[^\\p{L}\\p{M}\\p{N}]", "gu"), "")
            }
            n.d(t, {
                tX: () => u,
                zX: () => d
            });
            let r = new Map(["AI", "ML", "NLP", "DL", "LLM", "CV", "IT", "QA", "QC", "UX", "UI", "HR", "BI", "CRM", "ERP", "SEO", "SEM", "API", "APIs", "SDK", "SQL", "NoSQL", "ETL", "AWS", "GCP", "IoT", "CI", "CD", "DevOps", "SRE", "SDE", "MBA", "BE", "BTech", "MTech", "PhD", "MSc", "BSc", "CTF", "CGPA", "GPA", "OOP", "DSA", "DBMS", "OS", "HTML", "CSS", "JS", "TS", "PWA", "SaaS", "PaaS", "IaaS", "REST", "gRPC", "TDD", "BDD", "MERN", "MEAN", "LAMP", "KPI", "KPIs", "OKR", "CCNA", "CCNP", "PMP", "ITIL", "GRC", "SOC", "SIEM", "VAPT", "NYSC", "CSE", "ECE", "EEE", "R&D", "P&L", "iOS", "macOS", "eCommerce", "JavaScript", "TypeScript", "PyTorch", "TensorFlow", "GitHub", "GitLab", "LinkedIn", "MySQL", "PostgreSQL", "MongoDB", "Node.js", "Next.js", "React"].map(e => [l(e), e])),
                i = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "nor", "of", "on", "or", "per", "the", "to", "via", "vs", "with"]);

            function a(e) {
                return e ? e.charAt(0).toUpperCase() + e.slice(1).toLowerCase() : e
            }
            let o = /^(?:st|nd|rd|th)$/i;

            function s(e) {
                let t = e.search(RegExp("\\p{N}\\p{L}", "u"));
                if (t < 0) return a(e);
                let n = e.slice(t + 1).replace(RegExp("(^|\\p{N})(\\p{L}+)", "gu"), (e, t, n) => t + (o.test(n) ? n.toLowerCase() : n));
                return a(e.slice(0, t + 1)) + n
            }

            function c(e) {
                let t = !1;
                return e.replace(RegExp("[\\p{L}\\p{N}][\\p{L}\\p{M}\\p{N}'’.-]*", "gu"), e => {
                    let n = function(e, t) {
                        let n = l(e);
                        if (!n) return e;
                        let a = r.get(n);
                        return a || (!t && i.has(n) ? e.toLowerCase() : e.split("-").map(s).join("-"))
                    }(e, !t);
                    return t = !0, n.length === e.length ? n : e
                })
            }

            function d(e) {
                return "capitalize" === e ? c : null
            }

            function u(e, t) {
                let n = d(t);
                return n ? n(e) : e
            }
        },
        72362: (e, t, n) => {
            n.d(t, {
                IC: () => ey,
                XL: () => ev,
                af: () => eb,
                ww: () => em,
                x: () => eg
            });
            var l = n(95155),
                r = n(23664),
                i = n(69141),
                a = n(18756),
                o = n(39068),
                s = n(21873),
                c = n(65993),
                d = n(19408),
                u = n(7569),
                f = n(73633),
                p = n(20508),
                h = n(76489),
                m = n(78519),
                g = n(24589),
                x = n(97470),
                v = n(68843),
                y = n(83457),
                b = n(2331),
                j = n(91169),
                w = n(29633),
                k = n(89442),
                C = n(78435),
                E = n(52472),
                S = n(6613),
                A = n(76378),
                N = n(47937),
                I = n(92603),
                M = n(39142),
                T = n(20639),
                L = n(17666),
                R = n(39347),
                P = n(95740),
                D = n(30814),
                F = n(48648),
                O = n(17910),
                W = n(9602),
                H = n(39926),
                z = n(56835),
                B = n(95664),
                q = n(43586),
                _ = n(84382),
                $ = n(403),
                V = n(80647),
                X = n(85843),
                U = n(7744),
                G = n(94374),
                Y = n(53842),
                J = n(89592),
                K = n(92927),
                Q = n(16485),
                Z = n(26983),
                ee = n(35597),
                et = n(75882),
                en = n(54255),
                el = n(24947),
                er = n(80197),
                ei = n(51390),
                ea = n(45221),
                eo = n(64982),
                es = n(2317),
                ec = n(71756),
                ed = n(5547),
                eu = n(60709),
                ef = n(69587),
                ep = n(84642),
                eh = n(47109);
            let em = "none",
                eg = [{
                    key: "mail",
                    Icon: r.A,
                    name: "Email",
                    find: "e-mail address",
                    typed: "email"
                }, {
                    key: "phone",
                    Icon: i.A,
                    name: "Phone",
                    find: "mobile call number tel",
                    typed: "tel"
                }, {
                    key: "atSign",
                    Icon: a.A,
                    name: "Handle",
                    find: "username social @"
                }, {
                    key: "globe",
                    Icon: o.A,
                    name: "Website",
                    find: "web site portfolio url",
                    typed: "url"
                }, {
                    key: "mapPin",
                    Icon: s.A,
                    name: "Location",
                    find: "city address place"
                }, {
                    key: "house",
                    Icon: c.A,
                    name: "Address",
                    find: "home residence street"
                }, {
                    key: "building",
                    Icon: d.A,
                    name: "Office",
                    find: "company workplace"
                }, {
                    key: "contact",
                    Icon: u.A,
                    name: "Contact card",
                    find: "details vcard"
                }, {
                    key: "linkedin",
                    Icon: eh.o9,
                    name: "LinkedIn",
                    find: "profile work social",
                    typed: "url"
                }, {
                    key: "github",
                    Icon: eh.bT,
                    name: "GitHub",
                    find: "git code repo source",
                    typed: "url"
                }, {
                    key: "gitlab",
                    Icon: eh.xm,
                    name: "GitLab",
                    find: "git code repo source",
                    typed: "url"
                }, {
                    key: "x",
                    Icon: eh.SJ,
                    name: "X (Twitter)",
                    find: "twitter tweet social",
                    typed: "url"
                }, {
                    key: "instagram",
                    Icon: eh.Sz,
                    name: "Instagram",
                    find: "insta photos social",
                    typed: "url"
                }, {
                    key: "facebook",
                    Icon: eh.Wf,
                    name: "Facebook",
                    find: "fb meta social",
                    typed: "url"
                }, {
                    key: "youtube",
                    Icon: eh.h3,
                    name: "YouTube",
                    find: "video channel social",
                    typed: "url"
                }, {
                    key: "twitch",
                    Icon: eh.vJ,
                    name: "Twitch",
                    find: "stream live gaming",
                    typed: "url"
                }, {
                    key: "dribbble",
                    Icon: eh.ob,
                    name: "Dribbble",
                    find: "design portfolio shots",
                    typed: "url"
                }, {
                    key: "figma",
                    Icon: eh.sS,
                    name: "Figma",
                    find: "design prototype ui",
                    typed: "url"
                }, {
                    key: "codepen",
                    Icon: eh._f,
                    name: "CodePen",
                    find: "front end demo code",
                    typed: "url"
                }, {
                    key: "slack",
                    Icon: eh.kq,
                    name: "Slack",
                    find: "chat team message",
                    typed: "url"
                }, {
                    key: "rss",
                    Icon: f.A,
                    name: "Feed",
                    find: "blog rss posts writing news",
                    typed: "url"
                }, {
                    key: "user",
                    Icon: p.A,
                    name: "Person",
                    find: "name profile me"
                }, {
                    key: "fingerprint",
                    Icon: h.A,
                    name: "Identity",
                    find: "id aadhaar ssn number"
                }, {
                    key: "creditCard",
                    Icon: m.A,
                    name: "Card",
                    find: "pan licence license id"
                }, {
                    key: "flag",
                    Icon: g.A,
                    name: "Nationality",
                    find: "country citizen national"
                }, {
                    key: "languages",
                    Icon: x.A,
                    name: "Languages",
                    find: "spoken translate fluent"
                }, {
                    key: "cake",
                    Icon: v.A,
                    name: "Date of birth",
                    find: "dob birthday born age"
                }, {
                    key: "heart",
                    Icon: y.A,
                    name: "Marital status",
                    find: "married single relationship"
                }, {
                    key: "baby",
                    Icon: b.A,
                    name: "Dependants",
                    find: "children family kids"
                }, {
                    key: "users",
                    Icon: j.A,
                    name: "References",
                    find: "referees people contacts"
                }, {
                    key: "briefcase",
                    Icon: w.A,
                    name: "Work",
                    find: "job employment role"
                }, {
                    key: "graduationCap",
                    Icon: k.A,
                    name: "Education",
                    find: "degree school study"
                }, {
                    key: "badgeCheck",
                    Icon: C.A,
                    name: "Certification",
                    find: "certificate credential licence course verified"
                }, {
                    key: "award",
                    Icon: E.A,
                    name: "Award",
                    find: "prize honour recognition"
                }, {
                    key: "trophy",
                    Icon: S.A,
                    name: "Achievement",
                    find: "won win competition"
                }, {
                    key: "medal",
                    Icon: A.A,
                    name: "Rank",
                    find: "medal placed position"
                }, {
                    key: "bookOpen",
                    Icon: N.A,
                    name: "Publication",
                    find: "paper book research"
                }, {
                    key: "presentation",
                    Icon: I.A,
                    name: "Talks",
                    find: "speaking conference talk slides"
                }, {
                    key: "mic",
                    Icon: M.A,
                    name: "Podcast",
                    find: "audio show episode interview"
                }, {
                    key: "rocket",
                    Icon: T.A,
                    name: "Projects",
                    find: "launch startup side"
                }, {
                    key: "lightbulb",
                    Icon: L.A,
                    name: "Patents",
                    find: "idea invention"
                }, {
                    key: "star",
                    Icon: R.A,
                    name: "Highlight",
                    find: "favourite featured best"
                }, {
                    key: "sparkles",
                    Icon: P.A,
                    name: "Strengths",
                    find: "skills special"
                }, {
                    key: "target",
                    Icon: D.A,
                    name: "Objective",
                    find: "goal aim focus"
                }, {
                    key: "handshake",
                    Icon: F.A,
                    name: "Availability",
                    find: "notice period join open"
                }, {
                    key: "shield",
                    Icon: O.A,
                    name: "Clearance",
                    find: "security military service"
                }, {
                    key: "code",
                    Icon: W.A,
                    name: "Code",
                    find: "developer programming software"
                }, {
                    key: "palette",
                    Icon: H.A,
                    name: "Design",
                    find: "art creative colour"
                }, {
                    key: "penTool",
                    Icon: z.A,
                    name: "Writing",
                    find: "author editor copy"
                }, {
                    key: "camera",
                    Icon: B.A,
                    name: "Photography",
                    find: "photo film shoot"
                }, {
                    key: "music",
                    Icon: q.A,
                    name: "Music",
                    find: "song instrument band"
                }, {
                    key: "newspaper",
                    Icon: _.A,
                    name: "Press",
                    find: "media article news"
                }, {
                    key: "megaphone",
                    Icon: $.A,
                    name: "Marketing",
                    find: "advertising growth brand promotion"
                }, {
                    key: "calculator",
                    Icon: V.A,
                    name: "Finance",
                    find: "accounting tax audit numbers"
                }, {
                    key: "scale",
                    Icon: X.A,
                    name: "Law",
                    find: "legal bar advocate"
                }, {
                    key: "stethoscope",
                    Icon: U.A,
                    name: "Medicine",
                    find: "doctor health clinical"
                }, {
                    key: "flask",
                    Icon: G.A,
                    name: "Research",
                    find: "science lab experiment study"
                }, {
                    key: "wrench",
                    Icon: Y.A,
                    name: "Trade",
                    find: "engineer repair tools"
                }, {
                    key: "utensils",
                    Icon: J.A,
                    name: "Hospitality",
                    find: "food chef restaurant catering"
                }, {
                    key: "landmark",
                    Icon: K.A,
                    name: "Government",
                    find: "public civil institution"
                }, {
                    key: "calendar",
                    Icon: Q.A,
                    name: "Date",
                    find: "when day year"
                }, {
                    key: "clock",
                    Icon: Z.A,
                    name: "Hours",
                    find: "time shift schedule"
                }, {
                    key: "banknote",
                    Icon: ee.A,
                    name: "Salary",
                    find: "pay ctc compensation"
                }, {
                    key: "wallet",
                    Icon: et.A,
                    name: "Expected pay",
                    find: "budget rate money"
                }, {
                    key: "plane",
                    Icon: en.A,
                    name: "Travel",
                    find: "relocate visa passport fly"
                }, {
                    key: "car",
                    Icon: el.A,
                    name: "Driving",
                    find: "licence license vehicle"
                }, {
                    key: "ship",
                    Icon: er.A,
                    name: "Marine",
                    find: "boat sea shipping"
                }, {
                    key: "bike",
                    Icon: ei.A,
                    name: "Cycling",
                    find: "bicycle ride"
                }, {
                    key: "compass",
                    Icon: ea.A,
                    name: "Interests",
                    find: "hobby explore"
                }, {
                    key: "dumbbell",
                    Icon: eo.A,
                    name: "Sport",
                    find: "fitness athletics gym"
                }, {
                    key: "gamepad",
                    Icon: es.A,
                    name: "Gaming",
                    find: "games esports play"
                }, {
                    key: "trees",
                    Icon: ec.A,
                    name: "Environment",
                    find: "nature green outdoors"
                }, {
                    key: "pawPrint",
                    Icon: ed.A,
                    name: "Pets",
                    find: "animal dog cat"
                }, {
                    key: "gift",
                    Icon: eu.A,
                    name: "Volunteering",
                    find: "charity giving ngo"
                }, {
                    key: "coffee",
                    Icon: ef.A,
                    name: "Personal",
                    find: "about fun casual"
                }, {
                    key: "anchor",
                    Icon: ep.A,
                    name: "Other",
                    find: "misc general"
                }],
                ex = new Map(eg.map(e => [e.key, e]));

            function ev(e) {
                return e ? ex.get(e) : void 0
            }

            function ey(e, t) {
                var n;
                let l = t.trim().toLowerCase();
                return !l || "".concat(e.name, " ").concat(e.key, " ").concat(null != (n = e.find) ? n : "").toLowerCase().includes(l)
            }

            function eb(e) {
                let {
                    icon: t,
                    style: n,
                    alignRef: r
                } = e, i = ev(t);
                if (!i) return null;
                let a = i.Icon;
                return (0, l.jsx)(a, {
                    ref: r,
                    style: n,
                    "aria-hidden": !0
                })
            }
        },
        72708: (e, t, n) => {
            n.d(t, {
                K2: () => u,
                KQ: () => s,
                RK: () => c,
                Um: () => f,
                hZ: () => d
            });
            var l = n(12115);
            let r = "rs:attach-to-chat",
                i = null,
                a = !1,
                o = new Set;

            function s(e) {
                if (a !== e)
                    for (let t of (a = e, o)) t()
            }

            function c() {
                return (0, l.useSyncExternalStore)(e => (o.add(e), () => o.delete(e)), () => a, () => !1)
            }

            function d(e) {
                var t;
                let n = null == (t = e.text) ? void 0 : t.replace(/[^\S\n]+/g, " ").replace(/ ?\n[\s]*/g, "\n").trim();
                i = {
                    id: e.id,
                    ...n ? n.length > 600 ? {
                        text: n.slice(0, 600).trimEnd(),
                        cut: n.length
                    } : {
                        text: n
                    } : {}
                }, window.dispatchEvent(new CustomEvent(r, {
                    detail: i
                }))
            }

            function u() {
                let e = i;
                return i = null, e
            }

            function f(e) {
                let t = t => {
                    let n = t.detail;
                    e(n, () => {
                        i === n && (i = null)
                    })
                };
                return window.addEventListener(r, t), () => window.removeEventListener(r, t)
            }
        },
        76085: (e, t, n) => {
            function l(e) {
                if (!e.metaKey && !e.ctrlKey) return !1;
                let t = e.key.toLowerCase();
                return "z" === t || "y" === t
            }

            function r(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                (t || !l(e)) && e.stopPropagation()
            }
            n.d(t, {
                b: () => l,
                q: () => r
            })
        },
        79380: (e, t, n) => {
            n.d(t, {
                HO: () => C,
                IJ: () => S,
                Jr: () => k,
                O$: () => b,
                _f: () => w,
                ab: () => x,
                at: () => E,
                u1: () => j
            });
            var l = n(95155),
                r = n(12115),
                i = n(49476),
                a = n(64269),
                o = n(82280),
                s = n(26567),
                c = n(41671),
                d = n(8229),
                u = n(99601),
                f = n(1330),
                p = n(19938),
                h = n(97203),
                m = n(53323),
                g = n(61073);

            function x(e) {
                let {
                    scope: t,
                    rename: n,
                    children: r
                } = e;
                return (0, l.jsxs)("div", {
                    className: "rs-epill no-print",
                    role: "toolbar",
                    "aria-label": t,
                    children: [(0, l.jsx)(f.J, {}), (0, l.jsx)(v, {
                        scope: t,
                        rename: n
                    }), r]
                })
            }

            function v(e) {
                let {
                    scope: t,
                    rename: n
                } = e, i = (0, r.useRef)(null), [o, s] = (0, r.useState)(null), [c, d] = (0, r.useState)(!0), [u, f] = (0, r.useState)(!1), [p, h] = (0, r.useState)(!1), m = (0, r.useRef)(null);
                return (0, r.useLayoutEffect)(() => {
                    let e = i.current;
                    if (!e) return;
                    let t = () => {
                        let t = e.offsetWidth;
                        s(e => e === t ? e : t)
                    };
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []), (0, r.useEffect)(() => {
                    let e = requestAnimationFrame(() => f(!0));
                    return () => cancelAnimationFrame(e)
                }, []), (0, r.useEffect)(() => {
                    if (null === o) return;
                    let e = null !== m.current && m.current !== o;
                    if (m.current = o, !e) return;
                    d(!1);
                    let t = setTimeout(() => d(!0), 300);
                    return () => clearTimeout(t)
                }, [o]), (0, l.jsx)("span", {
                    className: (0, a.cn)("rs-epill-scopewrap", n && "rs-tip", u && !p && "is-armed", (c || p) && "is-settled", null !== o && "is-sized"),
                    "data-tip": n && !p ? "Rename" : void 0,
                    style: {
                        "--rs-grow-w": "".concat(null != o ? o : 0, "px")
                    },
                    children: (0, l.jsx)("span", {
                        ref: i,
                        className: (0, a.cn)("rs-epill-scopewrap-in", n && "rs-epill-rename"),
                        "data-lens": n ? "" : void 0,
                        children: n ? (0, l.jsx)(y, { ...n,
                            onFocusChange: h
                        }) : (0, l.jsx)("span", {
                            className: "rs-epill-scope",
                            children: t
                        })
                    })
                })
            }

            function y(e) {
                let {
                    value: t,
                    placeholder: n,
                    label: i,
                    onRename: a,
                    onFocusChange: o
                } = e, s = (0, r.useRef)(null), [c, d] = (0, r.useState)(!t.trim());
                return (0, r.useLayoutEffect)(() => {
                    let e = s.current;
                    if (!e || document.activeElement === e) return;
                    e.textContent !== t && (e.textContent = t);
                    let n = !t.trim();
                    n ? e.setAttribute("data-empty", "true") : e.removeAttribute("data-empty"), d(n)
                }), (0, r.useLayoutEffect)(() => {
                    let e = s.current;
                    if (!e) return;
                    let t = e => {
                        var t;
                        let n = null != (t = e.inputType) ? t : "";
                        (n.startsWith("format") || "insertParagraph" === n || "insertLineBreak" === n) && (e.preventDefault(), e.stopPropagation())
                    };
                    return e.addEventListener("beforeinput", t), () => e.removeEventListener("beforeinput", t)
                }, []), (0, l.jsx)("span", {
                    ref: s,
                    role: "textbox",
                    "aria-label": i,
                    "aria-multiline": "false",
                    contentEditable: !0,
                    suppressContentEditableWarning: !0,
                    spellCheck: !1,
                    "data-empty": c || void 0,
                    "data-placeholder": n,
                    className: "rs-epill-scope is-editable",
                    onFocus: () => o(!0),
                    onInput: e => {
                        var t;
                        let n = (null != (t = e.currentTarget.textContent) ? t : "").replace(/\u00a0/g, " ");
                        d(!n.trim()), a(n)
                    },
                    onKeyDown: e => {
                        e.stopPropagation(), (0, g.b)(e.nativeEvent) || ("Enter" === e.key || "Escape" === e.key) && (e.preventDefault(), e.currentTarget.blur())
                    },
                    onPaste: e => (0, m.C)(e, !0),
                    onBlur: e => {
                        var n;
                        o(!1);
                        let l = (null != (n = e.currentTarget.textContent) ? n : "").replace(/\u00a0/g, " ").trim();
                        l !== t ? a(l) : "" === l && d(!0)
                    }
                })
            }

            function b(e) {
                let {
                    icon: t,
                    label: n,
                    onClick: r,
                    active: i,
                    disabled: o
                } = e;
                return (0, l.jsx)("button", {
                    type: "button",
                    "aria-label": n,
                    "data-tip": n,
                    disabled: o,
                    onClick: r,
                    className: (0, a.cn)("rs-epill-btn rs-tip disabled:pointer-events-none disabled:opacity-30", i && "is-on"),
                    children: t
                })
            }

            function j() {
                return (0, l.jsx)("span", {
                    "aria-hidden": !0,
                    className: "rs-epill-sep"
                })
            }

            function w(e) {
                let {
                    show: t,
                    children: n
                } = e, i = (0, r.useRef)(null), [o, s] = (0, r.useState)(null), [c, d] = (0, r.useState)(t), [u, f] = (0, r.useState)(!1);
                return (0, r.useLayoutEffect)(() => {
                    let e = i.current;
                    if (!e) return;
                    let t = () => s(e.offsetWidth);
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []), (0, r.useEffect)(() => {
                    let e = requestAnimationFrame(() => f(!0));
                    return () => cancelAnimationFrame(e)
                }, []), (0, r.useEffect)(() => {
                    if (!t) return void d(!1);
                    let e = setTimeout(() => d(!0), 280);
                    return () => clearTimeout(e)
                }, [t]), (0, l.jsx)("span", {
                    className: (0, a.cn)("rs-epill-slot", u && "is-armed", t && "is-open", t && c && "is-settled", (null !== o || !t) && "is-sized"),
                    inert: !t,
                    style: {
                        "--rs-grow-w": "".concat(t && null != o ? o : 0, "px")
                    },
                    children: (0, l.jsx)("span", {
                        ref: i,
                        className: "rs-epill-slot-in",
                        children: n
                    })
                })
            }

            function k(e) {
                let {
                    label: t,
                    onSmaller: n,
                    onLarger: r,
                    canSmaller: i = !0,
                    canLarger: a = !0
                } = e;
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(b, {
                        icon: (0, l.jsx)("span", {
                            className: "rs-epill-a text-[11px]",
                            children: "A"
                        }),
                        label: "Smaller ".concat(t),
                        onClick: n,
                        disabled: !i
                    }), (0, l.jsx)(b, {
                        icon: (0, l.jsx)("span", {
                            className: "rs-epill-a text-[15px]",
                            children: "A"
                        }),
                        label: "Larger ".concat(t),
                        onClick: r,
                        disabled: !a
                    })]
                })
            }

            function C(e) {
                let {
                    icon: t,
                    label: n,
                    children: i
                } = e, [s, c] = (0, p.Ht)((0, p.di)("fan\0".concat(n)), !1), [d, u] = (0, p.Ht)((0, p.di)("fan\0".concat(n, "\0side")), !1), f = (0, r.useRef)(null), h = (0, r.useRef)(null), [m, g] = (0, r.useState)(0), [x, v] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    if (!s) return void v(!1);
                    let e = setTimeout(() => v(!0), 300);
                    return () => clearTimeout(e)
                }, [s]), (0, o.Wr)(f, () => c(!1), s), (0, r.useLayoutEffect)(() => {
                    let e = h.current;
                    if (!e) return;
                    let t = () => g(e.offsetWidth);
                    t();
                    let n = new ResizeObserver(t);
                    return n.observe(e), () => n.disconnect()
                }, []), (0, l.jsxs)("span", {
                    ref: f,
                    className: (0, a.cn)("inline-flex items-center", d && "flex-row-reverse"),
                    children: [(0, l.jsx)("button", {
                        type: "button",
                        "aria-label": n,
                        "aria-expanded": s,
                        "data-tip": n,
                        onClick: () => {
                            var e;
                            s || u(!!(null == (e = f.current) ? void 0 : e.closest('[data-held="right"]'))), c(!s)
                        },
                        className: "rs-epill-btn rs-tip",
                        children: t
                    }), (0, l.jsx)("span", {
                        className: (0, a.cn)("rs-epill-fanwrap", s && x && "is-settled", d && "is-leftward"),
                        "data-open": s ? "" : void 0,
                        inert: !s,
                        style: {
                            "--rs-grow-w": "".concat(s ? m : 0, "px")
                        },
                        children: (0, l.jsx)("span", {
                            ref: h,
                            className: "rs-epill-fan",
                            children: i
                        })
                    })]
                })
            }

            function E(e) {
                let {
                    icon: t,
                    label: n,
                    active: r,
                    idle: i,
                    onClick: o
                } = e, s = i ? "".concat(n, ": ").concat(i.charAt(0).toLowerCase()).concat(i.slice(1)) : n;
                return (0, l.jsxs)("button", {
                    type: "button",
                    "aria-label": s,
                    "aria-pressed": r,
                    "data-tip": s,
                    onClick: o,
                    className: (0, a.cn)("rs-epill-fanbtn rs-tip", r && "is-on", i && "is-idle"),
                    children: [t, (0, l.jsx)("span", {
                        children: n
                    })]
                })
            }

            function S(e) {
                var t, n;
                let {
                    label: o,
                    drag: f,
                    id: m,
                    quiet: g,
                    onPick: x
                } = e, {
                    commit: v
                } = (0, u.VE)(), y = (0, r.useRef)(null);
                return (0, p.Oo)(y, m ? "grab\0".concat(m) : null), (0, l.jsxs)("button", {
                    ref: y,
                    type: "button",
                    "aria-label": o,
                    "aria-keyshortcuts": m ? "ArrowUp ArrowDown" : void 0,
                    className: (0, a.cn)("rs-grabber no-print re-drag-handle", g && "is-quiet"),
                    style: h.H9,
                    onClick: e => {
                        e.stopPropagation(), null == x || x()
                    },
                    onKeyDown: e => {
                        if ("ArrowUp" === e.key || "ArrowDown" === e.key) {
                            e.preventDefault(), e.stopPropagation();
                            var t = "ArrowUp" === e.key ? -1 : 1;
                            let {
                                data: n,
                                theme: l
                            } = d.useEditor.getState(), r = (0, c.n0)(l);
                            m && (0, s.og)(n, m, t, r) && v(e => {
                                let {
                                    data: n
                                } = e;
                                return (0, s.Au)(n, m, t, r)
                            })
                        }
                    },
                    ...null != (t = null == f ? void 0 : f.attributes) ? t : {},
                    ...null != (n = null == f ? void 0 : f.listeners) ? n : {},
                    children: [(0, l.jsx)("span", {
                        "aria-hidden": !0,
                        className: "rs-grabber-reach"
                    }), (0, l.jsx)(i.A, {
                        className: "h-[13px] w-[13px]"
                    })]
                })
            }
        },
        79665: (e, t, n) => {
            n.d(t, {
                Dc: () => m,
                FB: () => r,
                IC: () => d,
                NA: () => o,
                P: () => h,
                R$: () => a,
                iV: () => s,
                l0: () => u,
                qy: () => p,
                yO: () => c,
                yb: () => l
            });
            let l = "data-date-stop";

            function r(e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                requestAnimationFrame(() => {
                    let n = document.querySelector('[data-edit-id="'.concat(e, '"]'));
                    n && ("number" == typeof t ? function(e, t) {
                        e.focus();
                        let n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                            l = t;
                        for (let e = n.nextNode(); e; e = n.nextNode()) {
                            var r, i;
                            let t = null != (i = null == (r = e.textContent) ? void 0 : r.length) ? i : 0;
                            if (l <= t) {
                                let t = document.createRange();
                                t.setStart(e, l), t.collapse(!0);
                                let n = window.getSelection();
                                null == n || n.removeAllRanges(), null == n || n.addRange(t);
                                return
                            }
                            l -= t
                        }
                        x(e, !0)
                    }(n, t) : x(n, t))
                })
            }

            function i(e, t, n) {
                let l = document.createRange();
                return l.selectNodeContents(e), l.setEnd(t, n), l.toString().length
            }

            function a(e) {
                let t = window.getSelection(),
                    n = t && t.rangeCount > 0 ? t.getRangeAt(0) : null;
                if (!n || !e.contains(n.startContainer)) return null;
                let l = [];
                for (let t = n.startContainer; t !== e && t.parentNode; t = t.parentNode) l.unshift(Array.prototype.indexOf.call(t.parentNode.childNodes, t));
                return {
                    path: l,
                    at: n.startOffset,
                    offset: i(e, n.startContainer, n.startOffset)
                }
            }

            function o(e, t) {
                var n, l, r, a, o, s, c, d, u;
                let f = e;
                for (let e of t.path) f = null != (r = null == f ? void 0 : f.childNodes[e]) ? r : null;
                if (f) {
                    let n = f.nodeType === Node.TEXT_NODE ? null != (o = null == (a = f.textContent) ? void 0 : a.length) ? o : 0 : f.childNodes.length;
                    if (t.at <= n && i(e, f, t.at) === t.offset) {
                        null == (s = window.getSelection()) || s.collapse(f, t.at);
                        return
                    }
                }
                let p = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                    h = t.offset;
                for (let e = p.nextNode(); e; e = p.nextNode()) {
                    let t = null != (d = null == (c = e.textContent) ? void 0 : c.length) ? d : 0;
                    if (h <= t) {
                        null == (u = window.getSelection()) || u.collapse(e, h);
                        return
                    }
                    h -= t
                }
                null == (n = window.getSelection()) || n.selectAllChildren(e), null == (l = window.getSelection()) || l.collapseToEnd()
            }

            function s(e) {
                requestAnimationFrame(() => {
                    var t;
                    let n = e.id ? document.querySelector('[data-edit-id="'.concat(CSS.escape(e.id), '"]')) : e.el.isConnected ? e.el : null;
                    if (!n || n.closest("[inert]")) return;
                    n.focus();
                    let l = function(e, t, n) {
                        if (e === t) return null;
                        let l = Math.min(e.length, t.length),
                            r = 0;
                        for (; r < l && e[r] === t[r];) r++;
                        let i = 0;
                        for (; i < l && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
                        let a = t.length - i,
                            o = t.length - Math.min(i, l - r);
                        return void 0 === n ? o : Math.min(o, Math.max(a, n + t.length - e.length))
                    }(e.text, null != (t = n.textContent) ? t : "", e.offset);
                    o(n, null === l ? e : {
                        path: e.path,
                        at: Math.max(0, e.at + l - e.offset),
                        offset: l
                    })
                })
            }

            function c(e) {
                requestAnimationFrame(() => {
                    let t = document.querySelector('.resume-doc:not(.re-measure) [data-block-frame="'.concat(e, '"]')),
                        n = t && g(t)[0];
                    n && x(n, !1)
                })
            }

            function d(e) {
                requestAnimationFrame(() => {
                    let t = [...document.querySelectorAll('.resume-doc:not(.re-measure) [data-sec="'.concat(CSS.escape(e), '"]'))].flatMap(e => g(e))[0];
                    t && x(t, !1)
                })
            }

            function u(e) {
                let t = e.closest("[data-block-frame]"),
                    n = t && g(t).find(t => e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING);
                return !!n && (x(n, !1), !0)
            }
            let f = null,
                p = e => f === e,
                h = () => {
                    f = null
                };

            function m(e, t) {
                let n = e.closest(".resume-doc");
                if (!n) return !1;
                let r = [...n.querySelectorAll('[contenteditable="true"], ['.concat(l, "]"))].filter(e => !e.closest("[inert]")),
                    i = r.indexOf(e),
                    a = i < 0 ? void 0 : r[i + t];
                return !!a && (a.hasAttribute(l) ? a.focus() : x(a, "true" !== a.getAttribute("data-empty")), f = a, !0)
            }

            function g(e) {
                return [...e.querySelectorAll('[contenteditable][data-empty="true"]')].filter(e => !e.closest('[data-anchor="right"]') && !e.closest("[inert]"))
            }

            function x(e, t) {
                e.focus();
                let n = document.createRange();
                if (t) n.selectNodeContents(e), n.collapse(!1);
                else {
                    let t = e;
                    for (; t.firstChild instanceof Element && "BR" !== t.firstChild.tagName;) t = t.firstChild;
                    n.setStart(t, 0), n.collapse(!0)
                }
                let l = window.getSelection();
                null == l || l.removeAllRanges(), null == l || l.addRange(n)
            }
        },
        82243: (e, t, n) => {
            n.d(t, {
                E: () => a,
                m: () => i
            });
            var l = n(60263);

            function r(e) {
                let t = window.getSelection();
                if (!t || 0 === t.rangeCount) return null;
                let n = t.getRangeAt(0);
                if (!e.contains(n.startContainer)) return null;
                let r = n.cloneRange();
                r.selectNodeContents(e), r.setEnd(n.startContainer, n.startOffset);
                let i = n.cloneRange();
                i.selectNodeContents(e), i.setStart(n.endContainer, n.endOffset);
                let a = t => (0, l.rZ)(e) ? (0, l.e7)(t) : t;
                return {
                    before: a(r.cloneContents()),
                    after: a(i.cloneContents())
                }
            }

            function i(e) {
                let t = r(e);
                if (!t) return {
                    before: (0, l.Fj)(e),
                    after: ""
                };
                let n = document.createElement("div");
                n.appendChild(t.before);
                let i = n.innerHTML;
                return n.replaceChildren(t.after), {
                    before: i,
                    after: n.innerHTML
                }
            }

            function a(e) {
                var t, n;
                let i = r(e),
                    a = e => e.replace(/\u00a0/g, " ");
                return i ? {
                    before: a(null != (t = i.before.textContent) ? t : ""),
                    after: a(null != (n = i.after.textContent) ? n : "")
                } : {
                    before: a((0, l.Ru)(e)),
                    after: ""
                }
            }
        },
        90192: (e, t, n) => {
            n.d(t, {
                I: () => i,
                R: () => r
            });
            var l = n(47930);
            let r = {
                style: "section.style",
                ruleWeight: "section.ruleWeight",
                case: "section.case",
                icons: "section.icons"
            };

            function i(e) {
                return Object.values(r).some(t => null !== (0, l.Sb)(e, t))
            }
        },
        90430: (e, t, n) => {
            n.d(t, {
                F: () => i
            });
            var l = n(12115);
            let r = new Map;

            function i() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : .95;
                return (0, l.useCallback)(t => {
                    if (!t) return;
                    let n = {
                        floor: 0,
                        solid: !1
                    };
                    if (t instanceof SVGSVGElement) {
                        var l;
                        let e = null != (l = t.getAttribute("class")) ? l : "",
                            i = e ? r.get(e) : void 0,
                            a = null != i ? i : function(e) {
                                var t;
                                let n = e.viewBox.baseVal,
                                    l = null != (t = null == n ? void 0 : n.y) ? t : 0,
                                    r = (null == n ? void 0 : n.height) || 24;
                                try {
                                    let t = function(e) {
                                        var t;
                                        let n = null == (t = e.getScreenCTM()) ? void 0 : t.inverse();
                                        if (!n) return null;
                                        let l = null;
                                        for (let t of e.querySelectorAll("path, circle, ellipse, rect, line, polyline, polygon")) {
                                            let e = t.getScreenCTM();
                                            if (!e) continue;
                                            let r = t.getBBox();
                                            if (0 === r.width && 0 === r.height) continue;
                                            let i = getComputedStyle(t),
                                                a = parseFloat(i.strokeWidth) || 0,
                                                o = "none" !== i.stroke && a > 0;
                                            if (!o && "none" === i.fill) continue;
                                            let s = n.multiply(e),
                                                c = Math.max(...[r.y, r.y + r.height].flatMap(e => [r.x, r.x + r.width].map(t => s.b * t + s.d * e + s.f))) + (o ? a / 2 * Math.hypot(s.c, s.d) : 0);
                                            (!l || c > l.bottom) && (l = {
                                                bottom: c,
                                                solid: !o
                                            })
                                        }
                                        return l
                                    }(e);
                                    if (!t || !Number.isFinite(t.bottom)) return null;
                                    return {
                                        floor: Math.max(0, (l + r - t.bottom) / r),
                                        solid: t.solid
                                    }
                                } catch (e) {
                                    return null
                                }
                            }(t);
                        a && (n = a, e && !i && r.set(e, a))
                    }
                    let i = .06 * !n.solid;
                    t.style.transform = "translateY(".concat((n.floor * e + i).toFixed(4), "em)")
                }, [e])
            }
        },
        91008: (e, t, n) => {
            function l(e, t) {
                let n = window.getSelection();
                if (!n || 0 === n.rangeCount) return !1;
                let l = n.getRangeAt(0),
                    r = c(e, l.startContainer);
                if (!r) return !1;
                let i = function(e, t) {
                        let n = c(e, t.endContainer);
                        if (!n || t.collapsed) return n;
                        let l = document.createRange();
                        if (l.selectNodeContents(n), l.setEnd(t.endContainer, t.endOffset), l.toString().length > 0) return n;
                        let r = n.previousElementSibling;
                        return r instanceof HTMLLIElement ? r : null
                    }(e, l),
                    a = i && i !== r && i.parentElement === r.parentElement ? function(e, t) {
                        let n = [];
                        for (let l = e; l && (l instanceof HTMLLIElement && n.push(l), l !== t); l = l.nextElementSibling);
                        return n
                    }(r, i) : [r],
                    {
                        startContainer: o,
                        startOffset: s,
                        endContainer: d,
                        endOffset: p
                    } = l;
                if (!(1 === t ? a.map(u) : [...a].reverse().map(f)).includes(!0)) return !1;
                let h = document.createRange();
                return h.setStart(o, s), h.setEnd(d, p), n.removeAllRanges(), n.addRange(h), !0
            }

            function r(e, t) {
                let n = window.getSelection(),
                    r = n && n.rangeCount > 0 ? c(e, n.getRangeAt(0).startContainer) : null;
                return !!r && a(r) && r.parentElement.tagName === t && l(e, -1)
            }

            function i(e) {
                let t = window.getSelection(),
                    n = t && t.rangeCount > 0 ? c(e, t.getRangeAt(0).startContainer) : null;
                return !!n && !a(n) && !(n.previousElementSibling instanceof HTMLLIElement)
            }
            n.d(t, {
                Bm: () => l,
                T2: () => s,
                _$: () => a,
                ft: () => r,
                nJ: () => o,
                rt: () => p,
                sN: () => i
            });
            let a = e => {
                var t, n;
                return (null == (n = e.parentElement) || null == (t = n.parentElement) ? void 0 : t.tagName) === "LI"
            };

            function o(e) {
                var t;
                let n = window.getSelection();
                if (!n || 0 === n.rangeCount || !n.isCollapsed) return null;
                let l = n.anchorNode,
                    r = l instanceof Element ? l : null != (t = null == l ? void 0 : l.parentElement) ? t : null,
                    i = null == r ? void 0 : r.closest("li");
                if (!i || !e.contains(i)) return null;
                let a = document.createRange();
                return a.selectNodeContents(i), a.setEnd(n.anchorNode, n.anchorOffset), 0 === a.toString().length ? i : null
            }

            function s(e, t) {
                let n = t.parentElement;
                if (!n || n === e || !e.contains(n) || !/^[OU]L$/.test(n.tagName)) return;
                let l = [...t.children].filter(e => /^[OU]L$/.test(e.tagName));
                for (let e of l) e.remove();
                let r = document.createElement("div");
                t.textContent ? r.append(...t.childNodes) : r.appendChild(document.createElement("br")), n.after(r);
                let i = [],
                    a = [],
                    o = () => {
                        if (!a.length) return;
                        let e = document.createElement(n.tagName);
                        e.append(...a), i.push(e), a = []
                    };
                for (let e of l) e.tagName === n.tagName ? a.push(...e.children) : (o(), i.push(e));
                for (let e = t.nextElementSibling; e; e = e.nextElementSibling) a.push(e);
                o(), r.after(...i), t.remove(), n.children.length || n.remove();
                let s = document.createRange();
                s.setStart(r, 0), s.collapse(!0);
                let c = window.getSelection();
                null == c || c.removeAllRanges(), null == c || c.addRange(s)
            }

            function c(e, t) {
                var n, l, r;
                let i = t instanceof Element ? t : t.parentElement,
                    a = null != (l = null == i ? void 0 : i.closest("li")) ? l : null;
                return a && e.contains(a) && /^[OU]L$/.test(null != (r = null == (n = a.parentElement) ? void 0 : n.tagName) ? r : "") ? a : null
            }

            function d(e) {
                var t, n;
                let l = 0;
                for (let r = null == (t = e.parentElement) ? void 0 : t.closest("li"); r; r = null == (n = r.parentElement) ? void 0 : n.closest("li")) l++;
                return l
            }

            function u(e) {
                let t = e.previousElementSibling;
                if (!(t instanceof HTMLLIElement) || d(e) + function(e) {
                        let t = 0;
                        for (let n of e.querySelectorAll("li")) t = Math.max(t, d(n) - d(e));
                        return t
                    }(e) >= 2) return !1;
                let n = t.lastElementChild;
                return (n && /^[OU]L$/.test(n.tagName) ? n : t.appendChild(document.createElement(e.parentElement.tagName))).appendChild(e), !0
            }

            function f(e) {
                let t = e.parentElement,
                    n = t.parentElement;
                if ((null == n ? void 0 : n.tagName) !== "LI") return !1;
                let l = [];
                for (let t = e.nextElementSibling; t; t = t.nextElementSibling) l.push(t);
                if (l.length) {
                    let n = e.lastElementChild;
                    (n && /^[OU]L$/.test(n.tagName) ? n : e.appendChild(document.createElement(t.tagName))).append(...l)
                }
                return n.after(e), t.children.length || t.remove(), !0
            }

            function p(e) {
                if (!/<\/li>\s*<[ou]l\b|<[ou]l\b[^>]*>\s*<[ou]l\b/i.test(e)) return e;
                let t = document.createElement("template");
                for (let n of (t.innerHTML = e, t.content.querySelectorAll("ul > ul, ul > ol, ol > ul, ol > ol"))) {
                    let e = n.previousElementSibling;
                    if (e instanceof HTMLLIElement) {
                        let t = e.lastElementChild;
                        t && t.tagName === n.tagName ? (t.append(...n.childNodes), n.remove()) : e.appendChild(n)
                    } else n.replaceWith(...n.childNodes)
                }
                return t.innerHTML
            }
        },
        92319: (e, t, n) => {
            n.d(t, {
                b: () => a
            });
            var l = n(95155),
                r = n(7013),
                i = n(84112);

            function a(e) {
                let {
                    url: t
                } = e, n = (0, i.jd)(t);
                return n ? (0, l.jsx)("a", {
                    href: n,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "Open the link",
                    title: "Open the link",
                    onMouseDown: e => e.preventDefault(),
                    "data-lens": "",
                    className: "absolute right-1.5 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded text-white/55 transition-colors hover:text-white",
                    children: (0, l.jsx)(r.A, {
                        className: "h-3.5 w-3.5"
                    })
                }) : null
            }
        },
        97203: (e, t, n) => {
            n.d(t, {
                $$: () => c,
                F9: () => i,
                H9: () => s,
                _e: () => r,
                gL: () => l,
                y5: () => o
            });
            let l = 16,
                r = 4,
                i = e => Math.min(1.5, Math.max(1, e)),
                a = e => 4 + l * e + 2;

            function o(e, t, n) {
                let i = "left" === e ? n.besideX : n.afterX;
                return ("left" === e ? n.boxX - (null != i ? i : n.pageX - 4) : (null != i ? i : n.pageRight + 4) - n.boxRight) >= (r + 2 * l) * t + 6 * (null !== i)
            }
            a(1);
            let s = {
                "--rs-grab-w": "".concat(l, "px"),
                "--rs-grab-reach": "".concat(4, "px"),
                "--rs-grab-gap": "".concat(r, "px"),
                "--rs-grab-most": 1.5
            };

            function c(e) {
                var t;
                return e ? function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                    return null === e || e >= a(n) ? "left" : t > e ? "right" : "left"
                }(null === e.before ? null : e.own.left - e.before, (null != (t = e.after) ? t : e.paperRight) - e.own.right, i(e.zoom)) : "left"
            }
        },
        99601: (e, t, n) => {
            n.d(t, {
                AE: () => u,
                MJ: () => o,
                Mr: () => d,
                Ti: () => s,
                VE: () => i,
                jq: () => r,
                lT: () => p,
                o5: () => c,
                uW: () => a,
                xe: () => f
            });
            var l = n(12115);
            let r = (0, l.createContext)({
                editable: !1,
                measuring: !1,
                select: () => {},
                commit: () => {},
                textAlign: "left"
            });

            function i() {
                return (0, l.useContext)(r)
            }
            let a = (0, l.createContext)({
                id: null,
                onPage: !1
            });

            function o() {
                return (0, l.useContext)(a).id
            }

            function s(e) {
                let {
                    id: t,
                    onPage: n
                } = (0, l.useContext)(a);
                return n && t === e
            }

            function c(e, t) {
                let {
                    id: n,
                    onPage: r
                } = (0, l.useContext)(a);
                return r && !!n && (t ? n === "".concat(e, ":").concat(t) : n.startsWith("".concat(e, ":")))
            }
            let d = (0, l.createContext)(null);

            function u() {
                return (0, l.useContext)(d)
            }
            let f = (0, l.createContext)(null);

            function p() {
                (0, l.useContext)(f)
            }
        }
    }
]);