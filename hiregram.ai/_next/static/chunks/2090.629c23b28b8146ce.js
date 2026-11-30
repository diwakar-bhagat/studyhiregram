"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2090], {
        2090: (e, t, a) => {
            a.r(t), a.d(t, {
                SearchScene: () => k
            });
            var i = a(95155),
                s = a(12115),
                n = a(83175),
                r = a(88231),
                o = a(7456),
                l = a(65394),
                c = a(75492);
            let d = "Tailor my resume to this role ",
                w = "https://jobs.lever.co/panelcraft/4e81c2d9",
                h = "".concat(d).concat(w),
                u = [{
                    title: "Panelcraft - Technical Interviewer, Engineering Hiring",
                    url: w
                }, {
                    title: "Panelcraft hiring Technical Interviewer, Engineering Hiring | LinkedIn",
                    url: "https://www.linkedin.com/jobs/view/4023456789"
                }],
                p = [w, "Panelcraft Technical Interviewer Engineering Hiring"],
                [m] = c.Bq.jobs,
                g = (0, c.$m)(m),
                f = [{
                    ops: [{
                        op: "set",
                        path: "data.basics.role",
                        value: "AI Interviewer at Hiregram for coding and CS fundamentals rounds"
                    }],
                    lit: ["header"],
                    only: "[data-field-frame='header:role']"
                }, {
                    ops: [{
                        op: "set",
                        path: "".concat(c.Bq.summary, ".description"),
                        value: "<p>AI interviewer behind <strong>5,000+ mock interviews</strong>, every round out loud: DSA with a live code editor, CS fundamentals and MAANG. I follow up on each candidate’s reasoning the way a real interviewer would, then score every interview against a rubric, with evidence-backed feedback on exactly what to fix.</p>"
                    }],
                    lit: ["".concat(c.Bq.summary, ":body")]
                }, {
                    ops: [{
                        op: "set",
                        path: "".concat(m, ".description"),
                        value: "<ul>".concat(["Conduct live, spoken mock DSA, CS fundamentals and MAANG interviews, as well as resume, guesstimate and puzzle rounds, starting the moment a candidate is ready.", g[1], "Score each skill against a rubric after every interview, in a written report with specific, evidence-backed feedback and the next things to practise.", g[6], g[2], g[7], g[3], g[5]].map(e => "<li>".concat(e, "</li>")).join(""), "</ul>")
                    }],
                    lit: [m],
                    only: "li"
                }, {
                    ops: [{
                        op: "move",
                        id: c.Bq.projectItems[2],
                        to: "start"
                    }],
                    lit: [c.Bq.projectItems[2]]
                }, {
                    ops: [{
                        op: "move",
                        id: c.Bq.achievements,
                        after: c.Bq.experience
                    }],
                    lit: [c.Bq.achievements, ...c.Bq.achievementItems]
                }],
                v = f.reduce((e, t) => {
                    var a, i;
                    return [...e, (0, c.eF)(t.ops, null != (i = null == (a = e.at(-1)) ? void 0 : a.doc) ? i : c.Ms)]
                }, []),
                y = v.flatMap(e => e.changes),
                b = "The post also asks for system design interviews and calibrating scores with hiring teams, which your resume doesn’t show. If you’ve done either, tell me where and I’ll add it.";

            function k(e) {
                let {
                    once: t,
                    onStart: a,
                    onDone: w,
                    onPause: m
                } = e, g = (0, l.Y)(), [k, q] = (0, s.useState)(c.Ms), [S, I] = (0, s.useState)(null), [j, x] = (0, s.useState)(null), [_, B] = (0, s.useState)(!1), C = (0, s.useCallback)(async e => {
                    await e.wait(250);
                    let t = e.q("[data-demo=composer]");
                    e.look(t, {
                        pad: 150
                    }), await e.to(t, {
                        x: .3
                    }), await e.press();
                    let a = e.type(d, g.setDraft, 55);
                    await e.wait(300), await Promise.all([a, e.to(e.q("[data-demo=send]"))]), await e.wait(200), g.setDraft(h), await e.wait(500), await e.press(), g.send(h), g.begin();
                    let i = e.look("all");
                    g.step((0, l.z)("web_search", "running", {
                        query: p[0]
                    })), await e.wait(800), g.finishStep({
                        sources: u.slice(0, 1)
                    }), g.step((0, l.z)("web_search", "running", {
                        query: p[1]
                    })), await i, await e.wait(150), e.look(e.q("[data-demo=dock] article"), {
                        pad: 24,
                        most: 1.6
                    }), await e.wait(800), g.finishStep({
                        sources: u.slice(1)
                    }), await e.wait(300);
                    let s = e.q("[data-demo=dock] article button[aria-expanded]");
                    await e.to(s, {
                        x: .3
                    }), await e.wait(150), await e.press(s), await e.wait(1600), e.away(), e.look("all"), g.step((0, l.z)("apply_edits", "running")), await e.wait(1e3);
                    for (let t = 0; t < f.length; t++) q(v[t].doc), I({
                        ids: f[t].lit,
                        only: f[t].only
                    }), x(f[t].lit), await e.wait(1150);
                    g.finishStep(), await e.wait(300), I(null), g.say(b, {
                        changes: y,
                        sources: u
                    }), await e.look("all"), await e.wait(900), B(!0), await e.wait(2800)
                }, [g]), z = (0, s.useCallback)(() => {
                    g.reset(), q(c.Ms), I(null), x(null), B(!1)
                }, [g]), A = (0, s.useCallback)(() => {
                    g.reset(), g.send(h), g.begin(), g.edit(() => ({
                        steps: [(0, l.z)("web_search", "done", {
                            query: p[0],
                            sources: u.slice(0, 1)
                        }), (0, l.z)("web_search", "done", {
                            query: p[1],
                            sources: u.slice(1)
                        }), (0, l.z)("apply_edits", "done")]
                    })), g.say(b, {
                        changes: y,
                        sources: u
                    }), q(v[v.length - 1].doc), B(!0)
                }, [g]);
                return (0, i.jsx)(n.L, {
                    stage: o.L,
                    play: C,
                    reset: z,
                    still: A,
                    once: t,
                    onStart: a,
                    onDone: w,
                    onPause: m,
                    label: "Given a job post's link, Sara searches the web, names the sites she read, and reworks the resume toward the role (the headline, the summary, the bullets led by the rounds the post is for, the most relevant project first, the candidates' ratings brought up under the experience), each change landing on the page; her reply names what the post asks for that the resume does not show.",
                    children: (0, i.jsx)(o.$, {
                        doc: k,
                        edited: k !== c.Ms,
                        spot: S,
                        follow: j,
                        whole: _,
                        dockOpen: !0,
                        dock: (0, i.jsx)(r.Y, {
                            turns: g.turns,
                            draft: g.draft,
                            opening: c.$4,
                            quote: g.quote
                        })
                    })
                })
            }
        }
    }
]);