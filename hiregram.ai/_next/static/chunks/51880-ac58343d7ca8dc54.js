"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [51880], {
        8134: (e, t, n) => {
            n.d(t, {
                El: () => l,
                RO: () => i,
                V7: () => c
            });
            var r = n(87008),
                o = n(64269);
            let a = "select-none transition-[transform,background-color,border-color,color,text-decoration-color] duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
                i = {
                    sm: "h-8",
                    md: "h-[42px]"
                },
                s = {
                    sm: "".concat(i.sm, " px-3.5 text-meta"),
                    md: "".concat(i.md, " px-5 text-meta")
                };

            function u(e, t) {
                if (t) switch (e) {
                    case "primary":
                        return "rounded-full bg-[var(--hg-paper)] text-[var(--hg-paper-ink)] active:scale-[0.98]";
                    case "secondary":
                    case "glass":
                        return "rounded-full text-[var(--hg-ink)]";
                    case "tertiary":
                        return "rounded-full text-[var(--hg-dim)] hover:text-[var(--hg-ink)]";
                    case "danger":
                        return "rounded-full text-[var(--hg-danger)]"
                }
                switch (e) {
                    case "primary":
                        return "rounded-full bg-[var(--hg-paper)] text-[var(--hg-paper-ink)] hover:bg-white active:scale-[0.98]";
                    case "secondary":
                        return "rounded-full border border-[var(--hg-line-strong)] text-[var(--hg-ink)] hover:border-[var(--hg-dim)] hover:bg-white/[0.04] active:scale-[0.98]";
                    case "tertiary":
                        return "rounded-sm text-[var(--hg-dim)] underline decoration-[var(--hg-line-strong)] underline-offset-[5px] hover:text-[var(--hg-ink)] hover:decoration-[var(--hg-ink)]";
                    case "danger":
                        return "rounded-sm text-[var(--hg-danger)] underline decoration-[color-mix(in_oklab,var(--hg-danger)_40%,transparent)] underline-offset-[5px] hover:decoration-[var(--hg-danger)]";
                    case "glass":
                        return "hg-glass-flat rounded-full text-[var(--hg-ink)] active:scale-[0.98]"
                }
            }

            function l(e, t) {
                return null != e ? e : t ? "sm" : "md"
            }

            function c() {
                let {
                    variant: e = "primary",
                    size: t,
                    inGroup: n = !1
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return "tertiary" !== e && "danger" !== e || n ? (0, o.cn)(a, r.S, "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium", s[l(t, n)], u(e, n)) : (0, o.cn)(a, r.S, u(e, n))
            }
        },
        13329: (e, t, n) => {
            n.d(t, {
                DA: () => i,
                Qr: () => u,
                Wq: () => a,
                gl: () => o,
                qN: () => r
            });
            let r = {
                    MAANG: "maang",
                    RESUME: "resume",
                    BEHAVIORAL: "behavioral",
                    FUNDAMENTALS: "fundamentals",
                    DSA: "dsa",
                    GUESSTIMATE: "guesstimate",
                    PUZZLES: "puzzles"
                },
                o = Object.values(r);

            function a(e) {
                return o.includes(e)
            }
            let i = {
                    SCHEDULED: "scheduled",
                    READY: "ready",
                    TECHNICAL_ERROR: "technical_error",
                    JOINED: "joined",
                    COMPLETED: "completed",
                    PCC_ERROR: "pcc_error",
                    AUDIO_MERGED: "audio_merged",
                    TRANSCRIPT_PROCESSED: "transcript_processed",
                    EVALUATION_COMPLETED: "eval_completed",
                    EVALUATION_FAILED: "eval_failed",
                    EVAL_NOT_TRIGGERED: "eval_not_triggered",
                    CANCELLED: "cancelled",
                    NOT_JOINED: "not_joined",
                    ERROR: "error",
                    RESUME_REJECTED: "resume_rejected"
                },
                s = {
                    LIVE_DROPPED: "live_dropped"
                };

            function u(e) {
                return e ? e === s.LIVE_DROPPED ? "dropped" : e.startsWith("live_") ? "left_live" : e.startsWith("starting_") ? "left_starting" : e.startsWith("prejoin_") ? "left_prejoin" : "other" : null
            }
        },
        16036: (e, t, n) => {
            n.d(t, {
                $: () => p,
                v: () => m
            });
            var r = n(95155),
                o = n(52619),
                a = n.n(o),
                i = n(12115),
                s = n(1330),
                u = n(71502),
                l = n(64269),
                c = n(8134);
            let d = e => "danger" === e ? "danger" : void 0,
                f = (e, t) => e ? (0, c.El)(t, !0) : void 0;

            function p(e) {
                let {
                    variant: t,
                    size: n,
                    className: o,
                    type: a = "button",
                    children: p,
                    ref: m,
                    ...h
                } = e, v = (0, u.l)(), _ = function(e, t, n) {
                    let r = (0, i.useRef)(null),
                        o = (0, i.useRef)(null),
                        a = (0, i.useRef)(t);
                    return a.current = t, (0, i.useLayoutEffect)(() => {
                        let n = r.current;
                        if (n && e) {
                            if (t) {
                                o.current && (n.style.minWidth = "".concat(o.current, "px"));
                                return
                            }
                            n.style.minWidth = "", o.current = n.offsetWidth
                        }
                    }, [e, t]), (0, i.useLayoutEffect)(() => {
                        let t = r.current;
                        if (!t || !e) return;
                        let n = new ResizeObserver(() => {
                            a.current || (o.current = t.offsetWidth)
                        });
                        return n.observe(t), () => n.disconnect()
                    }, [e]), (0, i.useCallback)(e => {
                        r.current = e, "function" == typeof n ? n(e) : n && (n.current = e)
                    }, [n])
                }("aria-busy" in h, !0 === h["aria-busy"] || "true" === h["aria-busy"], m);
                return (0, r.jsxs)("button", {
                    ref: _,
                    type: a,
                    "data-lens-tone": d(t),
                    "data-seat": f(v, n),
                    className: (0, l.cn)((0, c.V7)({
                        variant: t,
                        size: n,
                        inGroup: v
                    }), o),
                    ...h,
                    children: [p, "glass" === t && !v && (0, r.jsx)(s.J, {})]
                })
            }

            function m(e) {
                let {
                    variant: t,
                    size: n,
                    className: o,
                    onClick: i,
                    tabIndex: p,
                    children: m,
                    ...h
                } = e, v = (0, u.l)(), _ = !0 === h["aria-disabled"] || "true" === h["aria-disabled"];
                return (0, r.jsxs)(a(), { ...h,
                    "data-lens": v || "glass" === t ? "" : void 0,
                    "data-lens-tone": d(t),
                    "data-seat": f(v, n),
                    tabIndex: _ ? -1 : p,
                    className: (0, l.cn)((0, c.V7)({
                        variant: t,
                        size: n,
                        inGroup: v
                    }), o),
                    onClick: e => {
                        if (_) return e.preventDefault();
                        null == i || i(e)
                    },
                    children: [m, "glass" === t && !v && (0, r.jsx)(s.J, {})]
                })
            }
        },
        71502: (e, t, n) => {
            n.d(t, {
                l: () => u,
                t: () => l
            });
            var r = n(95155),
                o = n(12115),
                a = n(1330),
                i = n(64269);
            let s = (0, o.createContext)(!1);

            function u() {
                return (0, o.useContext)(s)
            }

            function l(e) {
                let {
                    children: t,
                    className: n,
                    ...o
                } = e;
                return (0, r.jsx)(s.Provider, {
                    value: !0,
                    children: (0, r.jsxs)("div", { ...o,
                        className: (0, i.cn)("hg-glass-flat flex w-fit max-w-full select-none items-center gap-1 rounded-[21px] p-1 has-[[data-seat=md]]:rounded-[26px]", n),
                        children: [(0, r.jsx)(a.J, {}), t]
                    })
                })
            }
        },
        87008: (e, t, n) => {
            n.d(t, {
                S: () => r,
                k: () => o
            });
            let r = "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hg-ink)] focus-visible:shadow-[0_0_0_2px_var(--hg-ground)]",
                o = "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--hg-ink)]"
        },
        89678: (e, t, n) => {
            n.d(t, {
                LV: () => s,
                j$: () => r,
                oU: () => a
            });
            class r extends Error {
                constructor(e, t, n) {
                    super(e), this.status = t, this.body = n
                }
            }

            function o(e) {
                if (!e || "object" != typeof e || Array.isArray(e)) return null;
                if ("string" == typeof e.error && e.error.trim()) return e.error.trim();
                if ("string" == typeof e.info && e.info.trim()) return e.info.trim();
                if ("string" == typeof e.message) {
                    let t = e.message.trim();
                    if (t && "Request failed" !== t) return t
                }
                return null
            }

            function a(e, t) {
                var n, a;
                let i = null != (n = null == t ? void 0 : t.fallback) ? n : "Something went wrong. Please try again.";
                if (e instanceof r) {
                    let n = o(e.body);
                    if (!n && "string" == typeof e.body) try {
                        n = o(JSON.parse(e.body))
                    } catch (r) {
                        let t = e.body.trim();
                        t && (n = t)
                    }
                    if (n) return n;
                    let r = null == t || null == (a = t.statusMessages) ? void 0 : a[e.status];
                    return r || i
                }
                return e instanceof Error && e.message.trim() ? e.message.trim() : i
            }
            async function i(e, t) {
                let n, o = await fetch(e, {
                        cache: "no-store",
                        ...t
                    }),
                    a = o.headers.get("content-type") || "";
                if (a.includes("application/json")) {
                    let e = await o.text();
                    if (e) try {
                        n = JSON.parse(e)
                    } catch (t) {
                        if (!o.ok) throw new r(o.statusText, o.status, e);
                        throw SyntaxError("Invalid JSON response: ".concat(e.slice(0, 200)))
                    }
                } else n = a.startsWith("text/") ? await o.text() : await o.blob();
                if (!o.ok) throw new r(o.statusText, o.status, n);
                return n
            }
            let s = {
                get: (e, t) => i(e, { ...t,
                    method: "GET"
                }),
                post: (e, t, n) => i(e, { ...n,
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                        ...(null == n ? void 0 : n.headers) || {}
                    },
                    body: t ? JSON.stringify(t) : void 0
                }),
                del: (e, t) => i(e, { ...t,
                    method: "DELETE"
                })
            }
        },
        92802: (e, t, n) => {
            n.d(t, {
                $g: () => i,
                A7: () => c,
                FF: () => s,
                G6: () => x,
                Il: () => q,
                J: () => B,
                K: () => I,
                Mk: () => U,
                Of: () => J,
                QX: () => R,
                Qj: () => L,
                SM: () => f,
                TJ: () => H,
                U9: () => K,
                Wi: () => Z,
                Ws: () => E,
                Xl: () => g,
                Xp: () => C,
                ZZ: () => G,
                a4: () => m,
                cT: () => k,
                f$: () => v,
                f4: () => b,
                fk: () => F,
                gg: () => j,
                jv: () => y,
                m9: () => Y,
                pm: () => A,
                tp: () => D,
                vT: () => P,
                vV: () => u,
                wJ: () => N,
                wb: () => d,
                wo: () => S,
                wz: () => p,
                x0: () => _
            });
            var r = n(98795),
                o = n(13329);
            let a = {
                INR: "₹",
                USD: "$"
            };

            function i(e, t) {
                let n = e / 100,
                    r = Number.isInteger(n) ? n.toLocaleString("INR" === t ? "en-IN" : "en-US") : n.toFixed(2);
                return "".concat(a[t]).concat(r)
            }

            function s(e) {
                return "Get the ".concat(e.name, " \xb7 ").concat(i(e.amount_minor, e.currency))
            }

            function u(e) {
                let t = e.match(/(\d+)\s*days?/);
                if (t) return z(Number(t[1]), "day");
                let n = e.match(/(\d+)\s*mons?/);
                if (n) return z(Number(n[1]), "month");
                let r = e.match(/^(\d+):\d{2}:\d{2}$/);
                return r ? z(Number(r[1]), "hour") : e
            }

            function l(e) {
                let t = e.match(/(\d+)\s*days?/);
                if (t) return Number(t[1]);
                let n = e.match(/(\d+)\s*mons?/);
                if (n) return 30 * Number(n[1]);
                let r = e.match(/^(\d+):\d{2}:\d{2}$/);
                return r ? Math.max(1, Math.round(Number(r[1]) / 24)) : null
            }

            function c(e) {
                let t = l(e.duration);
                if (!t || t < 2) return null;
                let n = "INR" === e.currency ? 100 * Math.round(e.amount_minor / t / 100) : Math.round(e.amount_minor / t);
                return "".concat(i(n, e.currency), " a day")
            }

            function d(e, t) {
                var n, r;
                let o = e.filter(e => e.code !== t),
                    a = function(e) {
                        let t = e.map(e => {
                            var t;
                            return {
                                code: e.code,
                                rate: e.amount_minor / (null != (t = l(e.duration)) ? t : NaN)
                            }
                        }).filter(e => Number.isFinite(e.rate)).sort((e, t) => e.rate - t.rate);
                        return t.length < 2 || t[0].rate === t[1].rate ? null : t[0].code
                    }(e);
                return null != (r = null != (n = o.find(e => e.code === a)) ? n : o[0]) ? r : null
            }

            function f(e) {
                return (null == e ? void 0 : e.kind) === "public" && "active" === e.state ? e : null
            }

            function p(e) {
                return e.slice(0, 8).toUpperCase()
            }

            function m(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = Date.parse(e.started_at),
                    r = Date.parse(e.expires_at);
                return r > n ? Math.min(1, Math.max(0, (t.getTime() - n) / (r - n))) : 1
            }

            function h(e, t) {
                let n = Date.parse(e) - t.getTime();
                if (!(n > 0)) return null;
                let r = Math.ceil(n / 6e4);
                if (r < 60) return {
                    value: r,
                    unit: "minute"
                };
                let o = Math.floor(r / 60);
                return o < 48 ? {
                    value: o,
                    unit: "hour"
                } : {
                    value: Math.floor(o / 24),
                    unit: "day"
                }
            }

            function v(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = h(e, t);
                return n ? "".concat(n.value, " ").concat({
                    minute: "min",
                    hour: "h",
                    day: "days"
                }[n.unit], " left") : null
            }

            function _(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = h(e, t);
                return n ? {
                    value: n.value,
                    unit: 1 === n.value ? n.unit : "".concat(n.unit, "s")
                } : null
            }

            function g(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = h(e, t);
                return n ? {
                    text: "".concat(n.value).concat(n.unit[0]),
                    soon: "minute" === n.unit
                } : null
            }

            function w(e) {
                var t;
                let n = e.match(/^(\d+):\d{2}:\d{2}$/);
                return n ? {
                    n: Number(n[1]),
                    unit: "H"
                } : {
                    n: null != (t = l(e)) ? t : 0,
                    unit: "D"
                }
            }

            function y(e) {
                return "HG \xb7 ".concat(e.code[0].toUpperCase()).concat(String(w(e.duration).n).padStart(2, "0"))
            }

            function b(e) {
                let {
                    n: t,
                    unit: n
                } = w(e.duration);
                return "+".concat(t).concat(n)
            }

            function x(e) {
                let t = new Date(e),
                    n = e => new Intl.DateTimeFormat("en-GB", e).format(t);
                return {
                    time: "".concat(n({
                        weekday: "short"
                    }).toUpperCase(), " ").concat(n({
                        hour: "2-digit",
                        minute: "2-digit",
                        hourCycle: "h23"
                    })),
                    date: n({
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    }),
                    dayMonth: n({
                        day: "numeric",
                        month: "short"
                    })
                }
            }

            function k(e, t) {
                var n;
                if ("purchase" !== e.source) return null;
                let r = Date.parse(e.started_at);
                return null != (n = t.find(t => "paid" === t.status && t.plan_name === e.plan_name && t.paid_at && 3e5 > Math.abs(Date.parse(t.paid_at) - r))) ? n : null
            }

            function E(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = new Date(e),
                    r = n.getTime() - t.getTime() > 5184e5;
                return new Intl.DateTimeFormat("en-GB", {
                    weekday: "short",
                    ...r ? {
                        day: "numeric",
                        month: "short"
                    } : {},
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: !0
                }).format(n).replace(/\s?(am|pm)$/i, e => " ".concat(e.trim().toLowerCase()))
            }

            function D(e) {
                return new Intl.DateTimeFormat("en-GB", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: !0
                }).format(new Date(e)).replace(/\s?(am|pm)$/i, e => " ".concat(e.trim().toLowerCase()))
            }

            function S(e) {
                if (!(null == e ? void 0 : e.signed_in)) return !1;
                let {
                    decision: t,
                    exempt_reason: n
                } = e.access;
                return "exempt" === t ? "ambassador" === n : "free_region" !== t
            }

            function N(e) {
                if ((null == e ? void 0 : e.signed_in) && "ambassador" === e.access.exempt_reason) return {
                    kind: "ambassador"
                };
                if (!S(e)) return null;
                let {
                    pass: t,
                    free_left: n
                } = e.access;
                return (null == t ? void 0 : t.state) === "active" ? {
                    kind: "pass",
                    label: t.plan_name,
                    expiresAt: t.expires_at,
                    pass: t
                } : e.sponsor_admin_of ? null : (null == t ? void 0 : t.kind) === "sponsored" && "blocked" === e.access.decision ? {
                    kind: "spent",
                    pass: t
                } : e.paywall_enabled ? n > 0 ? {
                    kind: "free",
                    count: n
                } : (null == t ? void 0 : t.kind) === "sponsored" ? {
                    kind: "spent",
                    pass: t
                } : {
                    kind: "get-a-pass"
                } : null
            }
            let T = e => new Intl.DateTimeFormat("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short"
            }).format(new Date(e));

            function A(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Date,
                    r = h(e.expires_at, n);
                if (!r) return null;
                let o = {
                    big: String(r.value),
                    unit: [1 === r.value ? r.unit : "".concat(r.unit, "s"), "left"]
                };
                if ("sponsored" === e.kind) {
                    var a, i, s, u;
                    let t = null != (s = null == (a = e.sponsor) ? void 0 : a.name) ? s : "your sponsor",
                        n = [(null != (u = null == (i = e.sponsor) ? void 0 : i.short_name) ? u : e.plan_name).toUpperCase(), "CAMPUS PASS"],
                        r = "Provided by ".concat(t, ", until ").concat(T(e.expires_at), ".");
                    if (null !== e.interview_cap) {
                        let t = e.interview_cap;
                        return {
                            head: n,
                            big: String(Math.max(0, t - e.interviews_used)),
                            unit: ["of ".concat(t, " ").concat(1 === t ? "interview" : "interviews"), "left"],
                            note: "Unlimited resume edits. ".concat(r),
                            soon: !1
                        }
                    }
                    return {
                        head: n,
                        ...o,
                        note: "Unlimited interviews and resume edits. ".concat(r),
                        soon: !1
                    }
                }
                let l = [e.plan_name.toUpperCase(), t ? y(t) : ""];
                if ("minute" === r.unit) {
                    let t;
                    return {
                        head: l,
                        ...o,
                        note: "Ends at ".concat((t = e.expires_at, new Intl.DateTimeFormat("en-GB", {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: !0
                        }).format(new Date(t)).replace(/\s?(am|pm)$/i, e => " ".concat(e.trim().toLowerCase()))), ". Time for one more."),
                        soon: !0
                    }
                }
                return {
                    head: l,
                    ...o,
                    note: "Unlimited interviews and resume edits until ".concat(D(e.expires_at), "."),
                    soon: !1
                }
            }

            function I(e) {
                var t, n, r, o;
                let a = null != (r = null == (t = e.sponsor) ? void 0 : t.short_name) ? r : e.plan_name,
                    i = "".concat(null != (o = null == (n = e.sponsor) ? void 0 : n.name) ? o : "Your sponsor", " gives out the interviews on this pass. Ask them for more from here."),
                    s = a.toUpperCase();
                if ("expired" === e.state) return {
                    word: "Ended",
                    head: [s, "ENDED ".concat(T(e.expires_at).toUpperCase())],
                    count: null,
                    title: "This pass has ended",
                    note: i
                };
                if ("holder_cap" === e.state && null !== e.interview_cap) {
                    let t = e.interview_cap;
                    return {
                        word: "Exhausted",
                        head: [s, "CAMPUS PASS"],
                        count: {
                            big: String(t),
                            unit: ["of ".concat(t, " ").concat(1 === t ? "interview" : "interviews"), "used"]
                        },
                        title: null,
                        note: i
                    }
                }
                return {
                    word: "Exhausted",
                    head: [s, "CAMPUS PASS"],
                    count: null,
                    title: "".concat(a, "'s interviews have run out"),
                    note: i
                }
            }

            function R(e) {
                return "".concat(z(e, "free interview"), " left")
            }
            let C = "Sessions of 5 minutes or less don't count unless they end with a report.";

            function U(e) {
                if (!S(e) || !e.paywall_enabled || "credit" !== e.access.decision) return null;
                let t = e.access.free_left;
                return t < 2 ? null : {
                    spends: "Uses 1 of your ".concat(t, " free interviews."),
                    note: C
                }
            }
            let M = "Go again while it's fresh",
                O = "Try your focus areas in another round and see what changes.";

            function L(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
                if (!(null == e ? void 0 : e.signed_in)) return null;
                let {
                    decision: n,
                    exempt_reason: r,
                    pass: o
                } = e.access;
                if ("partner_student" === r) return null;
                if ("blocked" === n) {
                    if ((null == o ? void 0 : o.kind) === "sponsored") {
                        var a, i;
                        let e = null != (i = null == (a = o.sponsor) ? void 0 : a.short_name) ? i : "Your sponsor";
                        return {
                            kind: "ask",
                            head: "Ask for more interviews",
                            line: "".concat(e, " gives out the interviews on this pass. You can ask them for more from here."),
                            foot: "Your report stays here either way"
                        }
                    }
                    if (e.sponsor_admin_of) return null;
                    let t = e.plans.reduce((e, t) => !e || t.amount_minor < e.amount_minor ? t : e, null),
                        n = e.checkout_enabled ? t : null;
                    return {
                        kind: "buy",
                        head: "Keep going with a pass",
                        line: O,
                        plan: n,
                        foot: n ? "As many interviews as you like for ".concat(u(n.duration), ".") : null
                    }
                }
                if ("pass" === n && o) {
                    let e = o.sponsor ? "".concat(o.sponsor.short_name, " pass") : o.plan_name,
                        n = g(o.expires_at, t);
                    if (null == n ? void 0 : n.soon) return {
                        kind: "start",
                        head: "Time for one more",
                        line: O,
                        foot: "".concat(v(o.expires_at, t), " on your ").concat(e),
                        soon: !0
                    };
                    let r = n && "public" === o.kind ? ", ".concat(n.text, " left") : "";
                    return {
                        kind: "start",
                        head: M,
                        line: O,
                        foot: "Included in your ".concat(e).concat(r),
                        soon: !1
                    }
                }
                return "ambassador" === r ? {
                    kind: "start",
                    head: M,
                    line: O,
                    foot: "Included in your Ambassador pass",
                    soon: !1
                } : {
                    kind: "start",
                    head: M,
                    line: O,
                    foot: "credit" === n && e.paywall_enabled && !e.sponsor_admin_of ? "Included in your Free pass" : null,
                    soon: !1
                }
            }

            function j(e) {
                return "active" === e ? "Active" : "expired" === e ? "Expired" : "Exhausted"
            }

            function P(e) {
                var t;
                return e.free_left > 0 ? "".concat(e.free_left, " left") : (null == (t = e.pass) ? void 0 : t.state) === "active" ? null : "None left"
            }

            function Y(e) {
                switch (e.state) {
                    case "holder_cap":
                        return "All your interviews are used";
                    case "total_cap":
                        return "No interviews left on this pass";
                    case "expired":
                        return "This pass has ended";
                    default:
                        return "Used up"
                }
            }

            function G(e, t) {
                var n, r, o;
                let a = null == e ? void 0 : e.pass,
                    i = (null == a ? void 0 : a.kind) === "sponsored" ? null != (r = null == (n = a.sponsor) ? void 0 : n.short_name) ? r : a.plan_name : null;
                switch (null == e ? void 0 : e.reason) {
                    case "holder_cap":
                        return i ? "You've used your ".concat(i, " interviews") : "You've used this pass";
                    case "total_cap":
                        return i ? "".concat(i, "'s interviews have run out") : "This pass has run out";
                    case "expired":
                        return i ? "".concat(i, "'s pass has ended") : "Your ".concat(null != (o = null == a ? void 0 : a.plan_name) ? o : "pass", " has ended");
                    case "none":
                        if (void 0 === t) return "You're out of free interviews";
                        return 1 === t ? "You've used your free interview" : "You've used your free interviews";
                    default:
                        return "Choose a pass"
                }
            }

            function J(e) {
                if (!e) return null;
                if ("code" in e || "blocked" === e.decision) return {
                    reason: e.reason,
                    pass: e.pass
                };
                let t = e.pass;
                return (null == t ? void 0 : t.kind) === "sponsored" && "active" !== t.state ? {
                    reason: t.state,
                    pass: t
                } : null
            }

            function F(e) {
                if ((null == e ? void 0 : e.kind) !== "sponsored" || !e.sponsor) return null;
                let t = e.sponsor.short_name;
                return e.admin_sees_reports ? "".concat(t, " can see which interviews you take, how long they last, and their reports.") : "".concat(t, " can see which interviews you take and how long they last. Reports stay private unless you share one.")
            }
            let W = "Pick a pass and take as many interviews as you like until it ends.",
                V = "Then pick a pass and take as many interviews as you like until it ends.";

            function $(e) {
                return 1 === e ? "one free interview" : "".concat(e, " free interviews")
            }

            function B(e) {
                if (!e) return W;
                let t = e.signed_in ? e.access : null;
                if ((null == t ? void 0 : t.exempt_reason) === "ambassador") return "Your Ambassador pass includes every interview. These are the prices your friends see.";
                if ((null == t ? void 0 : t.decision) === "exempt") return "Your account doesn't need a pass: interviews are on us.";
                let n = null == t ? void 0 : t.pass;
                if ((null == n ? void 0 : n.kind) === "sponsored") {
                    var r, o;
                    let a = null != (o = null == (r = n.sponsor) ? void 0 : r.short_name) ? o : n.plan_name;
                    return "active" === n.state ? "Your ".concat(a, " pass covers your interviews. If they run out, you can ask ").concat(a, " for more.") : "".concat(G(J(t), e.signup_free_interviews), ". You can ask ").concat(a, " for more.")
                }
                return e.paywall_enabled ? t ? "none" === t.reason || "expired" === t.reason ? "".concat(G(J(t), e.signup_free_interviews), ". ").concat(W) : "credit" === t.decision ? "You have ".concat($(t.free_left), " left. ").concat(V) : W : "Start with ".concat($(e.signup_free_interviews), ". ").concat(V) : "Interviews are free for now. When passes start, everyone keeps their free interviews."
            }

            function H(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date,
                    n = f(e),
                    r = n && v(n.expires_at, t);
                return n && r ? "Your ".concat(n.plan_name, " has ").concat(r, ". It ends when a new pass starts.") : null
            }

            function q(e) {
                let t = encodeURIComponent("Interview pass: ".concat(e)),
                    n = encodeURIComponent("Hi, I'd like to buy the ".concat(e, "."));
                return "mailto:".concat(r.Te, "?subject=").concat(t, "&body=").concat(n)
            }

            function z(e, t) {
                return "".concat(e, " ").concat(t).concat(1 === e ? "" : "s")
            }

            function K(e) {
                if (!(null == e ? void 0 : e.signed_in)) return null;
                let t = e.access.pass;
                if ((null == t ? void 0 : t.kind) === "sponsored" && t.sponsor) return {
                    typeKey: o.qN.RESUME,
                    sponsor: t.sponsor
                };
                let n = e.sponsor_admin_of;
                return n ? {
                    typeKey: o.qN.RESUME,
                    sponsor: n.sponsor
                } : null
            }

            function Z(e) {
                var t;
                return (null == e ? void 0 : e.signed_in) ? e.sponsor_admin_of ? "sponsor" : (null == (t = e.access) ? void 0 : t.exempt_reason) === "ambassador" ? "ambassador" : null : null
            }
        }
    }
]);