"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [74002], {
        26113: (e, t, n) => {
            n.d(t, {
                lD: () => c,
                Wy: () => s,
                fp: () => u,
                eR: () => o.eR
            });
            var i = n(74576),
                a = n(41897),
                o = n(48264),
                l = n(53398);
            n(47930), n(74361), n(61277), n(34732);
            var r = n(31735),
                d = n(79232);

            function c(e, t) {
                let [n, i, a] = t.id.split(":");
                return ("header" === n || null !== s(e, n)) && (void 0 === i || ("g" === i ? void 0 !== a && null !== s(e, a) : void 0 === a && (!i.includes("_") || null !== s(e, i))))
            }

            function s(e, t) {
                var n;
                let r = e.data.basics.details.find(e => e.id === t);
                if (r) return r.label || r.value || "a header detail";
                let c = null == (n = (0, l.zK)(t)) ? void 0 : n.def,
                    s = c ? (0, l.TW)(e.data).get(t) : void 0;
                if (c && (null == s ? void 0 : s.kind) === "node") return function(e, t) {
                    var n, i;
                    let o = e.node,
                        r = g((0, a.OB)(t).map(e => f(o[e.name])).filter(Boolean).slice(0, 2).join(" \xb7 "));
                    if (r) return r;
                    let c = e.parent,
                        s = c ? null == (n = (0, l.zK)(c.id)) ? void 0 : n.def : void 0,
                        u = c ? s ? g(null != (i = (0, a.OB)(s).map(e => f(c[e.name])).find(Boolean)) ? i : "") || "a ".concat(s.noun.toLowerCase()) : "string" == typeof c.title && c.title ? c.title : null : null;
                    return "".concat((0, d.hU)(o, t) ? "an empty" : "a", " ").concat(t.noun.toLowerCase()).concat(u ? " in ".concat(u) : "")
                }(s, c);
                for (let n of e.data.sections) {
                    if (n.id === t) return n.title || (0, o.eR)(n);
                    if (!("summary" === n.type || (0, o.oT)(n.type)))
                        for (let e of n.entries) {
                            if (e.id === t) return function(e, t) {
                                var n;
                                if ("skills" === e.type) return t.name || "a skill group";
                                if (!(0, i.BX)(e.type)) return e.title;
                                let [a, o] = i.AK[e.type].fields.filter(e => "text" === e.kind).map(e => t[e.name]).filter(e => "string" == typeof e && "" !== e.trim());
                                return a ? o && ("experience" === e.type || "education" === e.type) ? "".concat(a, " \xb7 ").concat(o) : a : null != (n = function(e) {
                                    let t = "string" == typeof e ? e.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").trim().split(/\s+/).filter(Boolean) : [];
                                    return 0 === t.length ? null : "“".concat(t.slice(0, 5).join(" ")).concat(t.length > 5 ? "…" : "", "”")
                                }(t.description)) ? n : "an empty ".concat(e.title || e.type, " entry")
                            }(n, e);
                            if ("skills" === n.type) {
                                let n = e.skills.find(e => e.id === t);
                                if (n) return n.name || "a skill"
                            }
                        }
                }
                return null
            }

            function u(e, t) {
                var n, i;
                let [a, o, l] = t.split(":"), r = "header" === a ? "Header" : s(e, a);
                return null === r ? null : "g" === o ? l ? "".concat(r, " › ").concat(null != (n = s(e, l)) ? n : "a group") : r : o ? "".concat(r, " › ").concat(null != (i = s(e, o)) ? i : function(e) {
                    if ("gpa" === e || "url" === e) return e.toUpperCase();
                    let t = e.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
                    return t.charAt(0).toUpperCase() + t.slice(1)
                }(o)) : r
            }
            n(41671), n(42149), n(59314), n(16059);
            let f = e => "string" == typeof e ? (0, r.w)(e).replace(/\s+/g, " ").trim() : "",
                g = e => e.length > 60 ? "".concat(e.slice(0, 57), "…") : e
        },
        31735: (e, t, n) => {
            n.d(t, {
                w: () => a
            }), n(59314), n(21745), n(79232);
            var i = n(28807);

            function a(e) {
                return e.replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (e, t, n) => {
                    let a = (0, i.S)(t).trim(),
                        o = (0, i.S)(n.replace(/<[^>]+>/g, "")).trim();
                    return a && o !== a && o.replace(/^https?:\/\//i, "") !== a.replace(/^https?:\/\//i, "") ? "".concat(n, " (").concat(a, ")") : n
                }).replace(/<li\b[^>]*>/gi, "\n- ").replace(/<br\b[^>]*>/gi, "\n").replace(/<\/(?:li|p|div|ul|ol)>/gi, "\n").replace(/<(?:p|div|ul|ol)\b[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").split("\n").map(e => (0, i.S)(e).replace(/\s+/g, " ").trim()).filter(e => "" !== e && "-" !== e).join("\n")
            }
            n(48264), n(23913)
        },
        74002: (e, t, n) => {
            n.d(t, {
                SH: () => A,
                sN: () => z,
                DJ: () => W,
                Fc: () => T,
                QR: () => R
            });
            var i = n(53398),
                a = n(41897),
                o = n(74576),
                l = n(42149),
                r = n(21745),
                d = n(12757),
                c = n(31735),
                s = n(26567),
                u = n(41671),
                f = n(98736);

            function g(e, t, n) {
                let i = [];
                for (let n of h) {
                    let [a, o] = [p(e, n.tag), p(t, n.tag)], [l, r] = [m(o, a).length, m(a, o).length];
                    l > 0 && 0 === r ? i.push("".concat(n.on, " ").concat(v(l))) : r > 0 && 0 === l ? i.push("".concat(n.off, " ").concat(v(r))) : (l > 0 || JSON.stringify(a) !== JSON.stringify(o)) && i.push("changed the ".concat(n.noun))
                }
                return 1 === i.length ? "".concat(b(i[0]), " in ").concat(n) : i.length > 1 || k(e) !== k(t) ? "Changed the formatting in ".concat(n) : null
            }
            let h = [{
                    tag: /<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi,
                    on: "bolded",
                    off: "took the bold off",
                    noun: "bold"
                }, {
                    tag: /<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/gi,
                    on: "italicised",
                    off: "took the italics off",
                    noun: "italics"
                }, {
                    tag: /<a\b[^>]*\bhref="([^"]*)"[^>]*>/gi,
                    on: "linked",
                    off: "unlinked",
                    noun: "links"
                }],
                p = (e, t) => [...e.matchAll(t)].map(e => (0, c.w)(e[1])).filter(Boolean);

            function m(e, t) {
                let n = [...t];
                return e.filter(e => {
                    let t = n.indexOf(e);
                    return t < 0 || (n.splice(t, 1), !1)
                })
            }
            let y = e => (0, c.w)(e.replace(/<\/?a\b[^>]*>/gi, "")),
                k = e => {
                    var t;
                    return (null != (t = e.match(/<[^>]+>/g)) ? t : []).join("")
                },
                v = e => 1 === e ? "a phrase" : "".concat(e, " phrases"),
                b = e => e.charAt(0).toUpperCase() + e.slice(1);
            var w = n(83418),
                S = n(26113);
            let R = e => {
                    var t;
                    return null != (t = e.targets) ? t : e.target ? [e.target] : []
                },
                C = {
                    Added: "Adding",
                    Bolded: "Bolding",
                    Changed: "Changing",
                    Cleared: "Clearing",
                    Filled: "Filling",
                    Hid: "Hiding",
                    Italicised: "Italicising",
                    Linked: "Linking",
                    Made: "Making",
                    Moved: "Moving",
                    Put: "Putting",
                    Reframed: "Reframing",
                    Removed: "Removing",
                    Renamed: "Renaming",
                    Reset: "Resetting",
                    Reworded: "Rewording",
                    Rewrote: "Rewriting",
                    Set: "Setting",
                    Showed: "Showing",
                    Split: "Splitting",
                    Took: "Taking",
                    Turned: "Turning",
                    Unlinked: "Unlinking",
                    Wrote: "Writing"
                };

            function W(e) {
                let [t, ...n] = e.split(" "), i = C[t];
                return i ? [i, ...n].join(" ") : e
            }

            function z(e, t, n, o) {
                let r = (0, i.TW)(t.data),
                    s = (0, i.TW)(n.data),
                    h = {
                        before: t,
                        after: n,
                        was: r,
                        is: s,
                        templateId: o
                    },
                    p = [],
                    m = {
                        dated: new Map,
                        inserted: new Map
                    },
                    k = new Map,
                    v = [];
                for (let t of e) {
                    let e = "set" === t.op || "unset" === t.op ? t.path.split(".")[0] : "";
                    if (("set" === t.op || "unset" === t.op) && h.was.has(e) && !h.is.has(e)) {
                        v.push(t);
                        continue
                    }
                    let n = function(e, t, n) {
                        var i, a;
                        if ("set" !== e.op && "unset" !== e.op) return;
                        let [o, l] = e.path.split(".");
                        if (N.has(l) && t.dated.has(o)) return t.dated.get(o);
                        if (!n.was.has(o))
                            for (let e = o; e; e = null == (a = n.is.get(e)) || null == (i = a.parent) ? void 0 : i.id) {
                                let n = t.inserted.get(e);
                                if (n) return n
                            }
                    }(t, m, h);
                    if (n) {
                        n.ops.push(t);
                        continue
                    }
                    let o = function(e, t) {
                        var n, o, r, s, h, p, m, k, v, b, R;
                        switch (e.op) {
                            case "set":
                            case "unset":
                                return function(e, t, n) {
                                    var o, r, s, h, p, m, k, v, b, R, C, W, z, A, x, M;
                                    let [T, ...U] = e.split("."), _ = void 0 === t;
                                    if ("theme" === T) return (0, w.Fd)(U, n.before, n.after, n.templateId);
                                    if ("data" === T) {
                                        var P = U,
                                            V = t,
                                            E = n;
                                        let [e, i, a] = P, o = I(E.before.data, P);
                                        return "object" != typeof V && JSON.stringify(null != o ? o : "") === JSON.stringify(null != V ? V : "") ? null : "title" === e ? {
                                            kind: "text",
                                            target: null,
                                            summary: "Renamed the resume",
                                            before: j(o),
                                            after: j(V)
                                        } : "footer" === e ? "hidden" === i ? {
                                            kind: !0 === V ? "hide" : "show",
                                            target: null,
                                            summary: !0 === V ? "Turned the footer off" : "Turned the footer on"
                                        } : {
                                            kind: !0 === V ? "hide" : "show",
                                            target: null,
                                            summary: "".concat(!0 === V ? "Hid" : "Showed", " the ").concat(K((0, l.bk)("footer", null != a ? a : "")), " in the footer"),
                                            ...a && {
                                                fields: [a]
                                            }
                                        } : "hiddenFields" === i ? {
                                            kind: !0 === V ? "hide" : "show",
                                            target: "header",
                                            summary: "".concat(!0 === V ? "Hid" : "Showed", " the ").concat(K((0, l.bk)("basics", null != a ? a : "")), " in the header"),
                                            ...a && {
                                                fields: [a]
                                            }
                                        } : "photo" === i ? void 0 === a ? {
                                            kind: void 0 === V ? "remove" : "look",
                                            target: "header",
                                            summary: void 0 === V ? "Removed the photo" : "Set the photo"
                                        } : {
                                            kind: "look",
                                            target: "header",
                                            summary: "shape" === a ? "Made the photo ".concat(j(V)) : "Reframed the photo"
                                        } : {
                                            kind: "text",
                                            target: "header",
                                            summary: "Changed the ".concat(K((0, l.bk)("basics", null != i ? i : ""))),
                                            before: j(o),
                                            after: j(V)
                                        }
                                    }
                                    let $ = null != (s = n.is.get(T)) ? s : n.was.get(T);
                                    if (!$ || !n.was.has(T)) return null;
                                    let G = F(null != (h = (0, S.Wy)(n.after, T)) ? h : (0, S.Wy)(n.before, T)),
                                        Q = D(e, n.was, n.is),
                                        [Z, q] = U,
                                        Y = I(null == (o = n.was.get(T)) ? void 0 : o.node, U),
                                        ee = !0 === t ? "Hid" : "Showed",
                                        et = $.parent ? {
                                            id: String($.parent.id),
                                            name: F((0, S.Wy)(n.after, String($.parent.id)))
                                        } : null,
                                        en = "node" === $.kind ? null == (r = (0, i.zK)(T)) ? void 0 : r.def : void 0;
                                    if ("hidden" === Z) {
                                        let e = en && (0, a.fX)(en) && et ? "".concat(H(en.noun.toLowerCase()), " in ").concat(et.name) : null,
                                            n = et && ("entry" === $.kind || e) ? {
                                                key: "".concat(ee, ":").concat(et.id),
                                                together: t => "".concat(ee, " ").concat(e ? O(T, t, et.name) : "".concat(t, " ").concat(et.name, " entries"))
                                            } : void 0;
                                        return {
                                            kind: !0 === t ? "hide" : "show",
                                            target: Q,
                                            summary: "".concat(ee, " ").concat("section" === $.kind ? "the ".concat(G, " section") : null != e ? e : G),
                                            alike: n
                                        }
                                    }
                                    if ("hiddenFields" === Z) {
                                        let e = K(en ? X(en, null != q ? q : "") : (0, l.bk)(B($), null != q ? q : ""));
                                        return {
                                            kind: !0 === t ? "hide" : "show",
                                            target: Q,
                                            summary: "",
                                            fields: q ? [q] : [],
                                            flag: {
                                                verb: ee,
                                                field: e,
                                                node: T,
                                                name: G,
                                                parent: et
                                            }
                                        }
                                    }
                                    if (N.has(Z)) {
                                        let e = n.after.theme.dates.format;
                                        return {
                                            kind: "dates",
                                            target: Q,
                                            summary: "Changed the dates on ".concat(G),
                                            before: L(null == (p = n.was.get(T)) ? void 0 : p.node, e),
                                            after: L(null == (m = n.is.get(T)) ? void 0 : m.node, e)
                                        }
                                    }
                                    if ("description" === Z) {
                                        let e = "string" == typeof Y && !(0, d.lS)(Y),
                                            n = "string" == typeof t && !(0, d.lS)(t),
                                            i = "section" === $.kind ? "the ".concat(G) : G;
                                        if (e && n && (z = j(Y), A = j(t), y(z) === y(A))) {
                                            let e = g(j(Y), j(t), i);
                                            return e ? {
                                                kind: "body",
                                                target: Q,
                                                summary: e
                                            } : null
                                        }
                                        let a = "section" === $.kind ? "the ".concat(G) : "the description of ".concat(G);
                                        return {
                                            kind: "body",
                                            target: Q,
                                            summary: n ? e ? null != (k = function(e, t, n) {
                                                let {
                                                    lines: i,
                                                    rewritten: a
                                                } = (0, f.Pp)((0, c.w)(e), (0, c.w)(t));
                                                if (a) return null;
                                                let o = e => i.filter(t => t.kind === e).length,
                                                    [l, r, d] = [o("gone"), o("new"), o("reworded")],
                                                    s = (e, t) => {
                                                        let n = i.filter(t => t.kind === e).every(e => ("reworded" === e.kind ? e.pieces.filter(e => "gone" !== e.kind).map(e => e.text).join("") : e.text).startsWith("- ")) ? "bullet" : "line";
                                                        return 1 === t ? "a ".concat(n) : "".concat(t, " ").concat(n, "s")
                                                    };
                                                return l > 0 && 0 === r && 0 === d ? "Removed ".concat(s("gone", l), " from ").concat(n) : r > 0 && 0 === l && 0 === d ? "Added ".concat(s("new", r), " to ").concat(n) : d > 0 && 0 === l && 0 === r ? "Reworded ".concat(s("reworded", d), " in ").concat(n) : null
                                            }(j(Y), j(t), i)) ? k : "Rewrote ".concat(a) : "Wrote ".concat(a) : "Cleared ".concat(a),
                                            before: j(Y),
                                            after: j(t),
                                            rich: !0
                                        }
                                    }
                                    if (en && "inline" === (0, i.ay)(e)) {
                                        let e = I(null == (v = n.is.get(T)) ? void 0 : v.node, U),
                                            i = "string" == typeof e ? e : t,
                                            o = "string" == typeof Y && !(0, d.lS)(Y),
                                            l = "string" == typeof i && !(0, d.lS)(i),
                                            r = $.parent ? F(null != (b = (0, S.Wy)(n.after, String($.parent.id))) ? b : (0, S.Wy)(n.before, String($.parent.id))) : G,
                                            s = (0, a.fX)(en) ? "".concat(H(en.noun.toLowerCase()), " in ").concat(r) : "the ".concat(K(X(en, Z)), " on ").concat(F(null != (R = (0, S.Wy)(n.before, T)) ? R : G));
                                        if (o && l && (x = j(Y), M = j(i), y(x) === y(M))) {
                                            let e = g(j(Y), j(i), s);
                                            return e ? {
                                                kind: "body",
                                                target: Q,
                                                summary: e
                                            } : null
                                        }
                                        let u = l ? o ? "Rewrote" : "Wrote" : "Cleared",
                                            f = (0, a.fX)(en) ? "".concat(u, " ").concat(J(function(e) {
                                                let t = (0, c.w)(e).trim().split(/\s+/);
                                                return t.length > 4 ? "".concat(t.slice(0, 4).join(" "), "…") : t.join(" ")
                                            }(j(l ? i : Y))), " in ").concat(r) : void 0;
                                        return {
                                            kind: "body",
                                            target: Q,
                                            summary: "".concat(u, " ").concat(s),
                                            before: j(Y),
                                            after: j(i),
                                            rich: !0,
                                            ...f && {
                                                apart: f
                                            }
                                        }
                                    }
                                    if (JSON.stringify(null != Y ? Y : "") === JSON.stringify(null != t ? t : "")) return null;
                                    if ("url" === Z) return {
                                        kind: "link",
                                        target: Q,
                                        summary: _ || "" === t ? "Removed the link on ".concat(G) : "Linked ".concat(G),
                                        before: j(Y),
                                        after: j(t)
                                    };
                                    if ("section" === $.kind && "title" === Z) return {
                                        kind: "text",
                                        target: Q,
                                        summary: "Renamed the ".concat(j(Y) || G, " section"),
                                        before: j(Y),
                                        after: j(t)
                                    };
                                    if ("section" === $.kind && "column" === Z && (0, u.CT)(t)) return {
                                        kind: "move",
                                        target: Q,
                                        summary: "Moved ".concat(G, " to the ").concat(u.HS[t], " column")
                                    };
                                    if ("skill" === $.kind) return {
                                        kind: "text",
                                        target: Q,
                                        summary: "Renamed the skill ".concat(J(j(Y))),
                                        before: j(Y),
                                        after: j(t)
                                    };
                                    if ("detail" === $.kind) {
                                        let e = "value" === Z ? "" : " ".concat("icon" === Z ? "icon" : Z);
                                        return {
                                            kind: "text",
                                            target: Q,
                                            summary: "Changed the ".concat(F(null != (C = (0, S.Wy)(n.before, T)) ? C : G)).concat(e, " in the header"),
                                            before: j(Y),
                                            after: j(t)
                                        }
                                    }
                                    let ei = K(en ? X(en, Z) : (0, l.bk)(B($), Z)),
                                        ea = F(null != (W = (0, S.Wy)(n.before, T)) ? W : G);
                                    return {
                                        kind: "text",
                                        target: Q,
                                        summary: "".concat(_ || "" === t ? "Cleared" : "" === j(Y) ? "Filled in" : "Changed", " the ").concat(ei, " on ").concat(ea),
                                        before: j(Y),
                                        after: j(t)
                                    }
                                }(e.path, "set" === e.op ? e.value : void 0, t);
                            case "insert":
                                {
                                    let a = String(e.value.id),
                                        l = (0, i.zK)(a),
                                        r = (0, S.Wy)(t.after, a);
                                    if ((null == l ? void 0 : l.kind) === "section") {
                                        let n = Array.isArray(e.value.entries) ? e.value.entries.length : 0;
                                        return {
                                            kind: "add",
                                            target: a,
                                            summary: "Added ".concat(H(function(e, t) {
                                                let n = e.data.sections.find(e => e.id === t);
                                                return n ? n.title || (0, S.eR)(n) : "new"
                                            }(t.after, a)), " section").concat(n > 0 ? " with ".concat(n, " ").concat(1 === n ? "entry" : "entries") : "")
                                        }
                                    }
                                    if ((null == l ? void 0 : l.kind) === "skill") {
                                        let e = U(t.after, t.is, a);
                                        return {
                                            kind: "add",
                                            target: _(t.is, a),
                                            summary: "Added ".concat(J(r), " to ").concat(e),
                                            alike: {
                                                key: "add-skill:".concat(String(null == (o = t.is.get(a)) || null == (n = o.parent) ? void 0 : n.id)),
                                                together: t => "Added ".concat(t, " skills to ").concat(e)
                                            }
                                        }
                                    }
                                    if ((null == l ? void 0 : l.kind) === "detail") return {
                                        kind: "add",
                                        target: "header",
                                        summary: "Added ".concat(J(r), " to the header")
                                    };
                                    return {
                                        kind: "add",
                                        target: _(t.is, a),
                                        summary: "Added ".concat(F(r), " to ").concat(U(t.after, t.is, a))
                                    }
                                }
                            case "remove":
                                {
                                    let n = (0, i.zK)(e.id),
                                        a = (0, S.Wy)(t.before, e.id);
                                    if ((null == n ? void 0 : n.kind) === "section") return {
                                        kind: "remove",
                                        target: null,
                                        summary: "Removed the ".concat(F(a), " section")
                                    };
                                    if ((null == n ? void 0 : n.kind) === "detail") return {
                                        kind: "remove",
                                        target: "header",
                                        summary: "Removed ".concat(J(a), " from the header")
                                    };
                                    let o = U(t.before, t.was, e.id),
                                        l = String(null != (k = null == (s = t.was.get(e.id)) || null == (r = s.parent) ? void 0 : r.id) ? k : ""),
                                        d = (null == n ? void 0 : n.kind) === "skill" || (null == n ? void 0 : n.kind) === "node" && (null == (h = (0, i.zK)(l)) ? void 0 : h.kind) === "node" ? _(t.is, l) : null,
                                        c = (null == n ? void 0 : n.kind) === "skill" ? {
                                            key: "remove-skill:".concat(String(null == (m = t.was.get(e.id)) || null == (p = m.parent) ? void 0 : p.id)),
                                            together: e => "Removed ".concat(e, " skills from ").concat(o)
                                        } : void 0;
                                    return {
                                        kind: "remove",
                                        target: d,
                                        summary: "Removed ".concat((null == n ? void 0 : n.kind) === "skill" ? J(a) : F(a), " from ").concat(o),
                                        alike: c
                                    }
                                }
                            case "move":
                                {
                                    let n = null != (b = (0, S.Wy)(t.after, e.id)) ? b : (0, S.Wy)(t.before, e.id),
                                        a = null != (R = e.before) ? R : e.after,
                                        o = null == (v = (0, i.zK)(e.id)) ? void 0 : v.kind,
                                        l = "section" === o && T(t.after, e.id) || (e.to ? "start" === e.to ? "to the top" : "to the end" : "".concat(void 0 !== e.before ? "above" : "below", " ").concat(F((0, S.Wy)(t.after, null != a ? a : ""))));
                                    return {
                                        kind: "move",
                                        target: "detail" === o ? "header" : _(t.is, e.id),
                                        summary: "Moved ".concat(F(n), " ").concat(l)
                                    }
                                }
                        }
                    }(t, h);
                    if (!o) continue;
                    let r = { ...o,
                        targets: R(o),
                        ops: [t]
                    };
                    p.push(r), "insert" === t.op ? m.inserted.set(String(t.value.id), r) : "remove" === t.op ? k.set(t.id, r) : "dates" === r.kind && ("set" === t.op || "unset" === t.op) && m.dated.set(t.path.split(".")[0], r)
                }
                for (let e of v) {
                    var b, C;
                    let t;
                    for (let n = e.path.split(".")[0]; n && !t; n = null == (C = h.was.get(n)) || null == (b = C.parent) ? void 0 : b.id) t = k.get(n);
                    t && t.ops.push(e)
                }
                return function(e) {
                    var t, n;
                    let i = [];
                    for (let t of e) {
                        let e = i[i.length - 1];
                        if (t.flag && (null == e ? void 0 : e.flag) && e.flag.node === t.flag.node && e.flag.verb === t.flag.verb) {
                            let n = [...e.flag.field.split("+"), t.flag.field];
                            i[i.length - 1] = M({ ...t.flag,
                                field: n.join("+")
                            }, { ...t,
                                ...x(e, t)
                            })
                        } else i.push(t.flag ? M(t.flag, t) : t)
                    }
                    let a = new Map;
                    for (let e of i) e.alike && a.set(e.alike.key, [...null != (t = a.get(e.alike.key)) ? t : [], e]);
                    let o = [];
                    for (let e of i) {
                        let {
                            alike: t,
                            flag: i,
                            ...l
                        } = e, r = t && null != (n = a.get(t.key)) ? n : [];
                        if (r.length < 2) o.push(l);
                        else if (e === r[r.length - 1]) {
                            let e = r.reduce((e, t) => ({ ...e,
                                ...x(e, t)
                            }));
                            o.push({
                                kind: r[0].kind,
                                target: r[0].target,
                                summary: t.together(r.length),
                                targets: e.targets,
                                ops: e.ops,
                                ...e.fields && {
                                    fields: e.fields
                                }
                            })
                        }
                    }
                    return o
                }(function(e) {
                    var t;
                    let n = new Map;
                    for (let i of e) n.set(i.summary, (null != (t = n.get(i.summary)) ? t : 0) + 1);
                    return e.map(e => {
                        var t;
                        let {
                            apart: i,
                            ...a
                        } = e;
                        return i && (null != (t = n.get(a.summary)) ? t : 0) > 1 ? { ...a,
                            summary: i
                        } : a
                    })
                }(p))
            }

            function A(e, t, n, a) {
                let o = (0, i.TW)(t.data),
                    l = (0, i.TW)(n.data),
                    r = new Set(z(e, t, n, a).flatMap(e => e.targets));
                for (let t of e) {
                    if ("set" !== t.op && "unset" !== t.op) continue;
                    let [e, i, a] = t.path.split(".");
                    for (let d of "theme" === e ? "arrangements" === i && a ? function(e, t) {
                            let n = new Set((0, w.JO)(e, t));
                            return "header" === e ? [...n] : t.data.sections.filter(e => n.has(e.id)).flatMap(e => {
                                var t;
                                return [e.id, "".concat(e.id, ":body"), ..."skills" === e.type ? e.entries.map(t => "".concat(e.id, ":g:").concat(t.id)) : (null != (t = (0, s.C4)(e)) ? t : []).map(e => e.id)]
                            })
                        }(a, n) : [] : [D(t.path, o, l)]) d && r.add(d)
                }
                return [...r]
            }
            let x = (e, t) => {
                var n, i;
                return {
                    targets: [...new Set([...e.targets, ...t.targets])],
                    ops: [...e.ops, ...t.ops],
                    ...(e.fields || t.fields) && {
                        fields: [...new Set([...null != (n = e.fields) ? n : [], ...null != (i = t.fields) ? i : []])]
                    }
                }
            };

            function M(e, t) {
                let n = e.field.split("+"),
                    i = 1 === n.length ? "the ".concat(n[0]) : "the ".concat(n.slice(0, -1).join(", the "), " and the ").concat(n[n.length - 1]),
                    a = e.parent;
                return {
                    kind: t.kind,
                    target: t.target,
                    targets: t.targets,
                    ops: t.ops,
                    ...t.fields && {
                        fields: t.fields
                    },
                    summary: "".concat(e.verb, " ").concat(i, " on ").concat(e.name),
                    flag: e,
                    alike: a ? {
                        key: "".concat(e.verb, ":").concat(e.field, ":").concat(a.id),
                        together: t => "".concat(e.verb, " ").concat(i, " on ").concat(O(e.node, t, a.name))
                    } : void 0
                }
            }

            function O(e, t, n) {
                var a, o;
                let l = null == (o = (0, i.zK)(e)) || null == (a = o.def) ? void 0 : a.noun.toLowerCase();
                return l ? "".concat(t, " ").concat(l, "s in ").concat(n) : "".concat(t, " ").concat(n, " entries")
            }
            let N = new Set(["startDate", "endDate", "current"]);

            function T(e, t) {
                if (!(0, u.n0)(e.theme)) return null;
                let n = e.data.sections.find(e => e.id === t);
                if (!n) return null;
                let i = (0, u.uV)(n),
                    a = e.data.sections.filter(e => (0, u.uV)(e) === i),
                    o = a.indexOf(n);
                return o > 0 ? "below ".concat(F((0, S.Wy)(e, a[o - 1].id))) : "to the top of the ".concat(u.HS[i], " column")
            }
            let j = e => "string" == typeof e ? e : null == e ? "" : String(e),
                K = e => e === e.toUpperCase() ? e : e.toLowerCase(),
                F = e => e || "an item",
                J = e => e ? "“".concat(e, "”") : "an item",
                H = e => /^[aeiou]/i.test(e) ? "an ".concat(e) : "a ".concat(e);

            function I(e, t) {
                let n = e;
                for (let e of t) n = "object" == typeof n && null !== n ? n[e] : void 0;
                return n
            }

            function L(e, t) {
                return e ? (0, r.tX)(j(e.startDate), j(e.endDate), !0 === e.current, t) || "no date" : ""
            }

            function X(e, t) {
                var n;
                let i = null != (n = e.fields.find(e => e.name === t)) ? n : N.has(t) ? (0, a.Ii)(e) : void 0;
                return i && "list" !== i.kind ? i.ghost : t
            }

            function B(e) {
                var t;
                if ("group" === e.kind) return "skills";
                let n = null == (t = e.parent) ? void 0 : t.type;
                return "string" == typeof n && "summary" !== n && "skills" !== n && (0, o.Mz)(n) ? n : "custom"
            }

            function U(e, t, n) {
                var i;
                let a = null == (i = t.get(n)) ? void 0 : i.parent;
                return a ? F((0, S.Wy)(e, String(a.id))) : "the resume"
            }

            function D(e, t, n) {
                var a, o, l, r;
                let [d, c] = e.split(".");
                if ("theme" === d) return null;
                if ("data" === d) return "basics" === c ? "header" : null;
                let s = null != (r = n.get(d)) ? r : t.get(d);
                return s ? "detail" === s.kind ? "header" : "hidden" === c && "node" === s.kind && (null == (a = (0, i.zK)(null == (o = s.parent) ? void 0 : o.id)) ? void 0 : a.kind) === "node" ? _(n, String(null == (l = s.parent) ? void 0 : l.id)) : "description" === c && "section" === s.kind ? "".concat(d, ":body") : _(n, d) : null
            }

            function _(e, t) {
                var n, i;
                let a = e.get(t);
                return a ? "group" === a.kind ? "".concat(String(null == (n = a.parent) ? void 0 : n.id), ":g:").concat(t) : "skill" === a.kind ? _(e, String(null == (i = a.parent) ? void 0 : i.id)) : "detail" === a.kind ? "header" : t : null
            }
        },
        83418: (e, t, n) => {
            n.d(t, {
                Fd: () => c,
                JO: () => h,
                Nm: () => g
            });
            var i = n(61277),
                a = n(74576),
                o = n(21745),
                l = n(74361),
                r = n(47930),
                d = n(16059);

            function c(e, t, n, c) {
                var g, p, m;
                let y = e.join("."),
                    k = f(t.theme, e),
                    v = f(n.theme, e);
                if (JSON.stringify(k) === JSON.stringify(v)) return null;
                if ("arrangements" === e[0]) {
                    let t = e[1],
                        i = "center" === n.theme.header.align,
                        o = e => {
                            var n, a;
                            return null != (a = null == (n = (0, l.VK)(t, i).find(t => t.id === e)) ? void 0 : n.label) ? a : u(e)
                        },
                        r = "header" === t || "footer" === t ? "the ".concat(t, " is") : "".concat((0, a.Mz)(t) ? a.AK[t].label : t, " entries are"),
                        d = h(t, n);
                    return {
                        kind: "look",
                        target: null != (g = d[0]) ? g : null,
                        targets: d,
                        setting: "theme.".concat(y),
                        summary: "Changed how ".concat(r, " laid out"),
                        before: o(k),
                        after: o(v)
                    }
                }
                if ("text" === e[0] && "bulletIndent" === e[1] && (0, a.Mz)(e[2])) {
                    let t = h(e[2], n),
                        i = a.AK[e[2]].label;
                    return {
                        kind: "look",
                        target: null != (p = t[0]) ? p : null,
                        targets: t,
                        setting: "theme.".concat(y),
                        summary: v ? "Indented the bullets in ".concat(i) : "Took the indent off the bullets in ".concat(i),
                        before: k ? "Indented" : "Not indented",
                        after: v ? "Indented" : "Not indented"
                    }
                }
                let b = null != (m = s[y]) ? m : y,
                    w = e => "dates.format" === y && i.Kn.includes(e) ? (0, o.yO)(e) : "layout.twoFlow.split" === y && "number" == typeof e ? (0, r.dT)(e) : u(e),
                    S = (0, r.F0)(c),
                    R = (0, d.Xi)(y);
                if (R) {
                    let e = (0, d.aX)(n.theme, R) === (0, d.aX)(S, R);
                    return {
                        kind: "look",
                        target: null,
                        targets: [],
                        setting: "theme.".concat(y),
                        summary: "".concat(e ? "Reset" : "Changed", " the ").concat(b),
                        before: "".concat((0, d.aX)(t.theme, R), " pt"),
                        after: "".concat((0, d.aX)(n.theme, R), " pt")
                    }
                }
                return {
                    kind: "look",
                    target: null,
                    targets: [],
                    setting: "theme.".concat(y),
                    summary: "".concat(JSON.stringify(v) === JSON.stringify(f(S, e)) ? "Reset" : "Changed", " the ").concat(b),
                    before: w(k),
                    after: w(v)
                }
            }
            let s = {
                "layout.margins.vertical": "top & bottom margin",
                "layout.margins.horizontal": "left & right margin",
                "layout.sectionSpacing": "section spacing",
                "layout.entryGap": "entry spacing",
                "layout.twoFlow.gutter": "column gap",
                "layout.twoFlow.split": "column split",
                "type.fontFamily": "font",
                "type.lineHeight": "line height",
                "type.size.base": "body text size",
                "type.size.name": "name size",
                "type.size.sectionHeading": "section heading size",
                "type.size.entryHeading": "entry heading size",
                "type.textAlign": "text alignment",
                "section.style": "heading style",
                "section.ruleWeight": "heading rule weight",
                "section.case": "heading case",
                "section.icons": "heading icons",
                "entry.dateIcons": "date icons",
                "entry.locationIcons": "location icons",
                "dates.format": "date format",
                "footer.firstPage": "footer on page one"
            };

            function u(e) {
                return "boolean" == typeof e ? e ? "on" : "off" : "string" != typeof e ? null == e ? "" : String(e) : e.replace(/-/g, " ").replace(/\b[a-z]/g, e => e.toUpperCase())
            }

            function f(e, t) {
                let n = e;
                for (let e of t) n = "object" == typeof n && null !== n ? n[e] : void 0;
                return n
            }
            let g = e => !!e && (e.startsWith("theme.arrangements.") || e.startsWith("theme.text.bulletIndent."));

            function h(e, t) {
                return "header" === e ? ["header"] : t.data.sections.filter(t => t.type === e && !t.hidden).map(e => e.id)
            }
        }
    }
]);