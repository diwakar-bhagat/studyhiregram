"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [53033], {
        14644: (e, t, n) => {
            n.d(t, {
                M: () => u,
                O: () => a
            });
            var r = n(74361),
                l = n(42149),
                o = n(79232),
                i = n(48264);

            function a(e, t, n) {
                let a = new Map;
                if ((0, i.if)(e.type)) return a;
                let u = (0, l.QL)(e.type);
                if (!u || !("entries" in e)) return a;
                let d = e.entries.filter(o.SP);
                if (0 === d.length) return a;
                let f = (0, r.VI)(u, t),
                    h = d.map(e => {
                        var t;
                        return new Set(Object.keys(null != (t = e.hiddenFields) ? t : {}))
                    }),
                    p = (e, t) => c(u, e, t) === c(u, f, t);
                for (let e of (0, r.f)(u, n)) {
                    var g, m;
                    if (e.id === f.id || !h.every(t => p(e, t))) continue;
                    let t = new Set([...s(u, e), ...s(u, f)]),
                        n = [...new Set(h.flatMap(e => [...e]))].filter(e => t.has(e)),
                        r = n.filter(t => h.some(n => {
                            if (!n.has(t)) return !1;
                            let r = new Set(n);
                            return r.delete(t), !p(e, r)
                        })),
                        l = r.length > 0 ? r : n,
                        i = d.filter(e => !(0, o.C8)(e, l[0])),
                        c = null != (m = null != (g = i.find(e => (0, o.PU)(e, l[0]))) ? g : i[0]) ? m : d[0];
                    a.set(e.id, {
                        needs: l,
                        entryId: c.id
                    })
                }
                return a
            }

            function u(e, t) {
                let {
                    needs: n
                } = e, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sentence", o = n.map(e => {
                    let n = (0, l.bk)(t, e);
                    return n === n.toUpperCase() ? n : n.toLowerCase()
                }), i = o.length > 1 ? "".concat(o.slice(0, -1).join(", "), " and ").concat(o[o.length - 1]) : o[0];
                return "".concat("face" === r ? "Needs" : "This layout needs", " a visible ").concat(i)
            }

            function c(e, t, n) {
                let o = (0, r.fD)(e, t, [], n),
                    i = (0, l.pp)(o, n);
                return o.rows.map(e => e.filter(e => !n.has(e.field)).map((e, t) => [e.field, e.anchor, t > 0 && !!e.sep, !!e.reserve, e.field === i].join(":")).join(",")).filter(Boolean).join("|")
            }

            function s(e, t) {
                return (0, r.fD)(e, t).rows.flatMap(e => e.map(e => e.field))
            }
        },
        15466: (e, t, n) => {
            n.d(t, {
                $: () => r
            });

            function r(e) {
                let {
                    atEnd: t = !1,
                    global: n = !1
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r = "_" === e ? "_" : "\\*", l = "**" === e ? "\\*\\*" : r;
                return new RegExp("(^|[^\\p{L}\\p{M}\\p{N}".concat(r, "])(").concat(l, "([^").concat(r, "\\s](?:[^").concat(r, "\\n]*[^").concat(r, "\\s])?)").concat(l, ")").concat(t ? "$" : ""), n ? "gu" : "u")
            }
        },
        28807: (e, t, n) => {
            n.d(t, {
                S: () => l
            });
            let r = {
                amp: "&",
                lt: "<",
                gt: ">",
                quot: '"',
                apos: "'",
                nbsp: "\xa0",
                mdash: "—",
                ndash: "–",
                hellip: "…",
                lsquo: "‘",
                rsquo: "’",
                ldquo: "“",
                rdquo: "”",
                bull: "•"
            };

            function l(e) {
                return e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (e, t) => {
                    var n;
                    if ("#" === t[0]) {
                        let n = "x" === t[1] || "X" === t[1] ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
                        return Number.isFinite(n) && n > 0 && n <= 1114111 ? String.fromCodePoint(n) : e
                    }
                    return null != (n = r[t.toLowerCase()]) ? n : e
                })
            }
        },
        44398: (e, t, n) => {
            n.d(t, {
                _: () => r
            });

            function r(e) {
                let t = e.getBoundingClientRect().width,
                    n = parseFloat(getComputedStyle(e).width);
                return t > 0 && n > 0 ? t / n : 1
            }
        },
        50591: (e, t, n) => {
            n.d(t, {
                bd: () => a,
                oU: () => u,
                vn: () => i
            });
            var r = n(12115);
            let l = null,
                o = new Set;

            function i(e) {
                if (l !== e)
                    for (let t of (l = e, o)) t()
            }
            let a = () => l;

            function u() {
                return (0, r.useSyncExternalStore)(e => (o.add(e), () => o.delete(e)), () => l, () => null)
            }
        },
        54978: (e, t, n) => {
            n.d(t, {
                DE: () => l,
                JS: () => A,
                L5: () => b,
                MZ: () => M,
                No: () => E,
                QH: () => C,
                _L: () => R,
                bk: () => a,
                iw: () => x,
                kO: () => S,
                l_: () => L,
                r_: () => w,
                sX: () => z
            });
            var r = n(12115);
            let l = {
                    fields: new Map,
                    added: new Set,
                    ghosts: new Map,
                    struck: new Map,
                    goneSkills: new Map,
                    gonePoints: new Map,
                    tags: new Map
                },
                o = l,
                i = new Set;

            function a(e) {
                let t = {
                    fields: u(e.fields, o.fields, (e, t) => e === t) ? o.fields : e.fields,
                    added: c(e.added, o.added) ? o.added : e.added,
                    ghosts: u(e.ghosts, o.ghosts, (e, t) => e.length === t.length && e.every((e, n) => e.key === t[n].key && e.node === t[n].node && e.whole === t[n].whole)) ? o.ghosts : e.ghosts,
                    struck: u(e.struck, o.struck, c) ? o.struck : e.struck,
                    goneSkills: u(e.goneSkills, o.goneSkills, (e, t) => e.length === t.length && e.every((e, n) => e.key === t[n].key && e.name === t[n].name && e.after === t[n].after)) ? o.goneSkills : e.goneSkills,
                    gonePoints: u(e.gonePoints, o.gonePoints, (e, t) => e.length === t.length && e.every((e, n) => e.key === t[n].key && e.words === t[n].words && e.after === t[n].after)) ? o.gonePoints : e.gonePoints,
                    tags: u(e.tags, o.tags, (e, t) => e.length === t.length && e.every((e, n) => e.key === t[n].key && e.text === t[n].text && e.before === t[n].before && !e.peek == !t[n].peek)) ? o.tags : e.tags
                };
                if (!Object.keys(t).every(e => t[e] === o[e]))
                    for (let e of (o = t, i)) e()
            }

            function u(e, t, n) {
                return e.size === t.size && [...e].every(e => {
                    let [r, l] = e;
                    return t.has(r) && n(l, t.get(r))
                })
            }

            function c(e, t) {
                return e.size === t.size && [...e].every(e => t.has(e))
            }
            let s = e => (i.add(e), () => void i.delete(e)),
                d = new Set,
                f = [],
                h = [],
                p = [];

            function g(e, t, n) {
                return (0, r.useSyncExternalStore)(s, () => t ? n : e(o), () => n)
            }
            let m = new Map,
                v = new Set,
                y = () => {
                    for (let e of i) e()
                };

            function w(e, t) {
                (0 !== e.size || 0 !== t.length) && (m = new Map([...m, ...e]), v = new Set([...v, ...t]), y())
            }

            function S(e, t) {
                let n = [...e];
                (n.some(e => m.has(e)) || t.some(e => v.has(e))) && (m = new Map([...m].filter(e => {
                    let [t] = e;
                    return !n.includes(t)
                })), v = new Set([...v].filter(e => !t.includes(e))), y())
            }

            function b() {
                (0 !== m.size || 0 !== v.size) && (m = new Map, v = new Set, y())
            }

            function E(e, t) {
                return g(t => {
                    var n, r;
                    return e && null != (r = null != (n = m.get(e)) ? n : t.fields.get(e)) ? r : null
                }, t, null)
            }
            let x = e => g(e => m.size > 0 || v.size > 0 || [e.fields, e.added, e.ghosts, e.struck, e.goneSkills, e.gonePoints, e.tags].some(e => e.size > 0), e, !1),
                k = function(e) {
                    let t = null;
                    return (n, r) => (t && t.a === n && t.b === r || (t = {
                        a: n,
                        b: r,
                        value: e(n, r)
                    }), t.value)
                }((e, t) => 0 === t.size ? e : new Set([...e, ...t])),
                M = e => g(e => k(e.added, v), e, d),
                C = e => g(e => e.ghosts, e, l.ghosts),
                L = (e, t) => g(t => {
                    var n;
                    return e && null != (n = t.struck.get(e)) ? n : d
                }, t, d),
                R = (e, t) => g(t => {
                    var n;
                    return null != (n = t.tags.get(e)) ? n : p
                }, t, p),
                A = (e, t) => g(t => {
                    var n;
                    return null != (n = t.goneSkills.get(e)) ? n : f
                }, t, f),
                z = (e, t) => g(t => {
                    var n;
                    return null != (n = t.gonePoints.get(e)) ? n : h
                }, t, h)
        },
        55957: (e, t, n) => {
            n.d(t, {
                W: () => u
            });
            var r = n(82931),
                l = n(12757);
            let o = {
                    ALLOWED_TAGS: [...l.eY],
                    ALLOWED_ATTR: [...l.u7]
                },
                i = null,
                a = new Map;

            function u(e) {
                if (e.length > l.Q5) return "";
                let t = a.get(e);
                if (void 0 !== t) return t;
                let n = (function(e) {
                        if (!/<\s*(b|i|p)(\s|>|\/)/i.test(e)) return e;
                        let t = document.createElement("div");
                        for (let n of (t.innerHTML = e, Array.from(t.querySelectorAll("b, i, p")))) {
                            let e = l.Oj[n.tagName];
                            if (!e) continue;
                            let t = document.createElement(e);
                            for (let e of Array.from(n.attributes)) t.setAttribute(e.name, e.value);
                            for (; n.firstChild;) t.appendChild(n.firstChild);
                            n.replaceWith(t)
                        }
                        return t.innerHTML
                    })((i || (i = (0, r.A)(window)).addHook("uponSanitizeAttribute", (e, t) => {
                        if ("style" !== t.attrName) return;
                        let n = (0, l.QM)(t.attrValue || "");
                        n ? t.attrValue = n : (t.attrValue = "", t.keepAttr = !1)
                    }), i).sanitize(function(e) {
                        if (!/\sstyle\s*=/i.test(e)) return e;
                        let t = new DOMParser().parseFromString(e, "text/html");
                        for (let e of Array.from(t.body.querySelectorAll("[style]"))) {
                            let n = e.tagName,
                                r = e.style.fontWeight,
                                l = Number(r),
                                o = "bold" === r || "bolder" === r || l >= 600,
                                i = "normal" === r || "lighter" === r || l > 0 && l < 600,
                                a = "italic" === e.style.fontStyle || "oblique" === e.style.fontStyle,
                                u = /underline/.test(e.style.textDecorationLine || e.style.textDecoration);
                            if (("B" === n || "STRONG" === n) && i) {
                                e.replaceWith(...Array.from(e.childNodes));
                                continue
                            }
                            let c = n => {
                                let r = t.createElement(n);
                                for (; e.firstChild;) r.appendChild(e.firstChild);
                                e.appendChild(r)
                            };
                            o && "B" !== n && "STRONG" !== n && c("strong"), a && "I" !== n && "EM" !== n && c("em"), u && "U" !== n && c("u")
                        }
                        return t.body.innerHTML
                    }(e), o).trim()).trim(),
                    u = n.length > l.Q5 ? "" : n;
                if (a.size >= 256) {
                    let e = a.keys().next().value;
                    void 0 !== e && a.delete(e)
                }
                return a.set(e, u), u
            }
        },
        56695: (e, t, n) => {
            function r(e) {
                return [e, ...e.querySelectorAll("[data-col]")].filter(e => void 0 !== e.dataset.col && "span" !== e.dataset.col).map(l)
            }

            function l(e) {
                let t = e.getBoundingClientRect(),
                    n = e.offsetWidth ? t.width / e.offsetWidth : 1,
                    r = getComputedStyle(e);
                return {
                    left: t.left + parseFloat(r.paddingLeft) * n,
                    right: t.right - parseFloat(r.paddingRight) * n
                }
            }

            function o(e, t) {
                let n = e.closest(".resume-page"),
                    o = e.closest("[data-col]");
                if (!n || !o || "span" === o.dataset.col) return null;
                let i = l(o),
                    a = null,
                    u = null;
                for (let e of null != t ? t : r(n)) e.right <= i.left + .5 && (null === a || e.right > a) && (a = e.right), e.left >= i.right - .5 && (null === u || e.left < u) && (u = e.left);
                let c = n.getBoundingClientRect();
                return {
                    own: i,
                    before: a,
                    after: u,
                    paperRight: c.right,
                    zoom: n.offsetWidth ? c.width / n.offsetWidth : 1
                }
            }
            n.d(t, {
                $E: () => l,
                $v: () => o,
                PL: () => r
            })
        },
        59314: (e, t, n) => {
            n.d(t, {
                Eb: () => a,
                Fk: () => s,
                Qd: () => c,
                l: () => f,
                on: () => u,
                si: () => d
            });
            var r = n(84112);
            let l = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                o = /^(?!\d{1,4}[-./]\d{1,2}[-./]\d{1,4}$)(?!\d{4}\s*[-–]\s*\d{4}$)\+?[\d\s().-]*$/,
                i = /^(?:[Hh][Tt][Tt][Pp][Ss]?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?$/;

            function a(e) {
                return l.test(e.trim())
            }

            function u(e) {
                var t, n;
                let r = e.trim();
                return o.test(r) && (null != (n = null == (t = r.match(/\d/g)) ? void 0 : t.length) ? n : 0) >= 7
            }

            function c(e) {
                return i.test(e.trim())
            }

            function s(e) {
                var t;
                let n = null == (t = e.url) ? void 0 : t.trim();
                if (n) return (0, r.jd)(n);
                let l = e.value.trim();
                if (l) {
                    if (a(l)) return "mailto:".concat(l);
                    if (u(l)) return "tel:".concat(l.replace(/[\s().-]/g, ""));
                    if (c(l)) return /^https?:\/\//i.test(l) ? l : "https://".concat(l)
                }
            }

            function d(e) {
                return e.find(e => !e.hidden && a(e.value))
            }

            function f(e) {
                return e.filter(e => !e.hidden)
            }
        },
        59902: (e, t, n) => {
            n.d(t, {
                AI: () => f,
                FC: () => s,
                HQ: () => h,
                K9: () => l,
                Mw: () => d,
                jB: () => u,
                kw: () => c
            });
            var r = n(12115);
            let l = 420,
                o = {
                    on: !1,
                    lit: null,
                    turn: null,
                    call: null,
                    lines: []
                },
                i = o,
                a = new Set;

            function u(e) {
                if (e.on !== i.on || e.lit !== i.lit || e.turn !== i.turn || e.call !== i.call || e.lines !== i.lines)
                    for (let t of (i = e.on || e.lit ? e : o, a)) t()
            }
            let c = e => (a.add(e), () => void a.delete(e)),
                s = () => i,
                d = () => (0, r.useSyncExternalStore)(c, () => i, () => o),
                f = () => (0, r.useSyncExternalStore)(c, () => i.on, () => !1),
                h = e => (0, r.useSyncExternalStore)(c, () => i.on && i.turn === e ? i : null, () => null)
        },
        65629: (e, t, n) => {
            n.d(t, {
                Cr: () => r,
                Fm: () => v,
                IJ: () => h,
                RV: () => f,
                R_: () => w,
                c8: () => S,
                nA: () => p,
                nu: () => m
            });
            let r = [.22, .75, .28, 1],
                [l, o, i, a] = r,
                u = (e, t, n) => 3 * (1 - n) * (1 - n) * n * e + 3 * (1 - n) * n * n * t + n * n * n,
                c = (e, t, n) => 3 * (1 - n) * (1 - n) * e + 6 * (1 - n) * n * (t - e) + 3 * n * n * (1 - t);

            function s(e) {
                let t = e;
                for (let n = 0; n < 6; n += 1) {
                    let n = c(l, i, t);
                    if (0 === n) break;
                    t -= (u(l, i, t) - e) / n
                }
                return u(o, a, Math.min(1, Math.max(0, t)))
            }
            let d = new WeakMap;

            function f(e, t) {
                var n, r, l;
                let o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e.scrollLeft,
                    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 260;
                null == (n = d.get(e)) || n();
                let a = (e, t) => Math.min(Math.max(e, 0), Math.max(0, t)),
                    u = a(t, e.scrollHeight - e.clientHeight),
                    c = a(o, e.scrollWidth - e.clientWidth),
                    f = e.scrollTop,
                    h = e.scrollLeft,
                    p = u - f,
                    g = c - h;
                if (1 > Math.abs(p) && 1 > Math.abs(g)) return;
                if ("undefined" != typeof document && document.hidden || (null == (r = (l = window).matchMedia) ? void 0 : r.call(l, "(prefers-reduced-motion: reduce)").matches)) {
                    0 !== p && (e.scrollTop = u), 0 !== g && (e.scrollLeft = c);
                    return
                }
                let m = performance.now(),
                    v = 0,
                    y = () => {
                        cancelAnimationFrame(v), e.removeEventListener("wheel", y), e.removeEventListener("touchstart", y), d.delete(e)
                    },
                    w = t => {
                        let n = Math.min(1, (t - m) / i);
                        0 !== p && (e.scrollTop = f + p * s(n)), 0 !== g && (e.scrollLeft = h + g * s(n)), n < 1 ? v = requestAnimationFrame(w) : y()
                    };
                e.addEventListener("wheel", y, {
                    passive: !0
                }), e.addEventListener("touchstart", y, {
                    passive: !0
                }), d.set(e, y), v = requestAnimationFrame(w)
            }

            function h(e) {
                var t;
                let n = null != (t = e.querySelector(":scope > .re-page-row")) ? t : e.firstElementChild,
                    r = n ? getComputedStyle(n) : null,
                    l = r && parseFloat(r.paddingTop) || 0,
                    o = r && parseFloat(r.paddingLeft) || 0,
                    i = r && parseFloat(r.paddingRight) || 0,
                    a = e.getBoundingClientRect();
                return {
                    top: a.top + l,
                    height: a.height - l,
                    left: a.left + e.clientLeft + o,
                    width: e.clientWidth - o - i
                }
            }

            function p(e) {
                let t = h(e),
                    n = document.querySelector(".rs-sheet.is-shown");
                if (!n) return t;
                let r = n.getBoundingClientRect(),
                    l = e.getBoundingClientRect();
                return r.left <= l.left + 1 && r.right >= l.right - 1 || n.hasAttribute("data-lowered") ? { ...t,
                    height: Math.max(0, Math.min(t.top + t.height, r.top) - t.top)
                } : t
            }

            function g(e, t) {
                let n = t.top + t.height;
                return e.bottom - e.top >= t.height ? e.top <= t.top && e.bottom >= n : e.top >= t.top && e.bottom <= n
            }

            function m(e, t) {
                let n = t.left + t.width;
                return e.right - e.left >= t.width ? e.left <= t.left && e.right >= n : e.left >= t.left && e.right <= n
            }

            function v(e) {
                let t = e.closest(".re-canvas");
                if (!t) return !1;
                let n = p(t),
                    r = e.getBoundingClientRect();
                return g(r, n) && m(r, n)
            }

            function y(e, t, n) {
                if (m(t, n)) return e.scrollLeft;
                let r = t.width >= n.width || t.left < n.left ? t.left - n.left : t.right - (n.left + n.width);
                return e.scrollLeft + r
            }

            function w(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "middle",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16,
                    r = e.closest(".re-canvas");
                if (!r) return;
                let l = p(r),
                    o = e.getBoundingClientRect(),
                    i = o.top - b(e),
                    a = r.scrollTop + (i - l.top),
                    u = "middle" === t && g({
                        top: i,
                        bottom: i + o.height
                    }, l) && !m(o, l) ? r.scrollTop : "top" === t || o.height >= l.height ? a - n : a - (l.height - o.height) / 2;
                f(r, u, y(r, o, l))
            }

            function S() {
                let e = window.getSelection(),
                    t = e && e.rangeCount > 0 ? e.getRangeAt(0) : null,
                    n = null == t ? void 0 : t.startContainer,
                    r = n instanceof Element ? n : null == n ? void 0 : n.parentElement,
                    l = null == r ? void 0 : r.closest(".re-canvas");
                if (!t || !r || !l) return;
                let o = t.getClientRects()[0],
                    i = o && o.height > 0 ? o : r.getBoundingClientRect(),
                    a = p(l),
                    u = i.top - b(r),
                    c = y(l, i, a);
                g({
                    top: u,
                    bottom: u + i.height
                }, a) && c === l.scrollLeft || f(l, l.scrollTop + (u - a.top) - (a.height - i.height) / 2, c)
            }

            function b(e) {
                let t = e.closest(".re-island-push"),
                    n = t ? getComputedStyle(t).transform : "none";
                return "none" === n || "undefined" == typeof DOMMatrixReadOnly ? 0 : new DOMMatrixReadOnly(n).m42
            }
        },
        82280: (e, t, n) => {
            n.d(t, {
                Iu: () => l,
                U_: () => u,
                Wr: () => i,
                wN: () => o,
                y3: () => a
            });
            var r = n(12115);
            let l = "ring-1 ring-red-400/70";

            function o() {
                let [e, t] = (0, r.useState)(!1), n = (0, r.useRef)(null);
                return (0, r.useEffect)(() => () => {
                    n.current && clearTimeout(n.current)
                }, []), [e, (0, r.useCallback)(() => {
                    t(!0), n.current && clearTimeout(n.current), n.current = setTimeout(() => t(!1), 900)
                }, [])]
            }

            function i(e, t) {
                let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                    l = arguments.length > 3 ? arguments[3] : void 0,
                    o = (0, r.useRef)(t);
                o.current = t, (0, r.useEffect)(() => {
                    if (n) return document.addEventListener("mousedown", t, !0), document.addEventListener("touchstart", t, !0), () => {
                        document.removeEventListener("mousedown", t, !0), document.removeEventListener("touchstart", t, !0)
                    };

                    function t(t) {
                        let n = e.current,
                            r = t.target;
                        !(!n || n.contains(r)) && ((Array.isArray(l) ? l : [l]).some(e => {
                            var t;
                            return null == e || null == (t = e.current) ? void 0 : t.contains(r)
                        }) || o.current())
                    }
                }, [e, n, l])
            }

            function a(e) {
                (0, r.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let n = e => {
                        var n, r;
                        let l = null == (r = e.target) || null == (n = r.closest) ? void 0 : n.call(r, ".rs-tip[data-tip]:not(.rs-field-eye)");
                        if (!l || !t.contains(l)) return;
                        let o = parseFloat(getComputedStyle(l, "::after").width);
                        if (!Number.isFinite(o) || o <= 0) return;
                        let i = l.getBoundingClientRect(),
                            a = l.parentElement;
                        for (; a && a !== t && !/hidden|clip|auto|scroll/.test(getComputedStyle(a).overflowX);) a = a.parentElement;
                        let u = (a = null != a ? a : t).getBoundingClientRect(),
                            c = u.left + (a.clientWidth || u.width),
                            s = i.left + i.width / 2;
                        s + o / 2 > c - 4 ? l.dataset.tipSide = "end" : s - o / 2 < u.left + 4 ? l.dataset.tipSide = "start" : delete l.dataset.tipSide
                    };
                    return t.addEventListener("mouseover", n, !0), t.addEventListener("focusin", n, !0), () => {
                        t.removeEventListener("mouseover", n, !0), t.removeEventListener("focusin", n, !0)
                    }
                }, [e])
            }

            function u(e, t, n, l, o) {
                let [i, a] = (0, r.useState)(null), {
                    w: u,
                    h: c,
                    under: s
                } = l, d = (0, r.useCallback)(() => {
                    var t, r, l;
                    let o = null == (t = document.querySelector('.resume-doc:not(.re-measure) [data-field-frame="'.concat(n, '"]'))) ? void 0 : t.getBoundingClientRect(),
                        i = null == (l = e.current) || null == (r = l.closest('[role="toolbar"]')) ? void 0 : r.getBoundingClientRect();
                    if (!o || !i) return;
                    let d = window.innerHeight - o.bottom,
                        f = d < c && i.top > d,
                        h = Math.min(Math.max(8, i.left + i.width / 2 - u / 2), window.innerWidth - u - 8),
                        p = f ? i.top - 9 : o.bottom + s;
                    a(e => e && e.left === h && e.top === p && e.above === f ? e : {
                        left: h,
                        top: p,
                        above: f
                    })
                }, [e, n, u, c, s]);
                return (0, r.useEffect)(() => {
                    if (!t) return void a(null);
                    d();
                    let n = 0,
                        r = "",
                        l = 0,
                        o = () => {
                            var t, i;
                            let a = null == (i = e.current) || null == (t = i.closest('[role="toolbar"]')) ? void 0 : t.getBoundingClientRect(),
                                u = a ? "".concat(a.left, ",").concat(a.top, ",").concat(a.width) : "";
                            u === r ? l += 1 : (l = 0, d()), r = u, l < 3 && (n = requestAnimationFrame(o))
                        };
                    return n = requestAnimationFrame(o), window.addEventListener("scroll", d, {
                        capture: !0,
                        passive: !0
                    }), window.addEventListener("resize", d), () => {
                        cancelAnimationFrame(n), window.removeEventListener("scroll", d, {
                            capture: !0
                        }), window.removeEventListener("resize", d)
                    }
                }, [t, o, e, d]), i
            }
        },
        92054: (e, t, n) => {
            n.d(t, {
                IJ: () => f,
                Ie: () => w,
                JT: () => h,
                Ux: () => y,
                fp: () => O,
                ft: () => d,
                nn: () => T,
                p1: () => C,
                rZ: () => x
            });
            var r = n(12115),
                l = n(79232),
                o = n(41671),
                i = n(44398),
                a = n(56695),
                u = n(48264),
                c = n(41897),
                s = n(65629);
            let d = 300,
                f = 180,
                h = "[data-sorting]",
                p = e => e.includes("#"),
                g = (e, t) => e.ground ? 1 : t,
                m = e => e.ground ? 12 : 48,
                v = (e, t, n) => {
                    let r = g(e, n),
                        l = m(e) * r;
                    return "inset(-".concat(l, "px -").concat(l, "px ").concat((e.top + e.height - t) * r, "px -").concat(l, "px)")
                },
                y = "cubic-bezier(".concat(s.Cr.join(", "), ")"),
                w = {
                    "--rs-move-ease": y
                },
                S = e => e ? Object.keys(e).filter(t => e[t]).sort().join(",") : "",
                b = e => {
                    let t = [];
                    for (let n of Object.keys(e)) {
                        if ("id" === n) continue;
                        let r = e[n];
                        "string" == typeof r && (0, l.PU)(e, n) ? t.push(n) : "current" === n && !0 === r && t.push(n)
                    }
                    return t.sort().join(".")
                };

            function E(e) {
                let t = "".concat(e.id, ":").concat(+!!e.hidden, ":").concat(S(e.hiddenFields), ":").concat((0, o.uV)(e));
                if ("summary" === e.type) return t;
                let n = (0, u.oT)(e.type);
                if (n) return "".concat(t, ">").concat(e.entries.map(e => (function e(t, n) {
                    let r = (0, c.NM)(n).map(n => "".concat(n.name, "[").concat((0, c.LU)(t, n).map(t => e(t, n.of)).join(","), "]"));
                    return "".concat(t.id).concat(t.hidden ? "!" : "").concat(S(t.hiddenFields), "(").concat(b(t), ")").concat(r.join(""))
                })(e, n.entries)).join(","));
                let r = e.entries.map(t => {
                    let n = "".concat(t.id).concat(t.hidden ? "!" : "").concat("hiddenFields" in t ? S(t.hiddenFields) : "", "(").concat(b(t), ")");
                    return "skills" === e.type && "skills" in t ? "".concat(n, "[").concat(t.skills.map(e => e.id).join(","), "]") : n
                });
                return "".concat(t, ">").concat(r.join(","))
            }

            function x(e, t) {
                return (0, r.useMemo)(() => (function(e, t) {
                    let n = e.basics,
                        r = n.photo ? "p".concat(n.photo.shape) : "-",
                        l = n.details.map(e => "".concat(e.id).concat(e.hidden ? "-" : "").concat(e.value.trim() ? "" : "!")).join(","),
                        o = ["b".concat(S(n.hiddenFields)).concat(n.name.trim() ? "" : "!").concat(n.role.trim() ? "" : "!", "/").concat(l, "/").concat(r), "f".concat(+!!e.footer.hidden).concat(S(e.footer.hiddenFields)), ...e.sections.map(E)].join(";");
                    return t ? "".concat(function(e) {
                        var t, n, r, l, o;
                        let {
                            type: i,
                            section: a,
                            layout: u
                        } = e;
                        return [u.mode, i.fontFamily, u.paperSize, i.textAlign, e.dates.format, a.style, a.ruleWeight, a.case, a.icons, e.entry.dateIcons, e.entry.locationIcons, "".concat(i.size.base, "/").concat(i.size.name, "/").concat(i.size.sectionHeading, "/").concat(i.size.entryHeading), "".concat(i.lineHeight, "/").concat(u.sectionSpacing, "/").concat(u.entryGap), "".concat(u.margins.vertical, "/").concat(u.margins.horizontal, "/").concat(null != (r = null == (t = u.twoFlow) ? void 0 : t.gutter) ? r : "", "/").concat(null != (l = null == (n = u.twoFlow) ? void 0 : n.split) ? l : ""), Object.entries(e.arrangements).map(e => {
                            let [t, n] = e;
                            return "".concat(t, "=").concat(n)
                        }).join(","), e.footer.firstPage ? "f1" : "f0", Object.entries(null != (o = e.text.bulletIndent) ? o : {}).filter(e => {
                            let [, t] = e;
                            return t
                        }).map(e => {
                            let [t] = e;
                            return t
                        }).join(",")].join(".")
                    }(t), ";").concat(o) : o
                })(e, t), [e, t])
            }
            let k = ["data-flip", "data-block-frame", "data-field-frame", "data-sync-id", "data-edit-id", "data-panel-block", "data-panel-row", "data-sec", "data-entry-heading", "contenteditable", "id"],
                M = ["re-grp", "re-grp-first", "re-grp-last"];

            function C(e) {
                for (let t of [e, ...e.querySelectorAll("*")]) {
                    for (let e of k) t.removeAttribute(e);
                    t.classList.remove(...M)
                }
            }

            function L(e, t, n, r, l, o) {
                if (C(e), null == l ? void 0 : l.isConnected) {
                    let t = getComputedStyle(l);
                    if (e.style.color = t.color, o) {
                        let n = l.closest(".resume-page"),
                            r = "rgba(0, 0, 0, 0)" === t.backgroundColor;
                        e.style.backgroundColor = r && n ? getComputedStyle(n).backgroundColor : t.backgroundColor
                    }
                }
                let i = g(t, n);
                e.style.position = "absolute", e.style.top = "".concat(t.top * n, "px"), e.style.left = "".concat(t.left * n, "px"), e.style.width = "".concat(t.width * i, "px"), e.style.height = "".concat(t.height * i, "px"), e.style.transform = t.ground ? "scale(".concat(n, ")") : "", e.style.transformOrigin = "0 0", e.style.margin = "0", e.style.pointerEvents = "none", r.appendChild(e)
            }

            function R(e) {
                let t = new Map;
                for (let r of e) {
                    var n;
                    let e = null == (n = r.effect) ? void 0 : n.target;
                    if (!(e instanceof HTMLElement)) continue;
                    let l = getComputedStyle(e).transform;
                    if (!l || "none" === l) continue;
                    let o = new DOMMatrixReadOnly(l);
                    t.set(e, {
                        x: o.m41,
                        y: o.m42
                    })
                }
                return t
            }

            function A(e, t, n) {
                let r = 0,
                    l = 0;
                for (let o = e; o && o !== n; o = o.parentElement) {
                    let e = t.get(o);
                    e && (r += e.x, l += e.y)
                }
                return {
                    x: r,
                    y: l
                }
            }

            function z(e, t) {
                for (let n of e) n.removedNodes.forEach(e => {
                    var n;
                    if (!(e instanceof HTMLElement || e instanceof SVGElement)) return;
                    let r = null != (n = e.dataset.flip) ? n : null;
                    for (r && t.current.push({
                            node: e,
                            id: r,
                            within: null
                        }), e.querySelectorAll("[data-flip]").forEach(n => {
                            var l;
                            let o = n.dataset.flip;
                            o && (null == (l = n.parentElement) ? void 0 : l.closest("[data-flip]")) === (r ? e : null) && t.current.push({
                                node: n,
                                id: o,
                                within: r
                            })
                        }); t.current.length > 256;) t.current.shift()
                })
            }
            let F = "rs:reflow";

            function T(e) {
                let t = t => {
                    t.target instanceof HTMLElement && e(t.target, t.detail)
                };
                return window.addEventListener(F, t), () => window.removeEventListener(F, t)
            }

            function j(e, t, n) {
                let r = R(n),
                    l = e.getBoundingClientRect(),
                    o = (0, i._)(e),
                    u = e.scrollLeft,
                    c = e.scrollTop,
                    s = new Map;
                e.querySelectorAll(".resume-page").forEach((e, t) => s.set(e, t));
                let d = new Map,
                    f = new Map,
                    h = e.querySelectorAll("[data-flip]");
                return h.forEach(n => {
                    var i;
                    let h = n.dataset.flip;
                    if (!h) return;
                    let p = n.getBoundingClientRect(),
                        g = r.size ? A(n, r, e) : {
                            x: 0,
                            y: 0
                        },
                        m = n.closest(".resume-page"),
                        v = n.closest("[data-col]");
                    f.set(h, {
                        top: ((p.top - l.top) / o + c) / t - g.y,
                        left: ((p.left - l.left) / o + u) / t - g.x,
                        width: p.width / o / t,
                        height: p.height / o / t,
                        home: "".concat(m ? s.get(m) : -1, "/").concat(null != (i = null == v ? void 0 : v.dataset.col) ? i : ""),
                        ground: null != v ? v : m,
                        column: (e => {
                            if (!e) return 0;
                            let n = d.get(e);
                            return void 0 === n && (n = (((0, a.$E)(e).left - l.left) / o + u) / t, d.set(e, n)), n
                        })(v)
                    })
                }), {
                    spots: f,
                    nodes: h,
                    height: l.height / o
                }
            }

            function O(e, t, n) {
                let {
                    quiet: l = !1,
                    hold: o = !1,
                    mode: i = ""
                } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, a = (0, r.useRef)(new Map), u = (0, r.useRef)(0), c = (0, r.useRef)(null), s = (0, r.useRef)(l);
                s.current = l;
                let w = (0, r.useRef)(o);
                w.current = o;
                let S = (0, r.useRef)(i);
                S.current = i;
                let b = (0, r.useRef)(i),
                    E = (0, r.useRef)(null),
                    x = (0, r.useRef)(!1),
                    k = (0, r.useRef)(!1),
                    M = (0, r.useRef)(!0),
                    C = (0, r.useRef)(new Set),
                    T = (0, r.useRef)([]),
                    O = (0, r.useRef)(null),
                    q = (0, r.useRef)(null),
                    H = (0, r.useRef)(0);
                q.current && !x.current && null !== E.current && E.current !== t && (H.current = q.current.scrollTop);
                let P = (0, r.useRef)(null);
                return (0, r.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let n = new MutationObserver(e => z(e, T));
                    n.observe(t, {
                        childList: !0,
                        subtree: !0
                    }), O.current = n;
                    for (let e = t.parentElement; e; e = e.parentElement) {
                        let t = getComputedStyle(e).overflowY;
                        if ("auto" === t || "scroll" === t) {
                            q.current = e;
                            break
                        }
                    }
                    return () => {
                        n.disconnect(), O.current = null, q.current = null, T.current = []
                    }
                }, [e]), (0, r.useLayoutEffect)(() => {
                    let r = e.current;
                    if (!r) return;
                    let l = () => j(r, n, C.current),
                        o = null !== E.current && E.current !== t;
                    E.current = t;
                    let i = () => {
                        var e;
                        let t = l();
                        a.current = t.spots, b.current = S.current, (null == (e = c.current) ? void 0 : e.playState) !== "running" && (u.current = t.height)
                    };
                    if (w.current) {
                        x.current = !1, T.current = [], i();
                        return
                    }
                    if (!o && !x.current) {
                        T.current = [], i();
                        return
                    }
                    x.current = !0, k.current || (k.current = !0, queueMicrotask(() => {
                        var t;
                        if (k.current = !1, x.current = !1, !M.current || !e.current) return;
                        let o = R(C.current),
                            i = (null == (t = c.current) ? void 0 : t.playState) === "running" ? parseFloat(getComputedStyle(r).minHeight) : null;
                        for (let e of C.current) e.cancel();
                        C.current.clear(), r.style.minHeight = "";
                        let {
                            spots: w,
                            nodes: E,
                            height: j
                        } = l(), B = (e, t) => {
                            let n = a.current.get(e);
                            if (!n || 0 === o.size) return n;
                            let l = A(t, o, r);
                            return { ...n,
                                top: n.top + l.y,
                                left: n.left + l.x
                            }
                        }, N = document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches, W = s.current, _ = O.current;
                        _ && z(_.takeRecords(), T);
                        let I = T.current;
                        if (T.current = [], !N) {
                            let t = e => {
                                    C.current.add(e);
                                    let t = () => C.current.delete(e);
                                    e.finished.then(t).catch(t)
                                },
                                l = new Map;
                            E.forEach(e => {
                                e.dataset.flip && l.set(e.dataset.flip, e)
                            });
                            let o = e => {
                                    let t = a.current.get(e);
                                    if (!t) return null;
                                    let n = w.get(e);
                                    return n ? t.home !== n.home ? "moved" : null : "left"
                                },
                                s = S.current !== b.current,
                                x = I.filter(e => {
                                    let t = o(e.id);
                                    return null !== t && ("moved" !== t || !s) && (null === e.within || o(e.within) !== t)
                                }),
                                k = W ? f : d,
                                M = new Map,
                                R = e => null !== e.closest(h);
                            E.forEach(e => {
                                let t = e.dataset.flip;
                                if (!t) return;
                                let n = B(t, e),
                                    r = a.current.get(t),
                                    l = w.get(t);
                                n && r && l && n.home === l.home && M.set(e, {
                                    dx: n.left - l.left,
                                    dy: n.top - l.top,
                                    stray: r.left - l.left - (r.column - l.column)
                                })
                            });
                            let A = [...M.entries()].filter(e => {
                                    var t;
                                    let [n] = e;
                                    return !p(null != (t = n.dataset.flip) ? t : "") && !R(n)
                                }).map(e => {
                                    let [t] = e, n = t.dataset.flip;
                                    return {
                                        home: w.get(n).home,
                                        from: B(n, t).top,
                                        to: w.get(n).top
                                    }
                                }),
                                z = (e, t) => {
                                    let n;
                                    for (let r of A) r.home !== e.home || r[t] < e.top + e.height - .5 || (!n || r[t] < n[t]) && (n = r);
                                    return n
                                };
                            if (x.length) {
                                let e = function(e, t) {
                                    var n;
                                    if (null == (n = t.current) ? void 0 : n.isConnected) return t.current;
                                    "static" === getComputedStyle(e).position && (e.style.position = "relative");
                                    let r = document.createElement("div");
                                    return r.className = "re-ghosts no-print", r.setAttribute("aria-hidden", "true"), e.prepend(r), t.current = r, r
                                }(r, P);
                                for (let {
                                        node: r,
                                        id: o
                                    } of x) {
                                    let i = B(o, r),
                                        a = w.get(o),
                                        u = l.get(o);
                                    if (a && u)
                                        for (let l of function(e, t, n, r, l, o, i) {
                                                var a;
                                                L(e, n, l, o, (null == (a = n.ground) ? void 0 : a.isConnected) ? n.ground : r.ground, !0);
                                                let u = g(n, l),
                                                    c = e.style.transform,
                                                    s = [getComputedStyle(e).opacity, getComputedStyle(t).opacity],
                                                    d = e.animate([{
                                                        transform: c,
                                                        width: "".concat(n.width * u, "px"),
                                                        height: "".concat(n.height * u, "px"),
                                                        opacity: s[0]
                                                    }, {
                                                        transform: "".concat(c, " translate(").concat((r.left - n.left) * u, "px, ").concat((r.top - n.top) * u, "px)"),
                                                        width: "".concat(r.width * u, "px"),
                                                        height: "".concat(r.height * u, "px"),
                                                        opacity: s[1]
                                                    }], {
                                                        duration: i,
                                                        easing: y
                                                    }),
                                                    f = () => e.remove();
                                                return d.finished.then(f).catch(f), [d, t.animate([{
                                                    opacity: 0
                                                }, {
                                                    opacity: 0
                                                }], {
                                                    duration: i
                                                })]
                                            }(r, u, i, a, n, e, k)) t(l);
                                    else {
                                        let l = z(i, "from"),
                                            a = l ? {
                                                from: l.from,
                                                to: Math.min(l.to, i.top)
                                            } : {
                                                from: i.top + i.height + m(i),
                                                to: i.top
                                            };
                                        t(function(e, t, n, r, l, o, i) {
                                            var a, u, c;
                                            let s = (null == (a = n.ground) ? void 0 : a.isConnected) ? n.ground : null != (c = null == (u = l.parentElement) ? void 0 : u.querySelector(".resume-page")) ? c : null;
                                            L(e, n, r, l, s, !1);
                                            let d = p(t) ? e.animate([{
                                                    opacity: 1
                                                }, {
                                                    opacity: 0,
                                                    transform: "".concat(e.style.transform, " translateY(-3px)")
                                                }], {
                                                    duration: 110,
                                                    easing: "ease-out"
                                                }) : e.animate([{
                                                    clipPath: v(n, i.from, r)
                                                }, {
                                                    clipPath: v(n, i.to, r)
                                                }], {
                                                    duration: o,
                                                    easing: y
                                                }),
                                                f = () => e.remove();
                                            return d.finished.then(f).catch(f), d
                                        }(r, o, i, n, e, k, a))
                                    }
                                }
                            }
                            let T = new Map,
                                O = t => {
                                    for (let n = t.parentElement; n && n !== e.current; n = n.parentElement) {
                                        let e = T.get(n);
                                        if (e) return e
                                    }
                                    return null
                                };
                            E.forEach(e => {
                                var n, r, l, o;
                                let i = M.get(e);
                                if (!i || R(e) || void 0 !== e.dataset.lifted) return;
                                let a = O(e),
                                    u = i.dx - (null != (n = null == a ? void 0 : a.dx) ? n : 0),
                                    c = i.dy - (null != (r = null == a ? void 0 : a.dy) ? r : 0);
                                if (.5 > Math.abs(c) && .5 > Math.abs(u)) return;
                                let s = p(null != (l = e.dataset.flip) ? l : "") ? 800 : 6;
                                Math.abs(i.stray - (null != (o = null == a ? void 0 : a.stray) ? o : 0)) > s || (T.set(e, i), t(e.animate([{
                                    transform: "translate(".concat(u, "px, ").concat(c, "px)")
                                }, {
                                    transform: "none"
                                }], {
                                    duration: k,
                                    easing: y
                                })))
                            });
                            let N = new Set;
                            E.forEach(e => {
                                var l, o, i;
                                let u = e.dataset.flip;
                                if (!u || a.current.has(u)) return;
                                for (let t = e.parentElement; t && t !== r; t = t.parentElement)
                                    if (N.has(t)) return;
                                N.add(e);
                                let c = w.get(u),
                                    s = z(c, "to"),
                                    d = O(e),
                                    f = s ? {
                                        from: Math.max(s.from, c.top) - (null != (o = null == d ? void 0 : d.dy) ? o : 0),
                                        to: s.to
                                    } : {
                                        from: c.top,
                                        to: c.top + c.height + m(c)
                                    },
                                    h = p(u) && !e.contains(document.activeElement) && [...null != (i = null == (l = e.parentElement) ? void 0 : l.children) ? i : []].some(e => {
                                        var t;
                                        let n = T.get(e);
                                        return !!n && Math.abs(n.dx - (null != (t = null == d ? void 0 : d.dx) ? t : 0)) > .5
                                    });
                                t(function(e, t, n, r, l, o) {
                                    let i = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
                                    return p(t) ? e.animate([{
                                        opacity: 0,
                                        transform: "translateY(-3px)"
                                    }, {
                                        opacity: 1,
                                        transform: "none"
                                    }], {
                                        duration: 170,
                                        delay: i ? Math.max(0, l - 170) : 0,
                                        fill: "backwards",
                                        easing: y
                                    }) : e.animate([{
                                        clipPath: v(n, o.from, r)
                                    }, {
                                        clipPath: v(n, o.to, r)
                                    }], {
                                        duration: l,
                                        easing: y
                                    })
                                }(e, u, c, n, k, f, h))
                            });
                            let _ = null != i ? i : u.current;
                            if (j < _ - .5 && "visible" === getComputedStyle(r).overflowY) {
                                r.style.minHeight = "".concat(_, "px");
                                let e = r.animate([{
                                    minHeight: "".concat(_, "px")
                                }, {
                                    minHeight: "".concat(j, "px")
                                }], {
                                    duration: k,
                                    easing: y
                                });
                                e.finished.then(() => r.style.minHeight = "").catch(() => {}), c.current = e, t(e), q.current && (q.current.scrollTop = H.current)
                            }
                            T.size && r.dispatchEvent(new CustomEvent(F, {
                                detail: {
                                    duration: k,
                                    zoom: n,
                                    slideOf: e => {
                                        for (let t = e; t && t !== r; t = t.parentElement) {
                                            let e = T.get(t);
                                            if (e) return {
                                                x: e.dx,
                                                y: e.dy
                                            }
                                        }
                                        return null
                                    }
                                },
                                bubbles: !0
                            }))
                        }
                        a.current = w, u.current = j, b.current = S.current
                    }))
                }), (0, r.useLayoutEffect)(() => {
                    let e = C.current;
                    return M.current = !0, () => {
                        for (let t of (M.current = !1, e)) t.cancel();
                        e.clear()
                    }
                }, []), {
                    resettle: (0, r.useCallback)(t => {
                        var n;
                        let r = e.current;
                        if (!r || x.current) return;
                        let l = j(r, t, C.current);
                        a.current = l.spots, (null == (n = c.current) ? void 0 : n.playState) !== "running" && (u.current = l.height)
                    }, [e])
                }
            }
        },
        98507: (e, t, n) => {
            n.d(t, {
                Z: () => r
            });

            function r(e) {
                return (null == e ? void 0 : e.shape) === "cells" && !0 === e.head
            }
        },
        98736: (e, t, n) => {
            function r(e, t) {
                let n = e.split("\n").filter(e => "" !== e.trim()),
                    r = t.split("\n").filter(e => "" !== e.trim());
                return {
                    lines: l(n, r).map(e => e.same ? {
                        kind: "same",
                        text: r[e.come]
                    } : void 0 !== e.gone && void 0 !== e.come ? {
                        kind: "reworded",
                        pieces: function(e, t) {
                            let n = [];
                            for (let r of a(o(e), o(t))) {
                                let e = n[n.length - 1];
                                e && e.kind === r.kind ? e.text += r.text : n.push({ ...r
                                })
                            }
                            return n
                        }(n[e.gone], r[e.come])
                    } : void 0 !== e.gone ? {
                        kind: "gone",
                        text: n[e.gone]
                    } : {
                        kind: "new",
                        text: r[e.come]
                    }),
                    rewritten: .25 > i(n.join(" "), r.join(" "))
                }
            }

            function l(e, t) {
                let n = [],
                    r = [],
                    l = [],
                    o = () => {
                        for (let o of function(e, t) {
                                let n = e.length,
                                    r = t.length,
                                    l = e.map(e => t.map(t => i(e, t))),
                                    o = Array.from({
                                        length: n + 1
                                    }, () => Array(r + 1).fill(0));
                                for (let e = n - 1; e >= 0; e--)
                                    for (let t = r - 1; t >= 0; t--) o[e][t] = Math.max(o[e + 1][t], o[e][t + 1], l[e][t] >= .4 ? l[e][t] + o[e + 1][t + 1] : 0);
                                let a = [],
                                    u = 0,
                                    c = 0;
                                for (; u < n && c < r;) l[u][c] >= .4 && o[u][c] === l[u][c] + o[u + 1][c + 1] ? a.push({
                                    gone: u++,
                                    come: c++
                                }) : o[u + 1][c] >= o[u][c + 1] ? a.push({
                                    gone: u++
                                }) : a.push({
                                    come: c++
                                });
                                for (; u < n;) a.push({
                                    gone: u++
                                });
                                for (; c < r;) a.push({
                                    come: c++
                                });
                                return 2 * a.filter(e => void 0 !== e.gone && void 0 !== e.come).length < Math.max(n, r) ? [...e.map((e, t) => ({
                                    gone: t
                                })), ...t.map((e, t) => ({
                                    come: t
                                }))] : a
                            }(r.map(t => e[t]), l.map(e => t[e]))) n.push({ ...void 0 !== o.gone && {
                                gone: r[o.gone]
                            },
                            ...void 0 !== o.come && {
                                come: l[o.come]
                            }
                        });
                        r = [], l = []
                    },
                    u = 0,
                    c = 0;
                for (let i of a(e, t)) "same" === i.kind ? (o(), n.push({
                    gone: u++,
                    come: c++,
                    same: !0
                })) : "gone" === i.kind ? r.push(u++) : l.push(c++);
                return o(), n
            }
            n.d(t, {
                Pp: () => r,
                TJ: () => l,
                zx: () => a
            });
            let o = e => {
                var t;
                return null != (t = e.match(/\S+\s*/g)) ? t : []
            };

            function i(e, t) {
                let n = o(e).map(e => e.trim().toLowerCase()),
                    r = o(t).map(e => e.trim().toLowerCase());
                return 0 === n.length || 0 === r.length ? 0 : a(n, r).filter(e => "same" === e.kind).length / Math.max(n.length, r.length)
            }

            function a(e, t) {
                let n = e.length,
                    r = t.length,
                    l = Array.from({
                        length: n + 1
                    }, () => new Uint16Array(r + 1));
                for (let o = n - 1; o >= 0; o--)
                    for (let n = r - 1; n >= 0; n--) l[o][n] = e[o] === t[n] ? l[o + 1][n + 1] + 1 : Math.max(l[o + 1][n], l[o][n + 1]);
                let o = [],
                    i = 0,
                    a = 0;
                for (; i < n && a < r;) e[i] === t[a] ? (o.push({
                    kind: "same",
                    text: e[i]
                }), i++, a++) : l[i + 1][a] >= l[i][a + 1] ? o.push({
                    kind: "gone",
                    text: e[i++]
                }) : o.push({
                    kind: "new",
                    text: t[a++]
                });
                for (; i < n;) o.push({
                    kind: "gone",
                    text: e[i++]
                });
                for (; a < r;) o.push({
                    kind: "new",
                    text: t[a++]
                });
                return o
            }
        }
    }
]);