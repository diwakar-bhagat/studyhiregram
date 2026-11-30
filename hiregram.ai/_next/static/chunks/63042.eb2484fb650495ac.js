"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [63042], {
        63042: (e, a, t) => {
            t.r(a), t.d(a, {
                PreviewScene: () => b
            });
            var i = t(95155),
                s = t(12115),
                n = t(83175),
                o = t(88231),
                l = t(7456),
                r = t(65394),
                w = t(75492);
            let u = "Give me a few ways to write my summary",
                d = [{
                    label: "Keep it short",
                    text: "AI interviewer at Hiregram, and the voice behind <strong>5,000+ mock interviews</strong>, from DSA to puzzle rounds."
                }, {
                    label: "Lead with the rounds",
                    text: "Hiregram’s AI interviewer for DSA, resume, CS fundamentals, MAANG, guesstimate and puzzle rounds, with <strong>5,000+ mock interviews</strong> run out loud and a report on exactly what to fix after each one."
                }, {
                    label: "Lead with the feedback",
                    text: "After every one of my <strong>5,000+ mock interviews</strong> at Hiregram, I hand back a report on exactly what to fix. I follow up on what candidates actually say, and help them sharpen the resume I will ask them about."
                }],
                p = d.map(e => e.label),
                c = d.map(e => (0, w.eF)([{
                    op: "set",
                    path: "".concat(w.Bq.summary, ".description"),
                    value: "<p>".concat(e.text, "</p>")
                }])),
                m = c.map(e => e.doc),
                h = {
                    question: "Which summary do you want?",
                    options: d.map(e => ({
                        label: e.label
                    })),
                    edits: !0,
                    picked: null,
                    previewing: null
                },
                k = "Three ways to write it.",
                y = c[2].changes,
                g = "".concat(w.Bq.summary, ":body");

            function b(e) {
                let {
                    once: a,
                    onStart: t,
                    onDone: d,
                    onPause: c
                } = e, b = (0, r.Y)(), [v, f] = (0, s.useState)(w.Ms), [q, x] = (0, s.useState)(null), [S, z] = (0, s.useState)(null), A = null === q ? null : {
                    labels: p,
                    at: q
                }, _ = (0, s.useCallback)(async e => {
                    let a = e => {
                        x(e), z({
                            ids: [g],
                            layer: "option"
                        }), b.edit((a, t) => {
                            var i;
                            return {
                                question: { ...null != (i = t.question) ? i : h,
                                    picked: e,
                                    previewing: e
                                }
                            }
                        })
                    };
                    await e.wait(250);
                    let t = e.q("[data-demo=composer]");
                    e.look(t, {
                        pad: 150
                    }), await e.to(t, {
                        x: .3
                    }), await e.press();
                    let i = e.type(u, b.setDraft, 55);
                    await e.wait(300), await Promise.all([i, e.to(e.q("[data-demo=send]"))]), await e.wait(120), await e.press(), b.send(u), b.begin();
                    let s = e.look("all");
                    b.step((0, r.z)("read_resume", "running")), await e.wait(700), b.finishStep(), b.say(k, {
                        question: h,
                        status: "asked"
                    }), await s, await e.wait(300);
                    let n = e.look(e.q("[data-demo=question]"), {
                        pad: 36
                    });
                    await e.to(e.q("[data-demo=preview-0]")), await n, await e.wait(300), await e.press(), a(0), await e.wait(250), e.look("all"), await e.wait(800), await e.to(e.q("[data-demo=island-next]")), await e.wait(350), await e.press(), a(1), await e.wait(1150), await e.press(), a(2), await e.wait(1150), await e.to(e.q("[data-demo=island-submit]")), await e.wait(200), await e.press(), e.away(), e.look("all"), x(null), f(m[2]), b.edit((e, a) => {
                        var t;
                        return {
                            question: { ...null != (t = a.question) ? t : h,
                                picked: 2,
                                previewing: null,
                                answer: p[2]
                            }
                        }
                    }), b.send(p[2]), b.begin(), z({
                        ids: [g]
                    }), await e.wait(350), b.step((0, r.z)("apply_edits", "done")), await e.wait(500), b.say("Done.", {
                        changes: y
                    }), await e.wait(700), z(null), await e.wait(1e3)
                }, [b]), C = (0, s.useCallback)(() => {
                    b.reset(), f(w.Ms), x(null), z(null)
                }, [b]), D = (0, s.useCallback)(() => {
                    b.reset(), b.send(u), b.begin(), b.edit(() => ({
                        steps: [(0, r.z)("read_resume", "done")]
                    })), b.say(k, {
                        question: { ...h,
                            picked: 1,
                            previewing: 1
                        },
                        status: "asked"
                    }), f(w.Ms), x(1), z({
                        ids: [g],
                        layer: "option"
                    })
                }, [b]);
                return (0, i.jsx)(n.L, {
                    stage: l.L,
                    play: _,
                    reset: C,
                    still: D,
                    once: a,
                    onStart: t,
                    onDone: d,
                    onPause: c,
                    label: "Sara offers three ways to write the summary. Each is previewed on the page, the top bar steps to the next with Next, and Submit takes the one showing.",
                    children: (0, i.jsx)(l.$, {
                        doc: v,
                        edited: v !== w.Ms,
                        spot: S,
                        preview: null === q ? null : m[q],
                        previewing: A,
                        dockOpen: !0,
                        dock: (0, i.jsx)(o.Y, {
                            turns: b.turns,
                            draft: b.draft,
                            opening: w.$4,
                            quote: b.quote
                        })
                    })
                })
            }
        }
    }
]);