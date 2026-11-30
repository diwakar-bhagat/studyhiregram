"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7904], {
        1817: (e, n, a) => {
            a.d(n, {
                $2: () => y,
                bi: () => j,
                cx: () => h,
                g_: () => g,
                oY: () => N,
                oz: () => b,
                tk: () => v
            });
            var t = a(95155),
                i = a(12115),
                l = a(41407),
                s = a(61306),
                r = a(64519),
                o = a(16036),
                c = a(27627),
                d = a(64269),
                x = a(92802),
                u = a(12594);
            let p = [.16, 1, .3, 1],
                m = "grid justify-items-center gap-6 lg:grid-cols-3 lg:gap-5",
                f = "w-full max-w-[400px] lg:max-w-none";

            function h(e) {
                var n, a, r;
                let {
                    plans: o,
                    currentPlanCode: c
                } = e, d = (0, l.I)(), [h, g] = (0, i.useState)(null), [v, j] = (0, i.useState)(null), y = null != (r = null != (a = null != h ? h : v) ? a : null == (n = (0, x.wb)(o, c)) ? void 0 : n.code) ? r : null;
                return (0, t.jsx)("ul", {
                    className: m,
                    onPointerLeave: e => {
                        "mouse" === e.pointerType && g(null)
                    },
                    children: o.map((n, a) => {
                        var i, l, r;
                        let x = null != (l = null == (i = e.priceFor) ? void 0 : i.call(e, n)) ? l : null,
                            m = null != (r = null == x ? void 0 : x.plan) ? r : n,
                            h = m.code === c,
                            v = m.code === y,
                            N = o.length > 1 ? a / (o.length - 1) : .5;
                        return (0, t.jsx)(s.PY1.li, {
                            "aria-current": h || void 0,
                            initial: !d && {
                                opacity: 0,
                                y: 12
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: .5,
                                ease: p,
                                delay: .05 + .06 * a
                            },
                            className: f,
                            onPointerMove: e => {
                                "mouse" === e.pointerType && g(h ? null : m.code)
                            },
                            onFocus: e => {
                                !h && e.target.matches(":focus-visible") && j(m.code)
                            },
                            onBlur: () => j(null),
                            children: (0, t.jsx)("div", {
                                className: "hg-pass hg-pass-lifts h-full",
                                "data-lifted": v ? "" : void 0,
                                children: (0, t.jsx)(u.od, {
                                    plan: m,
                                    current: h,
                                    along: N,
                                    wasMinor: null == x ? void 0 : x.wasMinor,
                                    button: (0, t.jsx)(b, { ...e,
                                        plan: m,
                                        primary: v,
                                        current: h,
                                        onTicket: !0
                                    })
                                })
                            })
                        }, m.code)
                    })
                })
            }

            function g(e, n) {
                var a;
                let [t, l] = (0, i.useState)(null);
                return {
                    pick: null != (a = e.find(e => e.code === t && e.code !== n)) ? a : (0, x.wb)(e, n),
                    choose: l
                }
            }

            function v(e) {
                let {
                    plans: n,
                    currentPlanCode: a,
                    pick: i,
                    onChoose: l,
                    priceFor: s
                } = e;
                return (0, t.jsx)("div", {
                    role: "radiogroup",
                    "aria-label": "Passes",
                    className: "flex flex-col gap-3",
                    onKeyDown: e => {
                        let n = "ArrowDown" === e.key || "ArrowRight" === e.key ? 1 : "ArrowUp" === e.key || "ArrowLeft" === e.key ? -1 : 0;
                        if (!n) return;
                        e.preventDefault();
                        let a = [...e.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)')],
                            t = a[(a.indexOf(e.target) + n + a.length) % a.length];
                        null == t || t.focus(), null == t || t.click()
                    },
                    children: n.map((e, r) => {
                        var o, c;
                        let d = null != (o = null == s ? void 0 : s(e)) ? o : null;
                        return (0, t.jsx)(u.as, {
                            plan: null != (c = null == d ? void 0 : d.plan) ? c : e,
                            wasMinor: null == d ? void 0 : d.wasMinor,
                            current: e.code === a,
                            selected: (null == i ? void 0 : i.code) === e.code,
                            along: n.length > 1 ? r / (n.length - 1) : .5,
                            onChoose: () => l(e.code)
                        }, e.code)
                    })
                })
            }

            function b(e) {
                let {
                    plan: n,
                    primary: a,
                    current: i = !1,
                    withPrice: l = !1,
                    onTicket: s = !1,
                    freeForNow: c = !1,
                    includedLabel: p,
                    checkoutEnabled: m,
                    busyCode: f,
                    onBuy: h,
                    onLetsTalk: g,
                    className: v
                } = e, b = a ? "primary" : "secondary", j = (0, d.cn)("w-full", v), y = e => (0, d.cn)(s && u.c0[e], j);
                if (p) return (0, t.jsx)(o.$, {
                    variant: "secondary",
                    disabled: !0,
                    className: y("secondary"),
                    children: p
                });
                let N = 0 === n.amount_minor;
                if (c && !N) return (0, t.jsx)(o.$, {
                    variant: "secondary",
                    disabled: !0,
                    className: y("secondary"),
                    children: "Free for now"
                });
                if (i && !N) return (0, t.jsx)(o.$, {
                    variant: "secondary",
                    disabled: !0,
                    className: y("secondary"),
                    children: "Your current pass"
                });
                if (!m && !N) return (0, t.jsx)(o.$, {
                    variant: b,
                    className: y(b),
                    onClick: () => g(n),
                    children: "Let's talk"
                });
                let w = f === n.code;
                return (0, t.jsx)(o.$, {
                    variant: b,
                    className: y(b),
                    disabled: null !== f,
                    "aria-busy": w,
                    onClick: () => h(n),
                    children: w ? (0, t.jsxs)(t.Fragment, {
                        children: [(0, t.jsx)(r.A, {
                            "aria-hidden": !0,
                            className: "h-4 w-4 animate-spin"
                        }), "Opening…"]
                    }) : N ? "Claim the ".concat(n.name) : l ? (0, x.FF)(n) : "Get the ".concat(n.name)
                })
            }

            function j() {
                return (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: m,
                    children: [0, 1, 2].map(e => (0, t.jsx)("div", {
                        className: f,
                        children: (0, t.jsx)(c.E, {
                            className: "h-[440px] w-full rounded-[18px]",
                            delay: 100 * e
                        })
                    }, e))
                })
            }

            function y(e) {
                let {
                    retrying: n,
                    onRetry: a
                } = e;
                return (0, t.jsxs)("div", {
                    role: "alert",
                    className: "flex flex-col items-start gap-3 rounded-xl border border-[var(--hg-line)] px-5 py-6",
                    children: [(0, t.jsx)("p", {
                        className: "text-meta text-[var(--hg-dim)]",
                        children: "We couldn't load the prices."
                    }), (0, t.jsx)(o.$, {
                        variant: "secondary",
                        size: "sm",
                        disabled: n,
                        "aria-busy": n,
                        onClick: a,
                        children: n ? "Trying again…" : "Try again"
                    })]
                })
            }

            function N() {
                return (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "flex flex-col gap-3",
                    children: [0, 1, 2].map(e => (0, t.jsx)(c.E, {
                        className: "h-[72px] w-full rounded-[14px]",
                        delay: 100 * e
                    }, e))
                })
            }
        },
        12594: (e, n, a) => {
            a.d(n, {
                Dy: () => N,
                as: () => j,
                c0: () => p,
                od: () => b,
                qT: () => y
            });
            var t = a(95155),
                i = a(45600),
                l = a(47522),
                s = a(74782),
                r = a(64269),
                o = a(92802);
            let c = "font-mono text-[10px] font-medium leading-none tracking-[0.14em] text-[var(--t-dim)]",
                d = "whitespace-nowrap font-mono text-[22px] font-medium leading-none tracking-[-0.03em] @max-[22rem]:text-[20px] @max-[20rem]:text-[17px] @2xl:text-[28px] @4xl:text-[40px]",
                x = "ALL ACCESS",
                u = "focus-visible:outline-[var(--t-ink)] focus-visible:shadow-[0_0_0_2px_var(--t-ring-gap)]",
                p = {
                    primary: "h-[46px] bg-[var(--t-paper)] text-[15px] text-[var(--t-paper-ink)] hover:bg-[var(--t-paper-hot)] ".concat(u),
                    secondary: "h-[46px] border-transparent bg-[var(--t-soft)] text-[15px] text-[var(--t-ink)] hover:border-transparent hover:bg-[var(--t-soft-hot)] ".concat(u)
                };

            function m() {
                return (0, t.jsxs)("span", {
                    className: "inline-flex items-center gap-[7px] text-[15px] font-semibold leading-none tracking-[-0.01em]",
                    children: [(0, t.jsx)(s.g, {
                        "aria-hidden": !0,
                        className: "h-5 w-5"
                    }), "hiregram"]
                })
            }

            function f(e) {
                let {
                    label: n,
                    children: a,
                    className: i
                } = e;
                return (0, t.jsxs)("div", {
                    className: (0, r.cn)("flex min-w-0 flex-col gap-[5px]", i),
                    children: [(0, t.jsx)("span", {
                        className: c,
                        children: n
                    }), a]
                })
            }

            function h(e) {
                let {
                    className: n,
                    iconClassName: a
                } = e;
                return (0, t.jsxs)("div", {
                    "aria-hidden": !0,
                    className: (0, r.cn)("flex items-center gap-1.5 text-[var(--t-signal)]", n),
                    children: [(0, t.jsx)("span", {
                        className: "flex-1 border-t-[1.5px] border-dashed border-[var(--t-route)]"
                    }), (0, t.jsx)(i.A, {
                        className: (0, r.cn)("shrink-0", a),
                        stroke: 1.6
                    }), (0, t.jsx)("span", {
                        className: "flex-1 border-t-[1.5px] border-dashed border-[var(--t-route)]"
                    })]
                })
            }

            function g() {
                return (0, t.jsx)(i.A, {
                    "aria-hidden": !0,
                    className: "hg-ticket-cut",
                    stroke: .75
                })
            }
            let v = e => ({
                "--t-along": e
            });

            function b(e) {
                let {
                    plan: n,
                    current: a,
                    along: i,
                    button: l,
                    wasMinor: s
                } = e, d = (0, o.A7)(n);
                return (0, t.jsxs)("article", {
                    className: (0, r.cn)("hg-ticket flex h-full flex-col", a && "hg-ticket-current"),
                    style: v(i),
                    children: [(0, t.jsxs)("div", {
                        className: "hg-ticket-top flex flex-1 flex-col gap-[22px] px-[26px] pb-[26px] pt-6",
                        children: [(0, t.jsx)(g, {}), (0, t.jsxs)("div", {
                            className: "flex items-center justify-between gap-3",
                            children: [(0, t.jsx)(m, {}), (0, t.jsx)("span", {
                                className: "font-mono text-[10px] font-medium leading-none tracking-[0.18em] text-[var(--t-dim)]",
                                children: x
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col gap-2",
                            children: [(0, t.jsx)("h3", {
                                className: "font-serif text-[34px] font-medium leading-none tracking-[-0.01em]",
                                children: n.name
                            }), (0, t.jsxs)("p", {
                                className: "font-mono text-[12px] font-medium leading-none tracking-[0.08em] text-[var(--t-dim)]",
                                children: [(0, o.jv)(n), a ? (0, t.jsx)("span", {
                                    className: "whitespace-nowrap",
                                    children: " \xb7 YOUR CURRENT PASS"
                                }) : null]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-end gap-3.5",
                            children: [(0, t.jsxs)("div", {
                                className: "flex flex-col gap-[7px]",
                                children: [(0, t.jsx)("span", {
                                    className: c,
                                    children: "STARTS"
                                }), (0, t.jsx)("span", {
                                    className: "font-mono text-[32px] font-medium leading-none tracking-[-0.03em]",
                                    children: "NOW"
                                })]
                            }), (0, t.jsx)(h, {
                                className: "pb-2",
                                iconClassName: "h-[18px] w-[18px]"
                            }), (0, t.jsxs)("div", {
                                className: "flex flex-col items-end gap-[7px]",
                                children: [(0, t.jsx)("span", {
                                    className: c,
                                    children: "ENDS"
                                }), (0, t.jsx)("span", {
                                    className: "font-mono text-[32px] font-medium leading-none tracking-[-0.03em]",
                                    children: (0, o.f4)(n)
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-2 gap-x-5 gap-y-4",
                            children: [(0, t.jsx)(f, {
                                label: "INTERVIEWS",
                                children: (0, t.jsx)("span", {
                                    className: "text-[15px] font-medium leading-[1.2]",
                                    children: "Unlimited"
                                })
                            }), (0, t.jsx)(f, {
                                label: "RESUME EDITS",
                                children: (0, t.jsx)("span", {
                                    className: "text-[15px] font-medium leading-[1.2]",
                                    children: "Unlimited"
                                })
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "hg-ticket-bottom flex flex-col gap-[18px] px-[26px] pb-[22px] pt-6",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-end justify-between gap-3",
                            children: [(0, t.jsxs)("span", {
                                className: "flex flex-col gap-1.5",
                                children: [void 0 !== s ? (0, t.jsx)("span", {
                                    className: "font-mono text-[13px] leading-none text-[var(--t-dim)] line-through decoration-[var(--t-dim)] tabular-nums",
                                    children: (0, o.$g)(s, n.currency)
                                }) : null, (0, t.jsx)("span", {
                                    className: "font-serif text-[56px] font-medium leading-[0.9] tracking-[-0.02em] tabular-nums",
                                    children: (0, t.jsx)(w, {
                                        text: (0, o.$g)(n.amount_minor, n.currency)
                                    })
                                })]
                            }), (0, t.jsxs)("div", {
                                className: "flex flex-col items-end gap-1 text-right text-[13px] leading-[1.2] text-[var(--t-dim)]",
                                children: [(0, t.jsx)("span", {
                                    children: "one payment"
                                }), (0, t.jsx)("span", {
                                    children: d ? (0, t.jsxs)(t.Fragment, {
                                        children: ["About ", (0, t.jsx)("span", {
                                            className: "whitespace-nowrap",
                                            children: d
                                        })]
                                    }) : "".concat((0, o.$g)(n.amount_minor, n.currency), " for the day")
                                })]
                            })]
                        }), l]
                    })]
                })
            }

            function j(e) {
                let {
                    plan: n,
                    current: a,
                    selected: i,
                    along: s,
                    onChoose: c,
                    wasMinor: d
                } = e, x = (0, o.A7)(n);
                return (0, t.jsxs)("button", {
                    type: "button",
                    role: "radio",
                    "aria-checked": i,
                    tabIndex: i ? 0 : -1,
                    disabled: a,
                    onClick: c,
                    style: v(s),
                    className: (0, r.cn)("hg-ticket hg-ticket-stub flex w-full rounded-[14px] text-left outline-offset-2 outline-[var(--hg-ink)] focus-visible:outline-2", i && "outline-2", a && "hg-ticket-current cursor-default"),
                    children: [(0, t.jsxs)("span", {
                        className: "hg-ticket-left flex min-w-0 flex-1 items-center gap-3 py-3.5 pl-4 pr-3",
                        children: [(0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: (0, r.cn)("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px]", i ? "border-[var(--t-paper)] bg-[var(--t-paper)]" : "border-[var(--t-track)]"),
                            children: i ? (0, t.jsx)(l.A, {
                                className: "h-3 w-3 text-[var(--t-paper-ink)]",
                                stroke: 3
                            }) : null
                        }), (0, t.jsxs)("span", {
                            className: "flex min-w-0 flex-col gap-1",
                            children: [(0, t.jsx)("span", {
                                className: "font-serif text-[22px] font-medium leading-none tracking-[-0.01em]",
                                children: n.name
                            }), (0, t.jsx)("span", {
                                className: "text-[13px] leading-[1.2] text-[var(--t-dim)]",
                                children: a ? "Your current pass" : "".concat((0, o.vV)(n.duration)).concat(x ? ", about ".concat(x) : "")
                            })]
                        })]
                    }), (0, t.jsxs)("span", {
                        className: "hg-ticket-right flex w-[96px] shrink-0 flex-col items-center justify-center gap-1 px-2",
                        children: [void 0 !== d ? (0, t.jsx)("span", {
                            className: "font-mono text-[11px] leading-none text-[var(--t-dim)] line-through tabular-nums",
                            children: (0, o.$g)(d, n.currency)
                        }) : null, (0, t.jsx)("span", {
                            className: "font-serif text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums",
                            children: (0, t.jsx)(w, {
                                text: (0, o.$g)(n.amount_minor, n.currency)
                            })
                        })]
                    })]
                })
            }

            function y(e) {
                let {
                    candidate: n,
                    action: a
                } = e;
                return (0, t.jsx)("div", {
                    className: "hg-pass @container rounded-[20px]",
                    children: (0, t.jsxs)("article", {
                        className: "hg-ticket hg-ticket-wide flex flex-col @2xl:flex-row",
                        children: [(0, t.jsxs)("div", {
                            className: "hg-ticket-top flex min-w-0 flex-1 flex-col gap-6 px-6 pb-7 pt-6 @2xl:px-[34px] @2xl:py-7",
                            children: [(0, t.jsx)(g, {}), (0, t.jsxs)("div", {
                                className: "flex flex-wrap items-center gap-3.5",
                                children: [(0, t.jsx)(m, {}), (0, t.jsx)("span", {
                                    className: "font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-[var(--t-dim)]",
                                    children: x
                                })]
                            }), (0, t.jsxs)("div", {
                                className: "grid grid-cols-2 gap-5",
                                children: [(0, t.jsx)(f, {
                                    label: "PASS",
                                    className: "gap-[7px]",
                                    children: (0, t.jsx)("span", {
                                        className: "font-serif text-[26px] font-medium leading-none",
                                        children: "Ambassador pass"
                                    })
                                }), n ? (0, t.jsx)(f, {
                                    label: "CANDIDATE",
                                    className: "gap-[7px]",
                                    children: (0, t.jsx)("span", {
                                        className: "truncate text-[17px] font-medium leading-[1.2]",
                                        children: n
                                    })
                                }) : null]
                            }), (0, t.jsxs)("div", {
                                className: "flex flex-wrap gap-x-10 gap-y-1.5 text-[14px] leading-[1.3] text-[var(--t-dim)]",
                                children: [(0, t.jsx)("span", {
                                    children: "Unlimited interviews"
                                }), (0, t.jsx)("span", {
                                    children: "Unlimited resume edits"
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "hg-ticket-bottom flex shrink-0 flex-col gap-4 px-6 pb-6 pt-7 @2xl:w-[270px] @2xl:px-[30px] @2xl:py-7",
                            children: [(0, t.jsxs)("span", {
                                className: "inline-flex items-center gap-[7px] text-[13px] font-medium leading-none",
                                children: [(0, t.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: "h-[7px] w-[7px] rounded-full bg-[var(--t-signal)]"
                                }), "Active"]
                            }), (0, t.jsx)("p", {
                                className: "font-serif text-[28px] font-medium leading-[1.15] tracking-[-0.01em]",
                                children: "For as long as you're an ambassador"
                            }), (0, t.jsx)("div", {
                                className: "mt-auto flex flex-col",
                                children: a
                            })]
                        })]
                    })
                })
            }

            function N(e) {
                var n, a;
                let {
                    pass: i,
                    candidate: l,
                    order: s,
                    action: u,
                    issued: p = !1
                } = e, v = "active" === i.state, b = "expired" === i.state, j = v ? (0, o.x0)(i.expires_at) : null, y = (0, o.G6)(i.started_at), N = (0, o.G6)(i.expires_at), w = j ? 1 - (0, o.a4)(i) : 0, k = null === i.interview_cap ? "".concat(i.interviews_used) : "".concat(i.interviews_used, " of ").concat(i.interview_cap);
                return (0, t.jsx)("div", {
                    className: "hg-pass @container rounded-[20px]",
                    children: (0, t.jsxs)("article", {
                        className: "hg-ticket hg-ticket-wide flex flex-col @2xl:flex-row",
                        children: [(0, t.jsxs)("div", {
                            className: "hg-ticket-top flex min-w-0 flex-1 flex-col gap-6 px-6 pb-7 pt-6 @2xl:px-[34px] @2xl:py-7",
                            children: [(0, t.jsx)(g, {}), (0, t.jsxs)("div", {
                                className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
                                children: [(0, t.jsxs)("div", {
                                    className: "flex items-center gap-3.5",
                                    children: [(0, t.jsx)(m, {}), (0, t.jsx)("span", {
                                        className: "font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-[var(--t-dim)]",
                                        children: null != (a = null == (n = i.sponsor) ? void 0 : n.short_name) ? a : x
                                    })]
                                }), s ? (0, t.jsxs)("span", {
                                    className: "font-mono text-[11px] font-medium leading-none tracking-[0.12em] text-[var(--t-dim)]",
                                    children: ["REF ", (0, o.wz)(s.id)]
                                }) : null]
                            }), (0, t.jsxs)("div", {
                                className: "grid grid-cols-2 gap-5 @2xl:grid-cols-3",
                                children: [(0, t.jsx)(f, {
                                    label: "PASS",
                                    className: "gap-[7px] @2xl:order-2",
                                    children: (0, t.jsx)("span", {
                                        className: "font-serif text-[26px] font-medium leading-none",
                                        children: i.plan_name
                                    })
                                }), l ? (0, t.jsx)(f, {
                                    label: "CANDIDATE",
                                    className: "gap-[7px] @2xl:order-1",
                                    children: (0, t.jsx)("span", {
                                        className: "truncate text-[17px] font-medium leading-[1.2]",
                                        children: l
                                    })
                                }) : null, i.sponsor ? (0, t.jsx)(f, {
                                    label: "PROVIDED BY",
                                    className: "col-span-2 gap-[7px] @2xl:order-3 @2xl:col-span-1",
                                    children: (0, t.jsx)("span", {
                                        className: "text-[17px] font-medium leading-[1.2]",
                                        children: i.sponsor.name
                                    })
                                }) : (null == s ? void 0 : s.paid_at) ? (0, t.jsx)(f, {
                                    label: "PAID",
                                    className: "col-span-2 gap-[7px] @2xl:order-3 @2xl:col-span-1",
                                    children: (0, t.jsxs)("span", {
                                        className: "text-[17px] font-medium leading-[1.2] tabular-nums",
                                        children: [(0, o.$g)(s.amount_minor, s.currency), " on ", (0, o.G6)(s.paid_at).dayMonth]
                                    })
                                }) : null]
                            }), (0, t.jsxs)("div", {
                                className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 @2xl:gap-[22px]",
                                children: [(0, t.jsxs)("div", {
                                    className: "flex flex-col gap-[7px]",
                                    children: [(0, t.jsx)("span", {
                                        className: c,
                                        children: "STARTED"
                                    }), (0, t.jsx)("span", {
                                        className: d,
                                        children: y.time
                                    }), (0, t.jsx)("span", {
                                        className: "text-[13px] leading-none text-[var(--t-dim)]",
                                        children: y.date
                                    })]
                                }), (0, t.jsx)(h, {
                                    iconClassName: "h-[18px] w-[18px] @4xl:h-[22px] @4xl:w-[22px]"
                                }), (0, t.jsxs)("div", {
                                    className: "flex flex-col items-end gap-[7px]",
                                    children: [(0, t.jsx)("span", {
                                        className: c,
                                        children: b ? "ENDED" : "ENDS"
                                    }), (0, t.jsx)("span", {
                                        className: d,
                                        children: N.time
                                    }), (0, t.jsx)("span", {
                                        className: "text-[13px] leading-none text-[var(--t-dim)]",
                                        children: N.date
                                    })]
                                })]
                            }), (0, t.jsxs)("div", {
                                className: (0, r.cn)("flex flex-wrap gap-x-10 gap-y-1.5 text-[14px] leading-[1.3] text-[var(--t-dim)]", p && "@max-2xl:hidden"),
                                children: [(0, t.jsxs)("span", {
                                    children: [(0, t.jsx)("b", {
                                        className: "font-semibold text-[var(--t-ink)]",
                                        children: k
                                    }), " ", 1 === i.interviews_used && null === i.interview_cap ? "interview" : "interviews", " taken"]
                                }), (0, t.jsx)("span", {
                                    children: "Unlimited resume edits"
                                }), "public" === i.kind ? (0, t.jsx)("span", {
                                    children: "Never renews"
                                }) : null]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "hg-ticket-bottom flex shrink-0 flex-col gap-4 px-6 pb-6 pt-7 @2xl:w-[270px] @2xl:px-[30px] @2xl:py-7",
                            children: [v ? (0, t.jsxs)("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [(0, t.jsxs)("span", {
                                    className: "inline-flex items-center gap-[7px] text-[13px] font-medium leading-none",
                                    children: [(0, t.jsx)("span", {
                                        "aria-hidden": !0,
                                        className: "h-[7px] w-[7px] rounded-full bg-[var(--t-signal)]"
                                    }), "Active"]
                                }), (0, t.jsx)("span", {
                                    className: c,
                                    children: "TIME LEFT"
                                })]
                            }) : null, j ? (0, t.jsxs)("p", {
                                className: "flex items-baseline gap-2",
                                children: [(0, t.jsx)("span", {
                                    className: "font-serif text-[76px] font-medium leading-[0.85] tracking-[-0.02em] tabular-nums",
                                    children: j.value
                                }), (0, t.jsx)("span", {
                                    className: "text-[17px] leading-none text-[var(--t-dim)]",
                                    children: j.unit
                                })]
                            }) : (0, t.jsx)("p", {
                                className: "font-serif text-[40px] font-medium leading-[1.1] tracking-[-0.01em]",
                                children: v ? "Ending now" : b ? "Ended" : "Used up"
                            }), v && !p ? (0, t.jsx)("div", {
                                className: "h-[5px] rounded-full bg-[var(--t-track)]",
                                children: (0, t.jsx)("div", {
                                    className: "h-full rounded-full bg-[var(--t-fill)]",
                                    style: {
                                        width: "".concat(Math.round(100 * w), "%")
                                    }
                                })
                            }) : null, p ? null : (0, t.jsxs)("span", {
                                className: "text-[13px] leading-[1.3] text-[var(--t-dim)]",
                                children: [b ? "Ended" : "Ends", " ", (0, o.tp)(i.expires_at)]
                            }), u ? (0, t.jsx)("div", {
                                className: "mt-auto flex flex-col",
                                children: u
                            }) : null]
                        })]
                    })
                })
            }

            function w(e) {
                let {
                    text: n
                } = e;
                return n.startsWith("$") ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)("span", {
                        className: "font-sans text-[0.82em] font-normal",
                        children: "$"
                    }), n.slice(1)]
                }) : n
            }
        },
        23186: (e, n, a) => {
            a.d(n, {
                e: () => l
            });
            var t = a(12115),
                i = a(93048);

            function l(e, n) {
                let a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                    l = (0, i.U)("(hover: none)"),
                    s = (0, t.useRef)(n);
                s.current = n;
                let [r, o] = (0, t.useReducer)(e => e + 1, 0);
                (0, t.useEffect)(() => {
                    if (!e || !l || "undefined" == typeof CloseWatcher) return;
                    let n = new CloseWatcher;
                    return n.onclose = () => {
                        s.current(), a && o()
                    }, () => n.destroy()
                }, [e, l, r, a])
            }
        },
        27627: (e, n, a) => {
            a.d(n, {
                E: () => l
            });
            var t = a(95155),
                i = a(64269);

            function l(e) {
                let {
                    className: n,
                    delay: a = 0,
                    style: l
                } = e;
                return (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    style: { ...l,
                        animationDelay: a ? "".concat(a, "ms") : void 0
                    },
                    className: (0, i.cn)("rounded-lg bg-white/[0.08] motion-safe:animate-[hg-breathe_2.4s_ease-in-out_infinite]", n)
                })
            }
        },
        31508: (e, n, a) => {
            a.d(n, {
                IZ: () => u,
                JF: () => p,
                Pd: () => x,
                Y_: () => r,
                fS: () => o,
                iN: () => f,
                q7: () => c,
                xQ: () => d,
                xy: () => m
            });
            var t = a(89678),
                i = a(63621),
                l = a(43355);

            function s(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = (0, l.B7)(new URL(e, window.location.origin));
                for (let [e, t] of Object.entries(n)) a.searchParams.set(e, t);
                return "".concat(a.pathname).concat(a.search)
            }
            async function r() {
                var e, n;
                let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return (await t.LV.get((n = null != (e = a.history) && e, s(i.vZ.billing, n ? {
                    history: "1"
                } : {})))).data
            }
            async function o(e, n) {
                return (await t.LV.post(i.vZ.billingOrders, {
                    plan_code: e,
                    ...n ? {
                        code: n
                    } : {}
                })).data
            }
            async function c(e) {
                return (await t.LV.get(s(i.vZ.billingCode, {
                    code: e
                }))).data
            }
            async function d(e, n) {
                return (await t.LV.post(s(i.vZ.billingGift), {
                    code: e,
                    replace_pass: n
                })).data
            }

            function x() {
                t.LV.get(i.vZ.billingOrders).catch(() => {})
            }
            async function u(e, n) {
                return (await t.LV.post(i.vZ.billingVerify, {
                    order_id: e,
                    ...n
                })).data
            }
            async function p() {
                return (await t.LV.post(i.vZ.billingRequests, {})).data
            }

            function m(e) {
                var n;
                if (!(e instanceof t.j$) || 402 !== e.status) return null;
                let a = null == (n = e.body) ? void 0 : n.details;
                return "object" != typeof a || null === a ? null : "PAYMENT_REQUIRED" === a.code ? a : null
            }

            function f(e) {
                var n;
                if (!(e instanceof t.j$)) return null;
                let a = null == (n = e.body) ? void 0 : n.details;
                return "string" == typeof(null == a ? void 0 : a.code) ? a.code : null
            }
        },
        63621: (e, n, a) => {
            a.d(n, {
                Q0: () => t,
                Uf: () => l,
                vZ: () => s
            });
            let t = {
                    user: "user",
                    admin: "admin",
                    sponsor: "sponsor"
                },
                i = {
                    [t.user]: "/api",
                    [t.admin]: "/api/admin",
                    [t.sponsor]: "/api/sponsor"
                };

            function l(e, n, a) {
                return "".concat(i[e], "/interviews/").concat(encodeURIComponent(n), "/").concat(a)
            }
            let s = {
                interviews: "/api/interviews",
                interviewsInstant: "/api/interviews/instant",
                interviewJobDescription: "/api/interviews/job-description",
                interviewJobDescriptionTitle: "/api/interviews/job-description/title",
                interviewBehavioralPrefill: "/api/interviews/behavioral/prefill",
                interviewTypes: "/api/interview-types",
                billing: "/api/billing/me",
                billingOrders: "/api/billing/orders",
                billingVerify: "/api/billing/verify",
                billingRequests: "/api/billing/requests",
                billingCode: "/api/billing/code",
                billingGift: "/api/billing/gift",
                referralClaim: "/api/referral/claim",
                ambassador: "/api/ambassador",
                ambassadorPosts: "/api/ambassador/posts",
                ambassadorPostsDelete: "/api/ambassador/posts/delete",
                ambassadorGifts: "/api/ambassador/gifts",
                ambassadorGiftsTakeBack: "/api/ambassador/gifts/take-back",
                adminAmbassadors: "/api/admin/ambassadors",
                adminAmbassador: e => "/api/admin/ambassadors/".concat(e),
                feedback: "/api/feedback",
                sponsor: "/api/sponsor",
                interviewDetails: "/api/get-interview-details",
                interviewStart: "/api/interview-start",
                interviewLeave: "/api/interviews/leave",
                interviewRejoin: "/api/interviews/rejoin",
                uploadResume: "/api/upload-resume",
                runCode: e => r(e, "run-code"),
                learnMore: e => r(e, "learn-more"),
                interviewShare: e => r(e, "share"),
                adminLearnMore: e => o(e, "learn-more"),
                adminMergeAudio: e => o(e, "merge-audio"),
                adminGenerateReport: e => o(e, "generate-report")
            };

            function r(e, n) {
                return "/api/interviews/".concat(encodeURIComponent(e), "/").concat(n)
            }

            function o(e, n) {
                return "/api/admin/interviews/".concat(encodeURIComponent(e), "/").concat(n)
            }
        },
        66468: (e, n, a) => {
            a.d(n, {
                Z: () => l,
                h: () => s
            });
            var t = a(12115);
            let i = [];

            function l() {
                return i.length > 0
            }

            function s(e) {
                let n = (0, t.useRef)(null);
                return (0, t.useEffect)(() => {
                    if (!e) return;
                    let a = Symbol("overlay-layer");
                    return n.current = a, i.push(a), () => {
                        let e = i.indexOf(a); - 1 !== e && i.splice(e, 1), n.current = null
                    }
                }, [e]), (0, t.useCallback)(() => null !== n.current && i[i.length - 1] === n.current, [])
            }
        },
        71720: (e, n, a) => {
            a.d(n, {
                IA: () => m,
                Kn: () => f,
                Nc: () => p,
                O1: () => h,
                dp: () => x,
                sj: () => u
            });
            var t = a(47471),
                i = a(94018),
                l = a(22454),
                s = a(99776),
                r = a(12115),
                o = a(94305),
                c = a(31508),
                d = a(92802);

            function x() {
                var e, n;
                let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    {
                        isLoaded: i,
                        userId: s
                    } = (0, t.d)();
                return (0, l.I)({
                    queryKey: o.l.billing(s),
                    queryFn: () => (0, c.Y_)(),
                    enabled: i && (null == (e = a.enabled) || e),
                    staleTime: 6e4,
                    initialData: s ? void 0 : null != (n = a.visitor) ? n : void 0
                })
            }

            function u() {
                let {
                    userId: e
                } = (0, t.d)();
                return (0, l.I)({
                    queryKey: o.l.billing(e),
                    queryFn: () => (0, c.Y_)(),
                    enabled: !1
                }).data
            }

            function p() {
                let {
                    isLoaded: e,
                    userId: n
                } = (0, t.d)();
                return (0, l.I)({
                    queryKey: o.l.billingHistory(n),
                    queryFn: () => (0, c.Y_)({
                        history: !0
                    }),
                    enabled: e && !!n
                })
            }

            function m() {
                var e;
                let {
                    user: n
                } = (0, i.Jd)();
                return (null == n ? void 0 : n.fullName) || (null == n || null == (e = n.primaryEmailAddress) ? void 0 : e.emailAddress) || null
            }

            function f() {
                let e = (0, s.jE)(),
                    {
                        userId: n
                    } = (0, t.d)();
                return (0, r.useCallback)(() => e.invalidateQueries({
                    queryKey: o.l.billing(n)
                }), [e, n])
            }

            function h() {
                let {
                    data: e
                } = x();
                return (0, d.U9)(e)
            }
        },
        74782: (e, n, a) => {
            a.d(n, {
                g: () => l,
                p: () => i
            });
            var t = a(95155);
            a(12115);
            let i = ["M10 8V36", "M10 22H22", "M32 10C24 10 22 16 22 22C22 28 24 34 32 34C38 34 40 30 40 26C40 22 36 22 22 22"],
                l = e => {
                    let {
                        className: n,
                        ...a
                    } = e;
                    return (0, t.jsx)("svg", {
                        viewBox: "0 0 44 44",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        className: n,
                        ...a,
                        children: i.map(e => (0, t.jsx)("path", {
                            d: e,
                            stroke: "currentColor",
                            strokeWidth: "4",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }, e))
                    })
                }
        },
        76689: (e, n, a) => {
            a.d(n, {
                l: () => p
            });
            var t = a(95155),
                i = a(12115),
                l = a(64269),
                s = a(41407),
                r = a(26497),
                o = a(61306),
                c = a(2186),
                d = a(66468),
                x = a(23186);
            let u = {
                fade: {
                    initial: {
                        opacity: 0,
                        scale: .95,
                        y: 10
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        scale: .95,
                        y: 10
                    },
                    transition: {
                        duration: .2,
                        ease: "easeOut"
                    }
                },
                slideUp: {
                    initial: {
                        y: "100%"
                    },
                    animate: {
                        y: 0
                    },
                    exit: {
                        y: "100%"
                    },
                    transition: {
                        type: "spring",
                        stiffness: 320,
                        damping: 34
                    }
                }
            };

            function p(e) {
                let n, a, {
                        open: p,
                        onClose: m,
                        children: f,
                        panelClassName: h,
                        alignment: g = "center",
                        showCloseButton: v = !1,
                        closeButtonLabel: b = "Close dialog",
                        closeOnBackdrop: j = !0,
                        className: y,
                        panelId: N,
                        ariaLabelledBy: w,
                        surface: k = "panel"
                    } = e,
                    E = (0, i.useRef)(null),
                    _ = (0, i.useRef)(m),
                    A = (0, s.I)(),
                    C = (0, d.h)(p);
                switch (_.current = m, (0, x.e)(p && j, () => _.current()), (0, i.useEffect)(() => {
                    if (!p) return;
                    let e = E.current,
                        n = document.activeElement instanceof HTMLElement ? document.activeElement : null,
                        a = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
                        t = window.requestAnimationFrame(() => {
                            var n, t;
                            let i = null == e ? void 0 : e.querySelector("[data-dialog-autofocus]"),
                                l = null == e ? void 0 : e.querySelector(a);
                            null == (n = null != (t = null != i ? i : l) ? t : e) || n.focus({
                                preventScroll: !0
                            })
                        }),
                        i = n => {
                            if (!C()) return;
                            if ("Escape" === n.key) {
                                n.preventDefault(), _.current();
                                return
                            }
                            if ("Tab" !== n.key || !e) return;
                            let t = Array.from(e.querySelectorAll(a)).filter(e => e.tabIndex >= 0 && e.getClientRects().length > 0);
                            if (0 === t.length) {
                                n.preventDefault(), e.focus();
                                return
                            }
                            let i = t[0],
                                l = t[t.length - 1],
                                s = document.activeElement;
                            n.shiftKey && (s === i || !e.contains(s)) ? (n.preventDefault(), l.focus()) : n.shiftKey || s !== l && e.contains(s) || (n.preventDefault(), i.focus())
                        };
                    return document.addEventListener("keydown", i), () => {
                        window.cancelAnimationFrame(t), document.removeEventListener("keydown", i), null == n || n.focus()
                    }
                }, [p, C]), g) {
                    case "bottom-right":
                        n = "items-start justify-end overflow-y-auto sm:p-8 p-4", a = u.fade;
                        break;
                    case "bottom-sheet":
                        n = "items-end justify-center", a = u.slideUp;
                        break;
                    case "center":
                        n = "items-start justify-center overflow-y-auto p-6", a = u.fade;
                        break;
                    default:
                        return g
                }
                let S = null == h ? void 0 : h.match(/\bmax-w-[^\s]+/);
                return (0, t.jsx)(r.N, {
                    children: p && (0, t.jsxs)(o.PY1.div, {
                        className: (0, l.cn)("fixed inset-0 flex", n, null != y ? y : "z-50"),
                        initial: !A && {
                            opacity: 1
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: A ? void 0 : {
                            opacity: 0
                        },
                        transition: {
                            duration: .2 * !A
                        },
                        children: [(0, t.jsx)(o.PY1.div, {
                            initial: !A && {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: A ? void 0 : {
                                opacity: 0
                            },
                            transition: {
                                duration: .2 * !A
                            },
                            className: (0, l.cn)("fixed inset-0", "glass" === k ? "bg-black/40" : "bg-black/70"),
                            onClick: () => {
                                j && m()
                            }
                        }), (0, t.jsxs)(o.PY1.div, {
                            ref: E,
                            id: N,
                            role: w ? "dialog" : void 0,
                            "aria-modal": w ? "true" : void 0,
                            "aria-labelledby": w,
                            tabIndex: -1,
                            initial: !A && a.initial,
                            animate: a.animate,
                            exit: A ? void 0 : a.exit,
                            transition: A ? {
                                duration: 0
                            } : a.transition,
                            className: (0, l.cn)("glass" === k ? "hg-glass z-10 w-full rounded-2xl p-4" : "gold" === k ? "hg-gold-panel relative z-10 w-full rounded-[20px]" : "relative z-10 w-full rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur p-6 shadow-xl", S || "bottom-sheet" === g ? "" : "max-w-lg", "center" === g ? "my-auto" : "bottom-right" === g && "mt-auto", h),
                            children: [v && (0, t.jsx)("button", {
                                type: "button",
                                onClick: m,
                                className: (0, l.cn)("absolute right-2 top-2 z-[60] p-2 transition-all duration-200", "gold" === k ? "right-3 top-3 text-[var(--hg-faint)] hover:text-[var(--hg-ink)]" : "text-white/30 hover:text-white"),
                                "aria-label": b,
                                children: (0, t.jsx)(c.A, {
                                    size: 16,
                                    stroke: 2
                                })
                            }), f]
                        })]
                    })
                })
            }
        },
        93048: (e, n, a) => {
            a.d(n, {
                U: () => i
            });
            var t = a(12115);

            function i(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    [a, i] = (0, t.useState)(n);
                return (0, t.useEffect)(() => {
                    let n = window.matchMedia(e),
                        a = () => i(n.matches);
                    return a(), n.addEventListener("change", a), () => n.removeEventListener("change", a)
                }, [e]), a
            }
        },
        94305: (e, n, a) => {
            a.d(n, {
                l: () => l
            });
            var t = a(63621);
            let i = {
                    [t.Q0.user]: [],
                    [t.Q0.admin]: ["admin"],
                    [t.Q0.sponsor]: ["sponsor-report"]
                },
                l = {
                    interviewTypes: e => ["interviewTypes", null != e ? e : "anonymous"],
                    interviews: ["interviews"],
                    billing: e => ["billing", null != e ? e : "anonymous"],
                    billingHistory: e => ["billing", null != e ? e : "anonymous", "history"],
                    ambassadorDashboard: e => ["ambassador", null != e ? e : "anonymous"],
                    adminAmbassadors: ["admin", "ambassadors"],
                    adminAmbassador: e => ["admin", "ambassadors", e],
                    sponsorHome: e => ["sponsor", null != e ? e : "anonymous"],
                    sponsorDashboard: (e, n) => ["sponsor", null != e ? e : "anonymous", n],
                    sponsorStudents: (e, n, a) => ["sponsor", null != e ? e : "anonymous", n, "students", a],
                    resumeStatus: ["resumeStatus"],
                    evaluation: e => ["evaluation", e],
                    transcript: e => ["transcript", e],
                    finalCode: e => ["finalCode", e],
                    finalExecution: e => ["finalExecution", e],
                    report: (e, n, a) => [...i[e], n, a],
                    reportOwnership: e => ["reportOwnership", e],
                    reportShare: e => ["reportShare", e],
                    interviewSummary: e => ["interviewSummary", e],
                    learnMore: (e, n) => ["learnMore", e, n]
                }
        }
    }
]);