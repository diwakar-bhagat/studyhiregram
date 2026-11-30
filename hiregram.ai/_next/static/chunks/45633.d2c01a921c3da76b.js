"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [45633], {
        45633: (e, t, a) => {
            a.r(t), a.d(t, {
                QuickScene: () => M
            });
            var l = a(95155),
                n = a(12115),
                i = a(57828),
                s = a(40583),
                o = a(44309),
                r = a(79380),
                d = a(30911),
                c = a(42149),
                u = a(83175),
                h = a(88231),
                p = a(7456),
                w = a(65394),
                m = a(75492);
            let x = m.Bq.jobs[0],
                f = "".concat(x, ":description"),
                g = "Make these shorter",
                y = (0, m.$m)(x),
                b = y.slice(0, 2).map(m.pj).join("\n"),
                {
                    doc: k,
                    changes: j
                } = (0, m.eF)([{
                    op: "set",
                    path: "".concat(x, ".description"),
                    value: "<ul>".concat(["Conduct live, spoken mock interviews in DSA, resume, CS fundamentals, MAANG, guesstimate and puzzle rounds, on demand.", "Follow up on each candidate’s own answers and probe their reasoning like a real interviewer, with no fixed script.", ...y.slice(2)].map(e => "<li>".concat(e, "</li>")).join(""), "</ul>")
                }]),
                v = "Done.";

            function S(e) {
                var t;
                let a = [];
                for (let l of [...null != (t = null == e ? void 0 : e.querySelectorAll("li")) ? t : []].slice(0, 2)) {
                    let e = document.createTreeWalker(l, NodeFilter.SHOW_TEXT);
                    for (let t = e.nextNode(); t; t = e.nextNode()) t.textContent && a.push(t)
                }
                return a
            }

            function M(e) {
                let {
                    once: t,
                    onStart: a,
                    onDone: y,
                    onPause: M
                } = e, N = (0, w.Y)(), [C, q] = (0, n.useState)(m.Ms), [R, A] = (0, n.useState)(null), [E, B] = (0, n.useState)([]), [_, $] = (0, n.useState)(null), [O, z] = (0, n.useState)(!1), D = (0, n.useRef)(null), F = (0, n.useRef)(null), L = e => {
                    var t, a;
                    let l = (() => {
                            var e;
                            let t = null == (e = D.current) ? void 0 : e.parentElement;
                            if (!t) return null;
                            let a = t.getBoundingClientRect(),
                                l = a.width / (t.offsetWidth || 1) || 1;
                            return {
                                col: t,
                                local: e => ({
                                    x: (e.left - a.left) / l,
                                    y: (e.top - a.top) / l,
                                    w: e.width / l,
                                    h: e.height / l
                                })
                            }
                        })(),
                        n = null == l ? void 0 : l.col.querySelector('[data-demo=page] .resume-doc:not(.re-measure) [data-field-frame="'.concat(f, '"]'));
                    if (!l || !n) return null;
                    let i = document.createRange(),
                        s = e => {
                            let t = [],
                                a = e;
                            for (let e of S(n)) {
                                let n = Math.min(e.length, Math.max(0, a));
                                if (a -= e.length, 0 === n && t.length > 0) break;
                                for (let a of (i.setStart(e, 0), i.setEnd(e, n), i.getClientRects())) {
                                    if (0 === a.width) continue;
                                    let e = l.local(a),
                                        n = t.find(t => Math.abs(t.y - e.y) < e.h / 2);
                                    if (n) {
                                        let t = Math.max(n.x + n.w, e.x + e.w);
                                        n.x = Math.min(n.x, e.x), n.w = t - n.x
                                    } else t.push(e)
                                }
                            }
                            return {
                                bands: t
                            }
                        },
                        o = [];
                    for (let e of S(n))
                        for (let t = 0; t < e.length; t++) {
                            i.setStart(e, t), i.setEnd(e, t + 1);
                            let a = i.getBoundingClientRect();
                            o.push({
                                x: a.left + a.width / 2,
                                y: a.top + a.height / 2
                            })
                        }
                    let r = o[0],
                        d = o[o.length - 1];
                    if (!r || !d) return null;
                    let c = {
                            x: r.x - 4 + (d.x - r.x + 8) * e,
                            y: r.y + (d.y - r.y) * e
                        },
                        u = o.reduce((e, t) => Math.abs(t.y - c.y) < Math.abs(e - c.y) ? t.y : e, r.y),
                        h = o.filter(e => e.y < u - 3 || 3 >= Math.abs(e.y - u) && e.x < c.x).length,
                        p = s(1 / 0).bands,
                        w = Math.min(...p.slice(1).map((e, t) => e.y - p[t].y).filter(e => e > 0)),
                        {
                            bands: m
                        } = s(h),
                        x = Number.isFinite(w) ? Math.max(0, (w - (null != (a = null == (t = p[0]) ? void 0 : t.h) ? a : w)) / 2) : 0;
                    return B(m.map(e => ({
                        x: e.x,
                        y: e.y - x,
                        w: e.w,
                        h: e.h + 2 * x
                    }))), $(l.local(n.getBoundingClientRect())), c
                }, T = (0, n.useCallback)(async e => {
                    var t;
                    await e.wait(400);
                    let a = e.q('[data-demo=page] .resume-doc:not(.re-measure) [data-block-frame="'.concat(x, '"]')),
                        l = e.q('[data-demo=page] .resume-doc:not(.re-measure) [data-field-frame="'.concat(f, '"] li'));
                    e.look(a, {
                        pad: 70,
                        most: 1.7
                    });
                    let n = S(null != (t = null == l ? void 0 : l.parentElement) ? t : null),
                        i = (() => {
                            let e = document.createRange();
                            if (!n[0] || !l) return {
                                x: 0,
                                y: .25
                            };
                            e.setStart(n[0], 0), e.setEnd(n[0], 1);
                            let t = e.getBoundingClientRect(),
                                a = l.getBoundingClientRect();
                            return {
                                x: (t.left - a.left) / a.width,
                                y: (t.top + t.height / 2 - a.top) / a.height
                            }
                        })();
                    await e.to(l, i), await e.wait(250), await e.drag(L, 1.5), z(!0), await e.wait(700);
                    let s = e.q('[data-demo=field-pill] button[aria-label="Add to chat"]');
                    await e.to(s), await e.wait(200), await e.press(), N.setQuote(b), await e.wait(700);
                    let o = e.q("[data-demo=composer]");
                    await e.look("all"), await e.wait(300), e.look(o, {
                        pad: 150
                    }), await e.to(o, {
                        x: .3,
                        y: .75
                    }), await e.press(), z(!1), B([]), $(null);
                    let r = e.type(g, N.setDraft, 55);
                    await e.wait(300), await Promise.all([r, e.to(e.q("[data-demo=send]"))]), await e.wait(150), await e.press(), N.send(g), N.begin(), e.away(), e.look("all"), await e.wait(500), N.step((0, w.z)("apply_edits", "running")), await e.wait(1100), q(k), N.finishStep(), A({
                        ids: [x],
                        only: "li:nth-child(-n+".concat(2, ")")
                    }), await e.wait(1500), N.say(v, {
                        changes: j
                    }), await e.wait(400), A(null), await e.wait(1800)
                }, [N]), P = (0, n.useCallback)(() => {
                    N.reset(), q(m.Ms), A(null), z(!1), B([]), $(null)
                }, [N]), Q = (0, n.useCallback)(() => {
                    N.reset(), N.setQuote(b), N.send(g), N.begin(), N.edit(() => ({
                        steps: [(0, w.z)("apply_edits", "done")]
                    })), N.say(v, {
                        changes: j
                    }), q(k)
                }, [N]), W = (0, l.jsxs)("div", {
                    ref: D,
                    className: "pointer-events-none absolute inset-0",
                    children: [_ && (0, l.jsx)("div", {
                        className: "absolute rounded-[4px]",
                        style: {
                            left: _.x - 3,
                            top: _.y,
                            width: _.w + 6,
                            height: _.h,
                            background: "rgba(17, 24, 39, 0.09)"
                        }
                    }), E.map((e, t) => (0, l.jsx)("div", {
                        className: "absolute mix-blend-multiply",
                        style: {
                            left: e.x,
                            top: e.y,
                            width: e.w,
                            height: e.h,
                            background: "color-mix(in oklab, var(--hg-signal) 45%, transparent)"
                        }
                    }, t)), _ && O && (0, l.jsx)("div", {
                        className: "rs-floating absolute -translate-y-full",
                        "data-demo": "field-pill",
                        style: {
                            left: _.x - 4,
                            top: _.y - 2
                        },
                        children: (0, l.jsxs)(r.ab, {
                            scope: (0, c.bk)("experience", "description"),
                            children: [(0, l.jsx)(r.O$, {
                                icon: (0, l.jsx)(i.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Hide"
                            }), (0, l.jsx)(r.u1, {}), (0, l.jsx)(r.Jr, {
                                label: "body text",
                                onSmaller: () => {},
                                onLarger: () => {}
                            }), (0, l.jsxs)("span", {
                                className: "flex shrink-0 items-center gap-0.5 pl-0.5",
                                children: [(0, l.jsx)(r.u1, {}), (0, l.jsx)(d.Zm, {
                                    block: !0,
                                    scope: F
                                })]
                            }), (0, l.jsx)(r.u1, {}), (0, l.jsx)(r.O$, {
                                icon: (0, l.jsx)(s.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Text & Layout"
                            }), (0, l.jsx)(r.O$, {
                                icon: (0, l.jsx)(o.A, {
                                    className: "h-4 w-4"
                                }),
                                label: "Add to chat"
                            })]
                        })
                    })]
                });
                return (0, l.jsx)(u.L, {
                    stage: p.L,
                    play: T,
                    reset: P,
                    still: Q,
                    once: t,
                    onStart: a,
                    onDone: y,
                    onPause: M,
                    label: "Sara, the assistant: two long bullets are selected on the page and added to the chat from their pill, with the ask to make them shorter; she rewrites them on the page at once and lists the change, with Undo beside it.",
                    children: (0, l.jsx)(p.$, {
                        doc: C,
                        edited: C !== m.Ms,
                        spot: R,
                        onPage: W,
                        current: _ ? m.Bq.experience : null,
                        dockOpen: !0,
                        dock: (0, l.jsx)(h.Y, {
                            turns: N.turns,
                            draft: N.draft,
                            opening: m.$4,
                            quote: N.quote
                        })
                    })
                })
            }
        }
    }
]);