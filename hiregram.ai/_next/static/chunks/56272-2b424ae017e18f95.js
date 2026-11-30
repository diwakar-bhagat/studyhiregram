"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [56272], {
        56272: (e, t, n) => {
            n.d(t, {
                Dh: () => s,
                T2: () => i,
                iT: () => l,
                iz: () => c
            });
            var o = n(12757),
                r = n(28807),
                a = n(98736);

            function l(e, t, n) {
                let o = f(t);
                return function(e) {
                    let t = "",
                        n = [],
                        o = e => {
                            for (; n.length > e;) {
                                let e = n.pop();
                                e.item && (t += "</li>"), t += "</".concat(e.tag, ">")
                            }
                        };
                    for (let r of e) {
                        let {
                            list: e,
                            depth: a,
                            blank: l,
                            more: s,
                            first: i
                        } = r.line, c = l ? e ? "" : "<br>" : _(r.words);
                        if (!e) {
                            o(0), t += "<div".concat(O(r), ">").concat(c, "</div>");
                            continue
                        }
                        if (o(a), s && n.length === a && n[a - 1].item) {
                            t += "<div".concat(O(r), ">").concat(c, "</div>");
                            continue
                        }
                        for (n.length === a && (n[a - 1].tag !== e || i && "gone" !== r.state && n[a - 1].live) && o(a - 1); n.length < a;) {
                            let o = n[n.length - 1];
                            o && !o.item && (t += "<li>", o.item = !0), t += "<".concat(e, ">"), n.push({
                                tag: e,
                                item: !1,
                                live: !1
                            })
                        }
                        let d = n[a - 1];
                        d.item && (t += "</li>"), t += "<li".concat(O(r), ">").concat(c), d.item = !0, d.live || (d.live = "gone" !== r.state)
                    }
                    return o(0), t
                }(function(e, t) {
                    let n = (0, a.TJ)(e.map(v), t.map(v));
                    for (let o = 0; o + 1 < n.length; o++) {
                        let [r, a] = [n[o], n[o + 1]], l = void 0 !== r.gone && void 0 === r.come ? r : void 0 !== a.gone && void 0 === a.come ? a : null, s = void 0 !== r.come && void 0 === r.gone ? r : void 0 !== a.come && void 0 === a.gone ? a : null;
                        l && s && l !== s && j(e[l.gone]) === j(t[s.come]) && n.splice(o, 2, {
                            gone: l.gone,
                            come: s.come
                        })
                    }
                    return n.map(n => {
                        let o = void 0 !== n.gone ? e[n.gone] : void 0,
                            r = void 0 !== n.come ? t[n.come] : void 0;
                        return o && r && n.same ? {
                            line: r,
                            state: "same",
                            moved: x(o, r),
                            words: r.words.map((e, t) => ({
                                word: e,
                                was: o.words[t],
                                state: k(o.words[t], e) ? "same" : "format"
                            }))
                        } : o && r && j(o) === j(r) ? function(e, t) {
                            let n = [];
                            e.words.forEach((e, t) => {
                                let o = (t > 0 ? e.space : "") + e.text;
                                for (let t = 0; t < o.length; t++) n.push(e.marks)
                            });
                            let o = [],
                                r = 0;
                            return t.words.forEach((e, t) => {
                                t > 0 && (r += e.space.length);
                                let a = e.marks.join(""),
                                    l = 0;
                                for (let t = 1; t <= e.text.length; t++) {
                                    if (t < e.text.length && n[r + t].join("") === n[r + l].join("")) continue;
                                    let s = {
                                            text: e.text.slice(l, t),
                                            space: 0 === l ? e.space : "",
                                            marks: e.marks
                                        },
                                        i = n[r + l];
                                    o.push({
                                        word: s,
                                        was: { ...s,
                                            marks: i
                                        },
                                        state: i.join("") === a ? "same" : "format"
                                    }), l = t
                                }
                                r += e.text.length
                            }), {
                                line: t,
                                state: o.some(e => "format" === e.state) ? "reworded" : "same",
                                moved: x(e, t),
                                words: o
                            }
                        }(o, r) : o && r ? b(o, r) : o ? {
                            line: o,
                            state: "gone",
                            moved: !1,
                            words: o.words.map(e => ({
                                word: e,
                                state: "gone"
                            }))
                        } : {
                            line: r,
                            state: "new",
                            moved: !1,
                            words: r.words.map(e => ({
                                word: e,
                                state: "new"
                            }))
                        }
                    })
                }(void 0 === n ? f(e) : z(f(e), f(n), o), o))
            }

            function s(e, t, n) {
                return i(h(e), h(t), void 0 === n ? void 0 : h(n))
            }

            function i(e, t, n) {
                let o = f(t),
                    r = void 0 === n ? f(e) : z(f(e), f(n), o);
                return Array.from({
                    length: Math.max(r.length, o.length)
                }, (e, t) => {
                    let n = r[t],
                        a = o[t];
                    return n ? a ? _(b(n, a).words) : _(n.words.map(e => ({
                        word: e,
                        state: "gone"
                    }))) : _(a.words.map(e => ({
                        word: e,
                        state: "new"
                    })))
                }).join("<br>")
            }

            function c(e) {
                let t = "",
                    n = !1;
                for (let o = 0; o < e.length;) {
                    let r = e[o];
                    if ("gone" in r) {
                        let r = [];
                        for (let t = e[o]; o < e.length && "gone" in t; t = e[++o]) r.push(h(t.gone));
                        let a = r.join(", ");
                        t += n ? "<del>, ".concat(a, "</del>") : "<del>".concat(a).concat(o < e.length ? ", " : "", "</del>");
                        continue
                    }
                    t += (n ? ", " : "") + ("marked" in r ? r.marked : h(r.text)), n = !0, o++
                }
                return t
            }
            let d = new Set(["strong", "em", "u", "a"]),
                m = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+|</g,
                u = /([a-zA-Z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

            function f(e) {
                let t = [],
                    n = [],
                    a = [],
                    l = [],
                    s = null,
                    i = "",
                    c = !1,
                    u = !1,
                    f = () => {
                        var e;
                        return null != (e = [...a].reverse().find(e => "" !== e)) ? e : ""
                    },
                    h = () => n[n.length - 1],
                    v = () => n.length > 0 && h().item,
                    k = () => {
                        s && (s.words.length > 0 || s.blank) && t.push(s), s = null, i = ""
                    },
                    x = () => {
                        if (s) return s;
                        if (u = !0, v()) {
                            let e = h();
                            s = {
                                list: e.tag,
                                depth: n.length,
                                style: f(),
                                more: e.said,
                                first: e.first && !e.said,
                                blank: !1,
                                words: []
                            }, e.said = !0
                        } else s = {
                            list: null,
                            depth: 0,
                            style: f(),
                            more: !1,
                            first: !1,
                            blank: !1,
                            words: []
                        };
                        return s
                    };
                for (let b of e.matchAll(m)) {
                    var j;
                    let [e, m, y, z = ""] = b;
                    if (void 0 === y) {
                        for (let t of (0, r.S)(e).split(/(\s+)/)) {
                            if ("" === t) continue;
                            if (/^\s+$/.test(t)) {
                                i += t;
                                continue
                            }
                            let e = x();
                            for (let n of function(e) {
                                    let [, t, n, o] = /^([("“‘[]*)(.*?)([,.;:!?)"”’\]]*)$/u.exec(e);
                                    return "" === n ? [e] : [...t, n, ...o]
                                }(t)) e.words.push({
                                text: n,
                                space: e.words.length > 0 ? g(i) : "",
                                marks: l.map(e => e.tag)
                            }), i = ""
                        }
                        continue
                    }
                    let M = y.toLowerCase(),
                        A = null != (j = o.Oj[M.toUpperCase()]) ? j : M;
                    if (d.has(A))
                        if (m) {
                            let e = l.map(e => e.name).lastIndexOf(A);
                            e >= 0 && l.splice(e, 1)
                        } else l.push({
                            name: A,
                            tag: "a" === A ? function(e) {
                                let t = p(e, "href").trim(),
                                    n = p(e, "target"),
                                    o = [...t].filter(e => e > " ").join(""),
                                    r = "" !== t && !/^(?:javascript|data|vbscript):/i.test(o);
                                return "<a".concat(r ? ' href="'.concat(w(t), '"') : "").concat(n ? ' target="'.concat(w(n), '" rel="noopener noreferrer"') : "", ">")
                            }(z) : "<".concat(A, ">")
                        });
                    else "ul" === A || "ol" === A ? (k(), m ? n.pop() : (v() && !h().said && (t.push({
                        list: h().tag,
                        depth: n.length,
                        style: f(),
                        more: !1,
                        first: h().first,
                        blank: !0,
                        words: []
                    }), h().said = !0), n.push({
                        tag: A,
                        item: !1,
                        said: !1,
                        first: !1
                    }), c = !0)) : "li" === A ? (k(), m ? n.length > 0 && (h().item = !1) : (0 === n.length && n.push({
                        tag: "ul",
                        item: !1,
                        said: !1,
                        first: !1
                    }), Object.assign(h(), {
                        item: !0,
                        said: !1,
                        first: c
                    }), c = !1)) : "div" === A ? (k(), m ? a.pop() : (a.push((0, o.QM)(p(z, "style"))), u = !1)) : "br" === A && (v() ? i += " " : s ? k() : a.length > 0 && !u && (t.push({
                        list: null,
                        depth: 0,
                        style: f(),
                        more: !1,
                        first: !1,
                        blank: !0,
                        words: []
                    }), u = !0))
                }
                return k(), t
            }
            let g = e => "" === e ? "" : e.includes("\xa0") ? e.replace(/[^\u00a0]+/g, " ") : " ";

            function p(e, t) {
                var n;
                for (let [, o, a, l] of e.matchAll(u))
                    if (o.toLowerCase() === t) return (0, r.S)(null != (n = null != a ? a : l) ? n : "");
                return ""
            }
            let h = e => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\u00a0/g, "&nbsp;"),
                w = e => h(e).replace(/"/g, "&quot;"),
                v = e => e.words.map(e => e.text).join(" "),
                k = (e, t) => e.marks.join("") === t.marks.join(""),
                x = (e, t) => e.list !== t.list || e.depth !== t.depth,
                j = e => e.words.map((e, t) => (t > 0 ? e.space : "") + e.text).join("");

            function b(e, t) {
                let n = [],
                    o = [],
                    r = [],
                    l = () => {
                        n.push(...o, ...r), o = [], r = []
                    },
                    s = 0,
                    i = 0;
                for (let c of (0, a.zx)(e.words.map(e => e.text), t.words.map(e => e.text)))
                    if ("same" === c.kind) {
                        l();
                        let o = e.words[s++],
                            r = t.words[i++];
                        n.push({
                            word: r,
                            was: o,
                            state: k(o, r) ? "same" : "format"
                        })
                    } else "gone" === c.kind ? o.push({
                        word: e.words[s++],
                        state: "gone"
                    }) : r.push({
                        word: t.words[i++],
                        state: "new"
                    });
                return l(), {
                    line: t,
                    state: "reworded",
                    moved: x(e, t),
                    words: function(e) {
                        let t = [];
                        for (let n of e) {
                            let e, o = t[t.length - 1];
                            if ("same" === n.state || "format" === n.state) {
                                o && "kept" in o ? o.kept.push(n) : t.push({
                                    kept: [n]
                                });
                                continue
                            }
                            o && "gone" in o ? e = o : t.push(e = {
                                gone: [],
                                come: []
                            }), ("gone" === n.state ? e.gone : e.come).push(n)
                        }
                        for (let e = !0; e;) {
                            e = !1;
                            for (let n = 1; n < t.length - 1; n++) {
                                let [o, r, a] = [t[n - 1], t[n], t[n + 1]];
                                if (!("kept" in r) || "kept" in o || "kept" in a) continue;
                                let l = y(r.kept);
                                if (l > Math.max(y(o.gone), y(o.come)) || l > Math.max(y(a.gone), y(a.come))) continue;
                                let s = r.kept.map(e => {
                                        var t;
                                        return {
                                            word: null != (t = e.was) ? t : e.word,
                                            state: "gone"
                                        }
                                    }),
                                    i = r.kept.map(e => ({
                                        word: e.word,
                                        state: "new"
                                    }));
                                t.splice(n - 1, 3, {
                                    gone: [...o.gone, ...s, ...a.gone],
                                    come: [...o.come, ...i, ...a.come]
                                }), e = !0;
                                break
                            }
                        }
                        return t.flatMap(e => "kept" in e ? e.kept : [...e.gone, ...e.come])
                    }(n)
                }
            }
            let y = e => e.reduce((e, t) => e + t.word.text.length + 1, 0);

            function z(e, t, n) {
                let o = e => e.flatMap(e => e.words.map(e => e.text)),
                    r = M(o(e), o(t)),
                    a = new Set(M(o(t), o(n)).keys()),
                    l = 0;
                return e.flatMap(e => {
                    let t = e.words.filter(() => {
                        let e = l++;
                        return !r.has(e) || a.has(r.get(e))
                    });
                    return t.length > 0 || e.blank ? [{ ...e,
                        words: t
                    }] : []
                })
            }

            function M(e, t) {
                let n = new Map,
                    o = 0,
                    r = 0;
                for (let l of (0, a.zx)(e, t)) "same" === l.kind ? n.set(o++, r++) : "gone" === l.kind ? o++ : r++;
                return n
            }
            let A = {
                    gone: ["<del>", "</del>"],
                    new: ["<ins>", "</ins>"],
                    format: ['<ins data-rl="format">', "</ins>"]
                },
                S = e => e.map(e => /^<([a-z]+)/.exec(e)[1]),
                C = e => {
                    var t, n;
                    return "format" === e.state ? (null != (n = null == (t = e.was) ? void 0 : t.marks) ? n : []).join("") : ""
                },
                E = /^[,.;:!?)\]”’"]+$/;

            function _(e) {
                let t = "",
                    n = !1;
                for (let o = 0; o < e.length;) {
                    let {
                        state: r,
                        word: a
                    } = e[o], l = a.marks.join(""), s = "", i = o;
                    for (; i < e.length && e[i].state === r && e[i].word.marks.join("") === l && C(e[i]) === C(e[o]);) i > o && (s += h(e[i].word.space)), s += h(e[i].word.text), i++;
                    let c = [...a.marks].reverse().map(e => "</".concat(/^<([a-z]+)/.exec(e)[1], ">")).join(""),
                        d = a.marks.join("") + s + c,
                        m = o > 0 ? h(a.space) : "";
                    "gone" === r ? t += A.gone[0] + m + d + A.gone[1] : (t += m || (n && !E.test(a.text) ? " " : ""), t += "same" === r ? d : ("format" === r ? function(e) {
                        var t, n;
                        let o = S(e.word.marks),
                            r = S(null != (n = null == (t = e.was) ? void 0 : t.marks) ? n : []),
                            a = [...new Set(r.filter(e => !o.includes(e)))],
                            l = [...new Set(o.filter(e => !r.includes(e)))];
                        return '<ins data-rl="format"'.concat(a.length ? ' data-was="'.concat(a.join(" "), '"') : "").concat(l.length ? ' data-now="'.concat(l.join(" "), '"') : "", ">")
                    }(e[o]) : A[r][0]) + d + A[r][1]), n = "gone" === r, o = i
                }
                return t
            }

            function O(e) {
                let t = "gone" === e.state || "new" === e.state ? e.state : e.moved ? "moved" : "";
                return (e.line.style ? ' style="'.concat(w(e.line.style), '"') : "") + (t ? ' data-rl="'.concat(t, '"') : "")
            }
        }
    }
]);