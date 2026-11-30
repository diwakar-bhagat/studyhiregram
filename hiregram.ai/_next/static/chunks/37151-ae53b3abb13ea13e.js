"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [37151], {
        15186: (e, t, n) => {
            n.d(t, {
                $T: () => f,
                vJ: () => h
            });
            var a = n(12115),
                i = n(71140),
                r = n(31508),
                s = n(98795);
            let l = null;

            function o() {
                return window.Razorpay ? Promise.resolve(window.Razorpay) : (null != l || (l = new Promise((e, t) => {
                    let n = document.createElement("script");
                    n.src = "https://checkout.razorpay.com/v1/checkout.js", n.async = !0;
                    let a = () => {
                        l = null, n.remove(), t(Error("Razorpay did not load"))
                    };
                    n.onload = () => window.Razorpay ? e(window.Razorpay) : a(), n.onerror = a, document.body.appendChild(n)
                })), l)
            }
            async function c(e) {
                let {
                    script: t = o(),
                    onOpen: n,
                    onPaymentFailed: a
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, i = await t;
                return new Promise(t => {
                    let r = null,
                        l = new i({
                            key: e.key_id,
                            order_id: e.razorpay_order_id,
                            amount: e.amount_minor,
                            currency: e.currency,
                            name: "Hiregram",
                            image: "".concat(s.W6, "/icon.png"),
                            description: e.plan_name,
                            prefill: e.prefill,
                            notes: {
                                order_id: e.order_id
                            },
                            theme: {
                                color: "#17161a",
                                backdrop_color: "rgba(0,0,0,0)"
                            },
                            handler: e => t({
                                kind: "paid",
                                razorpay_payment_id: e.razorpay_payment_id,
                                razorpay_signature: e.razorpay_signature
                            }),
                            modal: {
                                ondismiss: () => t({
                                    kind: "closed",
                                    lastError: r
                                }),
                                backdropclose: !1,
                                confirm_close: !0
                            }
                        });
                    l.on("payment.failed", e => {
                        var t, n, i, s, l;
                        r = null != (s = null != (i = null == (t = e.error) ? void 0 : t.description) ? i : null == (n = e.error) ? void 0 : n.reason) ? s : "Payment failed", null == a || a(null != (l = e.error) ? l : {})
                    }), l.open(), null == n || n()
                })
            }
            var d = n(92802),
                u = n(71720);
            let m = {
                    CURRENT_PLAN: "You're already on this pass.",
                    CHECKOUT_DISABLED: "Payments aren't open here yet. Write to us and we'll sort it out.",
                    AMBASSADOR: "Your Ambassador pass already includes this.",
                    GIFT_CODE: "That code is a gift: claim it on its own pass instead.",
                    CODE_WRONG_PASS: "That code is for another pass.",
                    CODE_INVALID: "That code can't be used anymore. Remove it to buy at the full price."
                },
                p = e => new Promise(t => setTimeout(t, e));

            function h(e) {
                (0, a.useEffect)(() => {
                    e && (o().catch(() => {}), (0, r.Pd)())
                }, [e])
            }

            function f(e) {
                let {
                    region: t,
                    replacing: n
                } = e, [s, l] = (0, a.useState)({
                    kind: "idle"
                }), h = (0, u.Kn)(), f = (0, a.useRef)(0);
                (0, a.useEffect)(() => () => {
                    f.current++
                }, []);
                let x = (0, a.useCallback)(async (e, a) => {
                        let s, d, u = ++f.current,
                            x = () => f.current === u,
                            g = e => {
                                x() && l(e)
                            },
                            y = {
                                plan_code: e.code,
                                region: t,
                                currency: e.currency
                            },
                            v = t => {
                                switch (t.outcome) {
                                    case "granted":
                                    case "already_granted":
                                        return h(), (0, i.u)("pass_checkout_result", { ...y,
                                            result: "paid"
                                        }), g({
                                            kind: "done",
                                            pass: t.access.pass
                                        }), !0;
                                    case "refunded":
                                    case "refund_pending":
                                        return h(), g({
                                            kind: "refunded",
                                            plan: e,
                                            superseded: "superseded" === t.refund_reason
                                        }), !0;
                                    case "failed":
                                        return (0, i.u)("pass_checkout_result", { ...y,
                                            result: "failed"
                                        }), g({
                                            kind: "error",
                                            message: "The payment didn't go through. Nothing was charged; please try again."
                                        }), !0;
                                    default:
                                        return !1
                                }
                            },
                            k = async t => {
                                (0, i.u)("pass_checkout_result", { ...y,
                                    result: "confirming"
                                }), g({
                                    kind: "confirming",
                                    plan: e,
                                    orderId: t
                                });
                                for (let e = 0; e < 40; e++) {
                                    if (await p(3e3), !x()) return;
                                    try {
                                        if (v(await (0, r.IZ)(t))) return
                                    } catch (e) {}
                                }
                                x() && ((0, i.u)("pass_checkout_result", { ...y,
                                    result: "slow"
                                }), h(), g({
                                    kind: "slow",
                                    plan: e,
                                    orderId: t
                                }))
                            };
                        (0, i.u)("pass_checkout_started", {
                            plan_code: e.code,
                            region: t,
                            currency: e.currency,
                            amount_minor: e.amount_minor,
                            replacing: n
                        }), g({
                            kind: "buying",
                            plan: e
                        });
                        let w = performance.now(),
                            _ = o();
                        _.catch(() => {});
                        try {
                            s = await (0, r.fS)(e.code, a)
                        } catch (t) {
                            var b;
                            let e = (0, r.iN)(t);
                            g({
                                kind: "error",
                                message: null != (b = e && m[e]) ? b : "We couldn't start the payment. Please try again in a moment."
                            });
                            return
                        }
                        if (x()) {
                            try {
                                d = await c(s, {
                                    script: _,
                                    onOpen: () => (0, i.u)("pass_checkout_opened", { ...y,
                                        ms: Math.round(performance.now() - w)
                                    }),
                                    onPaymentFailed: e => {
                                        var t, n, a;
                                        return (0, i.u)("pass_payment_attempt_failed", { ...y,
                                            code: null != (t = e.code) ? t : null,
                                            reason: null != (n = e.reason) ? n : null,
                                            description: null != (a = e.description) ? a : null
                                        })
                                    }
                                })
                            } catch (e) {
                                g({
                                    kind: "error",
                                    message: "The payment window didn't open. Check your connection and try again."
                                });
                                return
                            }
                            try {
                                if ("paid" === d.kind) {
                                    g({
                                        kind: "confirming",
                                        plan: e,
                                        orderId: s.order_id
                                    });
                                    let t = await (0, r.IZ)(s.order_id, {
                                        razorpay_payment_id: d.razorpay_payment_id,
                                        razorpay_signature: d.razorpay_signature
                                    });
                                    v(t) || await k(s.order_id);
                                    return
                                }
                                g({
                                    kind: "idle"
                                });
                                let t = await (0, r.IZ)(s.order_id);
                                if (v(t)) return;
                                if ("pending" === t.outcome) return void await k(s.order_id);
                                (0, i.u)("pass_checkout_result", { ...y,
                                    result: d.lastError ? "failed" : "dismissed",
                                    ...d.lastError ? {
                                        error: d.lastError
                                    } : {}
                                }), g({
                                    kind: "idle",
                                    note: d.lastError ? "The payment didn't go through: ".concat(d.lastError) : void 0
                                })
                            } catch (e) {
                                g({
                                    kind: "error",
                                    message: "We couldn't confirm the payment just now. If you paid, your pass will appear within a few minutes."
                                }), h()
                            }
                        }
                    }, [h, t, n]),
                    g = (0, a.useCallback)(() => {
                        f.current++, l({
                            kind: "idle"
                        })
                    }, []),
                    y = (0, a.useCallback)(e => {
                        (0, i.u)("pass_lets_talk_clicked", {
                            plan_code: e.code,
                            region: t
                        }), window.location.href = (0, d.Il)(e.name)
                    }, [t]),
                    v = "buying" === s.kind || "confirming" === s.kind ? s.plan.code : null;
                return {
                    phase: s,
                    busyCode: v,
                    statusLine: function(e) {
                        switch (e.kind) {
                            case "confirming":
                                return "Confirming your payment…";
                            case "slow":
                                return "Still confirming your payment. Your pass will appear as soon as it is confirmed, and we'll email your receipt.";
                            case "refunded":
                                return e.superseded ? "A newer pass is already running, so this payment is being refunded." : "You already bought the ".concat(e.plan.name, " a few minutes ago, so this payment is being refunded.");
                            case "error":
                                return e.message;
                            case "idle":
                                return e.note;
                            default:
                                return
                        }
                    }(s),
                    buy: x,
                    letsTalk: y,
                    reset: g
                }
            }
        },
        31227: (e, t, n) => {
            n.d(t, {
                h: () => m
            });
            var a = n(95155),
                i = n(12115),
                r = n(63896),
                s = n(2186),
                l = n(64519),
                o = n(16036),
                c = n(87008),
                d = n(64269),
                u = n(87530);

            function m(e) {
                let {
                    promo: t,
                    plans: n,
                    defaultOpen: m = !1
                } = e, [p, h] = (0, i.useState)(m), [f, x] = (0, i.useState)(""), g = (0, i.useId)(), y = (0, i.useId)(), v = t.shownQuote;
                return (null == v ? void 0 : v.code) ? (0, a.jsxs)("div", {
                    role: "status",
                    className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 text-meta",
                    children: [(0, a.jsxs)("span", {
                        className: "inline-flex items-center gap-2 rounded-[8px] bg-white/[0.05] px-2.5 py-1 font-mono text-[12px] tracking-[0.06em] text-[var(--hg-ink)]",
                        children: [(0, a.jsx)(r.A, {
                            "aria-hidden": !0,
                            className: "h-3.5 w-3.5 text-[var(--hg-signal)]",
                            stroke: 1.8
                        }), v.code]
                    }), (0, a.jsx)("span", {
                        className: "text-[var(--hg-dim)]",
                        children: t.quote ? (0, u.kD)(t.quote, n) : t.message
                    }), (0, a.jsxs)("button", {
                        type: "button",
                        onClick: () => {
                            t.remove(), x("")
                        },
                        className: (0, d.cn)("inline-flex items-center gap-1 rounded-sm text-[var(--hg-faint)] transition-colors hover:text-[var(--hg-ink)]", c.S),
                        children: [(0, a.jsx)(s.A, {
                            "aria-hidden": !0,
                            className: "h-3.5 w-3.5",
                            stroke: 2
                        }), "Remove"]
                    })]
                }) : !p && t.checking ? (0, a.jsx)("p", {
                    role: "status",
                    className: "text-meta text-[var(--hg-dim)]",
                    children: "Checking your code…"
                }) : p || t.message ? (0, a.jsxs)("form", {
                    onSubmit: e => {
                        e.preventDefault(), h(!0), f.trim() && t.apply(f)
                    },
                    className: "flex flex-col gap-2",
                    children: [(0, a.jsx)("label", {
                        htmlFor: g,
                        className: "text-meta text-[var(--hg-dim)]",
                        children: "Have a code?"
                    }), (0, a.jsxs)("div", {
                        className: "flex max-w-[26rem] gap-2",
                        children: [(0, a.jsx)("input", {
                            id: g,
                            autoFocus: p,
                            value: f,
                            onChange: e => x(e.target.value.toUpperCase()),
                            placeholder: "PRIYA7K2Q",
                            autoComplete: "off",
                            autoCapitalize: "characters",
                            spellCheck: !1,
                            maxLength: 24,
                            "aria-describedby": t.message ? y : void 0,
                            "aria-invalid": !!t.message || void 0,
                            className: (0, d.cn)("h-10 min-w-0 flex-1 rounded-[10px] border border-[var(--hg-line-strong)] bg-transparent px-3 font-mono text-[14px] tracking-[0.06em] text-[var(--hg-ink)] placeholder:text-[var(--hg-faint)]", c.S)
                        }), (0, a.jsx)(o.$, {
                            type: "submit",
                            variant: "secondary",
                            size: "sm",
                            className: "h-10",
                            disabled: t.checking || !f.trim(),
                            "aria-busy": t.checking,
                            children: t.checking ? (0, a.jsx)(l.A, {
                                "aria-hidden": !0,
                                className: "h-4 w-4 animate-spin"
                            }) : "Apply"
                        })]
                    }), t.message ? (0, a.jsx)("p", {
                        id: y,
                        role: "alert",
                        className: "text-caption text-red-400",
                        children: t.message
                    }) : null]
                }) : (0, a.jsx)("button", {
                    type: "button",
                    onClick: () => h(!0),
                    className: (0, d.cn)("self-start rounded-sm text-meta text-[var(--hg-dim)] underline decoration-[var(--hg-line-strong)] underline-offset-4 transition-colors hover:text-[var(--hg-ink)]", c.S),
                    children: "Have a code?"
                })
            }
        },
        47711: (e, t, n) => {
            n.d(t, {
                C6: () => T,
                Zf: () => b,
                fN: () => P,
                sE: () => C,
                s_: () => j,
                vO: () => I
            });
            var a = n(95155),
                i = n(12115),
                r = n(52619),
                s = n.n(r),
                l = n(41407),
                o = n(61306),
                c = n(26497),
                d = n(47522),
                u = n(64519),
                m = n(67812),
                p = n(29080),
                h = n(16036),
                f = n(76689),
                x = n(93048),
                g = n(98795),
                y = n(64269),
                v = n(92802),
                k = n(71720),
                w = n(12594);
            let _ = [.16, 1, .3, 1],
                b = "border-[var(--hg-line-strong)] bg-neutral-900 backdrop-blur-none shadow-[0_24px_70px_-24px_rgb(0_0_0/0.8)]";

            function j(e) {
                return (0, y.cn)(b, "max-h-[92dvh] overflow-y-auto overscroll-contain", e ? "rounded-b-none rounded-t-[22px] px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-6" : "max-w-[480px] rounded-2xl p-7")
            }

            function N(e) {
                let {
                    state: t,
                    label: n,
                    when: i,
                    last: r = !1
                } = e;
                return (0, a.jsxs)("li", {
                    className: "relative flex items-center gap-3.5 pb-5 last:pb-0",
                    children: [r ? null : (0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className: "absolute left-[8.5px] top-[22px] h-[calc(100%-16px)] w-px bg-[var(--hg-line-strong)]"
                    }), (0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className: "relative z-[1] flex h-[18px] w-[18px] shrink-0 items-center justify-center",
                        children: "done" === t ? (0, a.jsx)("span", {
                            className: "flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--hg-signal)]",
                            children: (0, a.jsx)(d.A, {
                                className: "h-3 w-3 text-[var(--hg-ground)]",
                                stroke: 3.25
                            })
                        }) : "now" === t ? (0, a.jsx)(u.A, {
                            className: "h-[18px] w-[18px] animate-spin text-blue-400",
                            stroke: 2
                        }) : (0, a.jsx)("span", {
                            className: "h-[16px] w-[16px] rounded-full border border-dashed border-[var(--hg-dim)]"
                        })
                    }), (0, a.jsx)("span", {
                        className: (0, y.cn)("flex-1 text-meta", "next" === t ? "text-[var(--hg-faint)]" : "text-[var(--hg-ink)]"),
                        children: n
                    }), i ? (0, a.jsx)("span", {
                        className: "text-meta tabular-nums text-[var(--hg-faint)]",
                        children: i
                    }) : null]
                })
            }

            function C(e) {
                let {
                    phase: t,
                    paidAt: n,
                    fromBilling: r = !1,
                    titleId: s
                } = e, l = "slow" === t.kind, [o] = (0, i.useState)(() => new Date(null != n ? n : Date.now())), [, c] = (0, i.useState)(0);
                (0, i.useEffect)(() => {
                    let e = setInterval(() => c(e => e + 1), 3e4);
                    return () => clearInterval(e)
                }, []);
                let d = Math.round((Date.now() - o.getTime()) / 6e4),
                    p = (0, v.$g)(t.plan.amount_minor, t.plan.currency),
                    h = o.toLocaleTimeString("en-GB", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: !0
                    }).replace(/\s?(am|pm)$/i, e => " ".concat(e.trim().toLowerCase()));
                return (0, a.jsxs)("div", {
                    className: "flex flex-col",
                    children: [(0, a.jsxs)("h2", {
                        id: s,
                        tabIndex: -1,
                        "data-dialog-autofocus": !0,
                        className: "flex items-center gap-3 pr-8 text-[17px] font-semibold text-[var(--hg-ink)] outline-none",
                        children: [(0, a.jsx)(u.A, {
                            "aria-hidden": !0,
                            className: "h-5 w-5 shrink-0 animate-spin text-[var(--hg-faint)]",
                            stroke: 2
                        }), l ? "Still confirming your payment" : "Confirming your payment"]
                    }), (0, a.jsxs)("p", {
                        role: "status",
                        "aria-live": "polite",
                        className: "mt-2 pl-8 text-[15px] leading-6 text-[var(--hg-dim)]",
                        children: [t.plan.name, ", ", p, ".", " ", l ? "This is taking longer than usual. Please don't pay again." : r ? null : "Usually a few seconds; UPI can take up to a minute."]
                    }), (0, a.jsxs)("ol", {
                        className: "mt-6 border-t border-[var(--hg-line)] pt-6",
                        children: [(0, a.jsx)(N, {
                            state: "done",
                            label: "Paid",
                            when: h
                        }), (0, a.jsx)(N, {
                            state: "now",
                            label: "Confirming the payment",
                            when: d >= 1 ? "".concat(d, " min") : "Now"
                        }), (0, a.jsx)(N, {
                            state: "next",
                            label: "".concat(t.plan.name, " starts"),
                            last: !0
                        })]
                    }), (0, a.jsxs)("p", {
                        className: "mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--hg-line)] px-4 py-3.5 text-meta text-[var(--hg-dim)]",
                        children: [(0, a.jsx)(m.A, {
                            "aria-hidden": !0,
                            className: "mt-0.5 h-4 w-4 shrink-0 text-[var(--hg-faint)]",
                            stroke: 1.75
                        }), (0, a.jsxs)("span", {
                            children: [r ? "Refresh this page to see if it's confirmed. Your pass starts as soon as it is, and we'll email your receipt." : "You can close this. Your pass appears once it's confirmed, and we'll email your receipt.", l ? (0, a.jsxs)(a.Fragment, {
                                children: [" ", "Questions?", " ", (0, a.jsx)("a", {
                                    href: "mailto:".concat(g.Te),
                                    className: "text-[var(--hg-ink)] underline underline-offset-4",
                                    children: g.Te
                                })]
                            }) : null]
                        })]
                    })]
                })
            }

            function S() {
                let e = (0, l.I)();
                return (0, a.jsxs)("span", {
                    "aria-hidden": !0,
                    className: "relative flex h-16 w-16 items-center justify-center",
                    children: [e ? null : (0, a.jsx)(o.PY1.span, {
                        className: "absolute inset-0 rounded-full bg-[var(--hg-signal)]/20",
                        initial: {
                            scale: .8,
                            opacity: .9
                        },
                        animate: {
                            scale: 1.7,
                            opacity: 0
                        },
                        transition: {
                            duration: 1.1,
                            ease: _,
                            delay: .55
                        }
                    }), (0, a.jsx)(o.PY1.span, {
                        className: "absolute inset-0 rounded-full bg-[var(--hg-signal)]/10",
                        initial: !e && {
                            scale: .5,
                            opacity: 0
                        },
                        animate: {
                            scale: 1,
                            opacity: 1
                        },
                        transition: {
                            type: "spring",
                            stiffness: 260,
                            damping: 22
                        }
                    }), (0, a.jsxs)("svg", {
                        viewBox: "0 0 64 64",
                        className: "relative h-16 w-16 text-[var(--hg-signal)]",
                        children: [(0, a.jsx)(o.PY1.circle, {
                            cx: "32",
                            cy: "32",
                            r: "30.5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeOpacity: "0.45",
                            strokeWidth: "1.5",
                            initial: !e && {
                                pathLength: 0,
                                rotate: -90
                            },
                            animate: {
                                pathLength: 1,
                                rotate: -90
                            },
                            style: {
                                originX: "50%",
                                originY: "50%"
                            },
                            transition: {
                                duration: .6,
                                ease: _
                            }
                        }), (0, a.jsx)(o.PY1.path, {
                            d: "M21 32.5 28.5 40 43 25",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.6",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            initial: !e && {
                                pathLength: 0
                            },
                            animate: {
                                pathLength: 1
                            },
                            transition: {
                                duration: .4,
                                ease: [.65, 0, .35, 1],
                                delay: .3
                            }
                        })]
                    })]
                })
            }

            function I(e) {
                var t, n, r;
                let {
                    pass: c,
                    onContinue: d,
                    onDone: u,
                    titleId: m
                } = e, p = (0, l.I)(), f = e => p ? {} : {
                    initial: {
                        opacity: 0,
                        y: 10
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .5,
                        ease: _,
                        delay: .2 + .07 * e
                    }
                }, x = (0, k.IA)(), {
                    data: g,
                    isFetching: y
                } = (0, k.Nc)(), [b, j] = (0, i.useState)(!1);
                (0, i.useEffect)(() => {
                    y || j(!0)
                }, [y]);
                let N = c && (null == g ? void 0 : g.signed_in) ? (0, v.cT)(c, null != (n = null == (t = g.history) ? void 0 : t.orders) ? n : []) : null;
                return (0, a.jsxs)("div", {
                    className: "flex flex-col items-center text-center",
                    children: [(0, a.jsx)("span", {
                        className: "max-sm:hidden",
                        children: (0, a.jsx)(S, {})
                    }), (0, a.jsxs)(o.PY1.h2, { ...f(0),
                        id: m,
                        tabIndex: -1,
                        "data-dialog-autofocus": !0,
                        className: "font-serif text-[30px] leading-9 tracking-[-0.015em] text-[var(--hg-ink)] outline-none sm:mt-5 sm:text-[34px] sm:leading-10",
                        children: ["Your ", null != (r = null == c ? void 0 : c.plan_name) ? r : "pass", " is active"]
                    }), (0, a.jsxs)(o.PY1.p, { ...f(1),
                        className: "mt-2 max-w-[22rem] text-[15px] leading-6 text-[var(--hg-dim)]",
                        children: [(0, a.jsx)("span", {
                            className: "max-sm:hidden",
                            children: "Practice as much as you like until it ends. "
                        }), (null == c ? void 0 : c.source) === "gift" ? null : (0, a.jsx)(a.Fragment, {
                            children: "We've emailed your receipt."
                        })]
                    }), c ? (0, a.jsx)("div", {
                        className: "mt-5 min-h-[440px] w-full text-left sm:mt-7 lg:min-h-[274px]",
                        children: b ? (0, a.jsx)(o.PY1.div, { ...f(0),
                            children: (0, a.jsx)(w.Dy, {
                                pass: c,
                                candidate: x,
                                order: N,
                                issued: !0
                            })
                        }) : null
                    }) : null, (0, a.jsxs)(o.PY1.div, { ...f(3),
                        className: "flex w-full flex-col items-center gap-3 pt-5 max-sm:sticky max-sm:bottom-0 max-sm:bg-neutral-900 sm:pt-6",
                        children: [d ? (0, a.jsx)(h.$, {
                            variant: "primary",
                            onClick: d,
                            className: "h-12 w-full lg:w-[320px]",
                            children: "Start your interview"
                        }) : (0, a.jsx)(h.v, {
                            href: "/interviews",
                            variant: "primary",
                            onClick: u,
                            className: "h-12 w-full lg:w-[320px]",
                            children: "Start an interview"
                        }), (0, a.jsx)(s(), {
                            href: "/billing",
                            onClick: u,
                            className: "rounded-md px-2 py-1 text-meta text-[var(--hg-faint)] transition-colors hover:text-[var(--hg-ink)]",
                            children: "See billing and receipt"
                        })]
                    })]
                })
            }

            function T(e) {
                let {
                    phase: t,
                    paidAt: n,
                    fromBilling: i,
                    onClose: r
                } = e, s = (0, x.U)("(max-width: 639px)"), d = (0, x.U)("(min-width: 1024px)"), u = (0, l.I)(), m = "done" === t.kind || "confirming" === t.kind || "slow" === t.kind ? t : null;
                return (0, a.jsx)(f.l, {
                    open: null !== m,
                    onClose: r,
                    showCloseButton: !0,
                    alignment: s ? "bottom-sheet" : "center",
                    ariaLabelledBy: "checkout-result-title",
                    closeOnBackdrop: "confirming" !== t.kind,
                    panelClassName: (0, y.cn)(j(s), "transition-[max-width] duration-[380ms] ease-[var(--hg-settle)] motion-reduce:transition-none", (null == m ? void 0 : m.kind) === "done" && d && "max-w-[960px]"),
                    children: (0, a.jsx)(c.N, {
                        mode: "wait",
                        initial: !1,
                        children: (0, a.jsx)(o.PY1.div, {
                            initial: !u && {
                                opacity: 0,
                                y: 6
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: u ? void 0 : {
                                opacity: 0,
                                y: -4
                            },
                            transition: {
                                duration: .2,
                                ease: _
                            },
                            children: (null == m ? void 0 : m.kind) === "done" ? (0, a.jsx)(I, {
                                pass: m.pass,
                                onDone: r,
                                titleId: "checkout-result-title"
                            }) : m ? (0, a.jsx)(C, {
                                phase: m,
                                paidAt: n,
                                fromBilling: i,
                                titleId: "checkout-result-title"
                            }) : null
                        }, (null == m ? void 0 : m.kind) === "done" ? "done" : "progress")
                    })
                })
            }

            function P(e) {
                let {
                    message: t,
                    tone: n = "neutral"
                } = e, i = (0, l.I)();
                return (0, a.jsx)(c.N, {
                    initial: !1,
                    children: t ? (0, a.jsx)(o.PY1.div, {
                        role: "status",
                        "aria-live": "polite",
                        initial: !i && {
                            opacity: 0,
                            height: 0
                        },
                        animate: {
                            opacity: 1,
                            height: "auto"
                        },
                        exit: i ? void 0 : {
                            opacity: 0,
                            height: 0
                        },
                        transition: {
                            duration: .3,
                            ease: _
                        },
                        className: "overflow-hidden",
                        children: (0, a.jsxs)("p", {
                            className: (0, y.cn)("flex items-start gap-2.5 rounded-xl border px-4 py-3 text-meta", "problem" === n ? "border-red-400/40 text-[var(--hg-ink)]" : "border-[var(--hg-line)] text-[var(--hg-dim)]"),
                            children: [(0, a.jsx)(p.A, {
                                "aria-hidden": !0,
                                className: (0, y.cn)("mt-0.5 h-4 w-4 shrink-0", "problem" === n ? "text-red-400" : "text-[var(--hg-faint)]"),
                                stroke: 1.75
                            }), t]
                        })
                    }, t) : null
                })
            }
        },
        56279: (e, t, n) => {
            n.d(t, {
                V: () => w
            });
            var a = n(95155),
                i = n(12115),
                r = n(87530),
                s = n(89678),
                l = n(98795),
                o = n(31508),
                c = n(71720),
                d = n(47471),
                u = n(71140);
            let m = {
                    already_yours: "You've already claimed this gift. Your pass is on your billing page.",
                    already_claimed: "This gift has already been claimed.",
                    not_found: "That gift code isn't valid. Check the email it came in.",
                    expired: "This gift has expired.",
                    email_unverified: "Verify your email address first, then claim the gift.",
                    wrong_email: "This gift was sent to another email address. Sign in with that email to claim it.",
                    unlimited: "Your account already has unlimited interviews, so we kept the gift unused.",
                    sponsor_pass: "You're on your college's pass, so we kept the gift unused. You can claim it once that pass ends.",
                    plan_unavailable: "This pass isn't available right now. Write to ".concat(l.Te, " and we'll sort it out.")
                },
                p = e => new Promise(t => setTimeout(t, e));
            var h = n(16036),
                f = n(76689),
                x = n(93048),
                g = n(92802),
                y = n(47711);

            function v(e) {
                let {
                    open: t,
                    question: n,
                    onConfirm: i,
                    onClose: r
                } = e, s = (0, x.U)("(max-width: 639px)");
                return (0, a.jsx)(f.l, {
                    open: t,
                    onClose: r,
                    showCloseButton: !0,
                    alignment: s ? "bottom-sheet" : "center",
                    ariaLabelledBy: "replace-pass-title",
                    className: "z-[150]",
                    panelClassName: (0, y.s_)(s),
                    children: n ? (0, a.jsxs)("div", {
                        className: "flex flex-col",
                        children: [(0, a.jsx)("h2", {
                            id: "replace-pass-title",
                            tabIndex: -1,
                            "data-dialog-autofocus": !0,
                            className: "pr-8 text-[17px] font-semibold text-[var(--hg-ink)] outline-none",
                            children: n.title
                        }), (0, a.jsx)("p", {
                            className: "mt-2 text-[15px] leading-6 text-[var(--hg-dim)]",
                            children: n.body
                        }), (0, a.jsxs)("div", {
                            className: "mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end",
                            children: [(0, a.jsx)(h.$, {
                                variant: "secondary",
                                onClick: r,
                                className: "max-sm:h-12",
                                children: n.keep
                            }), (0, a.jsx)(h.$, {
                                variant: "primary",
                                onClick: i,
                                className: "max-sm:h-12",
                                children: n.confirm
                            })]
                        })]
                    }) : null
                })
            }

            function k(e) {
                let {
                    state: t,
                    giftName: n,
                    onConfirm: r,
                    onClose: s
                } = e, [l, o] = (0, i.useState)(null);
                return "confirm" === t.kind && t !== l && o(t), (0, a.jsx)(v, {
                    open: "confirm" === t.kind,
                    onClose: s,
                    onConfirm: () => l && r(l.code, l.passId),
                    question: l ? {
                        title: "Replace your ".concat(l.replaces, "?"),
                        body: "Your ".concat(l.replaces, " is still running. If you claim the ").concat(n, " now, your ").concat(l.replaces, " ends right away and the time left on it is lost. The gift doesn't expire, so you can also claim it once your pass ends."),
                        keep: "Keep my ".concat(l.replaces),
                        confirm: "Claim the ".concat(n)
                    } : null
                })
            }

            function w(e) {
                var t, n, l, h;
                let {
                    plans: f,
                    pass: x,
                    checkout: y,
                    from: w,
                    beforeBuy: _
                } = e, b = function(e) {
                    let {
                        userId: t
                    } = (0, d.d)(), [n, a] = (0, i.useState)(null), [l, c] = (0, i.useState)(null), [m, p] = (0, i.useState)(!1), h = (0, i.useRef)(0), f = (0, i.useRef)(null), x = (0, i.useRef)(null), g = (0, i.useRef)(t), y = (0, i.useCallback)(async t => {
                        let n = t.trim().toUpperCase();
                        f.current = n;
                        let i = ++h.current;
                        if (!r.gf.test(n)) {
                            a(null), c("That code isn't valid. Check it and try again."), p(!1);
                            return
                        }
                        p(!0), c(null);
                        for (let t = 1;; t++) try {
                            let t = await (0, o.q7)(n);
                            if (i !== h.current) return;
                            let s = (0, r.EB)(t);
                            a(s && ("gift" !== t.kind || "not_for_you" !== t.state) ? null : t), c(s), !s && t.kind && x.current !== n && (x.current = n, (0, u.u)("promo_code_applied", {
                                kind: t.kind,
                                from: e
                            }));
                            break
                        } catch (e) {
                            if (i !== h.current) return;
                            if (e instanceof s.j$ && 503 === e.status && t < 6) {
                                if (await new Promise(e => setTimeout(e, 2e3)), i !== h.current) return;
                                continue
                            }
                            c("We couldn't check that code. Please try again.");
                            break
                        }
                        p(!1)
                    }, [e]), v = (0, i.useCallback)(() => {
                        h.current++, f.current = null, x.current = null, a(null), c(null), p(!1)
                    }, []);
                    return (0, i.useEffect)(() => {
                        let e = void 0 !== g.current;
                        void 0 !== t && g.current !== t && (g.current = t, e && f.current && y(f.current))
                    }, [y, t]), {
                        quote: (null == n ? void 0 : n.state) === "ok" ? n : null,
                        shownQuote: n,
                        message: l,
                        checking: m,
                        apply: y,
                        remove: v
                    }
                }(w), j = function() {
                    let e = (0, c.Kn)(),
                        [t, n] = (0, i.useState)({
                            kind: "idle"
                        }),
                        a = (0, i.useRef)(0),
                        r = (0, i.useRef)(null);
                    return {
                        state: t,
                        claim: (0, i.useCallback)(async (t, i) => {
                            if (r.current === a.current) return;
                            let l = ++a.current;
                            r.current = l;
                            let c = () => l === a.current;
                            n({
                                kind: "claiming"
                            });
                            try {
                                for (let a = 0; a < 6; a++) {
                                    let a;
                                    try {
                                        a = await (0, o.xQ)(t, i)
                                    } catch (e) {
                                        if (!c()) return;
                                        if (e instanceof s.j$ && 503 === e.status) {
                                            if (await p(2e3), !c()) return;
                                            continue
                                        }
                                        n({
                                            kind: "refused",
                                            message: "We couldn't claim the gift just now. Please try again."
                                        });
                                        return
                                    }
                                    if ("claimed" === a.outcome) {
                                        await e(), c() && n({
                                            kind: "done"
                                        });
                                        return
                                    }
                                    if (!c()) return;
                                    if ("email_not_ready" === a.outcome) {
                                        if (await p(2e3), !c()) return;
                                        continue
                                    }
                                    if ("replace_needed" === a.outcome) return void n({
                                        kind: "confirm",
                                        code: t,
                                        replaces: a.replaces,
                                        passId: a.pass_id
                                    });
                                    n({
                                        kind: "refused",
                                        message: m[a.outcome]
                                    });
                                    return
                                }
                                n({
                                    kind: "refused",
                                    message: "Your account is still being set up. Please try again in a minute."
                                })
                            } finally {
                                r.current === l && (r.current = null)
                            }
                        }, [e]),
                        reset: (0, i.useCallback)(() => {
                            a.current++, n({
                                kind: "idle"
                            })
                        }, [])
                    }
                }(), N = b.quote, {
                    reset: C
                } = j, S = (null == N ? void 0 : N.kind) === "gift" && null != (t = null == f ? void 0 : f.find(e => e.code === N.plan_code)) ? t : null, [I, T] = (0, i.useState)(!1), P = j.state.kind;
                (0, i.useEffect)(() => {
                    b.shownQuote || "claiming" === P || "done" === P || (C(), T(!1))
                }, [b.shownQuote, P, C]);
                let E = e => {
                        if (null == _ ? void 0 : _(N)) return;
                        let t = null == N ? void 0 : N.code;
                        if (t && (0, r.Sd)(N, e)) return void j.claim(t);
                        let n = null == f ? void 0 : f.find(t => t.code === e.code);
                        y.buy(e, n && (0, r.ip)(N, n) ? t : void 0)
                    },
                    Y = function(e, t) {
                        let [n, r] = (0, i.useState)(null), [s, l] = (0, i.useState)(!1), o = (0, g.SM)(e), c = o ? (0, g.f$)(o.expires_at) : null;
                        return {
                            request: e => {
                                o && c && e.code !== o.plan_code ? (r(e), l(!0)) : t(e)
                            },
                            dialog: (0, a.jsx)(v, {
                                open: s,
                                onClose: () => l(!1),
                                onConfirm: () => {
                                    l(!1), n && t(n)
                                },
                                question: n && o ? {
                                    title: "Replace your ".concat(o.plan_name, "?"),
                                    body: "You still have ".concat(function(e) {
                                        let t = Math.max(1, Math.ceil((Date.parse(e) - Date.now()) / 6e4));
                                        if (t < 60) return "".concat(t, " ").concat(1 === t ? "minute" : "minutes");
                                        let n = Math.floor(t / 60);
                                        return n < 48 ? "".concat(n, " ").concat(1 === n ? "hour" : "hours") : "".concat(Math.floor(n / 24), " days")
                                    }(o.expires_at), " left on your ").concat(o.plan_name, ". If you buy the ").concat(n.name, ", your ").concat(o.plan_name, " ends right away and the time left on it is lost."),
                                    keep: "Keep my ".concat(o.plan_name),
                                    confirm: (0, g.FF)(n)
                                } : null
                            })
                        }
                    }(x, E),
                    A = (0, a.jsxs)(a.Fragment, {
                        children: [Y.dialog, (0, a.jsx)(k, {
                            state: j.state,
                            giftName: null != (n = null == S ? void 0 : S.name) ? n : "pass",
                            onConfirm: (e, t) => void j.claim(e, t),
                            onClose: j.reset
                        })]
                    });
                return {
                    promo: b,
                    gift: j,
                    giftPlan: S,
                    onBuy: e => {
                        T(!!S && e.code !== (null == S ? void 0 : S.code)), S && e.code !== S.code || ((0, r.Sd)(N, e) ? E(e) : Y.request(e))
                    },
                    priceFor: e => (0, r.ip)(N, e),
                    busyCode: null != (h = y.busyCode) ? h : "claiming" === j.state.kind && null != (l = null == N ? void 0 : N.plan_code) ? l : null,
                    giftLine: "claiming" === j.state.kind ? {
                        message: "Claiming your gift…",
                        tone: "neutral"
                    } : I && S ? {
                        message: "This gift is for a ".concat(S.name, ". Remove the code to buy another pass."),
                        tone: "neutral"
                    } : "refused" === j.state.kind ? {
                        message: j.state.message,
                        tone: "problem"
                    } : null,
                    dialogs: A
                }
            }
        },
        87530: (e, t, n) => {
            n.d(t, {
                EB: () => i,
                Sd: () => r,
                gf: () => a,
                ip: () => s,
                kD: () => l
            });
            let a = /^[A-Za-z0-9-]{4,24}$/;

            function i(e) {
                switch (e.state) {
                    case "ok":
                        return null;
                    case "inactive":
                        return "That code isn't active anymore.";
                    case "used":
                        return "gift" === e.kind ? "This gift has already been claimed." : "That code has been used up.";
                    case "expired":
                        return "gift" === e.kind ? "This gift has expired." : "That code has expired.";
                    case "not_for_you":
                        return "gift" === e.kind ? "This gift was sent to another email address. Sign in with that email to claim it." : "That code isn't for this account.";
                    default:
                        return "That code isn't valid. Check it and try again."
                }
            }

            function r(e, t) {
                return (null == e ? void 0 : e.state) === "ok" && "gift" === e.kind && e.plan_code === t.code
            }

            function s(e, t) {
                var n;
                if ((null == e ? void 0 : e.state) !== "ok") return null;
                let a = null == (n = e.plans) ? void 0 : n.find(e => e.code === t.code);
                return (null == a ? void 0 : a.applies) && !(a.price_minor >= t.amount_minor) ? {
                    plan: { ...t,
                        amount_minor: a.price_minor
                    },
                    wasMinor: t.amount_minor
                } : null
            }

            function l(e, t) {
                var n, a, i;
                if ("gift" === e.kind) {
                    let n = null != (i = null == (a = t.find(t => t.code === e.plan_code)) ? void 0 : a.name) ? i : "pass";
                    return "A gift: a free ".concat(n)
                }
                let r = e.plan_code ? null == (n = t.find(t => t.code === e.plan_code)) ? void 0 : n.name : null;
                return "".concat(e.percent_off, "% off ").concat(r ? "the ".concat(r) : "every pass")
            }
        },
        89728: (e, t, n) => {
            n.d(t, {
                g: () => o
            });
            var a = n(47471),
                i = n(12115);
            let r = "hg-processing-payments";

            function s(e) {
                try {
                    var t;
                    let n = JSON.parse(null != (t = localStorage.getItem(e)) ? t : "[]");
                    return Array.isArray(n) ? n.filter(e => Date.now() - e.paidAt < 864e5) : []
                } catch (e) {
                    return []
                }
            }

            function l(e, t) {
                try {
                    t.length ? localStorage.setItem(e, JSON.stringify(t)) : localStorage.removeItem(e), window.dispatchEvent(new Event(r))
                } catch (e) {}
            }

            function o() {
                let {
                    userId: e
                } = (0, a.d)(), t = e ? "hg-processing-payments:".concat(e) : null, [n, o] = (0, i.useState)([]);
                return (0, i.useEffect)(() => {
                    let e = () => o(t ? s(t) : []);
                    return e(), window.addEventListener(r, e), window.addEventListener("storage", e), () => {
                        window.removeEventListener(r, e), window.removeEventListener("storage", e)
                    }
                }, [t]), {
                    list: n,
                    remember: (0, i.useCallback)((e, n) => {
                        if (!t) return;
                        let a = s(t);
                        a.some(t => t.orderId === e) || l(t, [{
                            orderId: e,
                            plan: n,
                            paidAt: Date.now()
                        }, ...a])
                    }, [t]),
                    forget: (0, i.useCallback)(e => {
                        t && l(t, s(t).filter(t => t.orderId !== e))
                    }, [t])
                }
            }
        },
        93245: (e, t, n) => {
            n.d(t, {
                l: () => c
            });
            var a = n(95155),
                i = n(41407),
                r = n(26497),
                s = n(61306),
                l = n(45201),
                o = n(92802);

            function c(e) {
                let {
                    open: t,
                    plan: n
                } = e, c = (0, i.I)();
                return (0, a.jsx)(r.N, {
                    children: t && (0, a.jsx)(s.PY1.div, {
                        initial: !c && {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: c ? void 0 : {
                            opacity: 0
                        },
                        transition: {
                            duration: .25 * !c
                        },
                        className: "fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-6",
                        children: (0, a.jsxs)(s.PY1.div, {
                            role: "status",
                            initial: !c && {
                                opacity: 0,
                                y: 12,
                                scale: .96
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: c ? void 0 : {
                                opacity: 0,
                                scale: .98
                            },
                            transition: {
                                type: "spring",
                                stiffness: 380,
                                damping: 30
                            },
                            className: "flex w-full max-w-[320px] flex-col items-center gap-4 rounded-2xl border border-[var(--hg-line-strong)] bg-neutral-900 px-7 pb-7 pt-7 text-center shadow-[0_24px_70px_-24px_rgb(0_0_0/0.8)]",
                            children: [(0, a.jsxs)("span", {
                                className: "relative flex h-14 w-14 items-center justify-center",
                                children: [(0, a.jsxs)("svg", {
                                    "aria-hidden": !0,
                                    viewBox: "0 0 56 56",
                                    className: "absolute inset-0 h-full w-full motion-safe:animate-spin [animation-duration:1.1s]",
                                    children: [(0, a.jsx)("circle", {
                                        cx: "28",
                                        cy: "28",
                                        r: "26",
                                        fill: "none",
                                        stroke: "var(--hg-line)",
                                        strokeWidth: "2"
                                    }), (0, a.jsx)("circle", {
                                        cx: "28",
                                        cy: "28",
                                        r: "26",
                                        fill: "none",
                                        stroke: "var(--hg-ink)",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeDasharray: "40 124"
                                    })]
                                }), (0, a.jsx)(l.A, {
                                    "aria-hidden": !0,
                                    className: "h-5 w-5 text-[var(--hg-ink)]",
                                    stroke: 1.6
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "flex flex-col gap-1",
                                children: [(0, a.jsx)("p", {
                                    className: "text-[16px] font-medium text-[var(--hg-ink)]",
                                    children: "Opening secure checkout"
                                }), n ? (0, a.jsxs)("p", {
                                    className: "text-meta tabular-nums text-[var(--hg-dim)]",
                                    children: [n.name, " \xb7 ", (0, o.$g)(n.amount_minor, n.currency)]
                                }) : null]
                            })]
                        })
                    })
                })
            }
        }
    }
]);