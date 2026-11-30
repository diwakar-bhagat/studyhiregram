"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [14535], {
        23937: (e, t, n) => {
            n.d(t, {
                O: () => l
            });
            var r = n(82931);

            function l(e) {
                return r.A.sanitize(e, {
                    USE_PROFILES: {
                        svg: !0,
                        svgFilters: !0,
                        html: !0
                    },
                    ADD_TAGS: ["use", "foreignObject"],
                    HTML_INTEGRATION_POINTS: {
                        foreignobject: !0
                    },
                    FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "input"],
                    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur"]
                })
            }
        },
        39378: (e, t, n) => {
            n.d(t, {
                U: () => S
            });
            var r = n(95155),
                l = n(15239),
                a = n(52576),
                o = n(23937);
            let s = /^([A-Za-z_$][\w$]*)\s*=\s*(\[[\s\S]*\])$/;

            function i(e) {
                return null === e ? "null" : String(e)
            }

            function c(e) {
                let t = function(e) {
                        let {
                            name: t,
                            matrix: n,
                            cols: r
                        } = e, l = Array(r).fill(0);
                        for (let e of n)
                            for (let t = 0; t < r; t++) {
                                let n = i(e[t]).length;
                                n > l[t] && (l[t] = n)
                            }
                        let a = n.map(e => {
                            let t = e.map((e, t) => i(e).padStart(l[t]));
                            return "  [".concat(t.join(", "), "],")
                        }).join("\n");
                        return "".concat(t ? "".concat(t, " = ") : "", "[\n").concat(a, "\n]")
                    }(e),
                    n = Math.max(...t.split("\n").map(e => e.length)),
                    l = n > 48 ? "text-[10px]" : n > 40 ? "text-xs" : "text-[13px]";
                return (0, r.jsx)("span", {
                    "data-matrix-longest-line": n,
                    className: "relative top-[2px] inline-block max-w-full overflow-x-auto whitespace-pre align-top font-mono leading-5 text-emerald-300 ".concat(l),
                    children: t
                })
            }
            let p = /^- (Input|Output|Explanation):\s*(.*)$/,
                u = /^([A-Za-z_$][\w$]*)\s*=\s*([\s\S]+)$/,
                m = /`([^`\n]*)`/g,
                d = /^\s*```/,
                f = /\d{16,}/;

            function h(e, t) {
                let n = t.join("\n");
                n && e.push({
                    type: "markdown",
                    content: n
                }), t.length = 0
            }

            function x(e) {
                return Array.isArray(e) ? "[".concat(e.map(x).join(", "), "]") : null !== e && "object" == typeof e ? "{".concat(Object.entries(e).map(e => {
                    let [t, n] = e;
                    return "".concat(JSON.stringify(t), ": ").concat(x(n))
                }).join(", "), "}") : JSON.stringify(e)
            }

            function w(e) {
                if (f.test(e)) return e;
                try {
                    return x(JSON.parse(e))
                } catch (t) {
                    return e
                }
            }
            let y = /\{image:(\d+)\}/,
                j = "max-w-full !rounded-none !bg-transparent !p-0 font-mono !text-[13px] font-normal !text-emerald-300";

            function g(e, t) {
                let {
                    node: n,
                    className: l,
                    children: a
                } = e;
                if ("string" == typeof l && /\blanguage-matrix\b/.test(l)) {
                    let e = "string" == typeof a ? a : Array.isArray(a) && a.every(e => "string" == typeof e) ? a.join("") : null,
                        t = null != e ? function(e) {
                            let t, n, r = e.trim();
                            if (!r) return null;
                            let l = r,
                                a = s.exec(r);
                            if (a && (t = a[1], l = a[2]), !l.startsWith("[") || !l.endsWith("]")) return null;
                            try {
                                n = JSON.parse(l)
                            } catch (e) {
                                return null
                            }
                            if (!Array.isArray(n) || 0 === n.length) return null;
                            let o = n[0];
                            if (!Array.isArray(o) || 0 === o.length) return null;
                            let i = o.length;
                            for (let e of n) {
                                if (!Array.isArray(e) || e.length !== i) return null;
                                for (let t of e)
                                    if (null !== t && "number" != typeof t && "string" != typeof t && "boolean" != typeof t) return null
                            }
                            let c = n.length;
                            return c * i > 400 ? null : {
                                name: t,
                                matrix: n,
                                rows: c,
                                cols: i
                            }
                        }(e) : null;
                    if (t) return (0, r.jsx)(c, { ...t
                    })
                }
                return l || function(e) {
                    let t = null == e ? void 0 : e.position;
                    return !!t && t.start.line !== t.end.line
                }(n) ? (0, r.jsx)("code", {
                    className: l,
                    children: a
                }) : (0, r.jsx)("code", {
                    className: t,
                    children: a
                })
            }
            let v = {
                    code: e => g(e, "".concat(j, " [overflow-wrap:anywhere]")),
                    pre(e) {
                        let {
                            node: t,
                            children: n
                        } = e;
                        return ! function(e) {
                            var t, n;
                            let r = null == e || null == (t = e.children) ? void 0 : t[0];
                            if (!r || "element" !== r.type) return !1;
                            let l = null == (n = r.properties) ? void 0 : n.className;
                            return (Array.isArray(l) ? l : "string" == typeof l ? [l] : []).includes("language-matrix")
                        }(t) ? (0, r.jsx)("pre", {
                            children: n
                        }) : (0, r.jsx)(r.Fragment, {
                            children: n
                        })
                    },
                    ul(e) {
                        let {
                            node: t,
                            children: n,
                            ...l
                        } = e;
                        return (0, r.jsx)("ul", { ...l,
                            className: "marker:text-white",
                            children: n
                        })
                    },
                    ol(e) {
                        let {
                            node: t,
                            children: n,
                            ...l
                        } = e;
                        return (0, r.jsx)("ol", { ...l,
                            className: "marker:text-white",
                            children: n
                        })
                    }
                },
                N = "relative top-[2px] leading-5 ".concat(j),
                k = { ...v,
                    code: e => g(e, "".concat(N, " inline-block whitespace-normal break-words [overflow-wrap:break-word]")),
                    p(e) {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("div", {
                            className: "m-0 min-w-0",
                            children: t
                        })
                    },
                    ul(e) {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("div", {
                            className: "m-0 flex min-w-0 flex-col gap-1 p-0",
                            children: t
                        })
                    },
                    ol(e) {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("div", {
                            className: "m-0 flex min-w-0 flex-col gap-1 p-0",
                            children: t
                        })
                    },
                    li(e) {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("div", {
                            className: "m-0 min-w-0 p-0",
                            children: t
                        })
                    }
                },
                b = { ...v,
                    p(e) {
                        let {
                            children: t
                        } = e;
                        return (0, r.jsx)("div", {
                            className: "m-0 min-w-0",
                            children: t
                        })
                    }
                };

            function A(e) {
                let {
                    kind: t,
                    value: n
                } = e;
                return "fields" === n.type ? (0, r.jsx)("div", {
                    className: "flex min-w-0 flex-col items-start gap-1",
                    children: n.fields.map((e, t) => (0, r.jsxs)("code", {
                        className: "".concat(N, " grid w-fit min-w-0 grid-cols-[max-content_minmax(0,1fr)] items-start whitespace-normal"),
                        children: [(0, r.jsx)("span", {
                            className: "whitespace-nowrap pr-[1ch]",
                            children: "".concat(e.name, " =")
                        }), (0, r.jsx)("span", {
                            className: "min-w-0 break-words [overflow-wrap:break-word]",
                            children: e.value
                        })]
                    }, "".concat(e.name, "-").concat(t)))
                }) : "tokens" === n.type ? (0, r.jsx)("div", {
                    className: "flex min-w-0 flex-col items-start gap-1",
                    children: n.tokens.map((e, t) => (0, r.jsx)("code", {
                        className: "".concat(N, " inline-block whitespace-normal break-words [overflow-wrap:break-word]"),
                        children: e
                    }, t))
                }) : (0, r.jsx)(a.oz, {
                    components: "Explanation" === t ? b : k,
                    children: n.content
                })
            }

            function _(e) {
                let {
                    rows: t
                } = e;
                return (0, r.jsx)("ul", {
                    className: "marker:text-white",
                    children: t.map((e, t) => (0, r.jsx)("li", {
                        "data-example-row": e.kind.toLowerCase(),
                        className: "!my-0 py-1",
                        children: (0, r.jsxs)("div", {
                            className: "grid min-w-0 grid-cols-[max-content_minmax(0,1fr)] items-start gap-x-1.5",
                            children: [(0, r.jsxs)("strong", {
                                className: "text-white",
                                children: [e.kind, ":"]
                            }), (0, r.jsx)("div", {
                                className: "min-w-0",
                                children: (0, r.jsx)(A, {
                                    kind: e.kind,
                                    value: function(e, t) {
                                        if ("Explanation" === e) return {
                                            type: "markdown",
                                            content: t
                                        };
                                        let n = function(e) {
                                            if (e.includes("```")) return null;
                                            let t = Array.from(e.matchAll(m), e => e[1]);
                                            return 0 === t.length ? null : "" === e.replace(m, "").replace(/[\s,\-]/g, "") ? t : null
                                        }(t);
                                        if (!n) return {
                                            type: "markdown",
                                            content: t
                                        };
                                        if ("Input" === e && 1 === n.length) {
                                            let e = function(e) {
                                                if (f.test(e)) return null;
                                                try {
                                                    let t = JSON.parse(e);
                                                    if (null === t || Array.isArray(t) || "object" != typeof t) return null;
                                                    return Object.entries(t).map(e => {
                                                        let [t, n] = e;
                                                        return {
                                                            name: t,
                                                            value: x(n)
                                                        }
                                                    })
                                                } catch (e) {
                                                    return null
                                                }
                                            }(n[0]);
                                            if (e) return {
                                                type: "fields",
                                                fields: e
                                            }
                                        }
                                        if ("Input" === e) {
                                            let e = n.map(e => {
                                                let t = u.exec(e);
                                                return t ? {
                                                    name: t[1],
                                                    value: w(t[2])
                                                } : null
                                            });
                                            if (e.every(e => null !== e)) return {
                                                type: "fields",
                                                fields: e
                                            }
                                        }
                                        return {
                                            type: "tokens",
                                            tokens: n.map(w)
                                        }
                                    }(e.kind, e.content)
                                })
                            })]
                        })
                    }, t))
                })
            }

            function O(e) {
                let {
                    statement: t
                } = e;
                return (0, r.jsx)(r.Fragment, {
                    children: (function(e) {
                        let t = [];
                        for (let n of function(e) {
                                let t = e.split("\n").map(e => e.replace(/\r$/, "")),
                                    n = [],
                                    r = [],
                                    l = !1;
                                for (let e = 0; e < t.length; e++) {
                                    var a;
                                    if (d.test(t[e])) {
                                        l = !l, r.push(t[e]);
                                        continue
                                    }
                                    let o = l ? null : p.exec(t[e]);
                                    if (!o) {
                                        r.push(t[e]);
                                        continue
                                    }
                                    h(n, r);
                                    let s = [o[2]];
                                    for (; e + 1 < t.length && (a = e + 1, /^ {2}/.test(t[a]) || "" === t[a] && a + 1 < t.length && /^ {2}/.test(t[a + 1]));) s.push(t[e += 1].slice(2));
                                    n.push({
                                        type: "example-row",
                                        kind: o[1],
                                        content: s.join("\n").trim()
                                    })
                                }
                                return h(n, r), n
                            }(e)) {
                            if ("markdown" === n.type) {
                                t.push(n);
                                continue
                            }
                            let e = t[t.length - 1];
                            (null == e ? void 0 : e.type) === "example-rows" ? e.rows.push(n): t.push({
                                type: "example-rows",
                                rows: [n]
                            })
                        }
                        return t
                    })(t).map((e, t) => "example-rows" === e.type ? (0, r.jsx)(_, {
                        rows: e.rows
                    }, t) : (0, r.jsx)(a.oz, {
                        components: v,
                        children: e.content
                    }, t))
                })
            }

            function S(e) {
                let {
                    statement: t,
                    images: n
                } = e;
                if (!(null == n ? void 0 : n.length) || !y.test(t)) return (0, r.jsx)(O, {
                    statement: t
                });
                let a = t.split(y);
                return (0, r.jsx)(r.Fragment, {
                    children: a.map((e, t) => {
                        if (t % 2 == 1) {
                            let a = n[parseInt(e, 10)];
                            return a ? a.trimStart().startsWith("<svg") ? (0, r.jsx)("div", {
                                className: "my-3 flex justify-center [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-h-36",
                                dangerouslySetInnerHTML: {
                                    __html: (0, o.O)(a)
                                }
                            }, t) : (0, r.jsx)("div", {
                                className: "my-3 flex justify-center",
                                children: (0, r.jsx)(l.default, {
                                    src: a,
                                    alt: "Problem illustration",
                                    width: 1376,
                                    height: 768,
                                    sizes: "(max-width: 768px) 92vw, 420px",
                                    priority: !0,
                                    className: "h-auto w-full max-h-72 rounded-lg object-contain ring-1 ring-white/10"
                                })
                            }, t) : null
                        }
                        return e ? (0, r.jsx)(O, {
                            statement: e
                        }, t) : null
                    })
                })
            }
        },
        69343: (e, t, n) => {
            n.d(t, {
                Ou: () => l,
                Pe: () => i,
                op: () => o,
                tC: () => a,
                ts: () => s
            });
            let r = "prose prose-invert prose-sm max-w-none prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:font-mono prose-code:[overflow-wrap:anywhere]",
                l = "".concat(r, " prose-code:text-teal-300/80 prose-code:bg-white/5"),
                a = "".concat(l, " prose-p:text-white/70 prose-strong:text-white/90 prose-li:text-white/70 prose-ul:my-2 prose-p:my-2"),
                o = "".concat(l, " prose-p:text-white/70 prose-strong:text-white/90 prose-p:my-0"),
                s = "".concat(l, " prose-p:text-teal-200/50 prose-strong:text-teal-200/70 prose-p:my-0 prose-p:inline"),
                i = "".concat(r, " prose-code:text-emerald-300 prose-code:bg-white/10 prose-p:my-2 prose-p:text-white prose-ul:my-1 prose-li:my-0 prose-li:text-white prose-strong:text-white")
        },
        70802: (e, t, n) => {
            n.d(t, {
                Lf: () => d,
                RF: () => r,
                _z: () => m,
                lX: () => l,
                mF: () => c,
                rJ: () => u
            });
            let r = ["python", "cpp", "java", "javascript"],
                l = {
                    python: "Python",
                    cpp: "C++",
                    java: "Java",
                    javascript: "JavaScript"
                },
                a = {
                    python: "python",
                    cpp: "cpp",
                    java: "java",
                    javascript: "javascript"
                },
                o = {
                    python: 4,
                    cpp: 4,
                    java: 4,
                    javascript: 4
                },
                s = {
                    python: "python",
                    cpp: "cpp",
                    java: "java",
                    javascript: "javascript"
                },
                i = {
                    python: "python",
                    py: "python",
                    cpp: "cpp",
                    "c++": "cpp",
                    java: "java",
                    javascript: "javascript",
                    js: "javascript"
                };

            function c(e) {
                var t;
                if (!e) return null;
                let n = null != (t = i[e.toLowerCase()]) ? t : null;
                return n ? s[n] : null
            }

            function p(e) {
                return "string" == typeof e && r.includes(e)
            }

            function u(e) {
                return p(e) ? l[e] : e
            }

            function m(e) {
                return e && p(e) ? a[e] : "plaintext"
            }

            function d(e) {
                return e && p(e) ? o[e] : 4
            }
        }
    }
]);