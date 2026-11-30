"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [69935], {
        28785: (e, n, t) => {
            t.d(n, {
                O: () => o
            });
            var a = t(95155),
                s = t(12115),
                l = t(64269),
                i = t(40201);

            function o(e) {
                let {
                    marks: n,
                    size: t,
                    className: s
                } = e;
                return n.logo_path ? n.logo_light_path ? (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)(r, {
                        src: n.logo_path,
                        size: t,
                        className: (0, l.cn)("[:root[data-theme=light]_&]:hidden", s)
                    }, n.logo_path), (0, a.jsx)(r, {
                        src: n.logo_light_path,
                        size: t,
                        className: (0, l.cn)("hidden [:root[data-theme=light]_&]:block", s)
                    }, n.logo_light_path)]
                }) : (0, a.jsx)(r, {
                    src: n.logo_path,
                    size: t,
                    className: (0, l.cn)("[:root[data-theme=light]_&]:invert", s)
                }, n.logo_path) : null
            }

            function r(e) {
                let {
                    src: n,
                    size: t,
                    className: o
                } = e, r = (0, s.useRef)(null), [d, c] = (0, s.useState)(null), u = (0, s.useCallback)(() => {
                    let e = r.current;
                    (null == e ? void 0 : e.naturalWidth) && e.naturalHeight && c(e.naturalWidth / e.naturalHeight)
                }, []);
                return (0, s.useEffect)(() => {
                    var e;
                    (null == (e = r.current) ? void 0 : e.complete) && u()
                }, [u, n]), (0, a.jsx)("img", {
                    ref: r,
                    src: n,
                    alt: "",
                    draggable: !1,
                    onLoad: u,
                    style: {
                        height: (0, i.Fl)(t, d),
                        minWidth: i.Wg
                    },
                    className: (0, l.cn)("pointer-events-none w-auto max-w-full shrink-0 select-none object-contain object-left", o)
                })
            }
        },
        40201: (e, n, t) => {
            function a(e) {
                return "/sponsor/".concat(encodeURIComponent(e))
            }

            function s(e, n) {
                return "".concat(a(e), "/reports/").concat(encodeURIComponent(n))
            }
            t.d(n, {
                CD: () => i,
                Cv: () => r,
                E6: () => p,
                Fl: () => g,
                H_: () => x,
                IT: () => s,
                VS: () => m,
                Wg: () => h,
                YI: () => u,
                YL: () => c,
                oZ: () => o,
                q4: () => l,
                s5: () => a,
                v0: () => d
            });
            let l = "/admin/sponsors";

            function i(e) {
                return "admin" === e.role ? l : null
            }

            function o(e) {
                return null != e.pass_cap ? {
                    used: e.pass_used,
                    cap: e.pass_cap
                } : {
                    used: e.interviews.filter(e => e.counted).length,
                    cap: null
                }
            }

            function r(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
                return null != e.valid_until && Date.parse(e.valid_until) <= n.getTime()
            }

            function d(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
                return r(e, n) ? "Ended" : "active" !== e.status ? "Closed to new students" : null
            }

            function c(e) {
                return null == e.interview_cap_total ? null : Math.max(0, e.interview_cap_total - e.used)
            }

            function u(e) {
                return e.interview_cap_total ? Math.min(1, Math.max(0, e.used / e.interview_cap_total)) : null
            }

            function m(e) {
                return "".concat(e, " interview").concat(1 === e ? "" : "s")
            }

            function p(e) {
                let n = null;
                for (let t of e.interviews) t.started_at && (!n || Date.parse(t.started_at) > Date.parse(n)) && (n = t.started_at);
                return n
            }

            function x(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
                return e.valid_until ? Math.max(0, Math.ceil((Date.parse(e.valid_until) - n.getTime()) / 864e5)) : null
            }
            let h = 72;

            function g(e, n) {
                return n && Number.isFinite(n) ? Math.round(Math.max(e * Math.sqrt(3 / n), h / n)) : e
            }
        },
        69935: (e, n, t) => {
            t.d(n, {
                PricingOverlay: () => O,
                u1: () => D,
                aT: () => M
            });
            var a = t(95155),
                s = t(12115),
                l = t(52619),
                i = t.n(l),
                o = t(25959),
                r = t(41407),
                d = t(26497),
                c = t(61306),
                u = t(68595),
                m = t(16114),
                p = t(76689),
                x = t(16036),
                h = t(87008),
                g = t(93048),
                v = t(98795),
                f = t(71140),
                j = t(64269),
                k = t(31508),
                y = t(92802),
                w = t(71720),
                b = t(89728),
                _ = t(15186),
                N = t(31227),
                C = t(56279),
                S = t(47711),
                T = t(93245),
                E = t(1817),
                I = t(28785);

            function P(e) {
                let {
                    sponsor: n,
                    size: t = "regular",
                    className: s,
                    children: l
                } = e, i = !!n.logo_path, o = "small" === t;
                return (0, a.jsxs)("div", {
                    className: (0, j.cn)("flex min-w-0 items-center", o ? "gap-3" : "gap-4", s),
                    children: [i ? (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(I.O, {
                            marks: n,
                            size: o ? 28 : 44,
                            className: o ? "max-w-[120px]" : "max-w-[160px]"
                        }), (0, a.jsx)("span", {
                            "aria-hidden": !0,
                            className: (0, j.cn)("w-px shrink-0 bg-[var(--hg-line)]", o ? "h-8" : "h-10")
                        })]
                    }) : null, (0, a.jsxs)("div", {
                        className: "min-w-0",
                        children: [l, (0, a.jsxs)("p", {
                            className: i ? "sr-only" : "text-meta text-[var(--hg-faint)]",
                            children: ["Provided by ", n.name]
                        })]
                    })]
                })
            }
            let F = [.16, 1, .3, 1],
                L = "pricing-overlay-title",
                Y = (0, o.v)(() => ({
                    opened: null
                }));

            function M(e) {
                Y.setState({
                    opened: e
                })
            }
            async function D(e, n, t) {
                let a = (0, k.Y_)().catch(() => null),
                    s = await (void 0 === t ? a : Promise.race([a, new Promise(e => setTimeout(() => e(null), t))]));
                return !!(null == s ? void 0 : s.signed_in) && "blocked" === s.access.decision && (M({
                    from: e,
                    refusal: (0, y.Of)(s.access),
                    onUnlocked: n
                }), !0)
            }

            function O() {
                var e, n, t, l, o, m, x, k, I, P;
                let M, D = Y(e => e.opened),
                    {
                        data: O,
                        isError: B,
                        isRefetching: U,
                        refetch: W
                    } = (0, w.dp)(),
                    q = (null == O ? void 0 : O.signed_in) ? O.access : null,
                    A = null != (t = null == O ? void 0 : O.region) ? t : "IN",
                    H = null != (l = null == q ? void 0 : q.pass) ? l : null,
                    Z = (0, _.$T)({
                        region: A,
                        replacing: (null == H ? void 0 : H.state) === "active" ? H.plan_name : null
                    }),
                    {
                        reset: J
                    } = Z,
                    $ = (0, w.Kn)(),
                    K = (0, g.U)("(max-width: 639px)"),
                    V = (0, g.U)("(min-width: 1024px)"),
                    Q = (0, r.I)(),
                    {
                        promo: G,
                        gift: X,
                        giftPlan: ee,
                        onBuy: en,
                        priceFor: et,
                        busyCode: ea,
                        giftLine: es,
                        dialogs: el
                    } = (0, C.V)({
                        plans: null == O ? void 0 : O.plans,
                        pass: H,
                        checkout: Z,
                        from: "overlay"
                    }),
                    ei = null != (o = null == (e = (0, y.SM)(H)) ? void 0 : e.plan_code) ? o : null,
                    eo = (null == ee ? void 0 : ee.code) === ei ? null : ei,
                    er = (0, E.g_)(null != (m = null == O ? void 0 : O.plans) ? m : [], eo),
                    {
                        choose: ed
                    } = er,
                    {
                        remove: ec
                    } = G,
                    {
                        reset: eu
                    } = X;
                (0, s.useEffect)(() => {
                    ee && ed(ee.code)
                }, [ee, ed]);
                let em = (0, b.g)(),
                    ep = () => {
                        ("confirming" === eg.kind || "slow" === eg.kind) && em.remember(eg.orderId, eg.plan), Y.setState({
                            opened: null
                        })
                    };
                (0, _.vJ)(null !== D && (null == O ? void 0 : O.signed_in) === !0 && O.checkout_enabled), (0, s.useEffect)(() => {
                    var e, n, t, a;
                    J(), ed(null), ec(), eu(), D && ($(), (0, f.u)("paywall_shown", {
                        from: D.from,
                        reason: null != (n = null == (e = D.refusal) ? void 0 : e.reason) ? n : null,
                        region: null != (t = null == q ? void 0 : q.region) ? t : A,
                        checkout_enabled: null != (a = null == O ? void 0 : O.checkout_enabled) && a
                    }), D.buy && Z.buy(D.buy))
                }, [D, J, ed, $, ec, eu]);
                let ex = null != (x = null == D ? void 0 : D.refusal) ? x : null,
                    eh = (null == H ? void 0 : H.kind) === "sponsored" && ex ? H : null,
                    eg = Z.phase,
                    ev = (0, y.TJ)(H),
                    ef = "done" === X.state.kind,
                    ej = "done" === eg.kind || ef ? "done" : "confirming" === eg.kind || "slow" === eg.kind ? "progress" : "plans",
                    ek = e => K ? "" : "plans" === e ? eh ? "max-w-[820px]" : V ? "max-w-[1120px]" : "max-w-[560px]" : "done" === e && V ? "max-w-[960px]" : "max-w-[480px]",
                    [ey, ew] = (0, s.useState)(ej),
                    [eb, e_] = (0, s.useState)(ej),
                    [eN, eC] = (0, s.useState)(0);
                eb !== ej && (e_(ej), eC(.3 * (ek(eb) !== ek(ej)))), (0, s.useEffect)(() => {
                    D || ew("plans")
                }, [D]);
                let eS = (null == D ? void 0 : D.onUnlocked) ? () => {
                        let e = D.onUnlocked;
                        ep(), null == e || e()
                    } : void 0,
                    eT = er.pick ? null != (k = null == (n = et(er.pick)) ? void 0 : n.plan) ? k : er.pick : null;
                if ("done" === eg.kind || ef) M = (0, a.jsx)("div", {
                    className: "px-5 pb-6 pt-7 sm:p-8",
                    children: (0, a.jsx)(S.vO, {
                        pass: "done" === eg.kind ? eg.pass : H,
                        onContinue: eS,
                        onDone: ep,
                        titleId: L
                    })
                });
                else if ("confirming" === eg.kind || "slow" === eg.kind) M = (0, a.jsx)("div", {
                    className: "px-5 pb-6 pt-7 sm:p-8",
                    children: (0, a.jsx)(S.sE, {
                        phase: eg,
                        titleId: L
                    })
                });
                else M = (0, a.jsxs)("div", {
                    className: "flex flex-col",
                    children: [(0, a.jsxs)("header", {
                        className: "flex flex-col gap-2 px-5 pr-12 pt-7 sm:px-8 sm:pt-8",
                        children: [(0, a.jsx)("h2", {
                            id: L,
                            tabIndex: -1,
                            "data-dialog-autofocus": !0,
                            className: "font-serif text-[28px] leading-[1.1] tracking-[-0.015em] text-[var(--hg-ink)] outline-none sm:text-[36px]",
                            children: (0, y.ZZ)(ex, null == O ? void 0 : O.signup_free_interviews)
                        }), (0, a.jsx)("p", {
                            className: "text-[15px] leading-6 text-[var(--hg-dim)]",
                            children: eh ? "Ask ".concat(null != (P = null == (I = eh.sponsor) ? void 0 : I.name) ? P : "your administrator", " for more.") : "Every pass gives you as many interviews as you like until it ends."
                        })]
                    }), eh ? (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(z, {
                            pass: eh
                        }), (0, a.jsxs)("p", {
                            className: "px-5 py-4 text-meta text-[var(--hg-dim)] sm:px-8",
                            children: ["Questions?", " ", (0, a.jsx)("a", {
                                href: "mailto:".concat(v.Te),
                                className: "hover:text-[var(--hg-ink)]",
                                children: v.Te
                            })]
                        })]
                    }) : (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsxs)("div", {
                            className: "flex flex-col gap-6 px-5 pb-6 pt-6 sm:px-8",
                            children: [ev ? (0, a.jsx)(S.fN, {
                                message: ev
                            }) : null, !O && B ? (0, a.jsx)(E.$2, {
                                retrying: U,
                                onRetry: () => void W()
                            }) : O ? V ? (0, a.jsx)(E.cx, {
                                plans: O.plans,
                                currentPlanCode: eo,
                                checkoutEnabled: O.checkout_enabled,
                                busyCode: ea,
                                onBuy: en,
                                onLetsTalk: Z.letsTalk,
                                priceFor: et
                            }) : (0, a.jsx)(E.tk, {
                                plans: O.plans,
                                currentPlanCode: eo,
                                pick: er.pick,
                                onChoose: er.choose,
                                priceFor: et
                            }) : V ? (0, a.jsx)(E.bi, {}) : (0, a.jsx)(E.oY, {}), O ? (0, a.jsx)(N.h, {
                                promo: G,
                                plans: O.plans,
                                defaultOpen: (null == D ? void 0 : D.withCode) === !0
                            }, D ? "open" : "shut") : null, (0, a.jsx)(S.fN, {
                                message: Z.statusLine,
                                tone: "error" === eg.kind ? "problem" : "neutral"
                            }), es ? (0, a.jsx)(S.fN, {
                                message: es.message,
                                tone: es.tone
                            }) : null, V ? null : O && eT ? (0, a.jsx)(E.oz, {
                                plan: eT,
                                primary: !0,
                                withPrice: !0,
                                checkoutEnabled: O.checkout_enabled,
                                busyCode: ea,
                                onBuy: en,
                                onLetsTalk: Z.letsTalk,
                                className: "h-12"
                            }) : null]
                        }), (0, a.jsxs)("footer", {
                            className: "flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pb-6 text-meta sm:px-8 sm:pb-7",
                            children: [(0, a.jsxs)(i(), {
                                href: "/pricing",
                                onClick: ep,
                                className: (0, j.cn)("inline-flex items-center gap-2 rounded-sm font-medium text-[var(--hg-ink)]", h.S),
                                children: ["How passes work", (0, a.jsx)(u.A, {
                                    "aria-hidden": !0,
                                    className: "h-4 w-4",
                                    stroke: 1.75
                                })]
                            }), (0, a.jsx)("a", {
                                href: "mailto:".concat(v.Te),
                                className: (0, j.cn)("rounded-sm text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)]", h.S),
                                children: v.Te
                            })]
                        })]
                    })]
                });
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)(p.l, {
                        open: null !== D,
                        onClose: "buying" === eg.kind ? () => {} : ep,
                        showCloseButton: !0,
                        alignment: K ? "bottom-sheet" : "center",
                        ariaLabelledBy: L,
                        closeOnBackdrop: "buying" !== eg.kind && "confirming" !== eg.kind,
                        panelClassName: (0, j.cn)(S.Zf, "overflow-y-auto overscroll-contain p-0 transition-[max-width] duration-[380ms] ease-[var(--hg-settle)] motion-reduce:transition-none", K ? "max-h-[92dvh] rounded-b-none rounded-t-[22px] pb-[env(safe-area-inset-bottom)]" : "max-h-[92dvh] rounded-2xl", ek(ey)),
                        children: [K ? (0, a.jsx)("span", {
                            "aria-hidden": !0,
                            className: "absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-[var(--hg-line-strong)]"
                        }) : null, (0, a.jsx)(R, {
                            children: (0, a.jsx)(d.N, {
                                mode: "wait",
                                initial: !1,
                                onExitComplete: () => ew(ej),
                                children: (0, a.jsx)(c.PY1.div, {
                                    initial: !Q && {
                                        opacity: 0,
                                        y: 8
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: .32,
                                            ease: F,
                                            delay: eN
                                        }
                                    },
                                    exit: Q ? void 0 : {
                                        opacity: 0,
                                        y: -4,
                                        transition: {
                                            duration: .16,
                                            ease: "easeIn"
                                        }
                                    },
                                    children: M
                                }, ej)
                            })
                        })]
                    }), el, (0, a.jsx)(T.l, {
                        open: "buying" === eg.kind,
                        plan: "buying" === eg.kind ? eg.plan : null
                    })]
                })
            }

            function R(e) {
                let {
                    children: n
                } = e, t = (0, s.useRef)(null), [l, i] = (0, s.useState)("auto"), [o, d] = (0, s.useState)(!1), u = (0, r.I)();
                return (0, s.useLayoutEffect)(() => {
                    let e = t.current;
                    if (!e) return;
                    let n = new ResizeObserver(() => i(e.offsetHeight));
                    return n.observe(e), () => n.disconnect()
                }, []), (0, a.jsx)(c.PY1.div, {
                    animate: {
                        height: l
                    },
                    initial: !1,
                    transition: u ? {
                        duration: 0
                    } : {
                        duration: .42,
                        ease: F
                    },
                    onAnimationStart: () => d(!0),
                    onAnimationComplete: () => d(!1),
                    className: (0, j.cn)("-mx-3 px-3", o && "overflow-hidden"),
                    children: (0, a.jsx)("div", {
                        ref: t,
                        children: n
                    })
                })
            }

            function z(e) {
                var n, t, l, i;
                let {
                    pass: o
                } = e, u = (0, w.Kn)(), p = (0, r.I)(), [h, g] = (0, s.useState)("idle"), v = null != (l = null == (n = o.sponsor) ? void 0 : n.short_name) ? l : null, j = async () => {
                    g("sending");
                    try {
                        var e, n;
                        await (0, k.JF)(), (0, f.u)("pass_more_requested", {
                            sponsor: null != (n = null == (e = o.sponsor) ? void 0 : e.slug) ? n : "sponsor",
                            state: o.state,
                            from: "paywall"
                        }), g("sent"), u()
                    } catch (e) {
                        g("failed")
                    }
                }, b = (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("p", {
                        className: "text-[15px] font-medium text-[var(--hg-ink)]",
                        children: o.plan_name
                    }), (0, a.jsx)("p", {
                        className: "mt-0.5 text-meta text-[var(--hg-faint)]",
                        children: (0, y.m9)(o)
                    })]
                }), _ = p ? {
                    initial: !1,
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    }
                } : {
                    initial: {
                        opacity: 0,
                        y: 6,
                        filter: "blur(3px)"
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)"
                    },
                    exit: {
                        opacity: 0,
                        y: -4,
                        filter: "blur(3px)"
                    }
                };
                return (0, a.jsxs)("div", {
                    className: "mt-6 flex flex-col gap-4 border-y border-[var(--hg-line)] px-5 py-5 sm:min-h-[96px] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8",
                    children: [o.sponsor ? (0, a.jsx)(P, {
                        sponsor: o.sponsor,
                        children: b
                    }) : (0, a.jsx)("div", {
                        className: "min-w-0",
                        children: b
                    }), (0, a.jsx)(d.N, {
                        mode: "wait",
                        initial: !1,
                        children: "sent" === h ? (0, a.jsxs)(c.PY1.div, {
                            role: "status",
                            "aria-live": "polite",
                            ..._,
                            transition: {
                                duration: .32,
                                ease: F
                            },
                            className: "flex items-center gap-3 max-sm:min-h-12 max-sm:rounded-xl max-sm:border max-sm:border-[var(--hg-line)] max-sm:px-4 max-sm:py-3 sm:shrink-0",
                            children: [(0, a.jsx)(B, {}), (0, a.jsxs)("div", {
                                className: "min-w-0",
                                children: [(0, a.jsxs)("p", {
                                    className: "flex items-baseline gap-2 whitespace-nowrap text-meta font-medium text-[var(--hg-ink)]",
                                    children: ["Request sent", (0, a.jsx)("span", {
                                        "aria-hidden": !0,
                                        className: "text-[var(--hg-ghost)]",
                                        children: "\xb7"
                                    }), (0, a.jsx)("button", {
                                        type: "button",
                                        onClick: j,
                                        className: "font-normal text-[var(--hg-faint)] transition-colors hover:text-[var(--hg-ink)]",
                                        children: "Send again"
                                    })]
                                }), (0, a.jsxs)("p", {
                                    className: "mt-0.5 text-caption text-[var(--hg-faint)]",
                                    children: [null != (i = null == (t = o.sponsor) ? void 0 : t.name) ? i : "Your administrator", " sees it on their dashboard."]
                                })]
                            })]
                        }, "sent") : (0, a.jsxs)(c.PY1.div, { ..._,
                            transition: {
                                duration: .24,
                                ease: F
                            },
                            className: "flex flex-col items-stretch gap-1.5 sm:shrink-0 sm:items-end",
                            children: [(0, a.jsxs)(x.$, {
                                variant: "primary",
                                onClick: j,
                                disabled: "sending" === h,
                                "aria-busy": "sending" === h,
                                className: "max-sm:h-12",
                                children: [(0, a.jsx)(m.A, {
                                    "aria-hidden": !0,
                                    className: "h-4 w-4",
                                    stroke: 1.75
                                }), "sending" === h ? "Sending…" : "Request more from ".concat(null != v ? v : "your college")]
                            }), "failed" === h ? (0, a.jsx)("span", {
                                role: "status",
                                className: "text-caption text-red-400",
                                children: "That didn't send. Please try again."
                            }) : null]
                        }, "ask")
                    })]
                })
            }

            function B() {
                let e = (0, r.I)();
                return (0, a.jsx)(c.PY1.span, {
                    "aria-hidden": !0,
                    initial: !e && {
                        scale: .6,
                        opacity: 0
                    },
                    animate: {
                        scale: 1,
                        opacity: 1
                    },
                    transition: {
                        type: "spring",
                        stiffness: 420,
                        damping: 26
                    },
                    className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--hg-signal)]/10 ring-1 ring-inset ring-[var(--hg-signal)]/30",
                    children: (0, a.jsx)("svg", {
                        viewBox: "0 0 24 24",
                        className: "h-4 w-4 text-[var(--hg-signal)]",
                        children: (0, a.jsx)(c.PY1.path, {
                            d: "M5 12.5l4.5 4.5L19 7.5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2.2,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            initial: !e && {
                                pathLength: 0
                            },
                            animate: {
                                pathLength: 1
                            },
                            transition: {
                                duration: .38,
                                delay: .12,
                                ease: [.65, 0, .35, 1]
                            }
                        })
                    })
                })
            }
        }
    }
]);