"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [40761], {
        3070: (e, t, n) => {
            n.d(t, {
                D: () => r,
                _: () => i
            });
            let i = "data-rich-held",
                r = "data-rich-holder"
        },
        3867: (e, t, n) => {
            n.d(t, {
                o5: () => k,
                fS: () => w,
                Kw: () => x,
                xA: () => j,
                _R: () => O,
                VL: () => q,
                dO: () => z,
                zQ: () => T,
                mc: () => S,
                vg: () => H,
                Gf: () => A,
                N3: () => P
            });
            var i = n(53398),
                r = n(71620),
                o = n(55033),
                a = n(8229),
                l = n(86457),
                s = n(60387),
                d = n(81857),
                u = n(86453),
                c = n(13990),
                f = n(71140);
            let h = !1,
                m = null,
                p = new Map,
                g = e => e.row ? {
                    id: e.row.id,
                    doc: {
                        data: e.data,
                        theme: e.theme
                    }
                } : null;

            function v(e) {
                var t, n;
                if (!m || (null == (t = e.row) ? void 0 : t.id) !== m.id) return;
                let r = (0, i.Zt)(m.doc, {
                    data: e.data,
                    theme: e.theme
                }).length;
                r > 0 && p.set(m.id, (null != (n = p.get(m.id)) ? n : 0) + r)
            }

            function y() {
                var e;
                let t = a.useEditor.getState();
                for (let [n, i] of (v(t), m && (null == (e = t.row) ? void 0 : e.id) === m.id && (m = g(t)), p))(0, f.u)("resume_edited", {
                    resume_id: n,
                    changes: i,
                    measure: "document"
                }, {
                    send_instantly: !0,
                    transport: "sendBeacon"
                });
                p.clear()
            }
            var b = n(64705);
            let w = 3,
                k = [1e3, 4e3, 16e3, 3e4],
                x = 8;

            function S() {
                let e = (0, s.Le)(a.useEditor.getState());
                return e ? (0, s.fE)(e) : []
            }
            let E = () => {
                let e = (0, s.Le)(a.useEditor.getState());
                return null !== e && (0, s.Fr)(e)
            };

            function A() {
                return (0, a.savedSinceChoice)(a.useEditor.getState()) || E()
            }

            function T(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return t.heldOnly ? M(e, t) : (0, d.zt)(e, () => M(e, t))
            }
            async function M(e, t) {
                var n, i, r, o, s;
                if (t.heldOnly && (null == (n = a.useEditor.getState().row) ? void 0 : n.id) !== e) return {
                    outcome: "kept"
                };
                let u = await (0, l.op)(e, {
                    signal: t.signal
                });
                if (t.held && await t.held, null == (i = t.signal) ? void 0 : i.aborted) return {
                    outcome: "offline"
                };
                await (0, d.q5)(e);
                let c = a.useEditor.getState();
                if (t.heldOnly && (null == (r = c.row) ? void 0 : r.id) !== e) return {
                    outcome: "kept"
                };
                if (!u.ok) return {
                    outcome: F(u)
                };
                let f = u.body;
                return ((null == (o = c.row) ? void 0 : o.id) === e && c.acked && !E() && I(f), (null == (s = c.row) ? void 0 : s.id) === e && c.acked && E()) ? (a.useEditor.getState().offered(e, f.choices), f.row.revision === c.row.revision) ? {
                    outcome: "kept"
                } : (N(e, {
                    revision: f.row.revision,
                    meta: f.meta,
                    data: f.data,
                    theme: f.theme
                }), {
                    outcome: "rebased"
                }) : (a.useEditor.getState().load(f), await (0, d.q5)(e), {
                    outcome: "loaded"
                })
            }
            async function O(e, t) {
                var n, i;
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    o = a.useEditor.getState().lastEditedAt,
                    s = await (0, l.op)(e, {
                        signal: r.signal
                    });
                if (null == (n = r.signal) ? void 0 : n.aborted) return {
                    outcome: "offline"
                };
                if (!s.ok) return {
                    outcome: F(s)
                };
                let d = a.useEditor.getState();
                return (null == (i = d.row) ? void 0 : i.id) !== e || (s.body.row.revision >= d.row.revision && d.offered(e, s.body.choices), s.body.row.revision === t || d.row.revision !== t || d.lastEditedAt !== o || E() || (I(s.body), a.useEditor.getState().lastEditedAt !== o || E())) ? {
                    outcome: "kept"
                } : (d.load(s.body), {
                    outcome: "loaded"
                })
            }
            let F = e => (0, l.qp)(e) ? "gone" : 401 === e.status ? "signed-out" : "offline";

            function I(e) {
                let t = a.useEditor.getState();
                (0, u.$)((0, i.Zt)({
                    data: t.data,
                    theme: t.theme
                }, (0, s.Z7)({
                    data: e.data,
                    theme: e.theme
                }, e.meta)))
            }

            function N(e, t) {
                var n;
                let r = a.useEditor.getState();
                if ((null == (n = r.row) ? void 0 : n.id) !== e || !r.acked) return;
                let o = (0, s.Z7)({
                    data: t.data,
                    theme: t.theme
                }, t.meta);
                (0, u.$)((0, i.Zt)((0, s.KF)(r.acked, r.unanswered, r.meta), o));
                let l = (0, s.Le)(a.useEditor.getState());
                if ((null == l ? void 0 : l.row.id) !== e) return;
                let {
                    doc: d,
                    lost: c,
                    superseded: f
                } = (0, s.vE)(l, o, t.revision);
                (0, b.s)(c, "elsewhere"), f > 0 && (0, b.sv)(), a.useEditor.getState().rebased({
                    id: e,
                    revision: t.revision,
                    meta: t.meta,
                    doc: d,
                    acked: o
                })
            }
            let D = null,
                _ = null,
                C = () => !1;

            function z(e) {
                C = e
            }
            let j = () => null == _ ? void 0 : _(),
                L = null;
            async function P() {
                for (; L;) await L.done
            }

            function R(e) {
                let t, n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    i = {
                        id: e,
                        saving: n,
                        done: new Promise(e => t = e)
                    };
                return L = i, () => {
                    L === i && (L = null), t()
                }
            }

            function U() {
                let e = a.useEditor.getState();
                if (!e.row || !e.acked || !(null == L ? void 0 : L.saving) || L.id !== e.row.id || !1 === navigator.onLine || !(0, d.eC)(e.row.id) || e.unanswered.length > 1) return;
                let t = (0, s.KF)(e.acked, e.unanswered, e.meta),
                    n = (0, s.Z7)({
                        data: e.data,
                        theme: e.theme
                    }, e.meta),
                    u = (0, i.Zt)(t, n);
                if (0 === u.length) return;
                let c = u.length > i.cI ? u.slice(0, i.cI) : u,
                    f = JSON.stringify({
                        baseRevision: e.row.revision + +(e.unanswered.length > 0),
                        ops: c
                    });
                if (J(f) > 61440) return;
                let h = c === u ? n : (0, s.Z7)((0, i.Lx)(t, c).doc, e.meta);
                a.useEditor.getState().sending({
                    id: e.row.id,
                    entry: {
                        key: (0, o.Ld)("save"),
                        ops: (0, i.Zt)(t, h)
                    }
                }), (0, l.Vl)(e.row.id, f, {
                    keepalive: !0,
                    modelVersion: r.jh
                })
            }
            async function q() {
                let e = D;
                if (!e) return !1;
                let t = Date.now(),
                    n = e.setbacks();
                for (;;) {
                    if (await e.flush(), !E()) return !0;
                    if (D !== e || e.setbacks() > n || Date.now() - t > 15e3) return !1;
                    await new Promise(e => setTimeout(e, 250))
                }
            }

            function H() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                h || (h = !0, m = g(a.useEditor.getState()), a.useEditor.subscribe((e, t) => {
                    var n, i;
                    let r = (null == (n = e.row) ? void 0 : n.id) === (null == (i = t.row) ? void 0 : i.id);
                    if (!r || e.data !== t.data || e.theme !== t.theme) {
                        if (r && (0, a.changedByPerson)()) {
                            null != m || (m = g(t));
                            return
                        }
                        v(t), m = g(e)
                    }
                }), document.addEventListener("visibilitychange", () => {
                    "hidden" === document.visibilityState && y()
                }), window.addEventListener("pagehide", y));
                let t = null,
                    n = null,
                    u = !1,
                    f = !1,
                    p = !1,
                    S = !1,
                    A = 0,
                    T = 0,
                    M = 0,
                    O = null,
                    F = null,
                    z = !1,
                    j = e => {
                        F && (F = null, z = !1, "saved" === e ? (0, b.d1)() : (0, b.bt)())
                    },
                    P = () => {
                        p || (t && clearTimeout(t), t = setTimeout(() => void W(!1), 400))
                    },
                    q = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                        if (T++, M++, p) return;
                        let t = (0, c.ST)() ? "offline" : "account" === (0, c.zU)({
                            status: e,
                            code: ""
                        }) ? "account" : "not-saved";
                        T >= 3 && (t !== F || z) && (F = t, z = !1, (0, b.LG)(t)), n && clearTimeout(n), n = setTimeout(() => void W(!1), k[Math.min(T, k.length) - 1])
                    };
                a.useEditor.getState().outdated && (0, b.qg)();
                let H = a.useEditor.subscribe((e, t) => {
                    e.outdated && !t.outdated && (0, b.qg)(), (e.data !== t.data || e.theme !== t.theme || e.meta !== t.meta) && (u ? f = !0 : P())
                });
                async function W(c) {
                    let h = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        m = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                    if (t && (clearTimeout(t), t = null), n && (clearTimeout(n), n = null), !c && !m && !p && C()) {
                        t = setTimeout(() => void W(!1), 400);
                        return
                    }
                    if (u) {
                        f = !0, null == O || O.abort(), h && U();
                        return
                    }
                    let g = a.useEditor.getState();
                    if (!g.row || !g.acked || g.outdated) return;
                    let v = g.row.id;
                    if (!(0, d.eC)(v)) {
                        f = !0, (0, d.q5)(v).then(Y);
                        return
                    }
                    if (L && L.id === v) {
                        f = !0, h && U(), L.done.then(Y);
                        return
                    }
                    if (S) {
                        let e = R(v);
                        try {
                            await K(v) || q()
                        } finally {
                            e()
                        }
                        Y();
                        return
                    }
                    let y = (0, s.Z7)({
                        data: g.data,
                        theme: g.theme
                    }, g.meta);
                    !c && ! function() {
                        let e = document.activeElement;
                        return e instanceof HTMLElement && ("INPUT" === e.tagName || "TEXTAREA" === e.tagName || !0 === e.isContentEditable || null !== e.closest('[contenteditable="true"]'))
                    }() && (0, i.Zt)({
                        data: g.data,
                        theme: g.theme
                    }, y).length > 0 && a.useEditor.getState().settled({
                        id: v,
                        doc: y
                    });
                    let w = (0, i.Zt)(g.acked, y);
                    if (g.unanswered.length > 0 && (0 === w.length || g.unanswered.length >= x))
                        if (c) {
                            if (0 === w.length) return
                        } else {
                            let e = R(v);
                            try {
                                await G(v) || q()
                            } finally {
                                e()
                            }
                            Y();
                            return
                        }
                    if (0 === w.length) return void j("saved");
                    let {
                        batch: k,
                        sent: E,
                        increment: F
                    } = (0, s.U_)({ ...g,
                        row: g.row,
                        acked: g.acked
                    }, y, w), I = JSON.stringify({
                        baseRevision: g.row.revision,
                        ops: k
                    });
                    if (c && J(I) > 61440) return;
                    let N = !1 === navigator.onLine ? null : {
                        key: (0, o.Ld)("save"),
                        ops: F
                    };
                    N && N.ops.length > 0 && a.useEditor.getState().sending({
                        id: v,
                        entry: N
                    }), u = !0;
                    let D = R(v, !0);
                    try {
                        var _, z, P, H;
                        let t = await (0, l.Vl)(v, I, {
                            keepalive: c,
                            modelVersion: r.jh
                        });
                        if (u = !1, !N || t.ok || (0, l.I7)(t) || a.useEditor.getState().notLanded({
                                id: v,
                                key: N.key
                            }), (null == (_ = a.useEditor.getState().row) ? void 0 : _.id) !== v) return;
                        if (t.ok) A = 0, T = 0, j("saved"), a.useEditor.getState().flushed({
                            id: v,
                            revision: t.body.revision,
                            updatedAt: t.body.updatedAt,
                            doc: E
                        }), k !== w && (f = !0);
                        else if (426 === t.status && "CLIENT_TOO_OLD" === t.code) {
                            M++, a.useEditor.getState().markOutdated();
                            return
                        } else if (409 === t.status) t.document ? await B(v, t.document) : await K(v) || q();
                        else if (400 === t.status && "PHOTO_TOO_LARGE" === t.code) {
                            let e = null == (z = a.useEditor.getState().acked) ? void 0 : z.data.basics.photo;
                            (0, b.KK)("refused", !!e), a.useEditor.getState().commit(t => {
                                e ? t.data.basics.photo = JSON.parse(JSON.stringify(e)) : delete t.data.basics.photo
                            }, void 0, {
                                automatic: !0
                            })
                        } else if (400 === t.status || 413 === t.status) console.error("[flush] the server refused the save (".concat(t.status, " ").concat(t.code, "): ").concat(t.detail), k), (0, b.q_)(413 === t.status), await K(v) || q();
                        else if ((0, l.qp)(t)) {
                            M++, null == (P = e.onGone) || P.call(e);
                            return
                        } else if (401 === t.status) {
                            M++, null == (H = e.onSignedOut) || H.call(e);
                            return
                        } else c || q(t.status)
                    } finally {
                        u = !1, D()
                    }
                    Y()
                }

                function Y() {
                    f && (f = !1, p ? W(!1) : P())
                }
                async function B(e, t) {
                    A++;
                    let n = (0, s.Z7)({
                        data: t.data,
                        theme: t.theme
                    }, t.meta);
                    if (A > w) {
                        A = 0, I({
                            meta: t.meta,
                            ...n
                        }), a.useEditor.getState().load({
                            row: (0, l.fR)(a.useEditor.getState().row, e, t.revision),
                            meta: t.meta,
                            data: n.data,
                            theme: n.theme,
                            choices: a.useEditor.getState().choices
                        }), j("dropped"), (0, b.sv)();
                        return
                    }
                    N(e, t), f = !0
                }
                async function K(e) {
                    u = !0;
                    try {
                        var t;
                        let n = await (0, l.op)(e);
                        if ((null == (t = a.useEditor.getState().row) ? void 0 : t.id) !== e) return !0;
                        if (!n.ok) return S = !0, !1;
                        return S = !1, A = 0, T = 0, j("dropped"), I(n.body), a.useEditor.getState().load(n.body), !0
                    } finally {
                        u = !1
                    }
                }
                async function G(t) {
                    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    u = !0;
                    try {
                        var i, r, o, s;
                        let d = await (0, l.op)(t, {
                            signal: null == (i = n.looking) ? void 0 : i.signal
                        });
                        if (null == (r = n.looking) ? void 0 : r.signal.aborted) return !1;
                        let u = a.useEditor.getState().row;
                        if ((null == u ? void 0 : u.id) !== t) return !0;
                        if (!d.ok) {
                            if ((0, l.qp)(d)) null == (o = e.onGone) || o.call(e);
                            else {
                                if (401 !== d.status || n.looking) return !1;
                                null == (s = e.onSignedOut) || s.call(e)
                            }
                            return M++, !0
                        }
                        if (n.looking && d.body.row.revision <= u.revision) return !0;
                        return a.useEditor.getState().offered(t, d.body.choices), N(t, {
                            revision: d.body.row.revision,
                            meta: d.body.meta,
                            data: d.body.data,
                            theme: d.body.theme
                        }), f = !0, !0
                    } finally {
                        u = !1
                    }
                }

                function $() {
                    if (p || !1 === navigator.onLine || C()) return;
                    let e = a.useEditor.getState();
                    if (!e.row || !e.acked || !(0, d.eC)(e.row.id)) return;
                    if (S || E()) return void W(!1);
                    if (u || (null == L ? void 0 : L.id) === e.row.id) return;
                    let t = R(e.row.id),
                        n = O = new AbortController;
                    G(e.row.id, {
                        looking: n
                    }).finally(() => {
                        O === n && (O = null), t(), Y()
                    })
                }
                let X = () => P();
                window.addEventListener("focusout", X);
                let Z = e => {
                        W(!0, !e.persisted), (0, a.persistNow)()
                    },
                    V = t => void(e.follow && t.persisted ? $() : W(!1)),
                    Q = () => {
                        "offline" === F && (z = !0, (0, b.mD)()), e.follow ? $() : W(!1)
                    },
                    ee = () => {
                        "visible" === document.visibilityState && $()
                    };
                window.addEventListener("pagehide", Z), window.addEventListener("pageshow", V), window.addEventListener("online", Q), e.follow && (document.addEventListener("visibilitychange", ee), window.addEventListener("focus", ee), _ = $);
                let et = {
                    flush: () => W(!1, !1, !0),
                    setbacks: () => M,
                    stop: () => {
                        p = !0, D === et && (D = null), H(), window.removeEventListener("focusout", X), window.removeEventListener("pagehide", Z), window.removeEventListener("pageshow", V), window.removeEventListener("online", Q), document.removeEventListener("visibilitychange", ee), window.removeEventListener("focus", ee), _ === $ && (_ = null), t && clearTimeout(t), j("dropped"), n && clearTimeout(n)
                    }
                };
                return D = et, et
            }

            function J(e) {
                return new TextEncoder().encode(e).byteLength
            }
        },
        5761: (e, t, n) => {
            n.r(t), n.d(t, {
                COMPACT_QUERY: () => r,
                SHEET_LEAST: () => o,
                isCompact: () => l,
                isTouch: () => f,
                sheetAcross: () => a,
                useCompact: () => d,
                useTouch: () => h
            });
            var i = n(12115);
            let r = "(width < 64rem)",
                o = {
                    panel: 180,
                    chat: 230
                },
                a = (e, t) => e > t - 24;

            function l() {
                return window.matchMedia(r).matches
            }

            function s(e) {
                let t = window.matchMedia(r);
                return t.addEventListener("change", e), () => t.removeEventListener("change", e)
            }

            function d() {
                return (0, i.useSyncExternalStore)(s, l, () => !1)
            }
            let u = "(hover: none)";

            function c(e) {
                let t = window.matchMedia(u);
                return t.addEventListener("change", e), () => t.removeEventListener("change", e)
            }

            function f() {
                return window.matchMedia(u).matches
            }

            function h() {
                return (0, i.useSyncExternalStore)(c, f, () => !1)
            }
        },
        7994: (e, t, n) => {
            n.d(t, {
                Orb: () => a
            });
            var i = n(95155),
                r = n(50535),
                o = n(64269);

            function a(e) {
                let {
                    state: t,
                    size: n = 20,
                    on: a = "dark",
                    speed: l = 1,
                    label: s,
                    className: d
                } = e, u = n >= 40 ? 64 : 20;
                return (0, i.jsx)("span", {
                    "aria-hidden": !s || void 0,
                    className: (0, o.cn)("rs-orb", d),
                    style: {
                        width: n,
                        height: n
                    },
                    children: (0, i.jsx)(r.KV, {
                        state: t,
                        size: u,
                        theme: a,
                        speed: l,
                        "aria-label": s,
                        style: {
                            transform: "scale(".concat(n / u, ")"),
                            transformOrigin: "0 0"
                        }
                    })
                })
            }
        },
        8229: (e, t, n) => {
            let i, r, o;
            n.r(t), n.d(t, {
                ZOOM_MAX: () => b,
                ZOOM_MIN: () => y,
                cachedAt: () => M,
                canRedo: () => U,
                canUndo: () => R,
                changedByPerson: () => N,
                clampZoom: () => w,
                dropGoneSelection: () => J,
                forgetRow: () => W,
                formatIdOf: () => H,
                heldFrom: () => L,
                onBeforeOwnMove: () => E,
                onCacheWritten: () => S,
                onPersistFailure: () => x,
                persistNow: () => T,
                savedSinceChoice: () => Y,
                templateIdOf: () => q,
                useEditor: () => P
            });
            var a = n(25959),
                l = n(8752),
                s = n(89863),
                d = n(60013),
                u = n(47930),
                c = n(64983),
                f = n(53398),
                h = n(40823),
                m = n(60387),
                p = n(64257),
                g = n(86457),
                v = n(53198);
            let y = .25,
                b = 2,
                w = e => Math.min(b, Math.max(y, e)),
                k = h.J1;

            function x(e) {
                return i = e, () => {
                    i === e && (i = void 0)
                }
            }

            function S(e) {
                return r = e, () => {
                    r === e && (r = void 0)
                }
            }

            function E(e) {
                return o = e, () => {
                    o === e && (o = void 0)
                }
            }
            let A = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 400,
                        t = null,
                        n = null,
                        o = null,
                        a = !1,
                        l = 0,
                        s = () => {
                            let e;
                            if (t && (clearTimeout(t), t = null), !n) return;
                            let {
                                name: s,
                                value: d
                            } = n;
                            n = null;
                            let u = d.state;
                            if (!(o && (e = o).row === u.row && e.choices === u.choices && e.acked === u.acked && e.unanswered === u.unanswered && e.meta === u.meta && e.data === u.data && e.theme === u.theme)) {
                                l = Date.now();
                                try {
                                    localStorage.setItem(s, JSON.stringify({ ...d,
                                        at: l
                                    })), o = {
                                        row: u.row,
                                        choices: u.choices,
                                        acked: u.acked,
                                        unanswered: u.unanswered,
                                        meta: u.meta,
                                        data: u.data,
                                        theme: u.theme
                                    }, a = !1
                                } catch (e) {
                                    a || (a = !0, null == i || i(e))
                                }
                                null == r || r(u, l)
                            }
                        };
                    return window.addEventListener("pagehide", s), document.addEventListener("visibilitychange", () => {
                        "hidden" === document.visibilityState && s()
                    }), {
                        storage: {
                            getItem: e => {
                                let t = localStorage.getItem(e);
                                if (!t) return null;
                                try {
                                    let e = JSON.parse(t);
                                    return l = "number" == typeof e.at ? e.at : 0, e
                                } catch (e) {
                                    return null
                                }
                            },
                            setItem: (i, r) => {
                                n = {
                                    name: i,
                                    value: r
                                }, t && clearTimeout(t), t = setTimeout(s, e)
                            },
                            removeItem: e => {
                                n = null, o = null, t && (clearTimeout(t), t = null), localStorage.removeItem(e)
                            }
                        },
                        flush: s,
                        at: () => l
                    }
                }(),
                T = () => A.flush(),
                M = () => A.at(),
                O = "",
                F = 0,
                I = !1,
                N = () => I;

            function D(e) {
                if ("object" != typeof e || null === e) return !1;
                switch (e.op) {
                    case "set":
                    case "unset":
                        return "string" == typeof e.path;
                    case "insert":
                        return "string" == typeof e.in && "object" == typeof e.value && null !== e.value;
                    case "remove":
                    case "move":
                        return "string" == typeof e.id;
                    default:
                        return !1
                }
            }(0, d.YT)();
            let _ = e => "object" == typeof e && null !== e && "string" == typeof e.key && Array.isArray(e.ops) && e.ops.every(D),
                C = e => "object" == typeof e && null !== e && "object" == typeof e.data && null !== e.data && "object" == typeof e.theme && null !== e.theme;

            function z(e) {
                let t, n = "object" == typeof(t = e.row) && null !== t && "string" == typeof t.id && Number.isInteger(t.revision) && t.revision > 0 ? e.row : null,
                    i = n && C(e.acked) ? e.acked : null,
                    r = i && Array.isArray(e.unanswered) && e.unanswered.every(_) ? e.unanswered : [];
                return {
                    row: n,
                    acked: i,
                    unanswered: r
                }
            }

            function j(e) {
                let t = {
                        meta: e.meta,
                        data: e.data,
                        theme: e.theme
                    },
                    n = (0, c.uG)((0, c.DN)(t));
                if (!e.acked) return { ...t,
                    acked: null,
                    outdated: n
                };
                try {
                    let i = {
                        meta: JSON.parse(JSON.stringify(t.meta)),
                        data: e.acked.data,
                        theme: e.acked.theme
                    };
                    return (0, c.DN)(i), { ...t,
                        acked: {
                            data: i.data,
                            theme: i.theme
                        },
                        outdated: n
                    }
                } catch (e) {
                    return { ...t,
                        acked: null,
                        outdated: n
                    }
                }
            }

            function L(e, t) {
                try {
                    var n;
                    let i = t === p.m ? e : (0, p.F)(e);
                    if ("object" != typeof i || null === i) return null;
                    let {
                        row: r,
                        acked: o,
                        unanswered: a
                    } = z(i), l = {
                        data: i.data,
                        theme: i.theme
                    };
                    if (!r || !o || !C(l)) return null;
                    let s = j({
                        meta: null != (n = i.meta) ? n : {},
                        data: l.data,
                        theme: l.theme,
                        acked: o
                    });
                    return s.acked ? {
                        row: r,
                        acked: s.acked,
                        unanswered: a,
                        meta: s.meta,
                        data: s.data,
                        theme: s.theme
                    } : null
                } catch (e) {
                    return null
                }
            }
            let P = (0, a.v)()((0, s.Zr)((0, l.D)((e, t) => ({
                    meta: {},
                    data: (0, u.S1)(),
                    theme: (0, u.zQ)(),
                    row: null,
                    choices: null,
                    acked: null,
                    ackedAt: null,
                    unanswered: [],
                    selectedId: null,
                    selectedOn: "page",
                    panelOpen: !1,
                    dragging: !1,
                    zoom: 1,
                    lastEditedAt: null,
                    past: [],
                    future: [],
                    outdated: !1,
                    load: t => {
                        let {
                            row: n,
                            data: i,
                            theme: r,
                            meta: o,
                            choices: a
                        } = t;
                        return e(e => {
                            O = "", e.row = null != n ? n : null, e.choices = (0, c.iA)(a);
                            let t = {
                                meta: null != o ? o : {},
                                data: i,
                                theme: { ...(0, u.XF)((0, u._T)(null != o ? o : {})),
                                    ...null != r ? r : {}
                                }
                            };
                            e.outdated = (0, c.uG)((0, c.DN)(t)), e.meta = t.meta, e.data = t.data, e.theme = t.theme, e.acked = n ? {
                                data: t.data,
                                theme: t.theme
                            } : null, e.ackedAt = null, e.unanswered.length && (e.unanswered = []), e.past = [], e.future = [], e.selectedId = null, e.lastEditedAt = null
                        })
                    },
                    commit: (n, i, r) => {
                        if (t().outdated) return;
                        (null == i ? void 0 : i.startsWith("assistant:")) || null == o || o();
                        let {
                            data: a,
                            theme: l
                        } = t(), [s, u] = (0, d.vI)({
                            data: a,
                            theme: l
                        }, e => {
                            n(e)
                        });
                        if (0 === u.length) return;
                        let c = [...new Set(u.map(e => e.path.join(".")))].sort(),
                            f = i || c.join("|"),
                            h = (null == r ? void 0 : r.held) !== !0 && u.some(e => "replace" !== e.op),
                            m = Date.now(),
                            p = (null == r ? void 0 : r.tidy) === !0 || !h && f === O && ((null == r ? void 0 : r.held) === !0 || m - F < 1500),
                            g = I;
                        I = !(null == i ? void 0 : i.startsWith("assistant:")) && (null == r ? void 0 : r.automatic) !== !0;
                        try {
                            e(e => {
                                p || (e.past.push({
                                    data: a,
                                    theme: l
                                }), e.past.length > k && e.past.shift(), e.future = []), e.data = s.data, e.theme = s.theme, e.lastEditedAt = m
                            })
                        } finally {
                            I = g
                        }
                        O = (null == r ? void 0 : r.tidy) === !0 ? "" : f, F = m
                    },
                    chooseTemplate: t => e(e => {
                        if ((0, u.o9)(t) !== (0, u.be)(e.meta)) return;
                        O = "";
                        let n = {
                            meta: {
                                template: {
                                    id: t,
                                    version: (0, u.bL)(t)
                                }
                            },
                            data: e.data,
                            theme: (0, u.hm)(e.meta, e.theme, t)
                        };
                        (0, c.DN)(n), e.meta = n.meta, e.data = n.data, e.theme = n.theme, e.lastEditedAt = Date.now(), e.past = [], e.future = []
                    }),
                    chosen: t => {
                        let {
                            id: n,
                            revision: i,
                            meta: r,
                            theme: o,
                            data: a,
                            choices: l
                        } = t;
                        return e(e => {
                            var t;
                            if ((null == (t = e.row) ? void 0 : t.id) !== n) return;
                            O = "", e.choices = (0, c.iA)(l);
                            let s = {
                                meta: r,
                                data: null != a ? a : e.data,
                                theme: o
                            };
                            (0, c.uG)((0, c.DN)(s)) && (e.outdated = !0), e.meta = s.meta, e.data = s.data, e.theme = s.theme, e.row = (0, g.fR)(e.row, n, i), e.acked = {
                                data: s.data,
                                theme: s.theme
                            }, e.ackedAt = null, e.unanswered.length && (e.unanswered = []), e.lastEditedAt = Date.now(), e.past = [], e.future = []
                        })
                    },
                    offered: (t, n) => e(e => {
                        var i;
                        (null == (i = e.row) ? void 0 : i.id) === t && (e.choices = (0, c.iA)(n))
                    }),
                    flushed: t => {
                        let {
                            id: n,
                            revision: i,
                            updatedAt: r,
                            doc: o
                        } = t;
                        return e(e => {
                            var t;
                            if ((null == (t = e.row) ? void 0 : t.id) !== n || i < e.row.revision) return;
                            e.row = (0, g.fR)(e.row, n, i), e.acked = o, e.unanswered.length && (e.unanswered = []);
                            let a = Date.parse(r);
                            e.ackedAt = Number.isFinite(a) ? a : null, Number.isFinite(a) && (e.lastEditedAt = a)
                        })
                    },
                    rebased: n => {
                        let {
                            id: i,
                            revision: r,
                            meta: o,
                            doc: a,
                            acked: l
                        } = n;
                        return e(e => {
                            var n;
                            if ((null == (n = e.row) ? void 0 : n.id) !== i) return;
                            O = "";
                            let s = {
                                meta: o,
                                data: a.data,
                                theme: a.theme
                            };
                            (0, c.uG)((0, c.DN)(s)) && (e.outdated = !0), (0, f.Zt)((0, m.Z7)({
                                data: t().data,
                                theme: t().theme
                            }, s.meta), s).length > 0 && (e.past = [], e.future = []), e.row = (0, g.fR)(e.row, i, r), e.meta = s.meta, e.data = s.data, e.theme = s.theme, e.acked = l, e.ackedAt = null, e.unanswered.length && (e.unanswered = [])
                        })
                    },
                    sending: t => {
                        let {
                            id: n,
                            entry: i
                        } = t;
                        return e(e => {
                            var t;
                            (null == (t = e.row) ? void 0 : t.id) === n && e.unanswered.push(i)
                        })
                    },
                    notLanded: t => {
                        let {
                            id: n,
                            key: i
                        } = t;
                        return e(e => {
                            var t;
                            if ((null == (t = e.row) ? void 0 : t.id) !== n) return;
                            let r = e.unanswered.findIndex(e => e.key === i);
                            r >= 0 && e.unanswered.splice(r, 1)
                        })
                    },
                    settled: t => {
                        let {
                            id: n,
                            doc: i
                        } = t;
                        return e(e => {
                            var t;
                            (null == (t = e.row) ? void 0 : t.id) === n && (e.data = i.data, e.theme = i.theme)
                        })
                    },
                    restored: t => e(e => {
                        var n;
                        (null == (n = e.row) ? void 0 : n.id) === t.row.id && (O = "", e.row = t.row, e.meta = t.meta, e.data = t.data, e.theme = t.theme, e.acked = t.acked, e.ackedAt = null, e.unanswered = t.unanswered, e.past = [], e.future = [], e.selectedId = null)
                    }),
                    select: function(t) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "page";
                        return e(e => {
                            e.selectedId = t, e.selectedOn = n
                        })
                    },
                    setDragging: t => e(e => {
                        e.dragging = t
                    }),
                    setPanelOpen: t => e(e => {
                        e.panelOpen = t
                    }),
                    setZoom: t => e(e => {
                        e.zoom = w(t)
                    }),
                    undo: () => {
                        null == o || o(), e(e => {
                            O = "";
                            let n = e.past.pop();
                            n && (e.future.unshift({
                                data: t().data,
                                theme: t().theme
                            }), e.data = n.data, e.theme = n.theme, e.lastEditedAt = Date.now())
                        })
                    },
                    redo: () => {
                        null == o || o(), e(e => {
                            O = "";
                            let n = e.future.shift();
                            n && (e.past.push({
                                data: t().data,
                                theme: t().theme
                            }), e.data = n.data, e.theme = n.theme, e.lastEditedAt = Date.now())
                        })
                    },
                    markOutdated: () => e(e => {
                        e.outdated = !0
                    }),
                    reset: () => e(e => {
                        O = "", e.outdated = !1, e.row = null, e.choices = null, e.acked = null, e.ackedAt = null, e.unanswered.length && (e.unanswered = []), e.meta = {}, e.data = (0, u.S1)(), e.theme = (0, u.zQ)(), e.past = [], e.future = [], e.selectedId = null, e.lastEditedAt = null
                    })
                })), {
                    name: "resume-studio-doc",
                    storage: A.storage,
                    partialize: e => ({
                        row: e.row,
                        choices: e.choices,
                        acked: e.acked,
                        unanswered: e.unanswered,
                        meta: e.meta,
                        data: e.data,
                        theme: e.theme
                    }),
                    version: p.m,
                    migrate: e => (0, p.F)(e),
                    merge: (e, t) => {
                        let n = null != e ? e : {},
                            {
                                row: i,
                                acked: r,
                                unanswered: o
                            } = z(n),
                            a = i ? (0, c.iA)(n.choices) : null;
                        return { ...t,
                            ...n,
                            row: i,
                            choices: a,
                            acked: r,
                            unanswered: o
                        }
                    },
                    onRehydrateStorage: () => e => {
                        if (!(null == e ? void 0 : e.data)) return;
                        let t = j(e);
                        e.outdated = t.outdated, e.meta = t.meta, e.data = t.data, e.theme = t.theme, e.acked && !t.acked ? (e.acked = null, e.unanswered = [], e.row = null, e.choices = null) : e.acked = t.acked
                    }
                })),
                R = e => e.past.length > 0,
                U = e => e.future.length > 0,
                q = e => (0, u._T)(e.meta),
                H = e => (0, u.be)(e.meta);

            function J() {
                let {
                    data: e,
                    selectedId: t,
                    select: n
                } = P.getState();
                (0, v.Y0)(e, t) && n(null)
            }

            function W(e) {
                var t;
                (null == (t = P.getState().row) ? void 0 : t.id) === e && P.getState().reset()
            }
            let Y = e => {
                let t = e.meta.template;
                return !!e.row && !!t && (void 0 === t.revision || e.row.revision > t.revision)
            }
        },
        10944: (e, t, n) => {
            n.d(t, {
                Pk: () => l,
                RW: () => a,
                dh: () => s,
                jF: () => c,
                lq: () => u
            });
            let i = null,
                r = new Set,
                o = new Set;

            function a(e) {
                for (let t of (i = e, [...r])) t(e);
                for (let e of [...o]) e()
            }
            let l = () => i,
                s = (e, t) => d(i, e, t) ? i : null,
                d = (e, t, n) => null !== e && e.data === t && e.theme === n;

            function u(e) {
                return o.add(e), () => o.delete(e)
            }
            async function c(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1500,
                    o = n => d(n, e, t);
                return o(i) || await new Promise(e => {
                    let t = e => {
                            o(e) && a()
                        },
                        i = setTimeout(a, n);

                    function a() {
                        clearTimeout(i), r.delete(t), e()
                    }
                    r.add(t)
                }), await new Promise(e => setTimeout(e, 80)), o(i) ? i : null
            }
        },
        12332: (e, t, n) => {
            n.d(t, {
                RW: () => d,
                Yu: () => l,
                _F: () => s,
                bD: () => c,
                bh: () => u,
                fF: () => a,
                t: () => o,
                yA: () => r
            });
            var i = n(48264);

            function r(e, t) {
                return (0, i.gl)(e).includes(t)
            }

            function o(e, t, n) {
                var o;
                return r(e, t) && !(n && (null == (o = (0, i.oT)(t)) ? void 0 : o.once))
            }

            function a(e) {
                var t;
                return (null == (t = (0, i.oT)(e)) ? void 0 : t.single) === !0
            }

            function l(e) {
                let t = (0, i.oT)(e);
                return (null == t ? void 0 : t.single) === !0 && 1 === t.entries.fields.length
            }

            function s(e, t) {
                return !a(e) || 0 === t
            }

            function d(e, t) {
                return !a(e) || t > 1
            }

            function u(e, t) {
                let n = (0, i.Lj)(e).header.details.max;
                return void 0 === n || t < n
            }

            function c(e) {
                return !0 === (0, i.Lj)(e).header.photo
            }
        },
        12757: (e, t, n) => {
            n.d(t, {
                Oj: () => a,
                Q5: () => o,
                QM: () => l,
                eY: () => i,
                lS: () => s,
                u7: () => r
            });
            let i = ["b", "strong", "i", "em", "u", "a", "br", "span", "div", "p", "ul", "ol", "li"],
                r = ["href", "target", "rel", "style"],
                o = 1e5,
                a = {
                    B: "strong",
                    I: "em",
                    P: "div"
                };

            function l(e) {
                let t = /text-align\s*:\s*(left|right|center|justify)/i.exec(e);
                return t ? "text-align: ".concat(t[1].toLowerCase(), ";") : ""
            }

            function s(e) {
                return 0 === e.replace(/<[^>]*>/g, "").replace(/&(?:nbsp|#0*160|#[xX]0*[aA]0);/g, " ").trim().length
            }
        },
        13042: (e, t, n) => {
            n.d(t, {
                Y: () => r,
                u: () => o
            });
            var i = n(35157);

            function r(e) {
                return e.pages.map((t, n) => {
                    var r, o;
                    let a = Math.max(1, t.room),
                        l = t.columns.map(t => (0, i.Co)(t.blockIds.map(t => ({
                            height: e.height(t),
                            marginTop: e.marginTop(t)
                        })))),
                        s = Math.max(0, ...l);
                    return {
                        blockIds: [...null != (o = null == (r = t.span) ? void 0 : r.blockIds) ? o : [], ...t.columns.flatMap(e => e.blockIds)],
                        fill: Math.min(1, s / a),
                        free: Math.max(0, Math.round(a - s)),
                        used: Math.round(s),
                        room: Math.round(t.room),
                        ...t.columns.length > 1 ? {
                            columns: l.map(e => ({
                                used: Math.round(e),
                                free: Math.max(0, Math.round(a - e))
                            }))
                        } : {},
                        ...s > t.room + e.slack(n) && {
                            over: !0
                        }
                    }
                })
            }

            function o(e) {
                return e.map((t, n) => {
                    var i;
                    let r = e[n + 1];
                    if (!r) return null;
                    let o = (null != (i = t.columns) ? i : [t]).findIndex((e, t) => {
                        var n, i;
                        return (null != (i = null == (n = r.columns) ? void 0 : n[t]) ? i : r).used > 0 && 2 * e.free > e.used + e.free
                    });
                    return o < 0 ? null : o
                })
            }
        },
        13049: (e, t, n) => {
            n.d(t, {
                $: () => a
            });
            var i = n(12757);
            let r = /^<(?:br|\/?(?:li|div))\b/i,
                o = /^<\/?(?:ul|ol|span)\b/i;

            function a(e, t) {
                if ((0, i.lS)(e)) return "";
                let n = "",
                    a = !1,
                    l = !1;
                for (let s of e.split(/(<[^>]+>)/))
                    if (s) {
                        if (s.startsWith("<")) {
                            r.test(s) ? l = a : o.test(s) || (n += s);
                            continue
                        }(0, i.lS)(s) || (l && (n += t ? "<br>" : /(?:\s|&nbsp;)(?:<[^>]+>)*$/.test(n) || /^(?:\s|&nbsp;)/.test(s) ? "" : " "), l = !1, a = !0), n += s
                    }
                return n
            }
        },
        13990: (e, t, n) => {
            n.d(t, {
                AC: () => l,
                Oh: () => a,
                ST: () => r,
                fj: () => s,
                s9: () => d,
                zU: () => o
            });
            var i = n(71140);
            let r = () => "undefined" != typeof navigator && !1 === navigator.onLine;

            function o(e) {
                return 0 === e.status ? "TIMEOUT" === e.code ? "timeout" : r() ? "offline" : "unreachable" : 401 === e.status ? "signed-out" : 403 === e.status ? "account" : 404 === e.status && "NOT_FOUND" === e.code ? "gone" : 504 === e.status || "UPSTREAM_TIMEOUT" === e.code ? "timeout" : e.status >= 500 || "HTTP" === e.code ? "ours" : "refused"
            }
            let a = {
                offline: "You’re offline. Try again once you’re back online.",
                unreachable: "Check your connection, then try again.",
                timeout: "That took too long. Try again in a moment.",
                ours: "Something went wrong on our side. Try again in a moment.",
                account: "Your account is still being set up. Try again in a moment.",
                "signed-out": "Sign in again, then try again.",
                gone: "This resume is no longer available. It may have been deleted."
            };

            function l(e) {
                var t, n;
                let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = i[e.code];
                if (r) return r;
                let l = o(e),
                    s = "refused" === l ? "ours" : l;
                return null != (n = null != (t = i[l]) ? t : i[s]) ? n : a[s]
            }

            function s(e, t) {
                try {
                    (0, i.u)("failure_shown", {
                        surface: e,
                        code: t.code,
                        status: t.status,
                        detail: t.detail ? t.detail.slice(0, 300) : null
                    })
                } catch (e) {}
            }

            function d(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return s(e, t), l(t, n)
            }
        },
        16059: (e, t, n) => {
            n.d(t, {
                C3: () => i,
                D_: () => c,
                Qk: () => d,
                Vd: () => f,
                Xi: () => a,
                aX: () => u,
                e_: () => r,
                pY: () => s
            });
            let i = 96,
                r = 96 / 72,
                o = {
                    base: () => 1,
                    name: e => e.header.nameSizeEm,
                    sectionHeading: e => e.section.sizeEm,
                    entryHeading: e => e.entry.roleSizeEm
                };

            function a(e) {
                var t;
                let n = null == (t = /^(?:theme\.)?type\.size\.(\w+)$/.exec(e)) ? void 0 : t[1];
                return void 0 !== n && Object.hasOwn(o, n) ? n : null
            }

            function l(e, t) {
                return e.type.basePx * o[t](e)
            }

            function s(e, t) {
                return l(e, t) * e.type.size[t]
            }

            function d(e, t) {
                return s(e, t) / r
            }

            function u(e, t) {
                return c(e, t, e.type.size[t])
            }

            function c(e, t, n) {
                return Math.round(l(e, t) * n / r * 10) / 10
            }

            function f(e, t, n) {
                return n * r / l(e, t)
            }
        },
        19687: (e, t, n) => {
            n.d(t, {
                Nc: () => f,
                e0: () => s,
                Q8: () => u,
                $F: () => m,
                sq: () => h,
                a3: () => c,
                r3: () => d
            });
            var i = n(92329),
                r = n(61277);
            let o = {
                id: "two-column",
                version: 5,
                since: 7,
                label: "Two Column",
                format: "standard",
                schema: { ...i.w,
                    layout: { ...i.w.layout,
                        mode: {
                            kind: "enum",
                            values: ["two-flow"],
                            fixed: !0
                        },
                        twoFlow: {
                            split: {
                                kind: "number",
                                min: .3,
                                max: .7,
                                step: .05
                            },
                            gutter: {
                                kind: "number",
                                min: 16,
                                max: 50,
                                step: 2
                            }
                        }
                    }
                },
                defaults: { ...i.h.defaults,
                    layout: { ...i.h.defaults.layout,
                        mode: "two-flow",
                        sectionSpacing: 14,
                        entryGap: 12,
                        twoFlow: {
                            split: .5,
                            gutter: 26
                        }
                    },
                    colors: { ...i.h.defaults.colors,
                        accent: "#1a1a1a"
                    },
                    header: { ...i.h.defaults.header,
                        titleColor: "accent",
                        ruleColor: "text",
                        gapBelow: 10
                    },
                    section: { ...i.h.defaults.section,
                        style: "underline",
                        case: "uppercase",
                        color: "accent",
                        align: "left"
                    },
                    entry: { ...i.h.defaults.entry,
                        orgColor: "accent",
                        separator: "dashed",
                        dateIcons: "outline",
                        locationIcons: "outline"
                    },
                    text: { ...i.h.defaults.text,
                        linkColor: "accent"
                    }
                },
                sections: { ...i.h.sections,
                    experience: {
                        arrangements: r.uv.experience,
                        default: "stacked"
                    },
                    education: {
                        arrangements: r.uv.education,
                        default: "stacked"
                    },
                    projects: {
                        arrangements: r.uv.projects,
                        default: "stacked"
                    },
                    custom: {
                        arrangements: r.uv.custom,
                        default: "stacked"
                    }
                },
                header: i.h.header,
                footer: i.h.footer,
                pinned: ["summary", "experience"],
                columns: {
                    summary: "main",
                    experience: "main",
                    projects: "main",
                    custom: "main",
                    education: "side",
                    skills: "side",
                    achievements: "side",
                    certifications: "side"
                }
            };
            var a = n(31095);
            let l = {
                    "single-column": i.h,
                    "two-column": o,
                    xlri: a.s
                },
                s = Object.values(l);

            function d(e) {
                return s.filter(t => t.format === e)
            }

            function u(e, t) {
                return h(e) ? d(m(e).format).filter(n => n.id !== e && (void 0 === t || function(e, t) {
                    let n = m(e).enabled;
                    return !n || !0 === n[t]
                }(n.id, t))) : []
            }

            function c(e) {
                var t, n;
                return "standard" === e ? null : null != (n = null == (t = d(e)[0]) ? void 0 : t.id) ? n : null
            }
            let f = i.h.id;

            function h(e) {
                return "string" == typeof e && Object.hasOwn(l, e)
            }

            function m(e) {
                var t;
                return null != (t = l[e]) ? t : i.h
            }
        },
        21745: (e, t, n) => {
            function i(e, t) {
                return "year" === t ? e.slice(0, 4) : "month" === t ? e.slice(0, 7) : e
            }
            n.d(t, {
                H$: () => b,
                P$: () => d,
                Y8: () => w,
                Yq: () => f,
                Zb: () => x,
                db: () => k,
                hz: () => v,
                oP: () => g,
                tK: () => c,
                tN: () => p,
                tX: () => m,
                uK: () => i,
                yO: () => h
            }), n(61277);
            let r = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                o = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

            function a(e) {
                let t = e.toLowerCase().replace(/\.$/, "");
                if ("sept" === t) return 9;
                let n = r.findIndex(e => e.toLowerCase() === t);
                if (n >= 0) return n + 1;
                let i = o.findIndex(e => e.toLowerCase() === t);
                return i >= 0 ? i + 1 : null
            }

            function l(e) {
                return e < 10 ? "0".concat(e) : String(e)
            }
            let s = /^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/;

            function d(e) {
                let t = s.exec((e || "").trim());
                return t ? u({
                    year: Number(t[1]),
                    month: void 0 === t[2] ? void 0 : Number(t[2]),
                    day: void 0 === t[3] ? void 0 : Number(t[3])
                }) : null
            }

            function u(e) {
                if (!Number.isInteger(e.year) || e.year < 1e3 || e.year > 9999 || void 0 !== e.month && (!Number.isInteger(e.month) || e.month < 1 || e.month > 12)) return null;
                if (void 0 !== e.day && (void 0 === e.month || !Number.isInteger(e.day) || e.day < 1 || e.day > new Date(Date.UTC(e.year, e.month, 0)).getUTCDate())) return null;
                return e
            }

            function c(e) {
                return void 0 === e.month ? String(e.year) : void 0 === e.day ? "".concat(e.year, "-").concat(l(e.month)) : "".concat(e.year, "-").concat(l(e.month), "-").concat(l(e.day))
            }

            function f(e, t) {
                let n = d(e);
                if (!n) return "";
                if (void 0 === n.month) return String(n.year);
                let i = void 0 !== n.day ? "".concat(n.day, " ") : "";
                switch (t) {
                    case "MMMM yyyy":
                        return "".concat(i).concat(o[n.month - 1], " ").concat(n.year);
                    case "MMM ’yy":
                        return "".concat(i).concat(r[n.month - 1], " ’").concat(l(n.year % 100));
                    case "MM/yyyy":
                        return void 0 !== n.day ? "".concat(l(n.day), "/").concat(l(n.month), "/").concat(n.year) : "".concat(l(n.month), "/").concat(n.year);
                    default:
                        return "".concat(i).concat(r[n.month - 1], " ").concat(n.year)
                }
            }

            function h(e) {
                return f("2022-06", e)
            }

            function m(e, t, n, i) {
                let r = f(e, i),
                    o = n ? "Present" : f(t, i);
                return r && o ? "".concat(r, " – ").concat(o) : r || o || ""
            }

            function p(e, t, n) {
                var i;
                let r = null != (i = d(n ? e : t || e)) ? i : d(e);
                return r ? String(r.year) : ""
            }

            function g(e, t, n) {
                let i = e => {
                        let t = d(e);
                        return t ? void 0 === t.month ? String(t.year) : "".concat(r[t.month - 1], "'").concat(l(t.year % 100)) : ""
                    },
                    o = i(e),
                    a = n ? "Present" : i(t);
                return o && a && o !== a ? "".concat(o, "-").concat(a) : o || a
            }

            function v(e) {
                let t, n = (e || "").trim().replace(/\s+/g, " ").replace(/[’‘`]/g, "'").replace(/,\s*/g, " ").trim();
                if (!n) return "";
                let i = d(n);
                if (i) return c(i);
                if (t = /^(\d{4})$/.exec(n)) return y({
                    year: Number(t[1])
                });
                if (t = /^(\d{1,2})[/.-](\d{4})$/.exec(n)) return y({
                    year: Number(t[2]),
                    month: Number(t[1])
                });
                if (t = /^(\d{4})[/.](\d{1,2})$/.exec(n)) return y({
                    year: Number(t[1]),
                    month: Number(t[2])
                });
                if (t = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(n)) return y({
                    year: Number(t[3]),
                    month: Number(t[2]),
                    day: Number(t[1])
                });
                if (t = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(n)) return y({
                    year: Number(t[1]),
                    month: Number(t[2]),
                    day: Number(t[3])
                });
                if (t = /^(?:(\d{1,2})[ /-])?([A-Za-z]{3,9})\.?[ /-]?'?(\d{4}|\d{2})$/.exec(n)) {
                    let e = a(t[2]);
                    return null === e ? null : y({
                        year: function(e) {
                            let t = Number(e);
                            return 4 === e.length ? t : t < 50 ? 2e3 + t : 1900 + t
                        }(t[3]),
                        month: e,
                        day: void 0 === t[1] ? void 0 : Number(t[1])
                    })
                }
                if (t = /^([A-Za-z]{3,9})\.? (\d{1,2}) (\d{4})$/.exec(n)) {
                    let e = a(t[1]);
                    return null === e ? null : y({
                        year: Number(t[3]),
                        month: e,
                        day: Number(t[2])
                    })
                }
                return null
            }

            function y(e) {
                let t = u(e);
                return t ? c(t) : null
            }

            function b(e, t) {
                return e === t ? 0 : e ? t && e < t ? -1 : 1 : -1
            }

            function w(e, t) {
                let n = d(e),
                    i = d(t);
                return !!n && !!i && (n.year !== i.year ? n.year < i.year : void 0 !== n.month && void 0 !== i.month && (n.month !== i.month ? n.month < i.month : void 0 !== n.day && void 0 !== i.day && n.day < i.day))
            }

            function k(e, t) {
                void 0 !== t.start && (e.startDate = t.start), void 0 !== t.end && (e.endDate = t.end, void 0 === t.current && t.end && "current" in e && (e.current = !1)), void 0 !== t.current && "current" in e && (e.current = t.current)
            }

            function x(e, t) {
                k(e, t)
            }
        },
        23913: (e, t, n) => {
            n.d(t, {
                pi: () => a,
                zh: () => r
            });
            var i = n(41897);
            let r = (0, i.rH)("xpt", "Point", [(0, i.mG)("text", "Describe this point"), (0, i.Yu)("single", "Year", {
                    precision: "year"
                })]),
                o = (0, i.rH)("xbk", "Row", [(0, i.mG)("label", "Label", {
                    required: !0,
                    lines: !0
                }), (0, i.Yu)("single", "Year", {
                    precision: "year"
                }), (0, i.p_)("points", r, {
                    sharesDates: !0
                })]),
                a = {
                    xlri_highlights: {
                        id: "xlri_highlights",
                        format: "xlri",
                        label: "Highlights",
                        once: !0,
                        single: !0,
                        pin: 1,
                        icon: "achievements",
                        entries: (0, i.rH)("xhl", "Highlights", [(0, i.Qq)("text", "Highlights")])
                    },
                    xlri_education: {
                        id: "xlri_education",
                        format: "xlri",
                        label: "Academics",
                        once: !0,
                        pin: 2,
                        icon: "education",
                        entries: (0, i.rH)("xed", "Row", [(0, i.Qq)("degree", "Degree"), (0, i.Qq)("board", "Board"), (0, i.Qq)("institution", "Institute"), (0, i.Qq)("gpa", "% / CGPA"), (0, i.Qq)("remarks", "Remarks"), (0, i.Yu)("single", "Year", {
                            precision: "year"
                        })])
                    },
                    xlri_experience: {
                        id: "xlri_experience",
                        format: "xlri",
                        label: "Work experience",
                        icon: "experience",
                        entries: (0, i.rH)("xex", "Role", [(0, i.Qq)("position", "Designation"), (0, i.Qq)("organization", "Company"), (0, i.Yu)("range", "Period", {
                            precision: "month"
                        }), (0, i.Qq)("headline", "Highlights of this role", {
                            required: !0
                        }), (0, i.p_)("buckets", o)])
                    },
                    xlri_buckets: {
                        id: "xlri_buckets",
                        format: "xlri",
                        label: "Labelled rows",
                        icon: "custom",
                        entries: o
                    }
                }
        },
        24637: (e, t, n) => {
            n.d(t, {
                RN: () => s,
                az: () => o,
                dz: () => r,
                pT: () => a,
                v3: () => l
            });
            var i = n(5761);
            let r = () => Promise.all([n.e(15646), n.e(53557), n.e(61306), n.e(82931), n.e(52576), n.e(45494), n.e(53033), n.e(56272), n.e(74002), n.e(77146), n.e(30392), n.e(47649), n.e(26567), n.e(46920), n.e(64674)]).then(n.bind(n, 91175));

            function o() {
                r().catch(() => {})
            }
            let a = "rs-assistant-open",
                l = 1e3;

            function s(e) {
                if (e || (0, i.isCompact)()) return !1;
                try {
                    return "0" !== localStorage.getItem(a)
                } catch (e) {
                    return !0
                }
            }
        },
        26567: (e, t, n) => {
            n.d(t, {
                oS: () => x,
                B_: () => j,
                An: () => k,
                Bn: () => Z,
                Yt: () => F,
                og: () => J,
                i_: () => _,
                KB: () => O,
                tA: () => V,
                C1: () => z,
                CT: () => T,
                pk: () => M,
                zV: () => D,
                PE: () => R,
                Au: () => W,
                NU: () => q,
                Q2: () => H,
                br: () => X,
                cR: () => L,
                bf: () => S,
                C4: () => w,
                Fk: () => Q,
                sO: () => C,
                be: () => I,
                zd: () => N,
                es: () => $,
                tx: () => Y
            });
            var i = n(61277),
                r = n(41671),
                o = n(74361),
                a = n(47930),
                l = n(74576),
                s = n(41897),
                d = n(48264),
                u = n(12332),
                c = n(53398),
                f = n(64983);

            function h(e, t) {
                return e.sections.find(e => e.id === t)
            }
            var m = n(55033),
                p = n(21745),
                g = n(79232),
                v = n(13049),
                y = n(12757);

            function b(e) {
                let t = (0, f.Jn)(e);
                t !== e && e.splice(0, e.length, ...t)
            }

            function w(e) {
                switch (e.type) {
                    case "experience":
                    case "education":
                    case "projects":
                    case "certifications":
                    case "custom":
                    case "achievements":
                    case "skills":
                    default:
                        return e.entries;
                    case "summary":
                        return null
                }
            }

            function k(e, t, n) {
                let i = h(e, t),
                    r = i ? w(i) : null;
                if (!i || !r || !(0, u._F)(i.type, r.length)) return null;
                let o = void 0 === n ? r.length - 1 : r.findIndex(e => e.id === n);
                if (o < 0 && void 0 !== n) return null;
                let l = function(e, t) {
                    switch (e.type) {
                        case "experience":
                            return (0, a.jT)();
                        case "education":
                            return (0, a.TD)();
                        case "projects":
                            return (0, a.UO)();
                        case "certifications":
                            return (0, a.Tz)();
                        case "custom":
                            return (0, a.m$)();
                        case "achievements":
                            return (0, a._0)();
                        case "skills":
                            return (0, a.d_)();
                        case "summary":
                            return null;
                        default:
                            {
                                let n = (0, d.oT)(e.type);
                                return n ? (0, s.LF)(n.entries, t) : null
                            }
                    }
                }(i, r[o]);
                return l ? (r.splice(o + 1, 0, l), l.id) : null
            }

            function x(e, t, n, i) {
                var r;
                let o = (0, c.TW)(e).get(t),
                    a = (null == o ? void 0 : o.kind) === "node" ? null == (r = (0, c.zK)(t)) ? void 0 : r.def : void 0,
                    l = a ? (0, s.MM)(a, n) : null;
                if (!o || !l) return null;
                Array.isArray(o.node[n]) || (o.node[n] = []);
                let d = o.node[n],
                    u = i ? d.findIndex(e => e.id === i) : -1,
                    f = (0, s.LF)(l.of, u >= 0 ? d[u] : d[d.length - 1]);
                return d.splice(u >= 0 ? u + 1 : d.length, 0, f), f.id
            }

            function S(e, t) {
                var n;
                let i = (0, c.TW)(e).get(t);
                if (!i || "node" !== i.kind || "entries" === i.key && !(0, u.RW)(null == (n = i.parent) ? void 0 : n.type, i.list.length)) return;
                let r = i.list.indexOf(i.node);
                r >= 0 && i.list.splice(r, 1)
            }
            let E = e => (0, l.BX)(e) ? (0, l.ls)(e) : "sg",
                A = e => {
                    var t, n;
                    return null != (n = null == (t = (0, d.oT)(e.type)) ? void 0 : t.entries) ? n : null
                };

            function T(e, t, n) {
                let i = h(e, t);
                if (!i) return null;
                let r = w(i);
                if (!r) return null;
                let o = r.findIndex(e => e.id === n);
                if (o < 0) {
                    var a, l = e,
                        d = n;
                    let t = (0, c.TW)(l).get(d),
                        i = (null == t ? void 0 : t.kind) === "node" ? null == (a = (0, c.zK)(d)) ? void 0 : a.def : void 0;
                    if (!t || !i) return null;
                    let r = JSON.parse(JSON.stringify(t.node));
                    return (0, s.qA)(r, i), t.list.splice(t.list.indexOf(t.node) + 1, 0, r), r.id
                }
                if ((0, u.fF)(i.type)) return null;
                let f = JSON.parse(JSON.stringify(r[o])),
                    p = A(i);
                return p ? (0, s.qA)(f, p) : (f.id = (0, m.Ld)(E(i.type)), f.skills && f.skills.forEach(e => e.id = (0, m.Ld)("sk"))), r.splice(o + 1, 0, f), f.id
            }

            function M(e, t, n) {
                let i = e.sections.findIndex(e => e.id === t);
                if (i < 0 || !(0, u.t)(n, e.sections[i].type, !0)) return null;
                let r = JSON.parse(JSON.stringify(e.sections[i]));
                r.id = (0, m.Ld)("sec");
                let o = A(r),
                    a = w(r);
                if (o)
                    for (let e of null != a ? a : [])(0, s.qA)(e, o);
                else if (a)
                    for (let e of a) e.id = (0, m.Ld)(E(r.type));
                if ("skills" === r.type)
                    for (let e of r.entries)
                        for (let t of e.skills) t.id = (0, m.Ld)("sk");
                return e.sections.splice(i + 1, 0, r), r.id
            }

            function O(e, t, n) {
                let i = h(e, t);
                if (!i) return;
                let r = w(i);
                if (!r) return;
                let o = r.findIndex(e => e.id === n);
                o >= 0 ? (0, u.RW)(i.type, r.length) && r.splice(o, 1) : S(e, n)
            }

            function F(e, t) {
                var n, i;
                let r = (0, c.TW)(e).get(t),
                    o = (null == r ? void 0 : r.kind) === "node" ? null == (n = (0, c.zK)(t)) ? void 0 : n.def : void 0;
                if (!r || !o || "entries" === r.key && (0, u.fF)(null == (i = r.parent) ? void 0 : i.type)) return null;
                let a = (0, s.LF)(o, r.node);
                return r.list.splice(r.list.indexOf(r.node) + 1, 0, a), a.id
            }

            function I(e, t, n, i, r) {
                var o, a;
                return null != (a = null == (o = N(e, t, n, [i, r])) ? void 0 : o[0]) ? a : null
            }

            function N(e, t, n, i) {
                var r, o;
                let a = null == (r = (0, c.zK)(t)) ? void 0 : r.def;
                if (!a || (null == (o = (0, c.TW)(e).get(t)) ? void 0 : o.kind) !== "node") return null;
                for (let n = 1; n < i.length; n++)
                    if (!F(e, t)) return null;
                let l = (0, c.TW)(e).get(t),
                    d = l.list.indexOf(l.node),
                    u = l.list.slice(d, d + i.length);
                return i.forEach((e, t) => u[t][n] = (0, v.$)(e, (0, s.SA)(a, n))), u.slice(1).map(e => e.id)
            }

            function D(e, t, n, i) {
                var r, o;
                let a = (0, c.TW)(e).get(t),
                    l = (null == a ? void 0 : a.kind) === "node" ? null == (r = (0, c.zK)(t)) ? void 0 : r.def : void 0;
                if (!a || !l) return null;
                let d = a.node,
                    u = a.list.filter(e => (0, g.SP)(e)),
                    f = u.indexOf(d),
                    h = u[f - 1],
                    m = (0, y.lS)(i),
                    p = l.fields.some(e => e.name !== n && (0, g.PU)(d, e.name));
                return f < 0 || u.length < 2 || p || !m && !h ? null : (m || (h[n] = (0, v.$)(String(null != (o = h[n]) ? o : "") + i, (0, s.SA)(l, n))), S(e, t), (null != h ? h : u[f + 1]).id)
            }

            function _(e) {
                var t;
                let n = A(e);
                if (n && !(0, s.Ii)(n)) return !1;
                let i = "summary" === e.type || "skills" === e.type ? null : w(e),
                    r = null != (t = null == i ? void 0 : i.filter(g.SP)) ? t : [];
                return !(r.length < 2) && r.every(e => {
                    var t;
                    return (null == (t = e.startDate) ? void 0 : t.trim()) && (!n || (0, g.C8)(e, "dates"))
                })
            }

            function C(e, t) {
                let n = h(e, t);
                if (!n || "summary" === n.type || "skills" === n.type) return;
                let i = n.entries,
                    r = [];
                i.forEach((e, t) => {
                    e.startDate && r.push(t)
                });
                let o = r.map(e => i[e]).sort((e, t) => (0, p.H$)(t.startDate, e.startDate));
                r.forEach((e, t) => {
                    i[e] = o[t]
                })
            }

            function z(e, t) {
                var n;
                if (e.sections.some(e => e.id === t)) return e.sections;
                if (e.basics.details.some(e => e.id === t)) return e.basics.details;
                for (let n of e.sections) {
                    let e = w(n);
                    if (null == e ? void 0 : e.some(e => e.id === t)) return e;
                    if ("skills" === n.type) {
                        for (let e of n.entries)
                            if (e.skills.some(e => e.id === t)) return e.skills
                    }
                }
                let i = (null == (n = (0, c.zK)(t)) ? void 0 : n.kind) === "node" ? (0, c.TW)(e).get(t) : void 0;
                return i ? i.list : null
            }

            function j(e, t, n) {
                var i;
                if (!(0, u.bh)(t, e.details.length)) return null;
                let r = null == (i = (0, d.Lj)(t).header.details.labels) ? void 0 : i.find(t => !e.details.some(e => e.label === t)),
                    o = { ...(0, a.qW)(),
                        ...r && {
                            label: r
                        }
                    },
                    l = n ? e.details.findIndex(e => e.id === n) : -1;
                return l >= 0 ? e.details.splice(l + 1, 0, o) : e.details.push(o), o.id
            }

            function L(e, t) {
                let n = e.details.findIndex(e => e.id === t);
                n >= 0 && e.details.splice(n, 1)
            }
            let P = e => (0, d.if)(e.type) ? null : e;

            function R(e, t, n) {
                let i = e.sections.find(e => e.id === t),
                    r = i ? P(i) : null;
                return !!r && r.column !== n && (r.column = n, !0)
            }

            function U(e, t) {
                let n = e => e.filter(g.SP).map(e => e.id).join(",");
                return t ? i.El.map(t => n(e.filter(e => (0, r.uV)(e) === t))).join("|") : n(e)
            }

            function q(e, t, n, i) {
                let o = z(e, t);
                if (!o) return !1;
                let a = o.findIndex(e => e.id === t),
                    l = Math.max(0, Math.min(o.length - 1, n)),
                    s = void 0 !== i && o === e.sections,
                    d = s && a >= 0 && (0, r.uV)(o[a]) !== i;
                if (a < 0 || a === l && !d) return !1;
                if (d) return (0, g.SP)(o[a]);
                let u = [...o],
                    [c] = u.splice(a, 1);
                return u.splice(l, 0, c), o === e.sections && (u = (0, f.Jn)(u)), U(o, s) !== U(u, s)
            }

            function H(e, t, n, i) {
                let r = z(e, t);
                if (!r) return !1;
                let o = r.findIndex(e => e.id === t);
                if (o < 0) return !1;
                let a = void 0 !== i && r === e.sections && R(e, t, i),
                    l = Math.max(0, Math.min(r.length - 1, n));
                if (o === l) return a;
                let s = r.map(e => e.id).join(",");
                return (() => {
                    let [e] = r.splice(o, 1);
                    r.splice(l, 0, e)
                })(), r === e.sections && b(e.sections), a || r.map(e => e.id).join(",") !== s
            }

            function J(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    r = K(e, t, n, i);
                return r >= 0 && q(e, t, r, B(e, t, i))
            }

            function W(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    r = K(e, t, n, i);
                r >= 0 && H(e, t, r)
            }

            function Y(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    r = G(e, t, n, i, !1);
                return r >= 0 && H(e, t, r)
            }

            function B(e, t, n) {
                let i = n ? e.sections.find(e => e.id === t) : void 0;
                return i ? (0, r.uV)(i) : void 0
            }
            let K = (e, t, n, i) => G(e, t, n, i, !0);

            function G(e, t, n, i, o) {
                let a = z(e, t),
                    l = a ? a.findIndex(e => e.id === t) : -1;
                if (!a || l < 0) return -1;
                let s = B(e, t, i),
                    d = e => (!o || (0, g.SP)(e)) && (void 0 === s || (0, r.uV)(e) === s);
                for (let e = l + n; e >= 0 && e < a.length; e += n)
                    if (d(a[e])) return e;
                return -1
            }

            function $(e) {
                let t = {
                        "(": ")",
                        "[": "]",
                        "{": "}"
                    },
                    n = Array(e.length).fill(!1),
                    i = [];
                for (let o = 0; o < e.length; o++) {
                    var r;
                    let a = e[o];
                    a in t ? i.push({
                        at: o,
                        close: t[a]
                    }) : a === (null == (r = i[i.length - 1]) ? void 0 : r.close) && n.fill(!0, i.pop().at, o)
                }
                let o = [],
                    a = 0;
                for (let t = 0; t <= e.length; t++) t < e.length && ("," !== e[t] || n[t]) || (o.push(e.slice(a, t).trim()), a = t + 1);
                return o.filter(Boolean)
            }

            function X(e, t) {
                let n = new Map;
                for (let t of e) {
                    let e = n.get(t.name);
                    e ? e.push(t.id) : n.set(t.name, [t.id])
                }
                let i = new Set,
                    r = t.map(e => {
                        var t;
                        let r = null == (t = n.get(e)) ? void 0 : t.shift();
                        return r && i.add(r), r
                    }),
                    o = e.map(e => e.id).filter(e => !i.has(e));
                return t.map((e, t) => {
                    var n, i;
                    return {
                        id: null != (i = null != (n = r[t]) ? n : o.shift()) ? i : (0, m.Ld)("sk"),
                        name: e
                    }
                })
            }

            function Z(e, t, n, i, o, l) {
                if (!(0, u.t)((0, a.o9)(t), n, e.sections.some(e => e.type === n))) return null;
                let s = void 0 === o ? e.sections.length - 1 : e.sections.findIndex(e => e.id === o);
                if (s < 0 && void 0 !== o) return null;
                let c = (0, d.if)(n) ? (0, a.bh)(n, i) : (0, a.Yv)(n, i),
                    f = P(c);
                if (f && (0, a.b4)(t)) {
                    var h;
                    let n = void 0 === o ? void 0 : (0, r.uV)(e.sections[s]),
                        i = null != (h = null != l ? l : n) ? h : (0, a._R)(t, f.type);
                    i && (f.column = i)
                }
                return e.sections.splice(s + 1, 0, c), b(e.sections), c.id
            }

            function V(e, t) {
                let n = e.sections.findIndex(e => e.id === t);
                n >= 0 && e.sections.splice(n, 1)
            }

            function Q(e, t, n, i) {
                (0, o._n)(t, n) && (0, a.l_)(i, t).includes(n) && (e.arrangements[t] = n)
            }
        },
        31095: (e, t, n) => {
            n.d(t, {
                s: () => c,
                y: () => a
            });
            var i = n(95249),
                r = n(92329),
                o = n(16059);
            let a = 9.75,
                l = (0, i.E)(r.w),
                s = l.type,
                d = l.layout,
                u = l.header,
                c = {
                    id: "xlri",
                    version: 1,
                    label: "XLRI",
                    format: "xlri",
                    schema: { ...l,
                        layout: { ...d,
                            margins: {
                                vertical: {
                                    kind: "number",
                                    min: 8,
                                    max: 40,
                                    step: 1,
                                    fixed: !0
                                },
                                horizontal: {
                                    kind: "number",
                                    min: 8,
                                    max: 40,
                                    step: 1,
                                    fixed: !0
                                }
                            }
                        },
                        type: { ...s,
                            fontFamily: {
                                kind: "font",
                                values: ["carlito", "caladea", "tinos"]
                            },
                            size: { ...s.size,
                                base: {
                                    kind: "number",
                                    min: 1,
                                    max: 11 / a,
                                    step: .25 / a
                                }
                            }
                        },
                        header: { ...u,
                            logo: {
                                kind: "enum",
                                values: ["xlri"],
                                fixed: !0
                            }
                        },
                        section: { ...l.section,
                            case: {
                                kind: "enum",
                                values: ["as-written"],
                                fixed: !0
                            }
                        }
                    },
                    defaults: { ...r.h.defaults,
                        layout: {
                            mode: "single",
                            margins: {
                                vertical: 14,
                                horizontal: 27
                            },
                            sectionSpacing: 0,
                            entryGap: 0,
                            paperSize: "A4"
                        },
                        type: {
                            fontFamily: "carlito",
                            basePx: a * o.e_,
                            lineHeight: 13.3 / a,
                            size: {
                                base: 1,
                                name: 1,
                                sectionHeading: 1,
                                entryHeading: 1
                            },
                            textAlign: "left"
                        },
                        colors: {
                            text: "#000000",
                            accent: "#000000"
                        },
                        header: {
                            align: "center",
                            nameSizeEm: 13.5 / a,
                            nameUpper: !0,
                            nameWeight: 400,
                            logo: "xlri",
                            nameColor: "text",
                            titleColor: "text",
                            titleUpper: !0,
                            titleSizeEm: 9 / a,
                            rule: !1,
                            ruleColor: "text",
                            gapBelow: 4
                        },
                        section: {
                            style: "band",
                            ruleWeight: "thin",
                            case: "as-written",
                            icons: "none",
                            sizeEm: 10.5 / a,
                            color: "text",
                            letterSpacingEm: 0,
                            align: "center",
                            weight: 700
                        },
                        entry: {
                            orgColor: "text",
                            roleSizeEm: 10.5 / a,
                            separator: "none",
                            dateIcons: "none",
                            locationIcons: "none"
                        },
                        text: { ...r.h.defaults.text
                        },
                        dates: {
                            format: "MMM ’yy"
                        },
                        footer: {
                            firstPage: !1
                        }
                    },
                    sections: {
                        xlri_highlights: {
                            arrangements: ["strip"],
                            default: "strip"
                        },
                        xlri_education: {
                            arrangements: ["table"],
                            default: "table"
                        },
                        xlri_experience: {
                            arrangements: ["banner"],
                            default: "banner"
                        },
                        xlri_buckets: {
                            arrangements: ["cells"],
                            default: "cells"
                        }
                    },
                    header: {
                        arrangements: ["logo-banner"],
                        default: "logo-banner"
                    },
                    footer: r.h.footer
                }
        },
        34732: (e, t, n) => {
            n.d(t, {
                A3: () => d,
                Hc: () => a,
                tX: () => s
            });
            var i = n(47930),
                r = n(16059);
            let o = [.95, .9];

            function a(e, t, n) {
                var i;
                return Number(Math.min(t, Math.max(e.floor * n, null != (i = e.fitFloor) ? i : 0)).toFixed(3))
            }
            let l = {
                "type.size.base": {
                    unit: "points",
                    floor: 10,
                    cap: 11
                },
                "type.size.name": {
                    unit: "design",
                    floor: 1,
                    cap: 1.15
                },
                "type.size.sectionHeading": {
                    unit: "design",
                    floor: 1,
                    cap: 1.15
                },
                "type.size.entryHeading": {
                    unit: "design",
                    floor: 1,
                    cap: 1.15
                },
                "type.lineHeight": {
                    unit: "ratio",
                    floor: 1.15,
                    cap: 1.35
                },
                "layout.sectionSpacing": {
                    unit: "lines",
                    floor: .5,
                    cap: 1.25
                },
                "layout.entryGap": {
                    unit: "lines",
                    floor: .4,
                    cap: 1
                },
                "layout.margins.vertical": {
                    unit: "inches",
                    floor: .375,
                    cap: .75
                },
                "layout.margins.horizontal": {
                    unit: "inches",
                    floor: .375,
                    cap: .75
                }
            };

            function s(e, t) {
                let n = (0, i.F0)(e),
                    a = (0, r.pY)(n, "base") * n.type.lineHeight,
                    s = {};
                for (let [d, u] of Object.entries(l)) {
                    let l = (0, i.wQ)(e, d);
                    if (!l) continue;
                    let c = (0, r.Xi)(d),
                        f = e => c ? (0, r.Vd)(t, c, e) : e,
                        h = c ? (0, r.Qk)(n, c) : d.split(".").reduce((e, t) => null == e ? void 0 : e[t], n),
                        m = f(h),
                        p = e => "points" === u.unit ? f(e) : "design" === u.unit ? f(e * h) : "lines" === u.unit ? e * a : "inches" === u.unit ? e * r.C3 : e,
                        g = (e, t) => Number((t(e / l.step + (t === Math.ceil ? -1e-9 : 1e-9)) * l.step).toPrecision(12)),
                        v = e => Number(e.toFixed(3)),
                        y = Math.max(l.min, Math.min(v(m), g(p(u.floor), Math.ceil))),
                        b = Math.min(l.max, Math.max(v(m), g(p(u.cap), Math.floor)));
                    s[d] = {
                        floor: y,
                        cap: b,
                        ...c && {
                            fitFloor: v(Math.max(l.min, y * o[o.length - 1]))
                        }
                    }
                }
                return s
            }

            function d(e, t) {
                let n = s(e, t),
                    i = Object.keys(n).filter(e => (0, r.Xi)(e) && void 0 !== n[e].fitFloor);
                return o.map(e => ({
                    share: e,
                    sizes: i.map(i => {
                        let o = (0, r.Xi)(i),
                            l = a(n[i], t.type.size[o], e);
                        return {
                            path: "theme.".concat(i),
                            scale: l,
                            points: (0, r.D_)(t, o, l)
                        }
                    })
                }))
            }
        },
        35157: (e, t, n) => {
            n.d(t, {
                Co: () => o,
                En: () => f,
                F5: () => l,
                Gz: () => c,
                tu: () => i
            });
            let i = {
                    A4: {
                        pageWidth: 794,
                        pageHeight: 1123
                    }
                },
                r = e => e.filter(e => e.height > 0);

            function o(e) {
                return e.reduce((e, t, n) => e + (0 === n ? 0 : t.marginTop) + t.height, 0)
            }

            function a(e, t) {
                let n = r(e),
                    i = [
                        []
                    ],
                    a = 0,
                    l = 0,
                    s = -1,
                    d = (e, t) => o(n.slice(e, t + 1)),
                    u = (e, n, i) => {
                        for (let r = i; r <= i + 1; r++)
                            if (d(e, n) <= t(r) + .5) return r;
                        return null
                    },
                    c = e => {
                        for (; i.length <= e;) i.push([]);
                        a = e
                    };
                for (let e = 0; e < n.length; e++) {
                    var f;
                    let r = n[e],
                        o = t(a),
                        d = 0 === i[a].length,
                        h = r.height,
                        m = d ? 0 : r.marginTop;
                    if (e <= s) {
                        i[a].push(r.id), l += m + h;
                        continue
                    }
                    let p = m + h,
                        g = e;
                    for (;
                        (null == (f = n[g]) ? void 0 : f.keepWithNext) && g + 1 < n.length;) {
                        let e = n[g + 1];
                        p += e.marginTop + e.height, g++
                    }
                    if ((d ? 0 : l) + p <= o + .5) {
                        i[a].push(r.id), l += m + h;
                        continue
                    }
                    let v = d ? a : a + 1,
                        y = u(e, g, v);
                    c(null != y ? y : v), null === y && g > e && null === u(e + 1, g, a + 1) && (s = g), i[a].push(r.id), l = r.height
                }
                return i
            }

            function l(e) {
                var t;
                return {
                    columns: e.flatMap(e => e.columns.map(e => e.blockIds)),
                    span: null == (t = e[0]) ? void 0 : t.span
                }
            }

            function s(e, t, n) {
                let {
                    shape: i,
                    carried: o
                } = t, a = r(e).map(e => e.id), l = new Map;
                i.columns.forEach((e, t) => e.forEach(e => l.set(e, t)));
                let s = i.columns.map(() => []);
                0 === s.length && s.push([]);
                let d = i.columns.reduce((e, t, n) => t.length > 0 ? n : e, 0),
                    u = [],
                    c = [],
                    f = 0;
                a.forEach((e, t) => {
                    var n;
                    u[t] = f, o.has(e) || (f = null != (n = l.get(e)) ? n : f)
                });
                let h = d;
                for (let e = a.length - 1; e >= 0; e--) {
                    var m;
                    c[e] = h, o.has(a[e]) || (h = null != (m = l.get(a[e])) ? m : h)
                }
                return a.forEach((e, t) => {
                    var i;
                    let r = null != (i = l.get(e)) ? i : o.has(e) ? null == n ? void 0 : n.get(e) : void 0;
                    o.has(e) ? s[Math.min(c[t], Math.max(u[t], null != r ? r : u[t]))].push(e) : s[null != r ? r : c[t]].push(e)
                }), s
            }

            function d(e) {
                return "single" === e.mode ? [e.blocks] : [e.main, e.side]
            }

            function u(e, t, n) {
                return {
                    columns: e.columns.filter((e, i) => i % n === t)
                }
            }

            function c(e, t, n) {
                let i = d(e);
                if (!i.every((e, n) => {
                        let o = r(e),
                            a = u({
                                columns: [...t]
                            }, n, i.length).columns.flat();
                        return a.length === o.length && a.every((e, t) => e === o[t].id)
                    }) || t.length % i.length != 0) return null;
                let a = f({ ...e,
                        hold: {
                            shape: {
                                columns: t.map(e => [...e])
                            },
                            carried: new Set
                        }
                    }),
                    l = new Map(i.flat().map(e => [e.id, e]));
                return a.every((e, t) => e.columns.every(i => ((e, t) => {
                    let n = e.map(e => l.get(e));
                    return o(n) <= t || n.slice(0, -1).every(e => e.keepWithNext) && n.at(-1).height > t
                })(i.blockIds, e.room + n(t, a.length)))) ? a : null
            }

            function f(e) {
                switch (e.mode) {
                    case "single":
                        {
                            let t = t => {
                                var n, i;
                                return null != (i = null == (n = e.contentHeightFor) ? void 0 : n.call(e, t)) ? i : e.contentHeight
                            };
                            return (e.hold ? s(e.blocks, e.hold) : a(e.blocks, e => t(e))).map((e, n) => ({
                                columns: [{
                                    stream: "full",
                                    blockIds: e
                                }],
                                room: t(n)
                            }))
                        }
                    case "two-flow":
                        {
                            var t;
                            let {
                                header: n,
                                main: i,
                                side: r,
                                hold: l
                            } = e;
                            return function(e, t) {
                                let n = t => {
                                        var n, i;
                                        return null != (i = null == (n = e.contentHeightFor) ? void 0 : n.call(e, t)) ? i : e.contentHeight
                                    },
                                    i = e => 0 === e ? Math.max(40, n(0) - t.height) : n(e),
                                    r = d(e),
                                    o = e.hold && new Map(e.hold.shape.columns.flatMap((e, t) => e.map(e => [e, Math.floor(t / r.length)]))),
                                    [l, c] = r.map((t, n) => e.hold ? s(t, { ...e.hold,
                                        shape: u(e.hold.shape, n, r.length)
                                    }, o) : a(t, i));
                                return Array.from({
                                    length: Math.max(l.length, c.length, 1)
                                }, (e, n) => {
                                    var r, o;
                                    return { ...0 === n && {
                                            span: t
                                        },
                                        columns: [{
                                            stream: "main",
                                            blockIds: null != (r = l[n]) ? r : []
                                        }, {
                                            stream: "side",
                                            blockIds: null != (o = c[n]) ? o : []
                                        }],
                                        room: i(n)
                                    }
                                })
                            }(e, null != (t = null == l ? void 0 : l.shape.span) ? t : function(e, t) {
                                var n, i;
                                let r = null != (i = null == (n = t.find(e => e.height > 0)) ? void 0 : n.marginTop) ? i : 0;
                                return {
                                    blockIds: e.map(e => e.id),
                                    gap: r,
                                    height: o(e) + r
                                }
                            }([n], [...i, ...r]))
                        }
                    default:
                        throw Error("Unknown layout mode: ".concat(e.mode))
                }
            }
        },
        36625: (e, t, n) => {
            n.d(t, {
                L: () => a
            });
            var i = n(53398),
                r = n(41897),
                o = n(48264);

            function a(e, t) {
                let n = JSON.parse(JSON.stringify(e)),
                    a = [],
                    s = (0, i.TW)(n.data),
                    d = n.data,
                    u = n.theme;
                return t.forEach((e, t) => {
                    var c, f, h, m;
                    let p = e => a.push({
                        index: t,
                        reason: e
                    });
                    switch (e.op) {
                        case "set":
                        case "unset":
                            {
                                let [t, ...n] = e.path.split("."),
                                r = "data" === t ? d : "theme" === t ? u : null == (c = s.get(t)) ? void 0 : c.node;
                                if (!r) return p("target-gone");! function(e, t, n) {
                                    if (t.some(e => "__proto__" === e || "constructor" === e || "prototype" === e)) return;
                                    let r = e,
                                        o = null;
                                    for (let e = 0; e < t.length - 1; e++) {
                                        let a = t[e];
                                        if (!(0, i.sA)(r[a])) {
                                            if (void 0 === n) return;
                                            r[a] = {}
                                        }
                                        o = r, r = r[a]
                                    }
                                    let a = t[t.length - 1];
                                    if (void 0 !== n) {
                                        r[a] = n;
                                        return
                                    }
                                    delete r[a], o && "hiddenFields" === t[t.length - 2] && 0 === Object.keys(r).length && delete o.hiddenFields
                                }(r, n, "set" === e.op ? l(e.value) : void 0);
                                return
                            }
                        case "insert":
                            {
                                let t = (0, i.c3)(e.in);
                                if (!t) return;
                                let a = l(e.value),
                                    d = function(e, t, n, i) {
                                        let r, a = e.data;
                                        if ("sections" === n.kind) return {
                                            list: a.sections
                                        };
                                        if ("details" === n.kind) return {
                                            list: a.basics.details
                                        };
                                        let l = t.get(n.id);
                                        if (!l) return null;
                                        if ("entries" === n.kind) {
                                            if ("section" !== l.kind || "summary" === l.node.type) return null;
                                            let e = (0, o.oT)(l.node.type);
                                            if (e) {
                                                if ((null == i ? void 0 : i.kind) !== "node" || i.def !== e.entries) return null
                                            } else {
                                                let e = "skills" === l.node.type ? "group" : "entry";
                                                if ((null == i ? void 0 : i.kind) !== e || "entry" === i.kind && i.type !== l.node.type) return null
                                            }
                                            r = "entries"
                                        } else if ("skills" === n.kind) {
                                            if ("group" !== l.kind || (null == i ? void 0 : i.kind) !== "skill") return null;
                                            r = "skills"
                                        } else {
                                            if ("node" !== l.kind || (null == i ? void 0 : i.kind) !== "node" || i.def !== n.def) return null;
                                            r = n.key
                                        }
                                        return Array.isArray(l.node[r]) ? {
                                            list: l.node[r]
                                        } : {
                                            list: null,
                                            owner: l.node,
                                            key: r
                                        }
                                    }(n, s, t, (0, i.zK)(a.id));
                                if (!d) return p("list-gone");
                                let u = function(e) {
                                    let t = e => "string" == typeof e.id ? [e.id] : [],
                                        n = (e, t) => Array.isArray(e[t]) ? e[t].filter(i.sA) : [],
                                        a = e => n(e, "skills").flatMap(t),
                                        l = (e, i) => [...t(e), ...(0, r.NM)(i).flatMap(t => n(e, t.name).flatMap(e => l(e, t.of)))],
                                        s = (0, i.zK)(e.id);
                                    switch (null == s ? void 0 : s.kind) {
                                        case "section":
                                            {
                                                let i = (0, o.oT)(e.type);
                                                if (i) return [...t(e), ...n(e, "entries").flatMap(e => l(e, i.entries))];
                                                if ("summary" === e.type) return t(e);
                                                return [...t(e), ...n(e, "entries").flatMap(n => [...t(n), ..."skills" === e.type ? a(n) : []])]
                                            }
                                        case "group":
                                            return [...t(e), ...a(e)];
                                        case "node":
                                            return l(e, s.def);
                                        default:
                                            return t(e)
                                    }
                                }(a);
                                if (u.length !== new Set(u).size || u.some(e => s.has(e))) return p("duplicate-id");
                                let c = null != (f = d.list) ? f : d.owner[d.key] = [],
                                    m = null != (h = e.after) ? h : e.before,
                                    g = c.length;
                                if (void 0 !== m) {
                                    let t = c.findIndex(e => (0, i.sA)(e) && e.id === m);
                                    t < 0 ? p("anchor-gone") : g = void 0 !== e.before ? t : t + 1
                                }
                                c.splice(g, 0, a),
                                s = (0, i.TW)(n.data);
                                return
                            }
                        case "remove":
                            {
                                let t = s.get(e.id);
                                if (!t) return p("target-gone");
                                let r = t.list.indexOf(t.node);r >= 0 && t.list.splice(r, 1),
                                s = (0, i.TW)(n.data);
                                return
                            }
                        case "move":
                            {
                                let t, n = s.get(e.id);
                                if (!n) return p("target-gone");
                                let r = n.list,
                                    o = r.indexOf(n.node);
                                if (o < 0) return p("target-gone");
                                if (void 0 !== e.to) t = "start" === e.to ? 0 : r.length;
                                else {
                                    let n = null != (m = e.before) ? m : e.after;
                                    if (n === e.id) return;
                                    let o = r.findIndex(e => (0, i.sA)(e) && e.id === n);
                                    if (o < 0) return p("anchor-gone");
                                    t = void 0 !== e.before ? o : o + 1
                                }
                                r.splice(o, 1),
                                t > o && (t -= 1),
                                r.splice(t, 0, n.node);
                                return
                            }
                    }
                }), {
                    doc: n,
                    skipped: a
                }
            }
            let l = e => "object" == typeof e && null !== e ? JSON.parse(JSON.stringify(e)) : e
        },
        40823: (e, t, n) => {
            n.d(t, {
                AO: () => l,
                De: () => r,
                GQ: () => h,
                J1: () => p,
                WZ: () => o,
                _k: () => i,
                hR: () => f,
                jn: () => u,
                nC: () => a,
                q0: () => m,
                qD: () => s,
                qg: () => d,
                ve: () => c
            });
            let i = 8e3,
                r = 3600,
                o = 4e4,
                a = 600,
                l = 100,
                s = 5,
                d = 200,
                u = 2e3,
                c = 10,
                f = 5,
                h = 614400,
                m = 50,
                p = 80
        },
        41671: (e, t, n) => {
            n.d(t, {
                CT: () => o,
                HS: () => d,
                Tu: () => s,
                k1: () => u,
                n0: () => c,
                ov: () => l,
                uV: () => a
            });
            var i = n(61277),
                r = n(74576);

            function o(e) {
                return i.El.includes(e)
            }

            function a(e) {
                var t;
                return null != (t = (0, r.Mz)(e.type) ? e.column : void 0) ? t : "main"
            }

            function l(e) {
                return e.sections.filter(e => (0, r.Mz)(e.type))
            }
            let s = e => "main" === e ? "side" : "main",
                d = {
                    main: "left",
                    side: "right"
                },
                u = '"main" (the left column) or "side" (the right)';

            function c(e) {
                return "two-flow" === e.layout.mode
            }
        },
        41897: (e, t, n) => {
            n.d(t, {
                BY: () => p,
                CC: () => o,
                D1: () => k,
                Ii: () => f,
                KS: () => b,
                LF: () => function e(t, n) {
                    let i = k(t);
                    if (!n) return i;
                    for (let r of (n.hiddenFields && (i.hiddenFields = { ...n.hiddenFields
                        }), h(t))) {
                        let t = x(n, r).at(-1);
                        t && (i[r.name] = [e(r.of, t)])
                    }
                    return i
                },
                LU: () => x,
                MM: () => m,
                NM: () => h,
                OB: () => u,
                Pb: () => v,
                Qq: () => a,
                SA: () => c,
                Tp: () => S,
                Yu: () => s,
                dE: () => w,
                fX: () => g,
                mG: () => l,
                p_: () => d,
                qA: () => function e(t, n) {
                    for (let r of (t.id = (0, i.Ld)(n.prefix), h(n)))
                        for (let n of x(t, r)) e(n, r.of)
                },
                rH: () => r,
                y: () => y
            });
            var i = n(55033);
            let r = (e, t, n) => ({
                    prefix: e,
                    noun: t,
                    fields: n
                }),
                o = e => "".concat(/^[aeiou]/i.test(e) ? "an" : "a", " ").concat(e.toLowerCase()),
                a = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    return {
                        name: e,
                        kind: "text",
                        ghost: t,
                        ...n
                    }
                },
                l = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    return {
                        name: e,
                        kind: "inline",
                        ghost: t,
                        ...n
                    }
                },
                s = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    return {
                        name: "dates",
                        kind: "date",
                        shape: e,
                        ghost: t,
                        ...n
                    }
                },
                d = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    return {
                        name: e,
                        kind: "list",
                        of: t,
                        ...n
                    }
                };

            function u(e) {
                return e.fields.filter(e => "text" === e.kind || "inline" === e.kind)
            }

            function c(e, t) {
                return u(e).some(e => e.name === t && !0 === e.lines)
            }

            function f(e) {
                var t;
                return null != (t = e.fields.find(e => "date" === e.kind)) ? t : null
            }

            function h(e) {
                return e.fields.filter(e => "list" === e.kind)
            }

            function m(e, t) {
                var n;
                return null != (n = h(e).find(e => e.name === t)) ? n : null
            }

            function p(e) {
                return g(e.of)
            }

            function g(e) {
                return 0 === h(e).length && 1 === u(e).length
            }

            function v(e) {
                return e.fields.filter(e => "list" !== e.kind).map(e => e.name)
            }

            function y(e) {
                let t = [];
                for (let n of e.fields) "date" === n.kind ? t.push("startDate", "endDate", ..."range" === n.shape ? ["current"] : []) : t.push(n.name);
                return t
            }

            function b(e) {
                let t = f(e);
                return [...u(e).map(e => e.name), ...t ? ["startDate", ..."range" === t.shape ? ["endDate", "current"] : []] : []]
            }

            function w(e) {
                let t = [],
                    n = e => {
                        if (!t.includes(e))
                            for (let i of (t.push(e), h(e))) n(i.of)
                    };
                return n(e), t
            }

            function k(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = {
                        id: (0, i.Ld)(e.prefix)
                    };
                for (let t of e.fields) "date" === t.kind ? (n.startDate = "", n.endDate = "", "range" === t.shape && (n.current = !1)) : "list" === t.kind ? n[t.name] = [k(t.of)] : n[t.name] = "";
                return Object.assign(n, t), n
            }

            function x(e, t) {
                let n = e["string" == typeof t ? t : t.name];
                return Array.isArray(n) ? n : []
            }

            function S(e, t, n) {
                return {
                    id: (0, i.Ld)("sec"),
                    type: e,
                    title: t,
                    entries: n
                }
            }
        },
        42149: (e, t, n) => {
            n.d(t, {
                QL: () => o,
                Sm: () => c,
                aU: () => h,
                bk: () => f,
                ez: () => m,
                iU: () => s,
                pp: () => p,
                z1: () => a
            });
            var i = n(74576),
                r = n(55033);

            function o(e) {
                return "summary" === e || "skills" === e ? null : e
            }
            let a = {
                    experience: (0, i.FX)("experience"),
                    education: (0, i.FX)("education"),
                    projects: (0, i.FX)("projects"),
                    achievements: (0, i.FX)("achievements"),
                    certifications: (0, i.FX)("certifications"),
                    custom: (0, i.FX)("custom"),
                    basics: ["photo", "name", "role"],
                    footer: ["name", "email", "pageNumber"]
                },
                l = ["flow", "center", "right"],
                s = (0, r.aD)("dt"),
                d = "description",
                u = "photo";

            function c(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                return "basics" === e ? [...a.basics, ...t] : [...a[e]]
            }

            function f(e, t) {
                var n, i;
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                if (s.test(t)) return (null == (i = r.find(e => e.id === t)) || null == (n = i.label) ? void 0 : n.trim()) || "Detail";
                switch (t) {
                    case "organization":
                        return "Company";
                    case "position":
                        return "Position";
                    case "institution":
                        return "Institution";
                    case "degree":
                        return "Degree";
                    case "location":
                        return "Location";
                    case "dates":
                        return "Date";
                    case "gpa":
                        return "GPA";
                    case "description":
                        return "Description";
                    case "issuer":
                        return "Issuer";
                    case "subtitle":
                        return "Subtitle";
                    case "photo":
                        return "Photo";
                    case "email":
                        return "Email";
                    case "phone":
                        return "Phone";
                    case "links":
                        return "Links";
                    case "pageNumber":
                        return "Page number";
                    case "skills":
                        return "Skills";
                    case "name":
                        switch (e) {
                            case "projects":
                                return "Project";
                            case "certifications":
                                return "Certification";
                            case "basics":
                                return "Full name";
                            case "skills":
                                return "Group name";
                            default:
                                return "Name"
                        }
                    case "role":
                        return "Role";
                    case "title":
                        return "Title";
                    default:
                        return t
                }
            }

            function h(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                    i = c(e, n),
                    r = new Set(i),
                    o = new Set,
                    a = [],
                    f = null,
                    h = [],
                    m = null;
                for (let n of Array.isArray(null == t ? void 0 : t.rows) ? t.rows : []) {
                    if (!Array.isArray(n)) continue;
                    let t = [],
                        i = !1,
                        c = !1;
                    for (let a of n) {
                        if ("object" != typeof a || null === a) continue;
                        let n = "string" == typeof a.field ? a.field : "";
                        if (!r.has(n) || o.has(n)) continue;
                        o.add(n);
                        let h = l.includes(a.anchor) ? a.anchor : "flow",
                            p = {
                                field: n,
                                anchor: h
                            };
                        if ("boolean" == typeof a.reserve && "flow" !== h && (p.reserve = a.reserve), !0 === a.sep && "flow" === h && t.length > 0 && (p.sep = !0), "role" === a.as && "basics" === e && s.test(n) && (p.as = "role"), n === d) {
                            f = {
                                field: n,
                                anchor: "flow"
                            }, c = !0;
                            continue
                        }
                        if (n === u) {
                            m = {
                                field: n,
                                anchor: "right" === h || "center" === h ? h : "flow"
                            };
                            continue
                        }
                        "center" === h && (i ? (h = "flow", p.anchor = "flow", delete p.reserve) : i = !0), t.push(p)
                    }
                    if (c) {
                        let e = t.findIndex(e => "right" === e.anchor);
                        e >= 0 && (h = t.splice(e, 1))
                    }
                    t.length > 0 && a.push(t)
                }
                let p = i.filter(e => !o.has(e) && e !== d && e !== u);
                return p.length > 0 && (0 === a.length && a.push([]), a[a.length - 1].push(...p.map(e => ({
                    field: e,
                    anchor: "flow"
                })))), r.has(u) && a.unshift([null != m ? m : {
                    field: u,
                    anchor: "center"
                }]), r.has(d) && a.push([null != f ? f : {
                    field: d,
                    anchor: "flow"
                }, ...h]), {
                    rows: a
                }
            }

            function m(e) {
                var t;
                return null != (t = e.reserve) ? t : "right" === e.anchor
            }

            function p(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set;
                for (let n of e.rows) {
                    if (n[0] && (n[0].field === u || n[0].field === d)) continue;
                    let e = n.find(e => !t.has(e.field));
                    return e ? e.field : null
                }
                return null
            }
        },
        43422: (e, t, n) => {
            n.d(t, {
                h: () => h,
                x: () => s
            });
            var i = n(12115),
                r = n(94018);
            let o = "rs-tour-seen",
                a = "rs-tour-offers",
                l = "resumeTourSeen";

            function s() {
                try {
                    var e;
                    let t = Number(null != (e = window.localStorage.getItem(a)) ? e : 0) + 1;
                    return window.localStorage.setItem(a, String(t)), t <= 2
                } catch (e) {
                    return !0
                }
            }
            let d = null,
                u = () => null != d ? d : d = (() => {
                    try {
                        return "1" === window.localStorage.getItem(o)
                    } catch (e) {
                        return !1
                    }
                })(),
                c = new Set,
                f = e => (c.add(e), () => void c.delete(e));

            function h() {
                var e;
                let {
                    isLoaded: t,
                    user: n
                } = (0, r.Jd)(), a = (0, i.useSyncExternalStore)(f, u, () => !1), s = (null == n || null == (e = n.unsafeMetadata) ? void 0 : e[l]) === !0, h = (0, i.useCallback)(() => {
                    try {
                        window.localStorage.setItem(o, "1")
                    } catch (e) {}
                    d = !0, c.forEach(e => e()), n && !s && n.update({
                        unsafeMetadata: { ...n.unsafeMetadata,
                            [l]: !0
                        }
                    }).catch(() => {})
                }, [n, s]);
                return {
                    known: a || t,
                    seen: a || s,
                    markSeen: h
                }
            }
        },
        47930: (e, t, n) => {
            n.d(t, {
                BY: () => C,
                F0: () => f,
                Jx: () => w,
                Kq: () => c,
                MI: () => k,
                Nc: () => o.Nc,
                Oh: () => H,
                QI: () => x,
                S1: () => M,
                Sb: () => j,
                Sc: () => V,
                T4: () => U,
                TD: () => m,
                TV: () => T,
                Tz: () => v,
                UO: () => p,
                XF: () => P,
                Yv: () => S,
                _0: () => g,
                _R: () => R,
                _T: () => Y,
                b4: () => q,
                bL: () => N,
                be: () => K,
                bh: () => E,
                dT: () => Z,
                d_: () => b,
                hm: () => X,
                jT: () => h,
                l_: () => J,
                m$: () => y,
                mA: () => $,
                o9: () => B,
                qW: () => A,
                rJ: () => F,
                sq: () => o.sq,
                wC: () => W,
                wQ: () => z,
                x7: () => G,
                zB: () => D,
                zQ: () => L
            });
            var i = n(55033),
                r = n(74576),
                o = n(19687),
                a = n(92329),
                l = n(61277),
                s = n(41897),
                d = n(48264),
                u = n(95249);

            function c(e) {
                return (0, o.$F)(e).schema
            }

            function f(e) {
                return (0, o.$F)(e).defaults
            }

            function h() {
                return {
                    id: (0, i.Ld)("exp"),
                    position: "",
                    organization: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    current: !1,
                    url: "",
                    description: ""
                }
            }

            function m() {
                return {
                    id: (0, i.Ld)("edu"),
                    institution: "",
                    degree: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    current: !1,
                    gpa: "",
                    url: "",
                    description: ""
                }
            }

            function p() {
                return {
                    id: (0, i.Ld)("prj"),
                    name: "",
                    url: "",
                    startDate: "",
                    endDate: "",
                    current: !1,
                    description: ""
                }
            }

            function g() {
                return {
                    id: (0, i.Ld)("ach"),
                    title: "",
                    startDate: "",
                    endDate: "",
                    url: "",
                    description: ""
                }
            }

            function v() {
                return {
                    id: (0, i.Ld)("cert"),
                    name: "",
                    issuer: "",
                    startDate: "",
                    endDate: "",
                    url: "",
                    description: ""
                }
            }

            function y() {
                return {
                    id: (0, i.Ld)("cst"),
                    title: "",
                    subtitle: "",
                    location: "",
                    url: "",
                    startDate: "",
                    endDate: "",
                    current: !1,
                    description: ""
                }
            }

            function b() {
                return {
                    id: (0, i.Ld)("sg"),
                    name: "",
                    skills: []
                }
            }
            let w = ["Skill 1", "Skill 2", "Skill 3"],
                k = "Skill",
                x = {
                    summary: "Write a short professional summary",
                    experience: "Describe an accomplishment",
                    education: "Coursework, honours, activities",
                    projects: "Describe the project",
                    achievements: "Describe this achievement",
                    certifications: "What it covers, how it was earned",
                    custom: "Describe this entry"
                };

            function S(e, t) {
                let n = {
                    id: (0, i.Ld)("sec"),
                    title: null != t ? t : r.AK[e].label
                };
                switch (e) {
                    case "summary":
                        return { ...n,
                            type: e,
                            description: ""
                        };
                    case "experience":
                        return { ...n,
                            type: e,
                            entries: [h()]
                        };
                    case "education":
                        return { ...n,
                            type: e,
                            entries: [m()]
                        };
                    case "skills":
                        return { ...n,
                            type: e,
                            entries: [b()]
                        };
                    case "projects":
                        return { ...n,
                            type: e,
                            entries: [p()]
                        };
                    case "achievements":
                        return { ...n,
                            type: e,
                            entries: [g()]
                        };
                    case "certifications":
                        return { ...n,
                            type: e,
                            entries: [v()]
                        };
                    case "custom":
                        return { ...n,
                            type: e,
                            entries: [y()]
                        };
                    default:
                        throw Error("Unknown section type: ".concat(e))
                }
            }

            function E(e, t) {
                let n = (0, d.oT)(e);
                if (!n) throw Error("Unknown section type: ".concat(e));
                return (0, s.Tp)(e, null != t ? t : n.label, [(0, s.D1)(n.entries)])
            }

            function A(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                return e ? {
                    id: (0, i.Ld)("dt"),
                    label: e,
                    value: t
                } : {
                    id: (0, i.Ld)("dt"),
                    value: t
                }
            }

            function T() {
                return {
                    name: "",
                    role: "",
                    details: [A("Email"), A("Phone")]
                }
            }

            function M() {
                return {
                    basics: T(),
                    sections: [],
                    footer: D()
                }
            }
            let O = {
                experience: 3,
                education: 2,
                skills: 3,
                projects: 2,
                achievements: 2
            };

            function F() {
                return { ...M(),
                    sections: r.yk.filter(e => "custom" !== e).map(I)
                }
            }

            function I(e) {
                var t;
                let n = S(e);
                if ("summary" === n.type) return n;
                let i = Array.from({
                    length: null != (t = O[e]) ? t : 1
                }, () => S(e).entries[0]);
                return { ...n,
                    entries: i
                }
            }

            function N(e) {
                return (0, o.$F)(e).version
            }

            function D() {
                return {
                    hidden: !0
                }
            }
            let _ = e => {
                    let {
                        min: t,
                        max: n,
                        step: i
                    } = e;
                    return {
                        min: t,
                        max: n,
                        step: i
                    }
                },
                C = {
                    size: _(a.w.type.size.base),
                    lineHeight: _(a.w.type.lineHeight),
                    sectionSpacing: _(a.w.layout.sectionSpacing),
                    entryGap: _(a.w.layout.entryGap)
                };

            function z(e, t) {
                let n = c(e);
                for (let e of t.split(".")) n = n && !(0, u.b)(n) ? n[e] : void 0;
                return n && (0, u.b)(n) && "number" === n.kind && !n.fixed ? _(n) : null
            }

            function j(e, t) {
                let n = c(e);
                for (let e of t.split(".")) n = n && !(0, u.b)(n) && Object.hasOwn(n, e) ? n[e] : void 0;
                return n && (0, u.b)(n) && !n.fixed ? n : null
            }

            function L() {
                return P(o.Nc)
            }

            function P(e) {
                return { ...JSON.parse(JSON.stringify((0, o.$F)(e).defaults)),
                    arrangements: H(e)
                }
            }

            function R(e, t) {
                var n, i;
                return null != (i = null == (n = (0, o.$F)(e).columns) ? void 0 : n[t]) ? i : null
            }

            function U(e, t) {
                var n, i;
                return null != (i = null == (n = (0, o.$F)(e).pinned) ? void 0 : n.includes(t)) && i
            }

            function q(e) {
                return void 0 !== (0, o.$F)(e).columns
            }

            function H(e) {
                let t = (0, o.$F)(e),
                    n = {
                        header: t.header.default,
                        footer: t.footer.default
                    };
                for (let [e, i] of Object.entries(t.sections)) i && "default" in i && (n[e] = i.default);
                return n
            }

            function J(e, t) {
                var n;
                let i = (0, o.$F)(e);
                if ("header" === t) return i.header.arrangements;
                if ("footer" === t) return i.footer.arrangements;
                let r = i.sections[t];
                return null != (n = null == r ? void 0 : r.arrangements) ? n : []
            }

            function W(e, t) {
                return !(0, d.if)(t) && J(e, t).length > 1
            }

            function Y(e) {
                var t;
                return null != (t = $(e)) ? t : o.Nc
            }

            function B(e) {
                return (0, o.$F)(e).format
            }

            function K(e) {
                return B(Y(e))
            }
            let G = e => (0, o.$F)(e).label;

            function $(e) {
                var t;
                let n = null == (t = e.template) ? void 0 : t.id;
                return (0, o.sq)(n) ? n : null
            }

            function X(e, t, n) {
                if ($(e) === n) return t;
                let i = P(n);
                if (null === $(e) && n === Y(e))
                    for (let e of (i.dates.format = t.dates.format, l.lI)) {
                        var r, o, a;
                        r = i.arrangements, o = t.arrangements, r[a = e] = o[a]
                    }
                return i
            }

            function Z(e) {
                let t = Math.round(100 * e);
                return "".concat(t, "/").concat(100 - t)
            }

            function V(e, t) {
                return (null == e ? void 0 : e.id) === (null == t ? void 0 : t.id) && (null == e ? void 0 : e.revision) === (null == t ? void 0 : t.revision)
            }
        },
        48264: (e, t, n) => {
            n.d(t, {
                rj: () => I,
                oT: () => M,
                Lj: () => y,
                FB: () => N,
                FE: () => b,
                hE: () => T,
                jT: () => S,
                if: () => x,
                Bv: () => O,
                Ag: () => E,
                F4: () => F,
                eR: () => A,
                gl: () => D
            });
            var i = n(74576),
                r = n(41897),
                o = n(23913),
                a = n(31095);
            let l = {
                    rule: "#808080",
                    head: "#BFBFBF",
                    band: "#BFBFBF",
                    label: "#DDDDDD",
                    lead: "#F2F2F2",
                    strip: "#595959",
                    stripInk: "#F9F9F9"
                },
                s = {
                    fields: ["label"],
                    width: 82.6,
                    align: "center",
                    fill: "label",
                    startsBold: !0
                },
                d = {
                    list: "points",
                    listField: "text",
                    width: 442,
                    align: "distribute",
                    grow: !0
                },
                u = {
                    list: "points",
                    dates: "year",
                    width: 30,
                    align: "center",
                    sizeEm: 9 / a.y
                },
                c = {
                    xlri_highlights: [{
                        id: "strip",
                        label: "Strip",
                        layout: {
                            shape: "strip",
                            field: "text",
                            join: " | ",
                            fills: {
                                strip: "#000000",
                                stripInk: "#F9F9F9",
                                rule: l.rule
                            }
                        }
                    }],
                    xlri_education: [{
                        id: "table",
                        label: "Table",
                        layout: {
                            shape: "cells",
                            head: !0,
                            padY: .3,
                            columns: [{
                                name: "Degree",
                                fields: ["degree"],
                                width: 82.5,
                                align: "center"
                            }, {
                                name: "Board",
                                fields: ["board"],
                                width: 88,
                                align: "center"
                            }, {
                                name: "Institute",
                                fields: ["institution"],
                                width: 179.7,
                                align: "center",
                                grow: !0
                            }, {
                                name: "% / CGPA",
                                fields: ["gpa"],
                                width: 60,
                                align: "center"
                            }, {
                                name: "Remarks",
                                fields: ["remarks"],
                                width: 110,
                                align: "center"
                            }, {
                                name: "Year",
                                dates: "year",
                                width: 30,
                                align: "center"
                            }],
                            fills: l
                        }
                    }],
                    xlri_experience: [{
                        id: "banner",
                        label: "Banner",
                        layout: {
                            shape: "cells",
                            band: !0,
                            lead: [
                                [{
                                    field: "position",
                                    anchor: "flow"
                                }, {
                                    field: "organization",
                                    anchor: "center"
                                }, {
                                    field: "dates",
                                    anchor: "right"
                                }]
                            ],
                            leadDates: "compact",
                            strip: "headline",
                            each: "buckets",
                            columns: [s, d, u],
                            fills: l,
                            padY: .75
                        }
                    }],
                    xlri_buckets: [{
                        id: "cells",
                        label: "Cells",
                        layout: {
                            shape: "cells",
                            band: !0,
                            columns: [s, d, u],
                            fills: l
                        }
                    }]
                };
            var f = n(55033);
            let h = {
                    role: {
                        label: "Programme",
                        ghost: "Programme",
                        suggestions: ["Business Management", "Human Resource Management"],
                        required: !0
                    },
                    details: {
                        max: 1,
                        labels: ["Campus and batch"],
                        plain: !0
                    }
                },
                m = [{
                    type: "xlri_highlights",
                    title: "Highlights"
                }, {
                    type: "xlri_education",
                    title: "Academics"
                }, {
                    type: "xlri_experience",
                    title: "WORK EXPERIENCE"
                }, {
                    type: "xlri_buckets",
                    title: "ACADEMIC ACHIEVEMENTS"
                }, {
                    type: "xlri_buckets",
                    title: "POSITIONS OF RESPONSIBILITY"
                }, {
                    type: "xlri_buckets",
                    title: "INTERNSHIPS"
                }, {
                    type: "xlri_buckets",
                    title: "ACADEMIC PROJECTS"
                }, {
                    type: "xlri_buckets",
                    title: "EXTRA-CURRICULAR ACHIEVEMENTS"
                }],
                p = new Set(["ACADEMIC ACHIEVEMENTS", "EXTRA-CURRICULAR ACHIEVEMENTS"]),
                g = {
                    standard: {
                        id: "standard",
                        label: "Standard resume",
                        since: 1,
                        header: {
                            role: {
                                label: "Role",
                                ghost: "Your Role"
                            },
                            details: {},
                            photo: !0
                        }
                    },
                    xlri: {
                        id: "xlri",
                        label: "XLRI placement CV",
                        since: 6,
                        sections: o.pi,
                        arrangements: c,
                        blank: function() {
                            var e;
                            let t = o.pi,
                                n = (e, n) => {
                                    let i = (0, r.D1)(t.xlri_buckets.entries, {
                                        points: Array.from({
                                            length: e
                                        }, () => (0, r.D1)(o.zh, "points" !== n ? {
                                            hiddenFields: {
                                                dates: !0
                                            }
                                        } : {}))
                                    });
                                    return "row" !== n && (i.hiddenFields = {
                                        dates: !0
                                    }), i
                                };
                            return {
                                basics: {
                                    name: "",
                                    role: "",
                                    details: [{
                                        id: (0, f.Ld)("dt"),
                                        label: null == (e = h.details.labels) ? void 0 : e[0],
                                        value: ""
                                    }]
                                },
                                sections: m.map(e => (0, r.Tp)(e.type, e.title, ((e, i) => {
                                    switch (e) {
                                        case "xlri_highlights":
                                            return [(0, r.D1)(t.xlri_highlights.entries)];
                                        case "xlri_education":
                                            return Array.from({
                                                length: 3
                                            }, () => (0, r.D1)(t.xlri_education.entries));
                                        case "xlri_experience":
                                            return [(0, r.D1)(t.xlri_experience.entries, {
                                                buckets: [n(3, "none"), n(2, "none")]
                                            })];
                                        default:
                                            return [n(2, p.has(i) ? "points" : "row")]
                                    }
                                })(e.type, e.title))),
                                footer: {
                                    hidden: !0
                                }
                            }
                        },
                        header: h,
                        presets: m,
                        checks: {
                            by: "CRISP",
                            record: "Master CV"
                        },
                        domains: ["xlri.ac.in"]
                    }
                },
                v = Object.values(g).filter(e => "standard" !== e.id);

            function y(e) {
                return g[e]
            }

            function b(e, t) {
                var n, i;
                let r = null == e ? void 0 : e.trim().toLowerCase().split("@")[1];
                return r && null != (i = null == (n = v.find(e => t.includes(e.id) && e.domains.some(e => r === e || r.endsWith(".".concat(e))))) ? void 0 : n.id) ? i : null
            }
            let w = new Map(v.flatMap(e => Object.values(e.sections).map(e => [e.id, e]))),
                k = new Map([...w.values()].flatMap(e => (0, r.dE)(e.entries)).map(e => [e.prefix, e]));

            function x(e) {
                return "string" == typeof e && w.has(e)
            }

            function S(e) {
                return x(e.type)
            }

            function E(e) {
                var t;
                return (null == (t = M(e.type)) ? void 0 : t.pin) !== void 0
            }

            function A(e) {
                var t, n;
                return null != (n = null == (t = M(e.type)) ? void 0 : t.label) ? n : i.AK[e.type].label
            }

            function T(e) {
                var t, n;
                return null != (n = null == (t = M(e)) ? void 0 : t.icon) ? n : e
            }

            function M(e) {
                var t;
                return "string" == typeof e && null != (t = w.get(e)) ? t : null
            }

            function O(e) {
                return (0, i.Mz)(e) || x(e)
            }

            function F(e) {
                var t;
                return null != (t = k.get(e)) ? t : null
            }

            function I(e, t) {
                var n, i;
                return x(t) && null != (i = null == (n = function(e, t) {
                    var n, i;
                    let r = function(e) {
                        var t;
                        let n = M(e);
                        return n && null != (t = g[n.format].arrangements[n.id]) ? t : []
                    }(e);
                    return null != (i = null != (n = r.find(e => e.id === t)) ? n : r[0]) ? i : null
                }(t, e[t])) ? void 0 : n.layout) ? i : null
            }

            function N(e) {
                for (let n of e.sections) {
                    var t;
                    let e = null == (t = M(n.type)) ? void 0 : t.format;
                    if (e) return e
                }
                return "standard"
            }

            function D(e) {
                let t = g[e];
                return "standard" === t.id ? i.yk : Object.keys(t.sections)
            }
        },
        53198: (e, t, n) => {
            n.d(t, {
                S: () => s,
                X: () => l,
                Y0: () => d
            });
            var i = n(26567),
                r = n(41897),
                o = n(53398),
                a = n(48264);
            let l = "basics";

            function s(e, t) {
                let n = t.includes(":") ? t.slice(0, t.indexOf(":")) : t;
                if ("header" === n) return [l];
                for (let o of e) {
                    if (n === o.id) {
                        let e = t.startsWith("".concat(o.id, ":g:")) ? t.slice(o.id.length + 3) : "";
                        return e && "skills" === o.type && o.entries.some(t => t.id === e) ? [o.id, e] : [o.id]
                    }
                    let e = (0, i.C4)(o);
                    if (null == e ? void 0 : e.some(e => e.id === n)) return [o.id, n];
                    if ("skills" === o.type) {
                        let e = o.entries.find(e => e.skills.some(e => e.id === n));
                        if (e) return [o.id, e.id]
                    }
                    if ((0, a.jT)(o)) {
                        let e = (0, a.oT)(o.type),
                            t = e ? function e(t, n, i) {
                                for (let o of t) {
                                    if (o.id === i) return [o.id];
                                    for (let t of (0, r.NM)(n)) {
                                        let n = e((0, r.LU)(o, t), t.of, i);
                                        if (n) return (0, r.BY)(t) ? [o.id] : [o.id, ...n]
                                    }
                                }
                                return null
                            }(o.entries, e.entries, n) : null;
                        if (t) return [o.id, ...t]
                    }
                }
                return null
            }

            function d(e, t) {
                var n;
                let i = null == t ? void 0 : t.split(":")[0];
                return (null == (n = (0, o.zK)(i)) ? void 0 : n.kind) === "node" && !(0, o.TW)(e).has(i)
            }
        },
        53398: (e, t, n) => {
            n.d(t, {
                cI: () => I,
                Lx: () => v.L,
                L3: () => q,
                Zt: () => y,
                ay: () => _,
                TW: () => j,
                tE: () => A,
                Xg: () => x,
                s: () => C,
                sA: () => z,
                zK: () => D,
                eo: () => W,
                c3: () => L,
                Tz: () => T,
                XH: () => P,
                PR: () => R,
                z2: () => J,
                Ot: () => H,
                Rg: () => f
            });
            var i = n(74576),
                r = n(42149),
                o = n(55033),
                a = n(95249),
                l = n(41897),
                s = n(48264),
                d = n(41671),
                u = n(47930),
                c = n(12332);

            function f(e, t, n) {
                if (!Array.isArray(e)) return h(0, "malformed", "ops must be a list");
                if (e.length > I) return h(I, "too-many", "a batch carries at most ".concat(I, " ops"));
                let r = {
                    schema: (0, u.Kq)(n),
                    templateId: n,
                    format: (0, u.o9)(n),
                    view: new m(j(t.data))
                };
                for (let t = 0; t < e.length; t++) {
                    let n = e[t];
                    if (!z(n) || "string" != typeof n.op) return h(t, "malformed", "an op is an object with an op");
                    let o = function(e, t, n) {
                        var r, o, a, f, h, m, g, v, y, b, w;
                        let k = (e, n) => ({
                                index: t,
                                code: e,
                                message: n
                            }),
                            x = n.view;
                        switch (e.op) {
                            case "set":
                            case "unset":
                                {
                                    let t;
                                    if ("string" != typeof e.path || !e.path) return k("malformed", "".concat(e.op, " needs a path"));
                                    if ("unset" === e.op && "value" in e) return k("malformed", "unset carries no value");
                                    if ("set" === e.op && !("value" in e)) return k("malformed", "set needs a value");
                                    let [i, ...a] = e.path.split(".");
                                    if ("data" === i) {
                                        if (L(e.path)) return k("not-a-leaf", "a list changes by insert, remove and move");
                                        t = q(a)
                                    } else if ("theme" === i)
                                        if ("arrangements" === a[0]) {
                                            let e = a[1];
                                            if (2 !== a.length || !e) return k("not-a-leaf", "theme.arrangements is addressed by kind");
                                            if (0 === (0, u.l_)(n.templateId, e).length) return k("not-open", "the template does not draw ".concat(e));
                                            t = "string"
                                        } else {
                                            let i = H(n.schema, a);
                                            if ("fixed" === i) return k("not-open", "".concat(e.path, " is fixed on this template"));
                                            if (!i) return k("unknown-key", "".concat(e.path, " is not a theme setting"));
                                            t = J(i)
                                        }
                                    else {
                                        if ("meta" === i) return k("not-an-address", "meta is not an address");
                                        let n = D(i);
                                        if (!n) return k("not-an-address", "".concat(i, " is not an id or a root"));
                                        if (x.gone(i)) return k("malformed", "".concat(i, " was removed earlier in the batch"));
                                        if (0 === a.length) return k("not-a-leaf", "set" === e.op ? "a node is not replaced whole; set its fields" : "to delete a node, remove it by its id; unset takes one of its fields");
                                        if (R(n, a[0]) && 1 === a.length) return k("not-a-leaf", "a list changes by insert, remove and move");
                                        if (t = P(n, a, null == (o = x.get(i)) ? void 0 : o.node), "set" === e.op && "hidden" === a[0] && p(x, i)) return k("not-open", "".concat(i, " is its section's one entry: hide the section instead"))
                                    }
                                    if (!t) return k("unknown-key", "".concat(e.path, " is not a field this node has"));
                                    if ("set" === e.op && "data" === i && "basics" === a[0] && "photo" === a[1] && !(0, c.bD)(n.format)) return k("not-open", "this resume's header has no photo");
                                    if ("set" === e.op && W(e.value) !== t) return k("wrong-type", "".concat(e.path, " takes a ").concat(t));
                                    if ((null == (r = D(i)) ? void 0 : r.kind) === "section" && "column" === a[0]) {
                                        if (!(0, u.b4)(n.templateId)) return k("not-open", "this template draws one column");
                                        if ("unset" === e.op) return k("not-open", "every section stands in a column: set ".concat(e.path, " to the other one instead"));
                                        if (!(0, d.CT)(e.value)) return k("wrong-type", "".concat(e.path, " takes ").concat(d.k1))
                                    }
                                    if ("data.title" === e.path && ("unset" === e.op || !String(e.value).trim())) return k("malformed", "a resume always has a name, so data.title is never emptied; to rename it, set data.title to the new name");
                                    return null
                                }
                            case "insert":
                                {
                                    if ("string" != typeof e.in || !z(e.value)) return k("malformed", "insert needs a list and a node");
                                    if (!D(e.value.id)) return k("no-id", "an inserted node carries its id");
                                    if (void 0 !== e.after && void 0 !== e.before) return k("two-anchors", "insert takes after or before, not both");
                                    let t = void 0 !== e.after ? e.after : e.before;
                                    if (void 0 !== t && !D(t)) return k("malformed", "an anchor is an id");
                                    if (void 0 !== t && x.gone(t)) return k("malformed", "the anchor ".concat(String(t), " was removed earlier in the batch"));
                                    if (t === e.value.id) return k("malformed", "a node is not its own anchor");
                                    let r = L(e.in);
                                    if (!r) return k("not-a-list", "".concat(e.in, " is not a list"));
                                    if (r.id && x.gone(r.id)) return k("not-a-list", "".concat(r.id, " was removed earlier in the batch"));
                                    let o = r.id ? null == (a = x.get(r.id)) ? void 0 : a.node : void 0,
                                        u = D(e.value.id);
                                    if ((null == o ? void 0 : o.type) === "summary") return k("not-a-list", "".concat(e.in, " is a summary's, which has no entries"));
                                    let p = "list" === r.kind ? r.def : "entries" === r.kind && o && null != (h = null == (f = (0, s.oT)(o.type)) ? void 0 : f.entries) ? h : null;
                                    if (!("sections" === r.kind ? ["section"] : "details" === r.kind ? ["detail"] : "skills" === r.kind ? ["skill"] : p ? ["node"] : o ? ["skills" === o.type ? "group" : "entry"] : ["entry", "group", "node"]).includes(u.kind)) return k("not-a-list", "".concat(e.in, " does not take a ").concat(u.kind));
                                    if ("entry" === u.kind && o && u.type !== o.type) return k("not-a-list", "".concat(e.in, " takes ").concat(String(o.type), " entries"));
                                    if ("node" === u.kind && p && u.def !== p) return k("not-a-list", "".concat(e.in, " takes ").concat(p.prefix, "_ nodes"));
                                    if ("details" === r.kind && !(0, c.bh)(n.format, x.count("data.basics.details"))) return k("not-open", "this resume's header holds no more details");
                                    if ("entries" === r.kind && o && !(0, c._F)(o.type, x.count(e.in))) return k("not-open", "".concat(e.in, " holds one entry: set its fields"));
                                    if ("sections" === r.kind) {
                                        let t = e.value.type;
                                        if ((0, s.Bv)(t) && !(0, c.yA)(n.format, t)) return k("not-open", "a ".concat(n.format, " resume holds no ").concat(t, " section"));
                                        if ((0, s.Bv)(t) && !(0, c.t)(n.format, t, x.holdsSection(t))) return k("not-open", "a resume holds one ".concat(t, " section"));
                                        if ((0, c.fF)(t) && Array.isArray(e.value.entries) && e.value.entries.length > 1) return k("not-open", "a ".concat(String(t), " section is one entry: write it in one"))
                                    }
                                    if (void 0 !== t) {
                                        let n = null == (m = x.get(t)) ? void 0 : m.list;
                                        if (void 0 !== n && n !== e.in) return k("other-list", "an anchor sits in the list inserted into")
                                    }
                                    let g = [],
                                        v = function e(t, n, r, o, a) {
                                            let u = D(t.id);
                                            if (!u || u.kind !== n) return ["no-id", "a ".concat(n, " carries an id of its own prefix")];
                                            if ("node" === n && a && u.def !== a) return ["no-id", "a node here carries a ".concat(a.prefix, "_ id")];
                                            let c = t.id;
                                            o.push([c, t, r]);
                                            let f = e => void 0 === t[e] ? [] : Array.isArray(t[e]) ? t[e] : null;
                                            if ("node" === n) {
                                                for (let t of (0, l.NM)(u.def)) {
                                                    let n = f(t.name);
                                                    if (!n) return ["malformed", "an inserted node's ".concat(t.name, " are a list")];
                                                    for (let i of n) {
                                                        if (!z(i)) return ["malformed", "an inserted node's children are objects"];
                                                        let n = e(i, "node", "".concat(c, ".").concat(t.name), o, t.of);
                                                        if (n) return n
                                                    }
                                                }
                                                return null
                                            }
                                            if ("section" === n) {
                                                let n = t.type;
                                                if (!(0, s.Bv)(n)) return ["malformed", "an inserted section carries a type the model knows"];
                                                if (void 0 !== t.column && !(0, d.CT)(t.column)) return ["malformed", "an inserted section's column is ".concat(d.k1)];
                                                let r = f("entries");
                                                if (!r) return ["malformed", "an inserted node's entries are a list"];
                                                let a = (0, s.oT)(n);
                                                if (a) {
                                                    for (let t of r) {
                                                        if (!z(t)) return ["malformed", "an inserted node's children are objects"];
                                                        let n = e(t, "node", "".concat(c, ".entries"), o, a.entries);
                                                        if (n) return n
                                                    }
                                                    return null
                                                }
                                                if ("summary" === n) return null;
                                                for (let t of r) {
                                                    if (!z(t)) return ["malformed", "an inserted node's children are objects"];
                                                    let r = e(t, "skills" === n ? "group" : "entry", "".concat(c, ".entries"), o);
                                                    if (r) return r;
                                                    if ("skills" !== n && D(t.id).type !== n) return ["no-id", "an entry of a ".concat(n, " section carries a ").concat((0, i.ls)(n), "_ id")]
                                                }
                                            } else if ("group" === n) {
                                                let t = f("skills");
                                                if (!t) return ["malformed", "an inserted node's skills are a list"];
                                                for (let n of t) {
                                                    if (!z(n)) return ["malformed", "an inserted node's children are objects"];
                                                    let t = e(n, "skill", "".concat(c, ".skills"), o);
                                                    if (t) return t
                                                }
                                            }
                                            return null
                                        }(e.value, u.kind, e.in, g, null != p ? p : void 0);
                                    if (v) return k(v[0], v[1]);
                                    if (new Set(g.map(e => {
                                            let [t] = e;
                                            return t
                                        })).size !== g.length) return k("malformed", "an inserted node's ids are distinct");
                                    if (void 0 !== t && g.some(e => {
                                            let [n] = e;
                                            return n === t
                                        })) return k("malformed", "a node is not its own anchor");
                                    let y = g.find(e => {
                                        let [t] = e;
                                        return x.has(t)
                                    });
                                    if (y) return k("duplicate-id", "".concat(y[0], " is already held"));
                                    if (r.id && !o) return null;
                                    return x.add(g),
                                    null
                                }
                            case "remove":
                                {
                                    if (!D(e.id)) return k("malformed", "remove needs an id");
                                    let t = e.id;
                                    if (x.gone(t)) return k("malformed", "".concat(t, " was removed earlier in the batch"));
                                    let i = null != (y = null == (g = x.get(t)) ? void 0 : g.list) ? y : "";
                                    if (p(x, t) && !(0, c.RW)(null == (v = x.get(i.slice(0, -8))) ? void 0 : v.node.type, x.count(i))) return k("not-open", "".concat(t, " is its section's one entry: set its fields, or hide the section"));
                                    if ("data.basics.details" === i && (0, s.Lj)(n.format).header.details.plain) return k("not-open", "".concat(t, " is a line this header always has: set its value, or hide it"));
                                    return x.remove(t),
                                    null
                                }
                            case "move":
                                {
                                    if (!D(e.id)) return k("malformed", "move needs an id");
                                    let t = e.id;
                                    if (x.gone(t)) return k("malformed", "".concat(t, " was removed earlier in the batch"));
                                    if (1 !== [e.before, e.after, e.to].filter(e => void 0 !== e).length) return k("two-anchors", "move takes exactly one of before, after and to");
                                    if (void 0 !== e.to && "start" !== e.to && "end" !== e.to) return k("malformed", "to is start or end");
                                    let n = void 0 !== e.before ? e.before : e.after;
                                    if (void 0 !== n) {
                                        if (!D(n)) return k("malformed", "an anchor is an id");
                                        if (x.gone(n)) return k("malformed", "the anchor ".concat(String(n), " was removed earlier in the batch"));
                                        let e = null == (b = x.get(n)) ? void 0 : b.list,
                                            i = null == (w = x.get(t)) ? void 0 : w.list;
                                        if (void 0 !== e && void 0 !== i && e !== i) return k("other-list", "a move stays within its own list")
                                    }
                                    return null
                                }
                            default:
                                return k("malformed", "unknown op ".concat(String(e.op)))
                        }
                    }(n, t, r);
                    if (o) return {
                        ok: !1,
                        error: o
                    }
                }
                return {
                    ok: !0
                }
            }

            function h(e, t, n) {
                return {
                    ok: !1,
                    error: {
                        index: e,
                        code: t,
                        message: n
                    }
                }
            }
            class m {
                get(e) {
                    let t = this.added.get(e);
                    if (t) return t;
                    if (this.removed.has(e)) return;
                    let n = this.index.get(e);
                    return n ? {
                        node: n.node,
                        list: g(n)
                    } : void 0
                }
                has(e) {
                    return void 0 !== this.get(e)
                }
                gone(e) {
                    return this.removed.has(e) && !this.added.has(e)
                }
                add(e) {
                    for (let [t, n, i] of e) this.added.set(t, {
                        node: n,
                        list: i
                    }), this.removed.delete(t)
                }
                remove(e) {
                    var t;
                    if (this.added.has(e)) return void this.removeAdded(e);
                    let n = null == (t = this.index.get(e)) ? void 0 : t.node;
                    for (let [t, i] of this.index)(t === e || function(e, t, n) {
                        var i, r;
                        if (!t) return !1;
                        let o = new Set;
                        for (let a = e.parent; a && !o.has(a); a = null != (r = null == (i = n.get(String(a.id))) ? void 0 : i.parent) ? r : null) {
                            if (a === t) return !0;
                            o.add(a)
                        }
                        return !1
                    }(i, n, this.index)) && (this.added.has(t) || (this.removed.add(t), this.removeAddedUnder(t)))
                }
                removeAdded(e) {
                    this.added.delete(e), this.removed.add(e), this.removeAddedUnder(e)
                }
                removeAddedUnder(e) {
                    for (let [t, n] of [...this.added]) n.list.startsWith("".concat(e, ".")) && this.removeAdded(t)
                }
                count(e) {
                    var t;
                    let n = 0;
                    for (let [i, r] of this.index) g(r) === e && (null == (t = this.get(i)) ? void 0 : t.list) === e && n++;
                    for (let [t, i] of this.added) i.list === e && !this.index.has(t) && n++;
                    return n
                }
                holdsSection(e) {
                    var t;
                    for (let [n, i] of this.index)
                        if ("section" === i.kind && i.node.type === e && (null == (t = this.get(n)) ? void 0 : t.node) === i.node) return !0;
                    for (let t of this.added.values())
                        if ("data.sections" === t.list && t.node.type === e) return !0;
                    return !1
                }
                constructor(e) {
                    this.index = e, this.added = new Map, this.removed = new Set
                }
            }

            function p(e, t) {
                var n, i, r;
                let o = null != (r = null == (n = e.get(t)) ? void 0 : n.list) ? r : "";
                return o.endsWith(".entries") && (0, c.fF)(null == (i = e.get(o.slice(0, -8))) ? void 0 : i.node.type)
            }

            function g(e) {
                return null === e.parent ? "detail" === e.kind ? "data.basics.details" : "data.sections" : "".concat(String(e.parent.id), ".").concat(e.key)
            }
            var v = n(36625);

            function y(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set,
                    r = [],
                    o = [],
                    a = (e, t, i, a) => (function(e, t, n, i, r, o, a) {
                        let l = new Map(r.map(e => [String(e.id), e])),
                            s = e => {
                                let t = l.get(String(e.id));
                                return void 0 !== t && b(e.type, t.type)
                            },
                            d = new Map(i.filter(s).map(e => [String(e.id), e]));
                        for (let t of i) s(t) || e.push({
                            op: "remove",
                            id: String(t.id)
                        });
                        let u = i.map(e => String(e.id)).filter(e => d.has(e)),
                            c = r.map(e => String(e.id)).filter(e => d.has(e)),
                            f = new Set(function(e, t, n) {
                                let i = e.length,
                                    r = t.length,
                                    o = Array.from({
                                        length: i + 1
                                    }, () => Array(r + 1).fill(0));
                                for (let n = i - 1; n >= 0; n--)
                                    for (let i = r - 1; i >= 0; i--) o[n][i] = e[n] === t[i] ? o[n + 1][i + 1] + 1 : Math.max(o[n + 1][i], o[n][i + 1]);
                                let a = [],
                                    l = 0,
                                    s = 0;
                                for (; l < i && s < r;) e[l] === t[s] ? (a.push(e[l]), l++, s++) : o[l + 1][s] > o[l][s + 1] || o[l + 1][s] === o[l][s + 1] && !(n.has(t[s]) && !n.has(e[l])) ? l++ : s++;
                                return a
                            }(u, c, a)),
                            h = null;
                        for (let e of c) f.has(e) || t.push(null === h ? {
                            op: "move",
                            id: e,
                            to: "start"
                        } : {
                            op: "move",
                            id: e,
                            after: h
                        }), h = e;
                        for (let e of (h = null, r)) {
                            let i = String(e.id);
                            d.has(i) || (null !== h ? t.push({
                                op: "insert",
                                in: n,
                                value: e,
                                after: h
                            }) : c.length > 0 ? t.push({
                                op: "insert",
                                in: n,
                                value: e,
                                before: c[0]
                            }) : t.push({
                                op: "insert",
                                in: n,
                                value: e
                            })), h = i
                        }
                        for (let e of r) {
                            let t = String(e.id),
                                n = d.get(t);
                            n && o(t, n, e)
                        }
                    })(r, o, e, t, i, a, n),
                    d = e.data,
                    u = t.data;
                w(o, "data.title", d.title, u.title);
                let c = d.basics,
                    f = u.basics;
                w(o, "data.basics.name", c.name, f.name), w(o, "data.basics.role", c.role, f.role),
                    function(e, t, n) {
                        if (!b(t, n)) {
                            if (!z(n)) return e.push({
                                op: "unset",
                                path: "data.basics.photo"
                            });
                            if (!z(t) || t.url !== n.url) return e.push({
                                op: "set",
                                path: "data.basics.photo",
                                value: n
                            });
                            for (let i of ["shape", "zoom", "x", "y"]) w(e, "data.basics.photo.".concat(i), t[i], n[i])
                        }
                    }(o, c.photo, f.photo), k(o, "data.basics.hiddenFields", c.hiddenFields, f.hiddenFields), a("data.basics.details", c.details, f.details, (e, t, n) => {
                        for (let i of ["label", "value", "url", "icon"]) w(o, "".concat(e, ".").concat(i), t[i], n[i]);
                        w(o, "".concat(e, ".hidden"), t.hidden, n.hidden)
                    });
                let h = d.footer,
                    m = u.footer;
                w(o, "data.footer.hidden", h.hidden, m.hidden), k(o, "data.footer.hiddenFields", h.hiddenFields, m.hiddenFields);
                let p = (e, t, n, i) => {
                    var r, s;
                    for (let r of (0, l.OB)(i)) w(o, "".concat(e, ".").concat(r.name), t[r.name], n[r.name]);
                    let d = (0, l.Ii)(i);
                    for (let u of (d && (w(o, "".concat(e, ".startDate"), t.startDate, n.startDate), w(o, "".concat(e, ".endDate"), t.endDate, n.endDate), "range" === d.shape && w(o, "".concat(e, ".current"), t.current, n.current)), w(o, "".concat(e, ".hidden"), t.hidden, n.hidden), k(o, "".concat(e, ".hiddenFields"), t.hiddenFields, n.hiddenFields), (0, l.NM)(i))) a("".concat(e, ".").concat(u.name), null != (r = t[u.name]) ? r : [], null != (s = n[u.name]) ? s : [], (e, t, n) => p(e, t, n, u.of))
                };
                return a("data.sections", d.sections, u.sections, (e, t, n) => {
                        var r, l, d, u;
                        w(o, "".concat(e, ".title"), t.title, n.title), w(o, "".concat(e, ".hidden"), t.hidden, n.hidden), w(o, "".concat(e, ".column"), t.column, n.column);
                        let c = (0, s.oT)(n.type);
                        if (c) return void a("".concat(e, ".entries"), null != (r = t.entries) ? r : [], null != (l = n.entries) ? l : [], (e, t, n) => p(e, t, n, c.entries));
                        let f = n.type;
                        if ("summary" === f) return void w(o, "".concat(e, ".description"), t.description, n.description);
                        a("".concat(e, ".entries"), null != (d = t.entries) ? d : [], null != (u = n.entries) ? u : [], (e, t, n) => {
                            if ("skills" === f) {
                                var r, l;
                                w(o, "".concat(e, ".name"), t.name, n.name), w(o, "".concat(e, ".hidden"), t.hidden, n.hidden), k(o, "".concat(e, ".hiddenFields"), t.hiddenFields, n.hiddenFields), a("".concat(e, ".skills"), null != (r = t.skills) ? r : [], null != (l = n.skills) ? l : [], (e, t, n) => w(o, "".concat(e, ".name"), t.name, n.name));
                                return
                            }
                            if ((0, i.BX)(f)) {
                                for (let r of [...(0, i.G8)(f), "startDate", "endDate"]) w(o, "".concat(e, ".").concat(r), t[r], n[r]);
                                "range" === i.AK[f].date && w(o, "".concat(e, ".current"), t.current, n.current), w(o, "".concat(e, ".hidden"), t.hidden, n.hidden), k(o, "".concat(e, ".hiddenFields"), t.hiddenFields, n.hiddenFields)
                            }
                        })
                    }),
                    function e(t, n, i, r) {
                        for (let o of new Set([...Object.keys(i), ...Object.keys(r)])) {
                            let a = i[o],
                                l = r[o];
                            z(a) || z(l) ? e(t, "".concat(n, ".").concat(o), z(a) ? a : {}, z(l) ? l : {}) : w(t, "".concat(n, ".").concat(o), a, l)
                        }
                    }(o, "theme", e.theme, t.theme), [...r, ...o]
            }
            let b = (e, t) => JSON.stringify(e) === JSON.stringify(t);

            function w(e, t, n, i) {
                b(n, i) || (void 0 === i ? e.push({
                    op: "unset",
                    path: t
                }) : e.push({
                    op: "set",
                    path: t,
                    value: i
                }))
            }

            function k(e, t, n, i) {
                let r = z(n) ? n : {},
                    o = z(i) ? i : {};
                for (let n of new Set([...Object.keys(r), ...Object.keys(o)])) w(e, "".concat(t, ".").concat(n), r[n], o[n])
            }

            function x(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                    r = j(t.data),
                    o = A(e),
                    a = new Set(e.flatMap(e => "move" === e.op ? [e.id] : [])),
                    l = new Set(e.flatMap(e => "remove" === e.op ? [e.id] : [])),
                    s = new Set([...new Set([...l].flatMap(e => {
                        var t, n;
                        return T(null != (n = null == (t = r.get(e)) ? void 0 : t.node) ? n : {
                            id: e
                        })
                    }))].filter(e => o.has(e))),
                    d = new Map,
                    u = new Set,
                    c = new Set(i),
                    f = [],
                    h = n,
                    m = e => {
                        e && (f.push(e), h = (0, v.L)(h, [e]).doc)
                    };
                for (let n of [...e].reverse())("set" === n.op || "unset" === n.op) && m(function(e, t, n, i) {
                    var r;
                    let [o, ...a] = e.split(".");
                    if (i.has(o)) return null;
                    let l = "data" === o ? n.data : "theme" === o ? n.theme : null == (r = t.get(o)) ? void 0 : r.node;
                    if (!l) return null;
                    let s = function(e, t) {
                        let n = e;
                        for (let e of t) n = z(n) ? n[e] : void 0;
                        return n
                    }(l, a);
                    return void 0 === s ? {
                        op: "unset",
                        path: e
                    } : {
                        op: "set",
                        path: e,
                        value: F(s)
                    }
                }(n.path, r, t, o));
                for (let t of [...e].reverse()) {
                    if ("insert" !== t.op) continue;
                    let e = String(t.value.id),
                        n = j(h.data).get(e);
                    if (n) {
                        for (let e of [n.node, ...S(n.node)]) {
                            let n = String(e.id),
                                i = r.get(n);
                            s.has(n) && i && d.set(n, function e(t, n, i) {
                                if (z(t) && z(n) && z(i)) {
                                    let r = {};
                                    for (let o of new Set([...Object.keys(t), ...Object.keys(i)])) {
                                        let a = e(t[o], n[o], i[o]);
                                        void 0 !== a && (r[o] = a)
                                    }
                                    return r
                                }
                                return JSON.stringify(n) === JSON.stringify(i) ? F(t) : F(i)
                            }(i.node, E(t.value, n), e))
                        }
                        if (!s.has(e))
                            for (let e of function e(t, n) {
                                    return O(t).flatMap(t => n.has(String(t.id)) ? e(t, n) : [t])
                                }(n.node, o)) {
                                if (!r.has(String(e.id))) return null;
                                d.set(String(e.id), F(e)), u.add(String(e.id)), m({
                                    op: "remove",
                                    id: String(e.id)
                                })
                            }
                        m({
                            op: "remove",
                            id: e
                        })
                    }
                }
                let p = new Set([...a, ...l, ...u]);
                for (let [e, t] of r) {
                    if (!p.has(e)) continue;
                    let n = function(e, t, n, i) {
                        let r = j(t.data),
                            o = e.parent ? String(e.parent.id) : null,
                            a = t => {
                                let a = r.get(t);
                                return void 0 !== a && t !== n && !i(t) && (a.parent ? String(a.parent.id) : null) === o && a.kind === e.kind
                            },
                            l = e.list.map(e => String(e.id)),
                            s = l.indexOf(n);
                        for (let e = s - 1; e >= 0; e--)
                            if (a(l[e])) return {
                                after: l[e]
                            };
                        for (let e = s + 1; e < l.length; e++)
                            if (a(l[e])) return {
                                before: l[e]
                            };
                        return {}
                    }(t, h, e, e => p.has(e) || c.has(e));
                    if (a.has(e) && !l.has(e)) m({
                        op: "move",
                        id: e,
                        ...n.after || n.before ? n : {
                            to: "start"
                        }
                    });
                    else {
                        let i = s.has(e) || u.has(e) ? d.get(e) : function e(t, n, i) {
                            let r = F(t);
                            for (let t of M(r)) r[t] = r[t].flatMap(t => {
                                if (!z(t)) return [t];
                                let r = String(t.id);
                                return n.has(r) ? i.has(r) ? [i.get(r)] : [] : [e(t, n, i)]
                            });
                            return r
                        }(t.node, s, d);
                        if (i) {
                            var g;
                            if (t.parent && !j(h.data).has(String(t.parent.id))) return null;
                            m({
                                op: "insert",
                                in: (g = t).parent ? "".concat(String(g.parent.id), ".").concat(g.key) : "detail" === g.kind ? "data.basics.details" : "data.sections",
                                value: i,
                                ...n
                            })
                        }
                    }
                    p.delete(e)
                }
                return f
            }
            let S = e => O(e).flatMap(e => [e, ...S(e)]),
                E = (e, t) => [e, ...S(e)].find(e => e.id === t);

            function A(e) {
                return new Set(e.flatMap(e => "insert" === e.op ? T(e.value) : []))
            }

            function T(e) {
                return [..."string" == typeof e.id ? [e.id] : [], ...O(e).flatMap(T)]
            }

            function M(e) {
                let t = D(e.id);
                return ((null == t ? void 0 : t.kind) === "node" && t.def ? (0, l.NM)(t.def).map(e => e.name) : ["entries", "skills"]).filter(t => Array.isArray(e[t]))
            }
            let O = e => M(e).flatMap(t => e[t].filter(z)),
                F = e => "object" == typeof e && null !== e ? JSON.parse(JSON.stringify(e)) : e,
                I = 200,
                N = {
                    exp: "experience",
                    edu: "education",
                    prj: "projects",
                    ach: "achievements",
                    cert: "certifications",
                    cst: "custom"
                };

            function D(e) {
                let t = "string" == typeof e ? o.Iu.exec(e) : null;
                if (!t) return null;
                let n = t[1];
                if ("sec" === n) return {
                    kind: "section"
                };
                if ("sg" === n) return {
                    kind: "group"
                };
                if ("sk" === n) return {
                    kind: "skill"
                };
                if ("dt" === n) return {
                    kind: "detail"
                };
                if (Object.hasOwn(N, n)) return {
                    kind: "entry",
                    type: N[n]
                };
                let i = (0, s.F4)(n);
                return i ? {
                    kind: "node",
                    def: i
                } : null
            }

            function _(e) {
                var t;
                let [n, i, ...r] = e.split("."), o = i && 0 === r.length ? null == (t = D(n)) ? void 0 : t.def : void 0;
                if (!o) return null;
                let a = o.fields.find(e => e.name === i);
                return a ? "list" === a.kind ? null : a.kind : (0, l.Ii)(o) && ["startDate", "endDate", "current"].includes(i) ? "date" : null
            }
            let C = e => e.endsWith(".description") || "inline" === _(e),
                z = e => "object" == typeof e && null !== e && !Array.isArray(e);

            function j(e) {
                let t = new Map,
                    n = e.basics.details;
                for (let e of n) z(e) && t.set(String(e.id), {
                    node: e,
                    list: n,
                    parent: null,
                    kind: "detail",
                    key: "details"
                });
                let i = e.sections;
                for (let e of i) {
                    if (!z(e)) continue;
                    t.set(String(e.id), {
                        node: e,
                        list: i,
                        parent: null,
                        kind: "section",
                        key: "sections"
                    });
                    let n = "summary" !== e.type && Array.isArray(e.entries) ? e.entries : [],
                        r = (0, s.oT)(e.type);
                    if (r) {
                        for (let i of n) z(i) && function e(t, n, i, r, o, a) {
                            for (let s of (t.set(String(n.id), {
                                    node: n,
                                    list: r,
                                    parent: o,
                                    kind: "node",
                                    key: a
                                }), (0, l.NM)(i))) {
                                let i = n[s.name];
                                if (Array.isArray(i))
                                    for (let r of i) z(r) && e(t, r, s.of, i, n, s.name)
                            }
                        }(t, i, r.entries, n, e, "entries");
                        continue
                    }
                    let o = "skills" === e.type;
                    for (let i of n)
                        if (z(i) && (t.set(String(i.id), {
                                node: i,
                                list: n,
                                parent: e,
                                kind: o ? "group" : "entry",
                                key: "entries"
                            }), o)) {
                            let e = Array.isArray(i.skills) ? i.skills : [];
                            for (let n of e) z(n) && t.set(String(n.id), {
                                node: n,
                                list: e,
                                parent: i,
                                kind: "skill",
                                key: "skills"
                            })
                        }
                }
                return t
            }

            function L(e) {
                if ("data.sections" === e) return {
                    id: null,
                    kind: "sections"
                };
                if ("data.basics.details" === e) return {
                    id: null,
                    kind: "details"
                };
                let [t, n, ...i] = e.split(".");
                if (i.length > 0 || !n) return null;
                let r = D(t);
                if (!r) return null;
                if ("section" === r.kind && "entries" === n) return {
                    id: t,
                    kind: "entries"
                };
                if ("group" === r.kind && "skills" === n) return {
                    id: t,
                    kind: "skills"
                };
                let o = "node" === r.kind && r.def ? (0, l.MM)(r.def, n) : null;
                return o ? {
                    id: t,
                    kind: "list",
                    key: n,
                    def: o.of
                } : null
            }

            function P(e, t, n) {
                let {
                    kind: r,
                    type: o,
                    def: a
                } = e, [s, d, ...u] = t;
                if (!s || u.length > 0) return !1;
                if ("hidden" === s) return void 0 === d && "skill" !== r && "boolean";
                if ("hiddenFields" === s) return void 0 !== d && !!("entry" === r && o ? (0, i.FX)(o) : "group" === r ? ["name", "skills"] : "node" === r && a ? (0, l.Pb)(a) : []).includes(d) && "boolean";
                if (void 0 !== d) return !1;
                switch (r) {
                    case "section":
                        if ("title" === s) return "string";
                        if ("column" === s) return !!(void 0 === n || (0, i.Mz)(n.type)) && "string";
                        return "description" === s && (void 0 === n || "summary" === n.type) && "string";
                    case "entry":
                        if (!o) return !1;
                        if ((0, i.G8)(o).includes(s) || "startDate" === s || "endDate" === s) return "string";
                        if ("current" === s && "range" === i.AK[o].date) return "boolean";
                        return !1;
                    case "group":
                    case "skill":
                        return "name" === s && "string";
                    case "detail":
                        return !!["label", "value", "url", "icon"].includes(s) && "string";
                    case "node":
                        if (!a || !(0, l.KS)(a).includes(s)) return !1;
                        return "current" === s ? "boolean" : "string"
                }
            }

            function R(e, t) {
                let {
                    kind: n,
                    def: i
                } = e;
                return "node" === n ? !!i && void 0 !== t && null !== (0, l.MM)(i, t) : "section" === n && "entries" === t || "group" === n && "skills" === t
            }
            let U = {
                shape: "string",
                zoom: "number",
                x: "number",
                y: "number"
            };

            function q(e) {
                let [t, n, i, ...o] = e;
                if (o.length > 0) return !1;
                if ("title" === t) return void 0 === n && "string";
                if ("basics" === t) return "name" === n || "role" === n ? void 0 === i && "string" : "photo" === n ? void 0 === i ? "object" : !!Object.hasOwn(U, i) && U[i] : "hiddenFields" === n && !!(void 0 !== i && r.z1.basics.includes(i)) && "boolean";
                if ("footer" === t) {
                    if ("hidden" === n) return void 0 === i && "boolean";
                    if ("hiddenFields" === n) return !!(void 0 !== i && r.z1.footer.includes(i)) && "boolean"
                }
                return !1
            }

            function H(e, t) {
                let n = e;
                for (let e of t) {
                    if ((0, a.b)(n) || !Object.hasOwn(n, e)) return !1;
                    n = n[e]
                }
                return !!(0, a.b)(n) && (n.fixed ? "fixed" : n)
            }
            let J = e => "number" === e.kind ? "number" : "boolean" === e.kind ? "boolean" : "string",
                W = e => "string" == typeof e ? "string" : "number" == typeof e ? "number" : "boolean" == typeof e ? "boolean" : z(e) ? "object" : null
        },
        55033: (e, t, n) => {
            n.d(t, {
                Iu: () => a,
                Ld: () => r,
                aD: () => l,
                d4: () => s
            });
            let i = "0123456789abcdefghijklmnopqrstuvwxyz";

            function r() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "n",
                    t = "",
                    n = new Uint8Array(12);
                for (; t.length < 6;)
                    for (let e of (crypto.getRandomValues(n), n)) {
                        let n = 63 & e;
                        if (n < i.length && 6 === (t += i[n]).length) break
                    }
                return "".concat(e, "_").concat(t)
            }
            let o = "[0-9a-z]+",
                a = new RegExp("^([a-z]+)_".concat(o, "$")),
                l = e => new RegExp("^".concat(e, "_").concat(o, "$"));

            function s(e, t) {
                return "string" == typeof t && t.startsWith("".concat(e, "_")) && a.test(t)
            }
        },
        60176: (e, t, n) => {
            n.d(t, {
                B: () => i
            });
            let i = "Sara"
        },
        60387: (e, t, n) => {
            n.d(t, {
                DU: () => p,
                Fr: () => l,
                KF: () => c,
                Le: () => o,
                U_: () => u,
                Z7: () => g,
                fE: () => a,
                oR: () => d,
                vE: () => s
            });
            var i = n(64983),
                r = n(53398);

            function o(e) {
                return e.row && e.acked ? {
                    row: e.row,
                    acked: e.acked,
                    unanswered: e.unanswered,
                    meta: e.meta,
                    data: e.data,
                    theme: e.theme
                } : null
            }
            let a = e => (0, r.Zt)(e.acked, g({
                    data: e.data,
                    theme: e.theme
                }, e.meta)),
                l = e => e.unanswered.length > 0 || a(e).length > 0;

            function s(e, t, n) {
                let i = n >= e.row.revision + 2;
                return function(e, t) {
                    let n = f(t.acked, t.unanswered, t.meta),
                        i = (0, r.Zt)(n[n.length - 1], g(t.current, t.meta)),
                        o = new Set(i.flatMap(e => "set" === e.op || "unset" === e.op ? [e.path] : [])),
                        a = function() {
                            let e = new Map;
                            return (t, n) => {
                                var i;
                                let [o, ...a] = n.split("."), l = e.get(t);
                                l || "data" === o || "theme" === o || e.set(t, l = (0, r.TW)(t.data));
                                let s = "data" === o ? t.data : "theme" === o ? t.theme : null == l || null == (i = l.get(o)) ? void 0 : i.node;
                                if (void 0 === s) return h;
                                for (let e of a) s = (0, r.sA)(s) ? s[e] : void 0;
                                return m(s)
                            }
                        }(),
                        l = e,
                        s = 0,
                        d = 0;
                    for (let {
                            ops: i
                        } of t.unanswered) {
                        let u = i.filter(i => {
                                if (!t.yields || "set" !== i.op && "unset" !== i.op) return !0;
                                let r = a(e, i.path);
                                if (r === h) return !0;
                                let l = n.some(e => a(e, i.path) === r);
                                return !l && !o.has(i.path) && d++, l
                            }),
                            c = (0, r.Lx)(l, u);
                        l = c.doc, s += p(c.skipped, u).length
                    }
                    let u = (0, r.Lx)(l, i);
                    return s += p(u.skipped, i).length, {
                        doc: u.doc,
                        lost: s,
                        superseded: d
                    }
                }(t, {
                    acked: e.acked,
                    unanswered: e.unanswered,
                    current: {
                        data: e.data,
                        theme: e.theme
                    },
                    meta: e.meta,
                    yields: i
                })
            }

            function d(e, t) {
                let n = e.row.revision > t.row.revision,
                    i = n ? e : t,
                    o = n ? {
                        doc: {
                            data: e.data,
                            theme: e.theme
                        },
                        lost: 0,
                        superseded: 0
                    } : s(e, t.acked, t.row.revision),
                    l = g((0, r.Lx)(o.doc, a(t)).doc, i.meta);
                return {
                    held: {
                        row: i.row,
                        acked: i.acked,
                        unanswered: i.unanswered,
                        meta: i.meta,
                        data: l.data,
                        theme: l.theme
                    },
                    lost: o.lost,
                    superseded: o.superseded
                }
            }

            function u(e, t, n) {
                let i = n.length > r.cI ? n.slice(0, r.cI) : n,
                    o = i === n ? t : g((0, r.Lx)(e.acked, i).doc, e.meta);
                return {
                    batch: i,
                    sent: o,
                    increment: (0, r.Zt)(c(e.acked, e.unanswered, e.meta), o)
                }
            }

            function c(e, t, n) {
                let i = f(e, t, n);
                return i[i.length - 1]
            }

            function f(e, t, n) {
                let i = [e];
                for (let {
                        ops: e
                    } of t) i.push(g((0, r.Lx)(i[i.length - 1], e).doc, n));
                return i
            }
            let h = "\0gone",
                m = e => {
                    var t;
                    return null != (t = JSON.stringify(e, (e, t) => (0, r.sA)(t) ? Object.fromEntries(Object.keys(t).sort().map(e => [e, t[e]])) : t)) ? t : "undefined"
                };

            function p(e, t) {
                return e.filter(e => {
                    var n;
                    let i = null == (n = t[e.index]) ? void 0 : n.op;
                    return "duplicate-id" !== e.reason && ("target-gone" !== e.reason || "remove" !== i) && ("anchor-gone" !== e.reason || "insert" !== i)
                })
            }

            function g(e, t) {
                let n = {
                    meta: JSON.parse(JSON.stringify(t)),
                    data: JSON.parse(JSON.stringify(e.data)),
                    theme: JSON.parse(JSON.stringify(e.theme))
                };
                return (0, i.DN)(n), {
                    data: n.data,
                    theme: n.theme
                }
            }
        },
        61277: (e, t, n) => {
            n.d(t, {
                El: () => a,
                Kn: () => i,
                bR: () => l,
                lI: () => o,
                uv: () => r
            });
            let i = ["MMM yyyy", "MMMM yyyy", "MMM ’yy", "MM/yyyy"],
                r = {
                    header: ["stacked", "two-lines", "name-left", "contacts-right", "logo-banner"],
                    experience: ["company-first", "role-first", "stacked", "one-line"],
                    education: ["institution-first", "degree-first", "stacked", "compact"],
                    projects: ["date-right", "stacked", "inline"],
                    achievements: ["date-right", "stacked", "inline", "date-beside"],
                    certifications: ["one-line", "issuer-below", "stacked", "date-below"],
                    custom: ["title-first", "subtitle-first", "stacked", "one-line"],
                    skills: ["grouped", "rows", "bullets"],
                    footer: ["split", "page-right", "page-first"]
                },
                o = ["achievements"],
                a = ["main", "side"],
                l = ["lato", "inter", "source-sans", "merriweather", "lora", "georgia", "roboto-slab"];
            [...l]
        },
        64242: (e, t, n) => {
            n.d(t, {
                UG: () => o,
                f7: () => r,
                rf: () => i
            });
            let i = "hg-tour-stage",
                r = "/tour-stage",
                o = "tour-stage"
        },
        64257: (e, t, n) => {
            n.d(t, {
                F: () => u,
                m: () => l
            });
            var i = n(74361),
                r = n(47930),
                o = n(74576);
            let a = e => "object" == typeof e && null !== e && !Array.isArray(e),
                l = 4,
                s = [e => {
                    if (void 0 !== e.meta) return;
                    let t = a(e.data) ? e.data : void 0,
                        n = t && a(t.meta) ? t.meta : void 0;
                    t && n && ("string" == typeof n.title && n.title.trim() && (t.title = n.title), delete t.meta);
                    let i = a(e.theme) ? e.theme : void 0,
                        o = (0, r.sq)(null == i ? void 0 : i.templateId) ? i.templateId : r.Nc;
                    e.meta = !0 === e.hasContent ? {
                        template: {
                            id: o,
                            version: 1
                        }
                    } : {}
                }, e => {
                    let t = a(e.theme) ? e.theme : void 0;
                    if (!t || void 0 !== t.arrangements) return;
                    let n = a(e.data) ? e.data : void 0,
                        l = { ...(0, r.Oh)(d(e))
                        },
                        s = (e, t, n) => {
                            if (!a(t)) return;
                            let r = t.arrangement;
                            delete t.arrangement, n && (0, i._n)(e, r) && (l[e] = r)
                        },
                        u = new Set;
                    if (n) {
                        for (let e of (s("header", n.basics, !0), s("footer", n.footer, !0), Array.isArray(n.sections) ? n.sections : [])) {
                            let t = a(e) && (0, o.Mz)(e.type) ? (0, i.cQ)(e.type) : null;
                            if (!t) continue;
                            let n = !u.has(t);
                            n && (0, i._n)(t, e.arrangement) && u.add(t), s(t, e, n)
                        }
                        let e = a(n.footer) ? n.footer : void 0;
                        t.footer = {
                            firstPage: (null == e ? void 0 : e.firstPage) === !0
                        }, e && delete e.firstPage
                    } else t.footer = {
                        firstPage: !1
                    };
                    t.arrangements = l
                }, e => {
                    let t = a(e.theme) ? e.theme : void 0;
                    if (!t || void 0 !== t.layout) return;
                    let n = (0, r.XF)(d(e)),
                        i = (e, i, r) => {
                            void 0 !== t[e] && (n[i][r] = t[e])
                        };
                    i("fontFamily", "type", "fontFamily"), i("size", "type", "size"), i("lineHeight", "type", "lineHeight"), i("textAlign", "type", "textAlign"), void 0 !== t.pageMargin && (n.layout.margins = {
                        vertical: t.pageMargin,
                        horizontal: t.pageMargin
                    }), i("sectionSpacing", "layout", "sectionSpacing"), i("entryGap", "layout", "entryGap"), i("paperSize", "layout", "paperSize"), i("dateFormat", "dates", "format"), i("sectionHeadingStyle", "section", "style"), i("sectionRuleWeight", "section", "ruleWeight"), i("sectionHeadingCase", "section", "case"), i("sectionHeadingIcons", "section", "icons"), i("dateIcons", "entry", "dateIcons"), i("locationIcons", "entry", "locationIcons"), a(t.footer) && (n.footer = t.footer), a(t.arrangements) && (n.arrangements = t.arrangements), e.theme = n
                }, e => {
                    delete e.hasContent
                }];

            function d(e) {
                let t = a(e.meta) ? e.meta : {},
                    n = a(t.template) ? t.template : void 0;
                return (0, r.sq)(null == n ? void 0 : n.id) ? n.id : r.Nc
            }

            function u(e) {
                if (!a(e)) return e;
                for (let t of s) t(e);
                return e
            }
        },
        64705: (e, t, n) => {
            n.d(t, {
                Bm: () => L,
                EH: () => h,
                GZ: () => M,
                HK: () => D,
                KK: () => E,
                LG: () => f,
                LV: () => m,
                Z7: () => x,
                ZY: () => _,
                aW: () => I,
                bt: () => v,
                d1: () => g,
                ho: () => u,
                kV: () => N,
                mD: () => p,
                mY: () => A,
                pW: () => P,
                q_: () => S,
                qg: () => k,
                rl: () => F,
                s: () => b,
                sv: () => w,
                uM: () => c,
                uo: () => y,
                wc: () => T,
                yv: () => O
            });
            var i = n(25959),
                r = n(60176),
                o = n(8229),
                a = n(47930),
                l = n(13990);
            let s = ["outdated", "signed-out"],
                d = e => null !== e && s.includes(e),
                u = (0, i.v)(() => ({
                    queue: [],
                    trouble: null,
                    storageFull: !1,
                    held: !1
                }));

            function c(e) {
                return "offline" === e ? "Offline" : "outdated" === e ? "Reload" : "Not saved"
            }

            function f(e) {
                (!d(u.getState().trouble) || d(e)) && (u.setState({
                    trouble: e
                }), J(H(e)))
            }

            function h(e) {
                z = e, f("signed-out")
            }

            function m() {
                let {
                    trouble: e,
                    held: t
                } = u.getState();
                e && !t && J(H(e))
            }

            function p() {
                let {
                    trouble: e
                } = u.getState();
                !e || d(e) || J({
                    key: R,
                    icon: "saving",
                    line: "Auto-saving…",
                    ms: null
                })
            }

            function g() {
                let e = u.getState();
                if (!e.trouble || "outdated" === e.trouble) return;
                let t = W({
                        key: R,
                        icon: "saved",
                        line: "Auto-saved",
                        ms: 2500
                    }),
                    n = e.queue[0];
                n && n.key !== R ? u.setState({
                    trouble: null,
                    queue: [...e.queue.filter(e => e.key !== R), t]
                }) : (u.setState({
                    trouble: null
                }), J(t))
            }

            function v() {
                d(u.getState().trouble) || u.setState(e => ({
                    trouble: null,
                    queue: e.queue.filter(e => e.key !== R)
                }))
            }

            function y(e) {
                let t = u.getState();
                t.storageFull || (u.setState({
                    storageFull: !0
                }), t.trouble ? J(H(t.trouble)) : e ? J({
                    key: "storage",
                    icon: "storage",
                    line: "This browser’s storage is full",
                    detail: "Your edits still save to your account, so nothing is lost.",
                    ms: 1e4
                }) : J({
                    key: "storage",
                    icon: "storage",
                    line: "Not saved",
                    detail: "This browser’s storage is full, so keep this tab open.",
                    ms: 1e4
                }))
            }

            function b(e, t) {
                if (0 === e) return;
                let n = 1 === e,
                    i = "".concat(e, " edit").concat(n ? "" : "s");
                if ("elsewhere" === t) return void J({
                    key: "lost",
                    icon: "tab",
                    line: "".concat(i, " couldn’t be applied"),
                    detail: n ? "That part was deleted in another tab." : "Those parts were deleted in another tab.",
                    ...U
                });
                J({
                    key: "lost",
                    icon: "assistant",
                    line: "".concat(i, " couldn’t be kept"),
                    detail: n ? "".concat(r.B, " removed that part while you were editing it.") : "".concat(r.B, " removed those parts while you were editing them."),
                    ...U
                })
            }

            function w() {
                J({
                    key: "elsewhere",
                    icon: "tab",
                    line: "Changed somewhere else",
                    detail: "You’re seeing the latest version. Your last edits here weren’t kept.",
                    ...U
                })
            }

            function k() {
                f("outdated")
            }

            function x() {
                J({
                    key: "longer",
                    icon: "alert",
                    line: "Your file was longer than we could read",
                    detail: "Check the end of it for anything missing, and add it here.",
                    ms: null
                })
            }

            function S() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                e ? J({
                    key: "refused",
                    icon: "alert",
                    line: "Your resume is too large to save",
                    detail: "It’s back to its last saved version. A smaller photo usually fixes this.",
                    ...U
                }) : J({
                    key: "refused",
                    icon: "alert",
                    line: "That edit couldn’t be saved",
                    detail: "Your resume is back to its last saved version.",
                    ...U
                })
            }

            function E(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                J({
                    key: "photo",
                    icon: "photo",
                    ...{
                        refused: {
                            line: "Photo too large to save",
                            detail: t ? "Your previous photo is back." : "It was taken off your resume."
                        },
                        "too-large": {
                            line: "That photo is too large",
                            detail: "Try a different image."
                        },
                        unreadable: {
                            line: "That photo couldn’t be opened",
                            detail: "Use a JPG, PNG, WebP or GIF."
                        }
                    }[e],
                    ...U
                })
            }

            function A(e, t) {
                j = {
                    key: "copy",
                    icon: "copy",
                    line: t ? "This is a ".concat((0, a.x7)(t), " copy") : "You’re editing the copy",
                    detail: "Your original is unchanged.",
                    ms: 1e4,
                    row: e
                }
            }

            function T(e, t) {
                j = {
                    key: "chosen",
                    icon: "tab",
                    line: "".concat((0, a.x7)(t), " was chosen in another tab"),
                    ms: 1e4,
                    row: e
                }
            }
            let M = {
                unsaved: {
                    line: "Your last changes haven’t saved yet",
                    detail: "Try again once they have."
                },
                offline: {
                    line: "You’re offline",
                    detail: "Make a copy once you’re back online."
                },
                failed: "Couldn’t make a copy",
                unchanged: "Your resume is unchanged.",
                own: {
                    COPYING: "Your copy is still being made. Open your resumes in a moment.",
                    NOT_CHOSEN: "Choose a template for this resume first.",
                    TURN_RUNNING: "".concat(r.B, " is still replying. Try again once she’s done.")
                }
            };

            function O() {
                return (0, l.ST)() ? M.offline : M.unsaved
            }

            function F(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return "".concat(M.unchanged, " ").concat((0, l.s9)(e, t, { ...M.own,
                    ...n
                }))
            }

            function I() {
                J({
                    key: "copy",
                    icon: "saving",
                    line: "Making your copy…",
                    ms: null
                })
            }

            function N(e) {
                "unsaved" === e ? J({
                    key: "copy",
                    icon: "alert",
                    ...O(),
                    ...U
                }) : J({
                    key: "copy",
                    icon: "alert",
                    line: M.failed,
                    detail: e.detail,
                    ...U
                })
            }

            function D(e) {
                u.setState(t => {
                    var n;
                    return (null == (n = t.queue[0]) ? void 0 : n.key) === e ? {
                        queue: t.queue.slice(1)
                    } : t
                })
            }

            function _(e) {
                u.getState().held !== e && u.setState({
                    held: e
                })
            }
            let C = null,
                z = null,
                j = null;

            function L() {
                C && clearTimeout(C), C = setTimeout(() => {
                    C = null, u.setState({
                        queue: [],
                        trouble: null,
                        storageFull: !1,
                        held: !1
                    })
                }, 0)
            }

            function P(e) {
                if (C && clearTimeout(C), C = null, null === e) return;
                u.setState(t => t.queue.every(t => t.row === e) ? t : {
                    queue: t.queue.filter(t => t.row === e)
                });
                let t = j;
                j = null, (null == t ? void 0 : t.row) === e && J(t)
            }
            let R = "trouble",
                U = {
                    ms: null,
                    failure: !0
                },
                q = {
                    label: "Reload",
                    run: () => window.location.reload()
                };

            function H(e) {
                return "outdated" === e ? {
                    key: R,
                    icon: "alert",
                    line: "Reload to edit this resume",
                    detail: "It was made with a newer version of Hiregram than this page.",
                    ...U,
                    action: q
                } : "signed-out" === e ? {
                    key: R,
                    icon: "not-saved",
                    line: "Not saved",
                    detail: "Sign in again to save your edits. They’re kept in this browser until then.",
                    ...U,
                    action: null != z ? z : void 0
                } : u.getState().storageFull ? {
                    key: R,
                    icon: "storage",
                    line: "Not saved yet",
                    detail: "This browser’s storage is full too, so keep this tab open until it saves.",
                    ms: 1e4
                } : "offline" === e ? {
                    key: R,
                    icon: "offline",
                    line: "You’re offline",
                    detail: "Your edits are kept here and will save when you’re back online.",
                    ms: 1e4
                } : "account" === e ? {
                    key: R,
                    icon: "not-saved",
                    line: "Not saved yet",
                    detail: "Your account is still being set up. Your edits are kept here.",
                    ms: 1e4
                } : {
                    key: R,
                    icon: "not-saved",
                    line: "Not saved yet",
                    detail: "Your edits are kept here. Trying again shortly.",
                    ms: 1e4
                }
            }

            function J(e) {
                let t = "row" in e ? e : W(e);
                u.setState(e => {
                    let n = e.queue.filter(e => e.key !== t.key);
                    if (e.held) return {
                        queue: [...n, t]
                    };
                    let i = e.queue[0];
                    return {
                        queue: [t, ...n.filter(e => e !== i)]
                    }
                })
            }

            function W(e) {
                var t, n;
                return { ...e,
                    row: null != (n = null == (t = o.useEditor.getState().row) ? void 0 : t.id) ? n : null
                }
            }
        },
        64983: (e, t, n) => {
            n.d(t, {
                DN: () => P,
                Jn: () => U,
                Vm: () => z,
                iA: () => H,
                mA: () => R,
                uG: () => L
            });
            var i = n(74576),
                r = n(21745),
                o = n(84112),
                a = n(55033),
                l = n(47930),
                s = n(79232),
                d = n(41671),
                u = n(13049),
                c = n(41897),
                f = n(48264),
                h = n(12332),
                m = n(95249);
            let p = ["title", "basics", "sections", "footer"],
                g = ["name", "role", "photo", "details", "hiddenFields"],
                v = ["url", "shape", "zoom", "x", "y"],
                y = ["id", "label", "value", "url", "icon", "hidden"],
                b = ["id", "type", "title", "hidden"],
                w = ["id", "name", "skills", "hidden", "hiddenFields"],
                k = ["id", "name"],
                x = ["hidden", "hiddenFields"],
                S = ["template"];

            function E(e, t, n, i) {
                for (let r of Object.keys(e)) t.includes(r) || (delete e[r], i.push(n ? "".concat(n, ".").concat(r) : r))
            }

            function A(e, t, n) {
                if (!Array.isArray(e)) return void 0 !== e && n.push(t), [];
                let i = [];
                return e.forEach((e, r) => {
                    F(e) ? i.push(e) : n.push("".concat(t, ".").concat(r))
                }), i
            }

            function T(e, t, n) {
                return (!(0, a.d4)(t, e.id) || n.ids.has(e.id)) && (e.id = (0, a.Ld)(t)), n.ids.add(e.id), e.id
            }
            let M = ["id", "startDate", "endDate", "hidden", "hiddenFields"],
                O = e => "range" === i.AK[e].date,
                F = e => "object" == typeof e && null !== e && !Array.isArray(e),
                I = /\u0000|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,
                N = e => e.replace(I, e => 2 === e.length ? e : ""),
                D = e => "string" == typeof e ? N(e) : "",
                _ = /[\u0000-\u001f\u007f]/;

            function C(e) {
                let t = D(e).trim();
                return !t || _.test(t) ? "" : !(0, o.EV)(t) || /^(https?|mailto|tel):/i.test(t) ? t : ""
            }

            function z(e) {
                return !e.trim() || "" !== C(e)
            }

            function j(e) {
                var t;
                return "string" != typeof e ? "" : null != (t = (0, r.hz)(e)) ? t : ""
            }

            function L(e) {
                return e.some(e => !!("meta.template" === e || /^data\.sections\.sec_[0-9a-z]+$/.test(e)) || e.split(".").slice(0, -1).some(e => {
                    let t = a.Iu.exec(e);
                    return null !== t && null !== (0, f.F4)(t[1])
                }))
            }

            function P(e) {
                var t;
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = {
                        dropped: [],
                        sanitize: n.sanitize,
                        ids: new Set
                    };
                for (let n of (F(e.meta) || (e.meta = {}), F(e.data) || (e.data = (0, l.S1)()), F(e.theme) || (e.theme = (0, l.zQ)()), function(e, t) {
                        E(e, S, "meta", t.dropped);
                        let n = e.template;
                        F(n) && (0, l.sq)(n.id) ? (E(n, ["id", "version", "revision"], "meta.template", t.dropped), n.version = "number" == typeof n.version && Number.isInteger(n.version) && n.version > 0 ? n.version : (0, l.bL)(n.id), void 0 === n.revision || "number" == typeof n.revision && Number.isInteger(n.revision) && n.revision > 0 || (delete n.revision, t.dropped.push("meta.template.revision"))) : void 0 !== n && (delete e.template, t.dropped.push("meta.template"))
                    }(e.meta, a), function(e, t) {
                        E(e, p, "data", t.dropped);
                        let n = D(e.title).trim();
                        n ? e.title = n : delete e.title, F(e.basics) || (e.basics = (0, l.TV)());
                        let a = e.basics;
                        E(a, g, "data.basics", t.dropped), a.name = D(a.name), a.role = D(a.role);
                        let m = F(a.photo) && "string" == typeof a.photo.url && /^data:image\//i.test(a.photo.url) ? a.photo : null;
                        m ? (E(m, v, "data.basics.photo", t.dropped), "circle" !== m.shape && "rounded" !== m.shape && "square" !== m.shape && (m.shape = "circle"), m.zoom = J(m.zoom, 1, 3, 1), m.x = J(m.x, 0, 100, 50), m.y = J(m.y, 0, 100, 50), a.photo = m) : (void 0 !== a.photo && t.dropped.push("data.basics.photo"), delete a.photo, F(a.hiddenFields) && delete a.hiddenFields.photo);
                        let S = A(a.details, "data.basics.details", t.dropped);
                        for (let e of S) {
                            E(e, y, "data.basics.details.".concat(T(e, "dt", t)), t.dropped), "string" == typeof e.label && e.label.trim() ? e.label = N(e.label) : delete e.label, e.value = D(e.value);
                            let n = C(e.url);
                            n ? e.url = n : delete e.url, "string" == typeof e.icon && e.icon.trim() ? e.icon = N(e.icon.trim().slice(0, 40)) : delete e.icon, !0 !== e.hidden && delete e.hidden
                        }
                        a.details = S, (0, s.k4)(a, "basics"), F(e.footer) || (e.footer = (0, l.zB)());
                        let I = e.footer;
                        E(I, x, "data.footer", t.dropped), !0 !== I.hidden && delete I.hidden, (0, s.k4)(I, "footer");
                        let _ = [];
                        (Array.isArray(e.sections) ? e.sections : []).forEach((e, n) => {
                            let a = F(e) ? function(e, t) {
                                let n = e.type;
                                if (!(0, f.Bv)(n)) return null;
                                let a = "data.sections.".concat(T(e, "sec", t)),
                                    l = (0, f.oT)(n);
                                if (l) {
                                    E(e, [...b, "entries"], a, t.dropped), e.title = D(e.title), !0 !== e.hidden && delete e.hidden;
                                    let i = A(e.entries, "".concat(a, ".entries"), t.dropped);
                                    for (let e of i) ! function e(t, n, i, a) {
                                        var l, d, f;
                                        let h = "".concat(i, ".").concat(T(t, n.prefix, a)),
                                            m = (null == (l = (0, c.Ii)(n)) ? void 0 : l.shape) === "single" && !0 === t.current;
                                        for (let i of ((null == (d = (0, c.Ii)(n)) ? void 0 : d.shape) === "single" && delete t.current, E(t, ["id", "hidden", "hiddenFields", ...(0, c.y)(n)], h, a.dropped), n.fields)) switch (i.kind) {
                                            case "text":
                                                t[i.name] = D(t[i.name]);
                                                break;
                                            case "inline":
                                                t[i.name] = D(t[i.name]), a.sanitize && (t[i.name] = (0, u.$)(a.sanitize(t[i.name]), !0 === i.lines));
                                                break;
                                            case "date":
                                                {
                                                    let e = D(t.endDate),
                                                        n = (0, o.on)(e) ? "" : j(e),
                                                        a = null != (f = i.precision) ? f : "day";
                                                    if ("range" === i.shape) t.startDate = (0, r.uK)(j(t.startDate), a),
                                                    t.current = !0 === t.current || (0, o.on)(e),
                                                    t.endDate = t.current ? "" : (0, r.uK)(n, a);
                                                    else {
                                                        let i = m || (0, o.on)(e) || !n ? j(t.startDate) : n;
                                                        t.startDate = (0, r.uK)(i, a), t.endDate = ""
                                                    }
                                                    break
                                                }
                                            case "list":
                                                {
                                                    let n = A(t[i.name], "".concat(h, ".").concat(i.name), a.dropped);
                                                    for (let t of n) e(t, i.of, "".concat(h, ".").concat(i.name), a);t[i.name] = n
                                                }
                                        }!0 !== t.hidden && delete t.hidden, (0, s.z)(t, (0, c.Pb)(n))
                                    }(e, l.entries, "".concat(a, ".entries"), t);
                                    if ((0, h.Yu)(n))
                                        for (let t of i) {
                                            var m;
                                            (!0 === t.hidden || Object.keys(null != (m = t.hiddenFields) ? m : {}).length > 0) && (e.hidden = !0), delete t.hidden, delete t.hiddenFields
                                        }
                                    return e.entries = i, e
                                }
                                if (!(0, i.Mz)(n)) return null;
                                switch (E(e, [...b, "column", "summary" === n ? "description" : "entries"], a, t.dropped), e.title = D(e.title), !0 !== e.hidden && delete e.hidden, void 0 !== e.column && !(0, d.CT)(e.column) && (delete e.column, t.dropped.push("".concat(a, ".column"))), n) {
                                    case "summary":
                                        e.description = D(e.description), t.sanitize && (e.description = t.sanitize(e.description));
                                        break;
                                    case "skills":
                                        {
                                            let n = A(e.entries, "".concat(a, ".entries"), t.dropped);
                                            for (let e of n) {
                                                T(e, "sg", t), E(e, w, "".concat(a, ".entries.").concat(e.id), t.dropped), e.name = D(e.name), !0 !== e.hidden && delete e.hidden, (0, s.k4)(e, "skills");
                                                let n = A(e.skills, "".concat(a, ".entries.").concat(e.id, ".skills"), t.dropped);
                                                for (let i of n) T(i, "sk", t), E(i, k, "".concat(a, ".entries.").concat(e.id, ".skills.").concat(i.id), t.dropped), i.name = D(i.name);
                                                e.skills = n
                                            }
                                            e.entries = n;
                                            break
                                        }
                                    default:
                                        {
                                            let r = A(e.entries, "".concat(a, ".entries"), t.dropped);
                                            for (let e of r) {
                                                var p = "".concat(a, ".entries");
                                                T(e, (0, i.ls)(n), t);
                                                let r = (0, i.G8)(n);
                                                for (let i of (E(e, [...M, ...r, ...O(n) ? ["current"] : []], "".concat(p, ".").concat(e.id), t.dropped), r)) e[i] = D(e[i]);
                                                r.includes("url") && (e.url = C(e.url)), t.sanitize && (e.description = t.sanitize(e.description));
                                                let l = D(e.endDate);
                                                e.startDate = j(e.startDate), e.endDate = (0, o.on)(l) ? "" : j(l), O(n) ? (e.current = !0 === e.current || (0, o.on)(l), e.current && (e.endDate = "")) : (delete e.current, e.endDate = ""), !0 !== e.hidden && delete e.hidden, (0, s.k4)(e, n)
                                            }
                                            e.entries = r
                                        }
                                }
                                return e
                            }(e, t) : null;
                            a ? _.push(a) : t.dropped.push("data.sections.".concat(F(e) && "string" == typeof e.id ? e.id : n))
                        }), e.sections = U(_)
                    }(e.data, a), (t = e.data).sections = function(e, t) {
                        let n = e => (0, i.Mz)(e.type) && void 0 === e.column && null !== (0, l._R)(t, e.type);
                        return (0, l.b4)(t) && e.sections.some(n) ? { ...e,
                            sections: e.sections.map(e => n(e) ? { ...e,
                                column: (0, l._R)(t, e.type)
                            } : e)
                        } : e
                    }(t, (0, l._T)(e.meta)).sections, q(e.theme, (0, l._T)(e.meta)))) a.dropped.push(n);
                return a.dropped
            }

            function R(e, t, n) {
                let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                return (0, l.mA)(e) !== n && (0, l.b4)(n) ? { ...t,
                    sections: t.sections.map(e => {
                        var t;
                        return (0, i.Mz)(e.type) ? { ...e,
                            column: null != (t = r[e.id]) ? t : (0, l._R)(n, e.type)
                        } : e
                    })
                } : t
            }

            function U(e) {
                let t = e => {
                    var t, n;
                    return null != (n = null == (t = (0, f.oT)(e.type)) ? void 0 : t.pin) ? n : 1 / 0
                };
                return e.every((n, i) => 0 === i || t(e[i - 1]) <= t(n)) ? e : e.map((e, t) => ({
                    s: e,
                    i: t
                })).sort((e, n) => t(e.s) - t(n.s) || e.i - n.i).map(e => {
                    let {
                        s: t
                    } = e;
                    return t
                })
            }

            function q(e, t) {
                let n = (0, l.Kq)(t),
                    i = [];
                (function(e) {
                    let t = e.layout;
                    if (!F(t) || !("pageMargin" in t)) return;
                    let n = t.pageMargin;
                    F(t.margins) || "number" != typeof n || (t.margins = {
                        vertical: n,
                        horizontal: n
                    }), delete t.pageMargin
                })(e), E(e, [...Object.keys(n), "arrangements"], "theme", i),
                    function e(t, n, i, r, o) {
                        for (let [a, l] of Object.entries(n)) {
                            let n = "".concat(r, ".").concat(a);
                            if (!(0, m.b)(l)) {
                                F(t[a]) || (t[a] = {});
                                let r = t[a];
                                E(r, Object.keys(l), n, o), e(r, l, F(i[a]) ? i[a] : {}, n, o);
                                continue
                            }
                            t[a] = function(e, t, n) {
                                switch (e.kind) {
                                    case "enum":
                                    case "font":
                                        return "string" == typeof t && e.values.includes(t) ? t : n;
                                    case "number":
                                        return "number" == typeof t && Number.isFinite(t) ? Math.min(e.max, Math.max(e.min, t)) : n;
                                    case "boolean":
                                        return "boolean" == typeof t ? t : n;
                                    case "hex":
                                        return "string" == typeof t && /^#[0-9a-f]{6}$/i.test(t) ? t.toLowerCase() : n;
                                    default:
                                        return e
                                }
                            }(l, t[a], i[a])
                        }
                    }(e, n, (0, l.F0)(t), "theme", i);
                let r = F(e.arrangements) ? e.arrangements : {},
                    o = (0, l.Oh)(t);
                E(r, Object.keys(o), "theme.arrangements", i);
                let a = {};
                for (let e of Object.keys(o)) {
                    let n = r[e];
                    a[e] = "string" == typeof n && (0, l.l_)(t, e).includes(n) ? n : o[e]
                }
                return e.arrangements = a, i
            }

            function H(e) {
                if (!F(e)) return null;
                let t = {};
                for (let [n, i] of Object.entries(JSON.parse(JSON.stringify(e))))(0, l.sq)(n) && F(i) && (q(i, n), t[n] = i);
                return t
            }

            function J(e, t, n, i) {
                return Math.min(n, Math.max(t, "number" == typeof e && Number.isFinite(e) ? e : i))
            }
        },
        71620: (e, t, n) => {
            n.d(t, {
                WH: () => i,
                e1: () => r,
                jh: () => o
            });
            let i = 614400;

            function r(e) {
                let t = e.slice(0, 64).indexOf(","),
                    n = t >= 0 ? e.length - t - 1 : e.length,
                    i = n > 1 && e.endsWith("==") ? 2 : n > 0 && e.endsWith("=") ? 1 : 0;
                return Math.floor(3 * n / 4) - i
            }
            let o = 7
        },
        74361: (e, t, n) => {
            n.d(t, {
                VI: () => v,
                VK: () => w,
                ZE: () => b,
                _i: () => s,
                _n: () => g,
                c3: () => l,
                cQ: () => a,
                f: () => k,
                fD: () => S
            });
            var i = n(61277),
                r = n(47930),
                o = n(42149);

            function a(e) {
                return "summary" === e ? null : e
            }

            function l(e) {
                return "basics" === e ? "header" : e
            }
            let s = 96,
                d = e => ({
                    field: e,
                    anchor: "flow"
                }),
                u = e => ({
                    field: e,
                    anchor: "flow",
                    sep: !0
                }),
                c = e => ({
                    field: e,
                    anchor: "right"
                }),
                f = e => ({
                    field: e,
                    anchor: "center",
                    reserve: !0
                }),
                h = e => e.map(d),
                m = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : d;
                    return e[t] ? [n(e[t])] : []
                },
                p = {
                    experience: [{
                        id: "company-first",
                        label: "Company first",
                        hint: "Company with the dates at the right, role and location beneath",
                        rows: () => [
                            [d("organization"), c("dates")],
                            [d("position"), c("location")]
                        ]
                    }, {
                        id: "role-first",
                        label: "Role first",
                        hint: "Role with the dates at the right, company and location beneath",
                        rows: () => [
                            [d("position"), c("dates")],
                            [d("organization"), c("location")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Role, company, then the dates and location on one line",
                        rows: () => [
                            [d("position")],
                            [d("organization")],
                            [d("dates"), d("location")]
                        ]
                    }, {
                        id: "one-line",
                        label: "One line",
                        hint: "Company, role and location on one line, dates at the right",
                        rows: () => [
                            [d("organization"), u("position"), u("location"), c("dates")]
                        ]
                    }],
                    education: [{
                        id: "institution-first",
                        label: "Institution",
                        hint: "Institution with the dates at the right, degree and location beneath, then the GPA",
                        rows: () => [
                            [d("institution"), c("dates")],
                            [d("degree"), c("location")],
                            [d("gpa")]
                        ]
                    }, {
                        id: "degree-first",
                        label: "Degree first",
                        hint: "Degree with the dates at the right, institution and location beneath, then the GPA",
                        rows: () => [
                            [d("degree"), c("dates")],
                            [d("institution"), c("location")],
                            [d("gpa")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Institution, degree, then the dates, location and GPA on one line",
                        rows: () => [
                            [d("institution")],
                            [d("degree")],
                            [d("dates"), d("location"), d("gpa")]
                        ]
                    }, {
                        id: "compact",
                        label: "Compact",
                        hint: "Institution and location with the dates at the right, degree and GPA beneath",
                        rows: () => [
                            [d("institution"), u("location"), c("dates")],
                            [d("degree"), c("gpa")]
                        ]
                    }],
                    projects: [{
                        id: "date-right",
                        label: "Date right",
                        hint: "Project with its dates at the right",
                        rows: () => [
                            [d("name"), c("dates")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Project, dates on the line beneath",
                        rows: () => [
                            [d("name")],
                            [d("dates")]
                        ]
                    }, {
                        id: "inline",
                        label: "Inline",
                        hint: "Dates follow the project name on the same line",
                        rows: () => [
                            [d("name"), d("dates")]
                        ]
                    }],
                    achievements: [{
                        id: "date-right",
                        label: "Date right",
                        hint: "Title with its date at the right",
                        rows: (e, t) => t.has("title") ? [
                            [d("title")],
                            [d("description"), c("dates")]
                        ] : [
                            [d("title"), c("dates")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Title, date on the line beneath",
                        rows: () => [
                            [d("title")],
                            [d("dates")]
                        ]
                    }, {
                        id: "inline",
                        label: "Inline",
                        hint: "The date follows the title on the same line",
                        rows: () => [
                            [d("title"), u("dates")]
                        ]
                    }, {
                        id: "date-beside",
                        label: "Date beside",
                        hint: "Title on its own line, the date beside the body rather than above it",
                        rows: () => [
                            [d("title")],
                            [d("description"), c("dates")]
                        ]
                    }],
                    certifications: [{
                        id: "one-line",
                        label: "One line",
                        hint: "Certification and issuer on one line, date at the right",
                        rows: () => [
                            [d("name"), u("issuer"), c("dates")]
                        ]
                    }, {
                        id: "issuer-below",
                        label: "Issuer below",
                        hint: "Certification with the date at the right, issuer beneath",
                        rows: () => [
                            [d("name"), c("dates")],
                            [d("issuer")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Certification, issuer, then the date",
                        rows: () => [
                            [d("name")],
                            [d("issuer")],
                            [d("dates")]
                        ]
                    }, {
                        id: "date-below",
                        label: "Date below",
                        hint: "Certification and issuer on one line, date beneath",
                        rows: () => [
                            [d("name"), d("issuer")],
                            [d("dates")]
                        ]
                    }],
                    custom: [{
                        id: "title-first",
                        label: "Title first",
                        hint: "Title with the dates at the right, subtitle and location beneath",
                        rows: () => [
                            [d("title"), c("dates")],
                            [d("subtitle"), c("location")]
                        ]
                    }, {
                        id: "subtitle-first",
                        label: "Subtitle first",
                        hint: "Subtitle leads, title and location beneath",
                        rows: () => [
                            [d("subtitle"), c("dates")],
                            [d("title"), c("location")]
                        ]
                    }, {
                        id: "stacked",
                        label: "Stacked",
                        hint: "Title, subtitle, then the dates and location on one line",
                        rows: () => [
                            [d("title")],
                            [d("subtitle")],
                            [d("dates"), d("location")]
                        ]
                    }, {
                        id: "one-line",
                        label: "One line",
                        hint: "Title, subtitle and location on one line, dates at the right",
                        rows: () => [
                            [d("title"), u("subtitle"), u("location"), c("dates")]
                        ]
                    }],
                    skills: [{
                        id: "grouped",
                        label: "Grouped",
                        hint: "The group's name on its own line, its skills beneath it",
                        rows: () => []
                    }, {
                        id: "rows",
                        label: "Label rows",
                        hint: "The name in a column, the skills beside it, every row aligned",
                        rows: () => []
                    }, {
                        id: "bullets",
                        label: "Bullets",
                        hint: "The name, then one bullet per skill",
                        rows: () => []
                    }],
                    footer: [{
                        id: "split",
                        label: "Split",
                        hint: "Name at the left, page number in the middle, email at the right",
                        rows: () => [
                            [d("name"), f("pageNumber"), c("email")]
                        ]
                    }, {
                        id: "page-right",
                        label: "Page right",
                        hint: "Name and email at the left, page number at the right",
                        rows: () => [
                            [d("name"), d("email"), c("pageNumber")]
                        ]
                    }, {
                        id: "page-first",
                        label: "Page first",
                        hint: "Page number leads, name beside it, email at the right",
                        rows: () => [
                            [d("pageNumber"), d("name"), c("email")]
                        ]
                    }]
                };

            function g(e, t) {
                return "string" == typeof t && i.uv[e].includes(t)
            }

            function v(e, t) {
                var n;
                let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    r = w(e, i);
                return null != (n = r.find(e => e.id === t)) ? n : r[0]
            }
            let y = {
                above: "center",
                left: "flow",
                right: "right"
            };

            function b(e, t) {
                if (!t) return !1;
                let n = e.rows.flat().find(e => "photo" === e.field);
                return (!n || "center" === n.anchor) && !e.rows.some(e => e.some(e => "photo" !== e.field && "right" === e.anchor))
            }

            function w(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return "header" === e ? function(e) {
                    let t = t => e ? {
                        field: t,
                        anchor: "center"
                    } : d(t);
                    return [{
                        id: "stacked",
                        label: "Stacked",
                        hint: "Photo above the name, then the role and every detail on one line",
                        photo: "above",
                        rows: e => [
                            [t("name")],
                            [t("role")], h(e)
                        ]
                    }, {
                        id: "two-lines",
                        label: "Two lines",
                        hint: "Photo above the name, details split over two lines: the first two, then the rest",
                        photo: "above",
                        rows: e => [
                            [t("name")],
                            [t("role")], h(e.slice(0, 2)), h(e.slice(2))
                        ]
                    }, {
                        id: "name-left",
                        label: "Name left",
                        hint: "Photo at the right, the role next to the name, the first two details on lines of their own beneath",
                        photo: "right",
                        rows: e => [
                            [d("name"), d("role")], m(e, 0), m(e, 1), h(e.slice(2))
                        ]
                    }, {
                        id: "contacts-right",
                        label: "Contacts right",
                        hint: "Photo beside the name, the first two details out at the right margin, the rest beneath",
                        photo: "left",
                        rows: (e, t) => t.has("role") ? [
                            [d("name"), ...m(e, 0, c)],
                            [...h(e.slice(2)), ...m(e, 1, c)]
                        ] : [
                            [d("name"), ...m(e, 0, c)],
                            [d("role"), ...m(e, 1, c)], h(e.slice(2))
                        ]
                    }, {
                        id: "logo-banner",
                        label: "Crest banner",
                        hint: "The crest at the left, the name centred, the role over the first detail at the right, drawn as the role is",
                        rows: e => [
                            [f("name"), c("role")], m(e, 0, e => ({ ...c(e),
                                as: "role"
                            }))
                        ]
                    }]
                }(t) : p[e]
            }

            function k(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    i = (0, r.l_)(t, e);
                return w(e, n).filter(e => i.includes(e.id))
            }
            let x = new Set;

            function S(e, t) {
                var n;
                let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : x,
                    a = t.rows(i, r).map(e => e.map(e => ({ ...e
                    })));
                return "basics" === e && a.unshift([{
                    field: "photo",
                    anchor: y[null != (n = t.photo) ? n : "above"]
                }]), (0, o.aU)(e, {
                    rows: a
                }, i)
            }
        },
        74576: (e, t, n) => {
            n.d(t, {
                AK: () => l,
                BX: () => f,
                FX: () => h,
                G8: () => m,
                Mz: () => c,
                Ym: () => d,
                fS: () => u,
                ls: () => p,
                yk: () => s
            });
            let i = e => ({
                    name: e,
                    kind: "text"
                }),
                r = {
                    name: "url",
                    kind: "url"
                },
                o = {
                    name: "dates",
                    kind: "date"
                },
                a = {
                    name: "description",
                    kind: "rich"
                },
                l = {
                    summary: {
                        id: "summary",
                        label: "Summary",
                        fields: [a],
                        date: "none"
                    },
                    experience: {
                        id: "experience",
                        label: "Experience",
                        idPrefix: "exp",
                        fields: [i("organization"), i("position"), i("location"), o, r, a],
                        date: "range"
                    },
                    education: {
                        id: "education",
                        label: "Education",
                        idPrefix: "edu",
                        fields: [i("institution"), i("degree"), i("location"), o, i("gpa"), r, a],
                        date: "range"
                    },
                    skills: {
                        id: "skills",
                        label: "Skills",
                        fields: [{
                            name: "groups",
                            kind: "items"
                        }],
                        date: "none"
                    },
                    projects: {
                        id: "projects",
                        label: "Projects",
                        idPrefix: "prj",
                        fields: [i("name"), o, r, a],
                        date: "range"
                    },
                    achievements: {
                        id: "achievements",
                        label: "Achievements",
                        idPrefix: "ach",
                        fields: [i("title"), o, r, a],
                        date: "single"
                    },
                    certifications: {
                        id: "certifications",
                        label: "Certifications",
                        idPrefix: "cert",
                        fields: [i("name"), i("issuer"), o, r, a],
                        date: "single"
                    },
                    custom: {
                        id: "custom",
                        label: "Custom Section",
                        idPrefix: "cst",
                        fields: [i("title"), i("subtitle"), i("location"), o, r, a],
                        date: "range"
                    }
                },
                s = Object.keys(l),
                d = s.filter(e => l[e].fields.some(e => "rich" === e.kind)),
                u = e => d.includes(e);

            function c(e) {
                return "string" == typeof e && s.includes(e)
            }

            function f(e) {
                return "summary" !== e && "skills" !== e
            }

            function h(e) {
                return l[e].fields.filter(e => "url" !== e.kind).map(e => e.name)
            }

            function m(e) {
                return l[e].fields.filter(e => "text" === e.kind || "url" === e.kind || "rich" === e.kind).map(e => e.name)
            }

            function p(e) {
                return l[e].idPrefix
            }
        },
        78083: (e, t, n) => {
            n.d(t, {
                kQ: () => d,
                q8: () => l,
                ys: () => r
            });
            var i = n(79232);

            function r(e, t) {
                var n;
                let i = null == (n = e.title) ? void 0 : n.trim();
                if (i) return i;
                let r = e.basics.name.trim();
                if (r) return s(r);
                let d = (null != t ? t : "").replace(o, "").replace(u, "").replace(/[_\-.]+/g, " ").replace(/\s+/g, " ").trim();
                return d ? function(e) {
                    let t = s(e);
                    return (t !== e ? t.split(" ") : e.split(" ").map(e => e === e.toLowerCase() && e !== e.toUpperCase() ? s(e) : e)).map(e => a.has(e.toUpperCase()) ? e.toUpperCase() : e).join(" ")
                }(d) : l
            }
            let o = /\.(pdf|docx?|txt|rtf|odt)$/i,
                a = new Set(["CV", "SDE", "SWE", "PM", "QA", "UI", "UX", "ML", "AI", "HR", "MBA"]),
                l = "Untitled";

            function s(e) {
                let t = e.toUpperCase(),
                    n = e.toLowerCase();
                return t === n || e !== t && e !== n ? e : e.replace(/İ/g, "i").toLowerCase().replace(RegExp("(^|[\\s\\-'’.(])(\\p{L})", "gu"), (e, t, n) => t + n.toUpperCase())
            }

            function d(e) {
                let t = (function(e) {
                    var t;
                    let n = (null != (t = e.title) ? t : "").replace(u, "").trim();
                    return n && n.toLowerCase() !== l.toLowerCase() ? n : s((0, i.HD)(e.basics)) || l
                })(e).replace(/[\\/:*?"<>|]/g, " ").replace(/[\u2012-\u2015\u2212]/g, "-").split(/\s+/).filter(Boolean);
                return t.length > 0 ? t.join(" ") : l
            }
            let u = /\s*\([1-9]\d?\)$/
        },
        79232: (e, t, n) => {
            n.d(t, {
                C8: () => u,
                D: () => k,
                HD: () => c,
                M6: () => y,
                PU: () => b,
                Rv: () => a,
                SP: () => m,
                TF: () => l,
                UX: () => v,
                Uh: () => h,
                X7: () => w,
                _5: () => f,
                _p: () => g,
                hU: () => function e(t, n) {
                    for (let r of n.fields)
                        if ("list" === r.kind) {
                            if (!(0, i.LU)(t, r).every(t => e(t, r.of))) return !1
                        } else if (b(t, r.name)) return !1;
                    return !0
                },
                k4: () => s,
                oN: () => p,
                z: () => d
            });
            var i = n(41897);
            n(48264);
            var r = n(42149),
                o = n(12757);
            let a = {
                basics: r.z1.basics,
                footer: r.z1.footer,
                summary: [],
                experience: r.z1.experience,
                education: r.z1.education,
                skills: ["name", "skills"],
                projects: r.z1.projects,
                achievements: r.z1.achievements,
                certifications: r.z1.certifications,
                custom: r.z1.custom
            };

            function l(e, t) {
                return a[e].includes(t)
            }

            function s(e, t) {
                d(e, a[t])
            }

            function d(e, t) {
                let n = e.hiddenFields;
                if (void 0 !== n) {
                    if ("object" != typeof n || null === n || Array.isArray(n)) return void delete e.hiddenFields;
                    for (let e of Object.keys(n)) !0 === n[e] && t.includes(e) || delete n[e];
                    0 === Object.keys(n).length && delete e.hiddenFields
                }
            }

            function u(e, t) {
                var n;
                return !(null == e || null == (n = e.hiddenFields) ? void 0 : n[t])
            }

            function c(e) {
                return u(e, "name") ? e.name.trim() : ""
            }

            function f(e, t, n) {
                if (n) {
                    if (!e.hiddenFields) return;
                    delete e.hiddenFields[t], 0 === Object.keys(e.hiddenFields).length && delete e.hiddenFields;
                    return
                }
                null != e.hiddenFields || (e.hiddenFields = {}), e.hiddenFields[t] = !0
            }

            function h(e, t, n) {
                let i = t.filter(t => !u(e, t) && !b(e, t));
                for (let t of (n(e), i)) b(e, t) && f(e, t, !0)
            }

            function m(e) {
                return !(null == e ? void 0 : e.hidden)
            }

            function p(e, t) {
                t ? delete e.hidden : e.hidden = !0
            }

            function g(e, t, n) {
                for (let i of e) f(i, t, n)
            }

            function v(e, t) {
                return e.some(e => u(e, t))
            }

            function y(e, t, n, i) {
                let r = n.filter(e => !u(t, e) && !b(t, e));
                for (let n of (i(t), r)) b(t, n) && (v(e, n) ? f(t, n, !0) : g(e, n, !0))
            }

            function b(e, t) {
                if ("dates" === t) return !!(e.startDate || e.endDate || e.current);
                let n = e[t];
                return Array.isArray(n) ? n.some(e => "string" != typeof(null == e ? void 0 : e.name) || e.name.trim().length > 0) : "string" == typeof n && ("description" === t ? !(0, o.lS)(n) : n.trim().length > 0)
            }

            function w(e, t) {
                if (!t.fields.some(e => "date" === e.kind)) return null;
                let n = (0, i.NM)(t).find(e => e.sharesDates && e.of.fields.some(e => "date" === e.kind));
                return n ? u(e, "dates") && b(e, "dates") ? "self" : (0, i.LU)(e, n).some(e => m(e) && u(e, "dates") && b(e, "dates")) ? "children" : u(e, "dates") ? "self" : "children" : null
            }

            function k(e, t) {
                return a[e].every(e => !b(t, e))
            }
        },
        80569: (e, t, n) => {
            n.d(t, {
                Si: () => u,
                W0: () => f,
                YH: () => l,
                fW: () => d,
                hN: () => s,
                jk: () => c
            });
            var i = n(55033),
                r = n(8229),
                o = n(64257),
                a = n(60387);

            function l(e, t) {
                return S(async n => {
                    let i = await
                    function(e, t) {
                        let n = v.get(t),
                            i = () => n ? p(n.box) : void 0;
                        return e ? new Promise(o => {
                            try {
                                let l = e.transaction(h, "readonly").objectStore(h).get(t);
                                l.onsuccess = () => {
                                    let e = l.result;
                                    if (!n) return o(e);
                                    let t = g(e) ? k(e) : null;
                                    if (void 0 !== n.disk && n.disk !== t) {
                                        n.disk = t;
                                        let i = g(e) && e.user === n.box.user ? (0, r.heldFrom)(e, e.v) : null;
                                        i && (n.box = { ...n.box,
                                            ...(0, a.oR)(i, n.box).held
                                        })
                                    }
                                    o(i())
                                }, l.onerror = () => {
                                    var e;
                                    return o(null != (e = i()) ? e : m)
                                }
                            } catch (e) {
                                var l;
                                o(null != (l = i()) ? l : m)
                            }
                        }) : Promise.resolve(i())
                    }(n, t);
                    if (i === m) throw Error("The box of ".concat(t, " could not be read."));
                    if (!g(i) || i.user !== e) return null;
                    let o = (0, r.heldFrom)(i, i.v);
                    return o ? { ...o,
                        id: t,
                        user: e,
                        at: i.at,
                        mark: k(i)
                    } : (d(t, k(i)), null)
                }, () => {
                    throw Error("The box of ".concat(t, " did not answer."))
                })
            }

            function s(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, i.Ld)("box"),
                    r = {
                        id: e.id,
                        user: e.user,
                        at: e.at,
                        mark: n,
                        v: o.m,
                        row: e.row,
                        acked: e.acked,
                        unanswered: e.unanswered,
                        meta: e.meta,
                        data: e.data,
                        theme: e.theme
                    };
                return S(n => E(n, e.id, t, r), () => (v.set(e.id, {
                    box: p(r)
                }), {
                    inMemory: !0,
                    written: !0
                }))
            }

            function d(e, t) {
                return S(n => E(n, e, t, null), () => ({
                    inMemory: !1,
                    written: !1
                })).then(e => {
                    let {
                        written: t
                    } = e;
                    return {
                        written: t
                    }
                })
            }

            function u(e) {
                return S(async t => {
                    var n;
                    let i = new Map((await ((n = t) ? new Promise(e => {
                        try {
                            let t = n.transaction(h, "readonly").objectStore(h).getAll();
                            t.onsuccess = () => e(t.result.filter(g)), t.onerror = () => e([])
                        } catch (t) {
                            e([])
                        }
                    }) : Promise.resolve([]))).map(e => [e.id, e]));
                    for (let [e, {
                            box: t
                        }] of v) i.set(e, t);
                    return [...i.values()].filter(t => t.user === e).sort((e, t) => e.at - t.at).map(e => e.id)
                }, () => [])
            }

            function c(e) {
                return S(async t => {
                    for (let [t, {
                            box: n
                        }] of v) n.user !== e && v.delete(t);
                    t && await new Promise(n => {
                        try {
                            let i = t.transaction(h, "readwrite"),
                                r = i.objectStore(h).openCursor();
                            r.onsuccess = () => {
                                let t = r.result;
                                t && (g(t.value) && t.value.user === e || t.delete(), t.continue())
                            }, i.oncomplete = i.onabort = () => n()
                        } catch (e) {
                            n()
                        }
                    })
                })
            }

            function f() {
                return !y
            }
            let h = "boxes",
                m = Symbol("unreadable"),
                p = e => "function" == typeof structuredClone ? structuredClone(e) : JSON.parse(JSON.stringify(e)),
                g = e => "object" == typeof e && null !== e && "string" == typeof e.id && "string" == typeof e.user && "number" == typeof e.at && "number" == typeof e.v,
                v = new Map,
                y = !1,
                b = Promise.resolve(),
                w = null,
                k = e => "string" == typeof e.mark ? e.mark : "",
                x = (e, t) => void 0 === t || (g(e) ? k(e) === t : null === t);

            function S(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => void 0,
                    n = b.then(A).then(n => new Promise((i, r) => {
                        let o = setTimeout(() => {
                            try {
                                i(t())
                            } catch (e) {
                                r(e)
                            }
                        }, 3e3);
                        Promise.resolve().then(() => e(n)).then(i, r).finally(() => clearTimeout(o))
                    }));
                return b = n.catch(() => void 0), n
            }

            function E(e, t, n, i) {
                let r = {
                        inMemory: !1,
                        written: !1
                    },
                    o = v.get(t);
                if (!e) return x(null == o ? void 0 : o.box, n) ? (i ? v.set(t, {
                    box: p(i)
                }) : v.delete(t), Promise.resolve({
                    inMemory: null !== i,
                    written: !0
                })) : Promise.resolve(r);
                let a = n;
                if (o && void 0 !== n) {
                    if (!x(o.box, n) || void 0 === o.disk) return Promise.resolve(r);
                    a = o.disk
                }
                return new Promise(n => {
                    let o, l = !0,
                        s = () => {
                            if (!i || !l) return r;
                            try {
                                return v.set(t, {
                                    box: p(i),
                                    disk: void 0 !== o ? o : a
                                }), {
                                    inMemory: !0,
                                    written: !0
                                }
                            } catch (e) {
                                return r
                            }
                        };
                    try {
                        let d = e.transaction(h, "readwrite"),
                            u = d.objectStore(h),
                            c = e => {
                                var n;
                                l = e, e && i ? u.put(i) : e && u.delete(t), null == (n = d.commit) || n.call(d)
                            },
                            f = u.get(t);
                        f.onsuccess = () => {
                            o = g(f.result) ? k(f.result) : null, c(x(f.result, a))
                        }, f.onerror = e => {
                            e.preventDefault(), c(void 0 === a)
                        }, d.oncomplete = () => {
                            l && v.delete(t), n(l ? {
                                inMemory: !1,
                                written: !0
                            } : r)
                        }, d.onabort = () => n(s())
                    } catch (e) {
                        n(s())
                    }
                })
            }

            function A() {
                return null != w || (w = new Promise(e => {
                    let t, n = () => {
                        y = !0, e(null)
                    };
                    if ("undefined" == typeof indexedDB) return n();
                    try {
                        t = indexedDB.open("resume-studio-boxes", 1)
                    } catch (e) {
                        return n()
                    }
                    let i = !1,
                        r = t => {
                            if (i) return void(null == t || t.close());
                            i = !0, clearTimeout(o), t ? e(t) : n()
                        },
                        o = setTimeout(() => r(null), 3e3);
                    t.onupgradeneeded = () => t.result.createObjectStore(h, {
                        keyPath: "id"
                    }), t.onsuccess = () => {
                        let e = t.result;
                        e.onversionchange = () => {
                            e.close(), y = !0, w = Promise.resolve(null)
                        }, r(e)
                    }, t.onerror = () => r(null), t.onblocked = () => r(null)
                })), w
            }
        },
        81857: (e, t, n) => {
            n.d(t, {
                S0: () => h,
                Z1: () => m,
                __: () => d,
                eC: () => c,
                q5: () => u,
                zt: () => f
            });
            var i = n(53398),
                r = n(55033),
                o = n(8229),
                a = n(80569),
                l = n(60387),
                s = n(64705);

            function d(e) {
                if (p === e) return;
                p = e, (0, a.jk)(e), v || (v = !0, o.useEditor.subscribe(x), (0, o.onCacheWritten)(E));
                let t = (0, l.Le)(o.useEditor.getState());
                t && !g && S(t.row.id, {
                    slice: t,
                    at: (0, o.cachedAt)()
                })
            }

            function u(e) {
                return (null == g ? void 0 : g.id) === e ? g.ready : Promise.resolve()
            }

            function c(e) {
                return null === p || (null == g ? void 0 : g.id) === e && g.owned
            }
            async function f(e, t) {
                let n = k();
                return n ? await n.request(w(e), {
                    mode: "shared"
                }, t) : t()
            }
            async function h(e, t) {
                let n = k();
                if (!n) return null;
                let i = w(e),
                    r = async () => {
                        var e;
                        return (null != (e = (await n.query()).pending) ? e : []).some(e => e.name === i)
                    };
                return await n.request(i, {
                    mode: "exclusive",
                    ifAvailable: !0
                }, e => e ? t(r) : null)
            }

            function m(e) {
                return b.add(e), () => void b.delete(e)
            }
            let p = null,
                g = null,
                v = !1,
                y = new Map,
                b = new Set,
                w = e => "rs-row:".concat(e),
                k = () => "undefined" != typeof navigator && navigator.locks ? navigator.locks : null;

            function x(e, t) {
                var n, i, r, o;
                if (g && g.id === (null == (n = e.row) ? void 0 : n.id) && e.row.id === (null == (i = t.row) ? void 0 : i.id) && (e.past !== t.past || e.future !== t.future) && e.past.length + e.future.length > 0 && (g.changed = !0), (null == (r = e.row) ? void 0 : r.id) !== (null == (o = t.row) ? void 0 : o.id) && g) {
                    let n = g;
                    g = null,
                        function(e, t, n) {
                            if (!n) {
                                var i;
                                e.abort.abort(), null == (i = e.release) || i.call(e);
                                return
                            }
                            let r = p,
                                o = e.owned ? O(e, T(e, t, Date.now(), r)) : (async () => {
                                    var n, i;
                                    await e.ready;
                                    let o = e.changed ? t : e.local ? null != (i = null == (n = e.winner) ? void 0 : n.held) ? i : e.local.slice : null;
                                    await O(e, o ? T(e, o, Date.now(), r) : A)
                                })();
                            y.set(e.id, o), o.then(() => {
                                y.get(e.id) === o && y.delete(e.id)
                            })
                        }(n, (0, l.Le)(t), null !== e.row)
                }
                e.row && e.acked && (null == g ? void 0 : g.id) !== e.row.id && S(e.row.id, null)
            }

            function S(e, t) {
                let n = {
                    id: e,
                    local: t,
                    owned: !1,
                    seen: null,
                    changed: !1,
                    ready: Promise.resolve(),
                    abort: new AbortController
                };
                g = n, n.ready = (async () => {
                    try {
                        var t;
                        await y.get(e);
                        let d = await
                        function(e, t) {
                            let n = k();
                            return n ? new Promise(i => {
                                n.request(w(e), {
                                    mode: "shared",
                                    signal: t
                                }, () => new Promise(e => i(e))).catch(() => i(null))
                            }) : Promise.resolve(() => {})
                        }(e, n.abort.signal);
                        if (n.abort.signal.aborted) return null == d ? void 0 : d();
                        n.release = null != d ? d : void 0;
                        let u = p ? await (0, a.YH)(p, e).catch(() => void 0) : null;
                        if (void 0 === u) {
                            n.blind = !0, n.seen = !1;
                            return
                        }
                        n.seen = u ? null != (t = u.mark) ? t : "" : null, n.winner = function(e, t) {
                            if (e.local) {
                                let n = e.local;
                                return t && t.at >= n.at ? {
                                    held: t,
                                    lost: 0,
                                    superseded: 0
                                } : t ? (T(e, n.slice, n.at), null) : (0, a.W0)() ? function(e) {
                                    let t = (0, i.Zt)((0, l.KF)(e.acked, e.unanswered, e.meta), (0, l.Z7)({
                                        data: e.data,
                                        theme: e.theme
                                    }, e.meta));
                                    return t.length > 0 ? {
                                        held: { ...e,
                                            unanswered: [...e.unanswered, {
                                                key: (0, r.Ld)("save"),
                                                ops: t
                                            }]
                                        },
                                        lost: 0,
                                        superseded: 0
                                    } : null
                                }(n.slice) : null
                            }
                            let n = (0, l.Le)(o.useEditor.getState());
                            if (!t || (null == n ? void 0 : n.row.id) !== e.id) return null;
                            if (t.row.revision > n.row.revision) return {
                                held: t,
                                lost: 0,
                                superseded: 0
                            };
                            let {
                                doc: s,
                                lost: d,
                                superseded: u
                            } = (0, l.vE)(t, n.acked, n.row.revision), c = (0, l.Z7)(s, n.meta);
                            return {
                                held: { ...n,
                                    unanswered: [],
                                    data: c.data,
                                    theme: c.theme
                                },
                                lost: d,
                                superseded: u
                            }
                        }(n, u), g === n && n.winner && ((0, s.s)(n.winner.lost, "elsewhere"), n.winner.superseded > 0 && (0, s.sv)(), o.useEditor.getState().restored(n.winner.held))
                    } catch (e) {} finally {
                        n.abort.signal.aborted || (n.owned = !0)
                    }
                })()
            }

            function E(e, t) {
                var n;
                let i = g;
                null !== p && (null == i ? void 0 : i.owned) && (null == (n = e.row) ? void 0 : n.id) === i.id && T(i, (0, l.Le)(e), t)
            }
            let A = Promise.resolve({
                inMemory: !1
            });

            function T(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : p;
                if (e.unblinding) return e.unblinding.then(() => T(e, g === e ? (0, l.Le)(o.useEditor.getState()) : t, n, i));
                if (null === i || !e.changed && !1 === e.seen) return A;
                if (e.blind) return e.unblinding = M(e, i).finally(() => e.unblinding = void 0), T(e, t, n, i);
                e.carry && t && (t = (0, l.oR)(e.carry, t).held);
                let s = e.seen,
                    d = e.changed || !1 === s ? void 0 : s,
                    u = t => n => {
                        n.written || e.seen !== t || (e.seen = !1)
                    };
                if (t && (0, l.Fr)(t)) {
                    let o = (0, r.Ld)("box");
                    return e.seen = o, (0, a.hN)({ ...t,
                        id: e.id,
                        user: i,
                        at: n
                    }, d, o).then(e => (u(o)(e), e))
                }
                return null === s || !1 === s || (e.seen = null, (0, a.fW)(e.id, s).then(u(null))), A
            }
            async function M(e, t) {
                var n;
                e.blind = !1;
                let i = await (0, a.YH)(t, e.id).catch(() => void 0);
                if (void 0 === i || (e.seen = i ? null != (n = i.mark) ? n : "" : null, !i || !(0, l.Fr)(i))) return;
                let r = (0, l.Le)(o.useEditor.getState());
                if (g !== e || (null == r ? void 0 : r.row.id) !== e.id) {
                    e.carry = i;
                    return
                }
                let d = (0, l.oR)(i, r);
                (0, s.s)(d.lost, "elsewhere"), d.superseded > 0 && (0, s.sv)(), d.held.row === r.row ? o.useEditor.getState().settled({
                    id: e.id,
                    doc: {
                        data: d.held.data,
                        theme: d.held.theme
                    }
                }) : o.useEditor.getState().restored(d.held)
            }
            async function O(e, t) {
                try {
                    (await t).inMemory && (0, s.uo)((0, a.W0)() && null !== k())
                } finally {
                    var n;
                    null == (n = e.release) || n.call(e), b.forEach(e => e())
                }
            }
        },
        84112: (e, t, n) => {
            function i(e) {
                let t = (e || "").trim();
                if (t) return l(t) ? t : "https://".concat(t)
            }

            function r(e) {
                return e.trim().replace(/^(?:https?:\/\/|mailto:|tel:)/i, "").replace(/^www\./i, "").replace(/\/+$/, "")
            }
            n.d(t, {
                Dw: () => r,
                EV: () => l,
                jd: () => i,
                on: () => d
            }), n(21745);
            let o = /^[a-z][a-z0-9+.-]*:/i,
                a = /^(?:localhost|[a-z0-9-]+(?:\.[a-z0-9-]+)+):\d{1,5}(?:[/?#]|$)/i;

            function l(e) {
                return o.test(e) && !a.test(e)
            }
            let s = /^(present|current|now|ongoing)$/i;

            function d(e) {
                return s.test((e || "").trim())
            }
        },
        85073: (e, t, n) => {
            n.d(t, {
                $H: () => l,
                Gu: () => s,
                V3: () => a,
                xg: () => o
            });
            var i = n(5761);
            let r = "".concat(i.COMPACT_QUERY, " and (min-height: 520px) and (orientation: portrait)"),
                o = () => window.matchMedia("(min-width: 1024px) and (min-height: 600px) and (pointer: fine)").matches ? "wide" : window.matchMedia(r).matches ? "compact" : null,
                a = () => null !== o(),
                l = "[@media(min-width:1024px)_and_(min-height:600px)_and_(pointer:fine),(max-width:1023.98px)_and_(min-height:520px)_and_(orientation:portrait)]:inline-flex",
                s = "[@media(min-width:1024px)_and_(min-height:600px)_and_(pointer:fine),(max-width:1023.98px)_and_(min-height:520px)_and_(orientation:portrait)]:hidden"
        },
        86453: (e, t, n) => {
            n.d(t, {
                $: () => o
            });
            var i = n(53398),
                r = n(3070);

            function o(e) {
                var t, n, o, a;
                let l = document.activeElement;
                if (!(l instanceof HTMLElement)) return;
                let s = l.isContentEditable ? l : l.closest("[".concat(r.D, "]")) ? document.querySelector("[".concat(r._, "]")) : null;
                if (!s) return;
                let d = Array.isArray(e) ? e.filter(i.sA) : [];
                if (!s.closest(".resume-doc")) {
                    d.length > 0 && l.blur();
                    return
                }
                let u = (null != (a = null != (o = s.dataset.editId) ? o : null == (t = s.closest("[data-edit-id]")) ? void 0 : t.dataset.editId) ? a : "").split(":"),
                    c = u[0],
                    f = (null == (n = (0, i.zK)(c)) ? void 0 : n.kind) === "group",
                    h = d.some(e => "insert" === e.op || "remove" === e.op || "move" === e.op),
                    m = d.some(e => {
                        var t;
                        if ("string" != typeof e.path) return !1;
                        let n = e.path.split(".")[0];
                        return u.includes(n) || f && (null == (t = (0, i.zK)(n)) ? void 0 : t.kind) === "skill" || "header" === c && e.path.startsWith("data.basics") || e.path.startsWith("theme.")
                    });
                (h || m) && l.blur()
            }
        },
        86457: (e, t, n) => {
            n.d(t, {
                Bd: () => j,
                Bx: () => P,
                I7: () => u,
                JG: () => I,
                P8: () => N,
                Qh: () => w,
                UA: () => F,
                Vl: () => _,
                YX: () => R,
                ZG: () => c,
                _5: () => y,
                fR: () => T,
                jz: () => L,
                op: () => D,
                qp: () => d,
                vM: () => C,
                x5: () => O
            });
            var i = n(78083),
                r = n(71620),
                o = n(47930),
                a = n(48264),
                l = n(92077),
                s = n(71140);
            let d = e => 404 === e.status && "NOT_FOUND" === e.code,
                u = e => 0 === e.status || e.status >= 500 || "BAD_ACK" === e.code;

            function c(e) {
                var t;
                return (null == (t = e.title) ? void 0 : t.trim()) || i.q8
            }
            let f = e => "string" == typeof e.error && "string" == typeof e.code ? e.code : "HTTP",
                h = (e, t) => "string" == typeof e.error ? e.error : "string" == typeof e.message ? "".concat(t, ": ").concat(e.message) : "status ".concat(t),
                m = {
                    ok: !1,
                    status: 0,
                    code: "NETWORK",
                    detail: "no answer"
                },
                p = {
                    ok: !1,
                    status: 0,
                    code: "ABORTED",
                    detail: "aborted by the caller"
                },
                g = {
                    ok: !1,
                    status: 0,
                    code: "TIMEOUT",
                    detail: "no answer in time"
                },
                v = null;

            function y(e) {
                v = e
            }

            function b(e, t) {
                return new Promise((n, i) => {
                    null == t || t.addEventListener("abort", i, {
                        once: !0
                    }), e().then(n, i)
                }).catch(e => {
                    let t = null == e ? void 0 : e.status;
                    if ("number" == typeof t && t >= 400 && t < 500) return null;
                    throw e
                })
            }
            async function w(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = await fetch(e, t),
                    i = v;
                if (401 !== n.status || !i || t.keepalive) return n;
                let r = await b(i, t.signal);
                if (!r) return n;
                let o = new Headers(t.headers);
                return o.set("authorization", "Bearer ".concat(r)), fetch(e, { ...t,
                    headers: o
                })
            }
            async function k(e, t, n) {
                let i = function(e, t) {
                    if (null === t) return {
                        signal: null != e ? e : void 0,
                        timedOut: () => !1,
                        done: () => {}
                    };
                    let n = new AbortController,
                        i = !1,
                        r = setTimeout(() => {
                            i = !0, n.abort()
                        }, t),
                        o = () => n.abort();
                    return (null == e ? void 0 : e.aborted) ? n.abort() : null == e || e.addEventListener("abort", o, {
                        once: !0
                    }), {
                        signal: n.signal,
                        timedOut: () => i,
                        done: () => {
                            clearTimeout(r), null == e || e.removeEventListener("abort", o)
                        }
                    }
                }(t.signal, n);
                try {
                    var r, o;
                    let n;
                    try {
                        n = await fetch(e, { ...t,
                            signal: i.signal
                        });
                        let r = v;
                        if (401 === n.status && r && !t.keepalive) {
                            let o = await b(r, i.signal);
                            if (o) {
                                let r = new Headers(t.headers);
                                r.set("authorization", "Bearer ".concat(o)), n = await fetch(e, { ...t,
                                    headers: r,
                                    signal: i.signal
                                })
                            }
                        }
                    } catch (e) {
                        if (i.timedOut()) return g;
                        return (null == (r = t.signal) ? void 0 : r.aborted) ? p : m
                    }
                    let a = null;
                    try {
                        a = await n.json()
                    } catch (e) {
                        if (i.timedOut()) return g;
                        if (null == (o = t.signal) ? void 0 : o.aborted) return p;
                        a = null
                    }
                    return {
                        res: n,
                        body: a
                    }
                } finally {
                    i.done()
                }
            }
            async function x(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2e4,
                    i = await k(e, t, n);
                return "res" in i ? S(i.res.status, i.body) : i
            }

            function S(e, t) {
                if (e < 200 || e > 299) {
                    let n = null != t ? t : {};
                    return {
                        ok: !1,
                        status: e,
                        code: f(n),
                        detail: h(n, e)
                    }
                }
                return {
                    ok: !0,
                    status: e,
                    body: t
                }
            }
            async function E(e, t, n, i) {
                let r = await A(e, t, n, i),
                    o = v;
                if ((null == r ? void 0 : r.status) === 401 && o) {
                    let a;
                    try {
                        a = await b(o)
                    } catch (e) {
                        return m
                    }
                    a && (r = await A(e, t, { ...n,
                        authorization: "Bearer ".concat(a)
                    }, i))
                }
                return r ? S(r.status, r.body) : m
            }

            function A(e, t, n, i) {
                return new Promise(r => {
                    let o = new XMLHttpRequest;
                    for (let [t, i] of (o.open("POST", e), Object.entries(n))) o.setRequestHeader(t, i);
                    for (let e of (o.upload.addEventListener("load", i, {
                            once: !0
                        }), o.addEventListener("load", () => {
                            let e = null;
                            try {
                                e = JSON.parse(o.responseText)
                            } catch (t) {
                                e = null
                            }
                            r({
                                status: o.status,
                                body: e
                            })
                        }), ["error", "abort", "timeout"])) o.addEventListener(e, () => r(null));
                    o.send(t)
                })
            }
            let T = (e, t, n) => ({ ...(null == e ? void 0 : e.id) === t ? e : {},
                    id: t,
                    revision: n
                }),
                M = e => {
                    var t;
                    return {
                        row: {
                            id: e.id,
                            revision: e.revision,
                            ...e.sourcePages && {
                                sourcePages: e.sourcePages
                            }
                        },
                        meta: e.meta,
                        data: e.data,
                        theme: e.theme,
                        choices: null != (t = e.choices) ? t : null
                    }
                };
            async function O(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
                    r = new FormData;
                r.append("file", e), n && r.append("templateId", n);
                let o = await E("/api/resumes/upload", r, {
                    "Idempotency-Key": t
                }, i);
                return o.ok ? ((0, s.u)("resume_created", {
                    resume_id: o.body.id,
                    source: "upload"
                }), {
                    ok: !0,
                    status: o.status,
                    body: { ...M(o.body),
                        truncated: !0 === o.body.truncated
                    }
                }) : o
            }
            async function F() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
                    t = e ? (0, a.Lj)((0, o.o9)(e)) : null,
                    n = t && "standard" !== t.id ? t.blank() : (0, o.rJ)(),
                    i = await x("/api/resumes", {
                        method: "POST",
                        headers: {
                            "content-type": "application/json",
                            "Idempotency-Key": crypto.randomUUID()
                        },
                        body: JSON.stringify({ ...e && {
                                templateId: e
                            },
                            data: { ...n,
                                title: "Untitled"
                            }
                        })
                    });
                return i.ok ? ((0, s.u)("resume_created", {
                    resume_id: i.body.id,
                    source: "blank"
                }), {
                    ok: !0,
                    status: i.status,
                    body: M(i.body)
                }) : i
            }
            async function I(e, t) {
                var n, i;
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : crypto.randomUUID(),
                    o = arguments.length > 3 ? arguments[3] : void 0,
                    a = await x("/api/resumes/".concat(encodeURIComponent(e), "/duplicate"), {
                        method: "POST",
                        headers: o ? {
                            "content-type": "application/json",
                            "Idempotency-Key": r
                        } : {
                            "Idempotency-Key": r
                        },
                        ...o && {
                            body: JSON.stringify(o)
                        }
                    });
                return a.ok ? (a.body.replayed || (0, s.u)("resume_created", {
                    resume_id: a.body.id,
                    source: "duplicate",
                    ...t,
                    from_resume_id: e,
                    template_id: null != (i = null == (n = a.body.meta.template) ? void 0 : n.id) ? i : null
                }), {
                    ok: !0,
                    status: a.status,
                    body: { ...M(a.body),
                        replayed: !0 === a.body.replayed
                    }
                }) : a
            }
            async function N(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : crypto.randomUUID(),
                    r = arguments.length > 4 ? arguments[4] : void 0,
                    o = arguments.length > 5 ? arguments[5] : void 0,
                    a = await x("/api/resumes/".concat(encodeURIComponent(e), "/convert"), {
                        method: "POST",
                        headers: {
                            "content-type": "application/json",
                            "Idempotency-Key": i
                        },
                        body: JSON.stringify({
                            templateId: t,
                            ...r,
                            ...z(o)
                        })
                    });
                return a.ok ? (a.body.replayed || (0, s.u)("resume_created", {
                    resume_id: a.body.id,
                    source: "convert",
                    ...n,
                    from_resume_id: e,
                    template_id: t
                }), {
                    ok: !0,
                    status: a.status,
                    body: { ...M(a.body),
                        replayed: !0 === a.body.replayed
                    }
                }) : a
            }
            async function D(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = await x("/api/resumes/".concat(encodeURIComponent(e)), {
                        signal: t.signal
                    });
                return n.ok ? {
                    ok: !0,
                    status: n.status,
                    body: { ...M(n.body),
                        isDefault: n.body.isDefault,
                        updatedAt: n.body.updatedAt
                    }
                } : n
            }
            async function _(e, t, n) {
                var i;
                let r = await k("/api/resumes/".concat(encodeURIComponent(e)), {
                    method: "PATCH",
                    headers: {
                        "content-type": "application/json",
                        "x-resume-model": String(n.modelVersion)
                    },
                    body: t,
                    keepalive: !0 === n.keepalive,
                    signal: n.signal
                }, n.keepalive ? null : 2e4 + 1e3 * Math.ceil(t.length / 16e3));
                if (!("res" in r)) return r;
                let {
                    res: o
                } = r, a = null != (i = r.body) ? i : {};
                if (o.ok && Number.isInteger(a.revision) && a.revision >= 1) return {
                    ok: !0,
                    status: o.status,
                    body: {
                        revision: a.revision,
                        updatedAt: String(a.updatedAt)
                    }
                };
                if (o.ok) return {
                    ok: !1,
                    status: o.status,
                    code: "BAD_ACK",
                    detail: "an ack without a revision"
                };
                let l = {
                    ok: !1,
                    status: o.status,
                    code: f(a),
                    detail: h(a, o.status)
                };
                return 409 === o.status && "number" == typeof a.revision && a.meta && a.data && a.theme && (l.document = {
                    revision: a.revision,
                    meta: a.meta,
                    data: a.data,
                    theme: a.theme
                }), l
            }
            async function C(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    i = arguments.length > 3 ? arguments[3] : void 0,
                    r = await x("/api/resumes/".concat(encodeURIComponent(e), "/choose"), {
                        method: "POST",
                        headers: {
                            "content-type": "application/json"
                        },
                        body: JSON.stringify({
                            templateId: t,
                            ...n && {
                                again: !0
                            },
                            ...z(i)
                        })
                    });
                return r.ok && (0, s.u)("resume_template_chosen", {
                    resume_id: e,
                    template: t,
                    again: n
                }), r
            }
            let z = e => ({ ...(null == e ? void 0 : e.columns) && {
                    columns: e.columns
                },
                ...(null == e ? void 0 : e.fit) && {
                    fit: e.fit
                }
            });
            async function j() {
                let e = await x("/api/resumes");
                return e.ok && (0, l.Et)(e.body), e
            }

            function L(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = new URLSearchParams;
                void 0 !== t.untouched && n.set("untouched", String(t.untouched)), void 0 !== t.successor && n.set("successor", t.successor);
                let i = n.toString();
                return x("/api/resumes/".concat(encodeURIComponent(e)).concat(i ? "?".concat(i) : ""), {
                    method: "DELETE"
                })
            }

            function P(e) {
                return x("/api/resumes/".concat(encodeURIComponent(e), "/default"), {
                    method: "PATCH"
                })
            }
            async function R(e, t) {
                let n = await D(e);
                if (!n.ok) return n;
                let i = n.body.row.revision,
                    o = m;
                for (let n = 0; n < 2; n++) {
                    let n = await _(e, JSON.stringify({
                        baseRevision: i,
                        ops: [{
                            op: "set",
                            path: "data.title",
                            value: t
                        }]
                    }), {
                        modelVersion: r.jh
                    });
                    if (n.ok) return n;
                    if (o = n, 409 !== n.status || !n.document) break;
                    i = n.document.revision
                }
                return o
            }
        },
        92077: (e, t, n) => {
            n.d(t, {
                Et: () => l,
                Y6: () => d,
                az: () => s,
                f4: () => a
            });
            let i = "hg:resume:opens-as";

            function r() {
                try {
                    let e = window.localStorage.getItem(i),
                        t = e ? JSON.parse(e) : {};
                    return t && "object" == typeof t && !Array.isArray(t) ? t : {}
                } catch (e) {
                    return {}
                }
            }

            function o(e) {
                if (0 !== e.length) try {
                    let t = r();
                    for (let [n] of e) delete t[n];
                    for (let [n, i] of e) t[n] = i;
                    let n = Object.entries(t).slice(-300);
                    window.localStorage.setItem(i, JSON.stringify(Object.fromEntries(n)))
                } catch (e) {}
            }

            function a(e) {
                return e ? "edit" : "pick"
            }

            function l(e) {
                o(e.map(e => [e.id, a(e.templateId)]))
            }

            function s(e, t) {
                o([
                    [e, t]
                ])
            }

            function d(e) {
                var t;
                return null != (t = r()[e]) ? t : null
            }
        },
        92329: (e, t, n) => {
            n.d(t, {
                h: () => c,
                w: () => u
            });
            var i = n(61277),
                r = n(16059),
                o = n(74576);
            let a = ["text", "accent", "muted"],
                l = ["left", "center"],
                s = ["none", "outline", "filled"],
                d = {
                    kind: "number",
                    min: 20,
                    max: 76,
                    step: 2
                },
                u = {
                    layout: {
                        mode: {
                            kind: "enum",
                            values: ["single"],
                            fixed: !0
                        },
                        margins: {
                            vertical: d,
                            horizontal: d
                        },
                        sectionSpacing: {
                            kind: "number",
                            min: 0,
                            max: 30,
                            step: 1
                        },
                        entryGap: {
                            kind: "number",
                            min: 0,
                            max: 24,
                            step: 1
                        },
                        paperSize: {
                            kind: "enum",
                            values: ["A4"],
                            fixed: !0
                        }
                    },
                    type: {
                        fontFamily: {
                            kind: "font",
                            values: i.bR
                        },
                        basePx: {
                            kind: "number",
                            min: 8,
                            max: 16,
                            step: .1,
                            fixed: !0
                        },
                        lineHeight: {
                            kind: "number",
                            min: 1.1,
                            max: 1.6,
                            step: .02
                        },
                        size: {
                            base: {
                                kind: "number",
                                min: .7,
                                max: 2,
                                step: .05
                            },
                            name: {
                                kind: "number",
                                min: .7,
                                max: 2,
                                step: .05
                            },
                            sectionHeading: {
                                kind: "number",
                                min: .7,
                                max: 2,
                                step: .05
                            },
                            entryHeading: {
                                kind: "number",
                                min: .7,
                                max: 2,
                                step: .05
                            }
                        },
                        textAlign: {
                            kind: "enum",
                            values: ["left", "center", "right", "justify"]
                        }
                    },
                    colors: {
                        text: {
                            kind: "hex",
                            fixed: !0
                        },
                        accent: {
                            kind: "hex",
                            fixed: !0
                        }
                    },
                    header: {
                        align: {
                            kind: "enum",
                            values: l,
                            fixed: !0
                        },
                        nameSizeEm: {
                            kind: "number",
                            min: 1,
                            max: 3,
                            step: .05,
                            fixed: !0
                        },
                        nameUpper: {
                            kind: "boolean",
                            fixed: !0
                        },
                        nameWeight: {
                            kind: "number",
                            min: 400,
                            max: 800,
                            step: 100,
                            fixed: !0
                        },
                        logo: {
                            kind: "enum",
                            values: ["none"],
                            fixed: !0
                        },
                        nameColor: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        titleColor: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        titleUpper: {
                            kind: "boolean",
                            fixed: !0
                        },
                        titleSizeEm: {
                            kind: "number",
                            min: .8,
                            max: 1.6,
                            step: .05,
                            fixed: !0
                        },
                        rule: {
                            kind: "boolean",
                            fixed: !0
                        },
                        ruleColor: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        gapBelow: {
                            kind: "number",
                            min: 0,
                            max: 24,
                            step: 1,
                            fixed: !0
                        }
                    },
                    section: {
                        style: {
                            kind: "enum",
                            values: ["underline", "centered-rule", "trailing-rule", "rule-above", "band", "plain"]
                        },
                        ruleWeight: {
                            kind: "enum",
                            values: ["thin", "medium", "thick"]
                        },
                        case: {
                            kind: "enum",
                            values: ["capitalize", "uppercase"]
                        },
                        icons: {
                            kind: "enum",
                            values: s
                        },
                        sizeEm: {
                            kind: "number",
                            min: .9,
                            max: 1.8,
                            step: .02,
                            fixed: !0
                        },
                        color: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        letterSpacingEm: {
                            kind: "number",
                            min: 0,
                            max: .1,
                            step: .01,
                            fixed: !0
                        },
                        align: {
                            kind: "enum",
                            values: l,
                            fixed: !0
                        },
                        weight: {
                            kind: "number",
                            min: 400,
                            max: 800,
                            step: 100,
                            fixed: !0
                        }
                    },
                    entry: {
                        orgColor: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        roleSizeEm: {
                            kind: "number",
                            min: .9,
                            max: 1.4,
                            step: .05,
                            fixed: !0
                        },
                        separator: {
                            kind: "enum",
                            values: ["none", "dashed"],
                            fixed: !0
                        },
                        dateIcons: {
                            kind: "enum",
                            values: s
                        },
                        locationIcons: {
                            kind: "enum",
                            values: s
                        }
                    },
                    text: {
                        linkColor: {
                            kind: "enum",
                            values: a,
                            fixed: !0
                        },
                        bulletChar: {
                            kind: "enum",
                            values: ["•"],
                            fixed: !0
                        },
                        bulletIndent: Object.fromEntries(o.Ym.map(e => [e, {
                            kind: "boolean"
                        }]))
                    },
                    dates: {
                        format: {
                            kind: "enum",
                            values: i.Kn
                        }
                    },
                    footer: {
                        firstPage: {
                            kind: "boolean"
                        }
                    }
                },
                c = {
                    id: "single-column",
                    version: 2,
                    label: "Single Column",
                    format: "standard",
                    schema: u,
                    defaults: {
                        layout: {
                            mode: "single",
                            margins: {
                                vertical: 48,
                                horizontal: 48
                            },
                            sectionSpacing: 12,
                            entryGap: 10,
                            paperSize: "A4"
                        },
                        type: {
                            fontFamily: "lora",
                            basePx: 10 * r.e_,
                            lineHeight: 1.24,
                            size: {
                                base: 1,
                                name: 1,
                                sectionHeading: 1,
                                entryHeading: 1
                            },
                            textAlign: "left"
                        },
                        colors: {
                            text: "#1a1a1a",
                            accent: "#1f2933"
                        },
                        header: {
                            align: "center",
                            nameSizeEm: 2,
                            nameUpper: !1,
                            nameWeight: 800,
                            logo: "none",
                            nameColor: "text",
                            titleColor: "muted",
                            titleUpper: !1,
                            titleSizeEm: 1,
                            rule: !1,
                            ruleColor: "muted",
                            gapBelow: 12
                        },
                        section: {
                            style: "centered-rule",
                            ruleWeight: "medium",
                            case: "capitalize",
                            icons: "none",
                            sizeEm: 1.2,
                            color: "text",
                            letterSpacingEm: .05,
                            align: "center",
                            weight: 700
                        },
                        entry: {
                            orgColor: "text",
                            roleSizeEm: 1,
                            separator: "none",
                            dateIcons: "none",
                            locationIcons: "none"
                        },
                        text: {
                            linkColor: "text",
                            bulletChar: "•",
                            bulletIndent: Object.fromEntries(o.Ym.map(e => [e, !1]))
                        },
                        dates: {
                            format: "MMM yyyy"
                        },
                        footer: {
                            firstPage: !1
                        }
                    },
                    sections: {
                        summary: {},
                        experience: {
                            arrangements: i.uv.experience,
                            default: "company-first"
                        },
                        education: {
                            arrangements: i.uv.education,
                            default: "institution-first"
                        },
                        projects: {
                            arrangements: i.uv.projects,
                            default: "date-right"
                        },
                        achievements: {
                            arrangements: i.uv.achievements,
                            default: "date-right"
                        },
                        certifications: {
                            arrangements: i.uv.certifications,
                            default: "one-line"
                        },
                        custom: {
                            arrangements: i.uv.custom,
                            default: "title-first"
                        },
                        skills: {
                            arrangements: i.uv.skills,
                            default: "rows"
                        }
                    },
                    header: {
                        arrangements: ["stacked", "two-lines", "name-left", "contacts-right"],
                        default: "stacked"
                    },
                    footer: {
                        arrangements: i.uv.footer,
                        default: "split"
                    }
                }
        },
        95249: (e, t, n) => {
            function i(e) {
                return "string" == typeof e.kind
            }
            n.d(t, {
                E: () => function e(t) {
                    return Object.fromEntries(Object.entries(t).map(t => {
                        let [n, r] = t;
                        return [n, i(r) ? { ...r,
                            fixed: !0
                        } : e(r)]
                    }))
                },
                b: () => i
            })
        },
        99670: (e, t, n) => {
            n.d(t, {
                M: () => a
            });
            var i = n(78083),
                r = n(71140),
                o = n(10944);
            async function a(e, t) {
                var n, a, d, u, c, f, h;
                let m;
                if (!navigator.onLine) return {
                    kind: "failed",
                    reason: "offline",
                    status: 0
                };
                let p = null != (a = e.breaks) ? a : null == (n = (0, o.dh)(e.data, e.theme)) ? void 0 : n.breaks;
                try {
                    m = await l({ ...e,
                        breaks: p
                    }, t)
                } catch (e) {
                    if (t.aborted) return {
                        kind: "stopped"
                    };
                    return {
                        kind: "failed",
                        reason: navigator.onLine ? "failed" : "offline",
                        status: 0
                    }
                }
                if (t.aborted) return {
                    kind: "stopped"
                };
                if ("number" == typeof m) {
                    return {
                        kind: "failed",
                        reason: 413 === (d = m) || 422 === d ? "unprintable" : "failed",
                        status: m
                    }
                }
                let g = "".concat((0, i.kQ)(e.data), ".pdf"),
                    v = () => {
                        var t, n, i, o;
                        return (0, r.u)("resume_downloaded", {
                            resume_id: null != (i = null == (t = e.row) ? void 0 : t.id) ? i : null,
                            template: null != (o = null == (n = e.meta.template) ? void 0 : n.id) ? o : null
                        })
                    };
                if (function() {
                        let e = navigator.userAgent;
                        return /iPhone|iPad|iPod/.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 1
                    }()) {
                    let e, t = (u = new File([m], g, {
                        type: "application/pdf"
                    }), e = null != (h = null == (c = (f = navigator).canShare) ? void 0 : c.call(f, {
                        files: [u]
                    })) && h, async () => {
                        if (!e) return s(u, u.name), !0;
                        try {
                            return await navigator.share({
                                files: [u]
                            }), !0
                        } catch (t) {
                            return "NotAllowedError" === t.name && (e = !1), !1
                        }
                    });
                    return {
                        kind: "ready",
                        fileName: g,
                        save: async () => {
                            let e = await t();
                            return e && v(), e
                        }
                    }
                }
                return s(m, g), v(), {
                    kind: "downloaded",
                    fileName: g
                }
            }
            async function l(e, t) {
                let n = new AbortController,
                    i = setTimeout(() => n.abort(), 6e4),
                    r = () => n.abort();
                t.addEventListener("abort", r, {
                    once: !0
                });
                try {
                    var o, a, l;
                    let t = await fetch("/api/resumes/".concat(encodeURIComponent(null != (l = null == (o = e.row) ? void 0 : o.id) ? l : "unsaved"), "/pdf"), {
                        method: "POST",
                        headers: {
                            "content-type": "application/json"
                        },
                        body: JSON.stringify({
                            meta: e.meta,
                            data: e.data,
                            theme: e.theme,
                            breaks: e.breaks
                        }),
                        signal: n.signal
                    });
                    if (!t.ok || !(null == (a = t.headers.get("content-type")) ? void 0 : a.startsWith("application/pdf"))) return t.status;
                    return await t.blob()
                } finally {
                    clearTimeout(i), t.removeEventListener("abort", r)
                }
            }

            function s(e, t) {
                let n = URL.createObjectURL(e),
                    i = document.createElement("a");
                i.href = n, i.download = t, i.rel = "noopener", document.body.append(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(n), 6e4)
            }
        }
    }
]);