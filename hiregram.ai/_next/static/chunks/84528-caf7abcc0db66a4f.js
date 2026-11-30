"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [64674, 84528], {
        1168: (e, t, n) => {
            n.d(t, {
                $h: () => d,
                JO: () => a.JO,
                Ol: () => o,
                P7: () => l,
                Sz: () => f,
                U1: () => r,
                fQ: () => a.fQ,
                g7: () => a.g7,
                o8: () => u,
                r8: () => c,
                ut: () => a.ut
            });
            var a = n(71296),
                i = n(39614);
            a.fL.map(e => e.extension);
            let r = a.fL.flatMap(e => [e.extension, ...e.mimeTypes]).join(","),
                l = Object.fromEntries(a.fL.flatMap(e => e.mimeTypes.map(t => [t, [e.extension]]))),
                o = "That file type isn’t supported. Use a PDF, DOCX or TXT.",
                u = "That file is over ".concat(Math.floor(a.JO / 1048576), " MB. Save a smaller copy and upload that."),
                s = {
                    TOO_LARGE: u,
                    BAD_FORMAT: o,
                    EMPTY: a.ut.empty,
                    PASSWORD: a.ut.password,
                    LOCKED: a.ut.locked,
                    UNREADABLE: a.ut.damaged,
                    NO_TEXT: "We found no text in it. If it’s a scan or a photo of a page, upload a PDF or Word file with selectable text.",
                    NOT_A_RESUME: "We couldn’t find a resume in this file. Upload your resume or CV as a PDF, DOCX or TXT.",
                    [i.t]: "This device couldn’t open the file. If it’s in Google Drive, WhatsApp or another app, download it first, then choose it again."
                },
                d = e => {
                    var t;
                    return null != (t = s[e]) ? t : null
                };

            function c(e) {
                if (0 === e.status) return {
                    kind: "no-answer"
                };
                let t = d(e.code);
                return t ? {
                    kind: "file",
                    words: t
                } : 403 === e.status ? {
                    kind: "account"
                } : {
                    kind: "ours"
                }
            }
            let f = "PDF, DOCX, or TXT, up to ".concat(Math.floor(a.JO / 1048576), " MB")
        },
        39614: (e, t, n) => {
            n.d(t, {
                t: () => a
            });
            let a = "FILE_GONE"
        },
        55579: (e, t, n) => {
            n.d(t, {
                C: () => i,
                j: () => r
            });
            let a = null;

            function i(e) {
                a = e
            }
            let r = () => a
        },
        58619: (e, t, n) => {
            n.d(t, {
                $: () => a
            });
            async function a(e, t, n) {
                let a = new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode("hiregram:resume-copy:".concat(e, ":").concat(t, ":").concat(n)))).slice(0, 16);
                a[6] = 15 & a[6] | 80, a[8] = 63 & a[8] | 128;
                let i = [...a].map(e => e.toString(16).padStart(2, "0")).join("");
                return "".concat(i.slice(0, 8), "-").concat(i.slice(8, 12), "-").concat(i.slice(12, 16), "-").concat(i.slice(16, 20), "-").concat(i.slice(20))
            }
        },
        64787: (e, t, n) => {
            n.d(t, {
                AI_PAUSED_WORDS: () => l,
                useAiPaused: () => o
            });
            var a = n(12115),
                i = n(26614),
                r = n(60176);
            let l = {
                sara: "".concat(r.B, " is unavailable for a few minutes. Your editor still works."),
                upload: "Reading new resumes is paused for a few minutes. You can start blank."
            };

            function o() {
                let [e, t] = (0, a.useState)(!1);
                return (0, a.useEffect)(() => {
                    let e = () => t(!0 === i.Ay.isFeatureEnabled("resume-ai-paused"));
                    return e(), i.Ay.onFeatureFlags(e)
                }, []), e
            }
        },
        71296: (e, t, n) => {
            n.d(t, {
                Du: () => s,
                JO: () => a,
                fL: () => i,
                fQ: () => r,
                g7: () => u,
                ut: () => d
            });
            let a = 4194304,
                i = [{
                    format: "pdf",
                    extension: ".pdf",
                    mimeTypes: ["application/pdf"]
                }, {
                    format: "docx",
                    extension: ".docx",
                    mimeTypes: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
                }, {
                    format: "txt",
                    extension: ".txt",
                    mimeTypes: ["text/plain"]
                }];

            function r(e, t) {
                let n = e.toLowerCase();
                for (let e of i)
                    if (n.endsWith(e.extension) || t && e.mimeTypes.includes(t)) return e.format;
                return null
            }

            function l(e, t) {
                if (e.length < t.length) return !1;
                for (let n = 0; n < t.length; n++)
                    if (e[n] !== t[n]) return !1;
                return !0
            }
            let o = [208, 207, 17, 224, 161, 177, 26, 225];

            function u(e) {
                let t = l(e, [255, 254]) ? "utf-16le" : l(e, [254, 255]) ? "utf-16be" : null;
                if (t) return new TextDecoder(t).decode(e);
                try {
                    return new TextDecoder("utf-8", {
                        fatal: !0
                    }).decode(e)
                } catch (t) {
                    return ! function(e) {
                        for (let t = 0; t < e.length; t++) {
                            let n = e[t],
                                a = n >= 194 && n <= 223 ? 1 : n >= 224 && n <= 239 ? 2 : 3 * (n >= 240 && n <= 244);
                            if (0 === a || t + a >= e.length) continue;
                            let i = !0;
                            for (let n = 1; n <= a; n++)(e[t + n] < 128 || e[t + n] > 191) && (i = !1);
                            if (i) return !0
                        }
                        return !1
                    }(e) ? function(e) {
                        let t = "";
                        for (let n of e) t += n >= 128 && n < 160 ? "€\x81‚ƒ„…†‡ˆ‰Š‹Œ\x8dŽ\x8f\x90‘’“”•–—˜™š›œ\x9džŸ" [n - 128] : String.fromCharCode(n);
                        return t
                    }(e) : new TextDecoder("utf-8").decode(e)
                }
            }

            function s(e, t, n) {
                if ("" === u(e.subarray(0, 4))) return "empty";
                let a = r(t, n);
                return "docx" === a && l(e, o) ? "locked" : a ? "damaged" : "unsupported"
            }
            let d = {
                empty: "The file is empty.",
                locked: "This Word file is locked with a password, or saved in the old .doc format. Remove the password or save it as .docx, and use that copy.",
                password: "This PDF is locked with a password. Remove the password, save it again, and use that copy.",
                damaged: "The file could not be read. It may be damaged, or saved in another format under this name. Export it again and upload the new copy."
            }
        },
        84528: (e, t, n) => {
            n.d(t, {
                WK: () => c.AI_PAUSED_WORDS,
                GZ: () => M.GZ,
                tb: () => h.t,
                o8: () => ea.o8,
                M: () => i.Orb,
                U1: () => ea.U1,
                P7: () => ea.P7,
                JO: () => ea.JO,
                Sz: () => ea.Sz,
                Oh: () => u.Oh,
                e0: () => V.e0,
                Ol: () => ea.Ol,
                zs: () => I,
                ST: () => u.ST,
                mA: () => Z.mA,
                vM: () => o.vM,
                hm: () => m.hm,
                ab: () => v,
                _R: () => U._R,
                P8: () => o.P8,
                Q8: () => V.Q8,
                $E: () => r.$,
                rl: () => M.rl,
                yv: () => M.yv,
                UA: () => o.UA,
                fQ: () => ea.fQ,
                g7: () => ea.g7,
                jz: () => o.jz,
                MX: () => f.M,
                JG: () => o.JG,
                op: () => o.op,
                $h: () => ea.$h,
                VL: () => U.VL,
                gd: () => a.forgetRow,
                be: () => m.be,
                qp: () => o.qp,
                xc: () => A,
                Vc: () => m.mA,
                Bd: () => o.Bd,
                fj: () => u.fj,
                zQ: () => U.zQ,
                mc: () => U.mc,
                Rs: () => k,
                kW: () => et,
                az: () => j.az,
                YX: () => o.YX,
                _5: () => o._5,
                ZG: () => o.ZG,
                q5: () => _.q5,
                zM: () => S,
                TJ: () => a.savedSinceChoice,
                wc: () => M.wc,
                kV: () => M.kV,
                aW: () => M.aW,
                mY: () => M.mY,
                Z7: () => M.Z7,
                EH: () => M.EH,
                CW: () => l.C,
                Bx: () => o.Bx,
                vg: () => U.vg,
                m3: () => W,
                s9: () => u.s9,
                a3: () => V.a3,
                r3: () => V.r3,
                IE: () => d,
                Gf: () => U.Gf,
                V3: () => X.V3,
                r8: () => ea.r8,
                _I: () => c.useAiPaused,
                hG: () => a.useEditor,
                f_: () => D,
                N3: () => U.N3
            });
            var a = n(8229),
                i = n(7994),
                r = n(58619),
                l = n(55579),
                o = n(86457),
                u = n(13990),
                s = n(18720);

            function d(e, t) {
                s.toast.error(e, {
                    description: t,
                    duration: 8e3,
                    closeButton: !0
                })
            }
            var c = n(64787),
                f = n(99670),
                m = n(47930),
                p = n(71296),
                h = n(39614),
                y = n(71140);
            let w = "resume-upload";

            function g(e) {
                try {
                    localStorage.setItem(w, JSON.stringify(e))
                } catch (e) {}
            }

            function v(e) {
                try {
                    let t = localStorage.getItem(w);
                    if (t && JSON.parse(t).key !== e) return;
                    localStorage.removeItem(w)
                } catch (e) {}
            }

            function k(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
                    n = b(e, t);
                return (null == n ? void 0 : n.sent) ? n : null
            }

            function b(e, t) {
                try {
                    let n = localStorage.getItem(w);
                    if (!n) return null;
                    let a = JSON.parse(n),
                        i = a.file;
                    if (a.userId !== e || "string" != typeof a.since || "string" != typeof a.key || !i || "string" != typeof i.name || "number" != typeof i.size || "number" != typeof i.lastModified) return null;
                    let r = t() - Date.parse(a.since);
                    if (!(r >= 0 && r <= 6e5)) return null;
                    let l = (0, m.sq)(a.templateId) ? a.templateId : null;
                    return {
                        userId: a.userId,
                        since: a.since,
                        key: a.key,
                        file: {
                            name: i.name,
                            size: i.size,
                            lastModified: i.lastModified
                        },
                        templateId: l,
                        sent: !1 !== a.sent
                    }
                } catch (e) {
                    return null
                }
            }
            async function S(e, t, n) {
                let a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
                    i = await E(e);
                if (!i) {
                    let e = {
                        ok: !1,
                        status: 422,
                        code: h.t,
                        detail: "the browser could not read the file"
                    };
                    return (0, y.u)("resume_upload_failed", {
                        code: e.code,
                        status: e.status,
                        final: !0
                    }), {
                        kind: "failed",
                        failure: e,
                        mark: null
                    }
                }
                let r = function(e, t, n) {
                    var a, i, r;
                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now,
                        o = b(e, l),
                        u = o && (i = o, r = t, i.file.name === r.name && i.file.size === r.size && i.file.lastModified === r.lastModified) ? o : null,
                        s = void 0 === n ? null != (a = null == u ? void 0 : u.templateId) ? a : null : n,
                        d = u && u.templateId === s;
                    return {
                        userId: e,
                        since: new Date(l()).toISOString(),
                        key: d ? u.key : crypto.randomUUID(),
                        file: {
                            name: t.name,
                            size: t.size,
                            lastModified: t.lastModified
                        },
                        templateId: s,
                        sent: !!d && u.sent
                    }
                }(t, i, n);
                g(r);
                let l = r.sent,
                    u = await (0, o.x5)(i, r.key, r.templateId, () => {
                        var e;
                        l = !0, (null == (e = b(t, Date.now)) ? void 0 : e.key) === r.key && g({ ...r,
                            sent: !0
                        }), a()
                    });
                if (u.ok) return v(r.key), {
                    kind: "created",
                    document: u.body,
                    truncated: u.body.truncated
                };
                let s = !I(u);
                return s && v(r.key), (0, y.u)("resume_upload_failed", {
                    code: u.code,
                    status: u.status,
                    final: s
                }), {
                    kind: "failed",
                    failure: "UNREADABLE" === u.code && await T(i) ? { ...u,
                        code: "LOCKED"
                    } : u,
                    mark: !s && l ? { ...r,
                        sent: !0
                    } : null
                }
            }
            async function E(e) {
                try {
                    return new File([await e.arrayBuffer()], e.name, {
                        type: e.type,
                        lastModified: e.lastModified
                    })
                } catch (e) {
                    return null
                }
            }
            async function T(e) {
                try {
                    return "locked" === (0, p.Du)(new Uint8Array(await e.slice(0, 8).arrayBuffer()), e.name, e.type)
                } catch (e) {
                    return !1
                }
            }
            let O = new Set(["MODEL_FAILED", "NOT_CONFIGURED"]);

            function I(e) {
                return 0 === e.status || e.status >= 500 && !O.has(e.code)
            }
            async function D(e) {
                var t, n, a, i, r;
                let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    u = null != (n = l.intervalMs) ? n : 2e3,
                    s = null != (a = l.now) ? a : Date.now,
                    d = null != (i = l.sleep) ? i : e => new Promise(t => setTimeout(t, e)),
                    c = Date.parse(e.since) + (null != (r = l.deadlineMs) ? r : 18e4);
                for (; !(null == (t = l.signal) ? void 0 : t.aborted);) {
                    let t = await (0, o.Bd)();
                    if (t.ok) {
                        let n = t.body.find(t => t.idempotencyKey === e.key);
                        if (n) return (0, y.u)("resume_created", {
                            resume_id: n.id,
                            source: "upload"
                        }), {
                            outcome: "found",
                            id: n.id
                        }
                    } else if (401 === t.status) return {
                        outcome: "signed-out"
                    };
                    if (s() >= c) return {
                        outcome: "timeout"
                    };
                    await d(u)
                }
                return {
                    outcome: "stopped"
                }
            }
            var M = n(64705),
                _ = n(81857);
            let x = "resume-studio-owner";

            function A(e) {
                let t = null;
                try {
                    t = localStorage.getItem(x)
                } catch (t) {
                    (0, _.__)(e);
                    return
                }
                if (t !== e) {
                    null !== a.useEditor.getState().row && a.useEditor.getState().reset();
                    try {
                        localStorage.setItem(x, e)
                    } catch (e) {}
                }(0, _.__)(e)
            }
            var z = n(53398),
                L = n(71620),
                N = n(55033),
                C = n(60387),
                R = n(80569),
                U = n(3867);

            function W(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if ("undefined" == typeof navigator || !navigator.locks) return () => {};
                let n = !1,
                    a = !1,
                    i = !1,
                    r = 0,
                    l = null,
                    o = () => U.o5[Math.min(++r, U.o5.length) - 1],
                    u = async () => {
                        if (n) return;
                        if (a) {
                            i = !0;
                            return
                        }
                        a = !0, l && clearTimeout(l), l = null;
                        let s = null;
                        try {
                            if (!1 === navigator.onLine) return;
                            let a = !1;
                            for (let i of (await (0, R.Si)(e))) {
                                if (n) return;
                                let l = await (0, _.S0)(i, t => J(e, i, async () => n || await t())).catch(() => null);
                                if ("landed" === l || "gone" === l) {
                                    var d;
                                    r = 0, "landed" === l && (null == (d = t.onLanded) || d.call(t, i))
                                } else if ("failed" === l) {
                                    s = o();
                                    break
                                } else "refused" !== l && (a = !0)
                            }
                            a && (null != s || (s = U.o5[U.o5.length - 1]))
                        } catch (e) {
                            s = o()
                        } finally {
                            a = !1, n || (i ? (i = !1, u()) : null !== s && (l = setTimeout(() => void u(), s)))
                        }
                    },
                    s = () => {
                        "visible" === document.visibilityState && u()
                    },
                    d = () => void u();
                window.addEventListener("online", d), document.addEventListener("visibilitychange", s);
                let c = (0, _.Z1)(() => void u());
                return u(), () => {
                    n = !0, l && clearTimeout(l), window.removeEventListener("online", d), document.removeEventListener("visibilitychange", s), c()
                }
            }
            let G = new Map;
            async function J(e, t, n) {
                let a = await (0, R.YH)(e, t);
                if (!a) return "landed";
                if (G.get(t) === a.at) return "refused";
                for (let e = 0;;) {
                    if (await n()) return "yielded";
                    let i = (0, C.Z7)({
                            data: a.data,
                            theme: a.theme
                        }, a.meta),
                        r = (0, z.Zt)(a.acked, i);
                    if (0 === r.length && 0 === a.unanswered.length) return await (0, R.fW)(t), "landed";
                    if (a.unanswered.length > 0 && (0 === r.length || a.unanswered.length >= U.Kw)) {
                        let {
                            answer: e,
                            yielded: i
                        } = await P(n, e => (0, o.op)(t, {
                            signal: e
                        }));
                        if (!e.ok) {
                            if (i) return "yielded";
                            if (!(0, o.qp)(e)) return "failed";
                            return await (0, R.fW)(t), "gone"
                        }
                        a = await B(a, {
                            revision: e.body.row.revision,
                            meta: e.body.meta,
                            data: e.body.data,
                            theme: e.body.theme
                        });
                        continue
                    }
                    let {
                        batch: l,
                        sent: u,
                        increment: s
                    } = (0, C.U_)(a, i, r), d = !1 === navigator.onLine || 0 === s.length ? null : {
                        key: (0, N.Ld)("save"),
                        ops: s
                    };
                    d && await (0, R.hN)(a = { ...a,
                        at: Date.now(),
                        unanswered: [...a.unanswered, d]
                    });
                    let c = JSON.stringify({
                            baseRevision: a.row.revision,
                            ops: l
                        }),
                        {
                            answer: f,
                            yielded: m
                        } = await P(n, e => (0, o.Vl)(t, c, {
                            modelVersion: L.jh,
                            signal: e
                        }));
                    if (f.ok) {
                        if (a = { ...a,
                                at: Date.now(),
                                row: (0, o.fR)(a.row, t, f.body.revision),
                                acked: u,
                                unanswered: []
                            }, l.length === r.length) return await (0, R.fW)(t), "landed";
                        await (0, R.hN)(a);
                        continue
                    }
                    if (d && !(0, o.I7)(f) && await (0, R.hN)(a = F(a, d.key)), m) return "yielded";
                    if (409 === f.status && f.document) {
                        if (++e > U.fS) return "failed";
                        a = await B(a, f.document);
                        continue
                    }
                    if ((0, o.qp)(f)) return await (0, R.fW)(t), "gone";
                    if (400 === f.status || 413 === f.status) return G.set(t, a.at), "refused";
                    return "failed"
                }
            }
            async function P(e, t) {
                let n = new AbortController,
                    a = setInterval(() => void e().then(e => e && n.abort()), 250);
                try {
                    return {
                        answer: await t(n.signal),
                        yielded: n.signal.aborted
                    }
                } finally {
                    clearInterval(a)
                }
            }
            async function B(e, t) {
                let n = (0, C.Z7)({
                        data: t.data,
                        theme: t.theme
                    }, t.meta),
                    a = (0, C.Z7)((0, C.vE)(e, n, t.revision).doc, t.meta),
                    i = { ...e,
                        at: Date.now(),
                        row: (0, o.fR)(e.row, e.id, t.revision),
                        meta: t.meta,
                        acked: n,
                        unanswered: [],
                        data: a.data,
                        theme: a.theme
                    };
                return await (0, R.hN)(i), i
            }
            let F = (e, t) => ({ ...e,
                unanswered: e.unanswered.filter(e => e.key !== t)
            });
            var j = n(24637),
                X = n(85073);
            n(88902);
            var V = n(19687),
                Z = n(64983),
                q = n(41671),
                H = n(74576),
                Q = n(34732),
                Y = n(16059);

            function $(e, t) {
                let n = (0, Q.tX)(e, t),
                    a = (e, t) => void 0 === t ? e : Math.min(e, t),
                    i = [];
                for (let r of ((n["layout.sectionSpacing"] || n["layout.entryGap"]) && i.push({
                        sets: "gaps",
                        apply: e => {
                            var t, i;
                            e.layout.sectionSpacing = a(e.layout.sectionSpacing, null == (t = n["layout.sectionSpacing"]) ? void 0 : t.floor), e.layout.entryGap = a(e.layout.entryGap, null == (i = n["layout.entryGap"]) ? void 0 : i.floor)
                        }
                    }), (n["layout.margins.vertical"] || n["layout.margins.horizontal"]) && i.push({
                        sets: "margins",
                        apply: e => {
                            var t, i;
                            e.layout.margins = {
                                vertical: a(e.layout.margins.vertical, null == (t = n["layout.margins.vertical"]) ? void 0 : t.floor),
                                horizontal: a(e.layout.margins.horizontal, null == (i = n["layout.margins.horizontal"]) ? void 0 : i.floor)
                            }
                        }
                    }), n["type.lineHeight"] && i.push({
                        sets: "leading",
                        apply: e => void(e.type.lineHeight = a(e.type.lineHeight, n["type.lineHeight"].floor))
                    }), (0, Q.A3)(e, t))) 0 !== r.sizes.length && i.push({
                    sets: "type",
                    apply: e => {
                        for (let {
                                path: t,
                                scale: n
                            } of r.sizes) {
                            let a = (0, Y.Xi)(t);
                            a && (e.type.size[a] = Math.min(e.type.size[a], n))
                        }
                    }
                });
                return i
            }
            var K = n(35157),
                ee = n(13042);

            function et(e) {
                var t;
                let {
                    templateId: n,
                    meta: a,
                    theme: i,
                    data: r,
                    target: l,
                    measure: o
                } = e, u = (0, m.b4)(n) && (null == (t = i.layout.twoFlow) ? void 0 : t.split) === .5, s = u ? { ...r,
                    sections: r.sections.map(e => (0, H.Mz)(e.type) ? { ...e,
                        column: "main"
                    } : e)
                } : (0, Z.mA)(a, r, n), d = null;
                for (let e = 0; e <= $(n, i).length; e++) {
                    let t = function(e, t, n) {
                            let a = $(e, t);
                            if (!Number.isInteger(n) || n < 0 || n > a.length) return null;
                            let i = JSON.parse(JSON.stringify(t));
                            for (let e of a.slice(0, n)) e.apply(i);
                            return i
                        }(n, i, e),
                        a = o(t, s);
                    if (!a) return null;
                    let c = u ? { ... function(e, t, n) {
                            if ("two-flow" !== e.input.mode) throw Error("byLength paginates two columns");
                            let {
                                header: a,
                                contentHeight: i,
                                contentHeightFor: r
                            } = e.input, l = [...e.input.main, ...e.input.side], o = new Map(l.map(e => [e.id, e])), u = new Map(e.blocks.map(e => [e.id, e.sectionId])), s = new Map(t.map(e => [e.id, (0, m._R)(n, e.type)])), d = t.filter(e => !(0, m.T4)(n, e.type)), c = e => {
                                let t = t => l.filter(n => {
                                    var a, i;
                                    return (null != (i = e.get(null != (a = u.get(n.id)) ? a : "")) ? i : "main") === t
                                });
                                return (0, K.En)({
                                    mode: "two-flow",
                                    header: a,
                                    main: t("main"),
                                    side: t("side"),
                                    contentHeight: i,
                                    contentHeightFor: r
                                })
                            };
                            if (d.length > 10) return {
                                columns: Object.fromEntries(s),
                                pages: c(s).length
                            };
                            let f = null;
                            for (let e = 0; e < 1 << d.length; e++) {
                                let a = new Map(t.map(e => [e.id, (0, m.T4)(n, e.type) ? s.get(e.id) : "main"]));
                                d.forEach((t, n) => e >> n & 1 && a.set(t.id, "side"));
                                let i = c(a),
                                    r = t.filter(e => a.get(e.id) !== s.get(e.id)).length,
                                    l = [-i.length, -r, - function(e, t) {
                                        var n, a, i, r;
                                        let l = (0, ee.Y)({
                                                pages: e,
                                                height: e => {
                                                    var n, a;
                                                    return null != (a = null == (n = t.get(e)) ? void 0 : n.height) ? a : 0
                                                },
                                                marginTop: e => {
                                                    var n, a;
                                                    return null != (a = null == (n = t.get(e)) ? void 0 : n.marginTop) ? a : 0
                                                },
                                                slack: () => 0
                                            }),
                                            o = e => {
                                                var t;
                                                return null != (t = l[e].columns) ? t : [l[e]]
                                            },
                                            u = o(l.length - 1);
                                        return l.slice(0, -1).reduce((e, t, n) => e + o(n).reduce((e, t) => e + t.free, 0), 0) + Math.abs((null != (i = null == (n = u[0]) ? void 0 : n.used) ? i : 0) - (null != (r = null == (a = u[1]) ? void 0 : a.used) ? r : 0))
                                    }(i, o)];
                                (!f || en(l, f.score)) && (f = {
                                    score: l,
                                    columns: a,
                                    pages: i.length
                                })
                            }
                            return {
                                columns: Object.fromEntries(f.columns),
                                pages: f.pages
                            }
                        }(a, (0, q.ov)(r).filter(e => !e.hidden), n),
                        fit: e,
                        theme: t
                    } : {
                        fit: e,
                        theme: t,
                        pages: (0, K.En)(a.input).length
                    };
                    if (null != d || (d = c), null === l || c.pages <= l) return c
                }
                return d
            }
            let en = (e, t) => {
                let n = e.findIndex((e, n) => e !== t[n]);
                return n >= 0 && e[n] > t[n]
            };
            var ea = n(1168)
        },
        88902: (e, t, n) => {
            n.d(t, {
                Mt: () => f,
                Rz: () => c,
                TourStageHost: () => s,
                w2: () => d
            });
            var a = n(95155),
                i = n(12115),
                r = n(94018),
                l = n(85073),
                o = n(43422),
                u = n(64242);

            function s() {
                let e = (0, i.useSyncExternalStore)(E, () => k, () => 0),
                    t = w > 0,
                    [n, s] = (0, i.useState)(0);
                (0, i.useEffect)(() => {
                    if (!t) return;
                    let e = g,
                        n = window.setTimeout(() => s(e), p);
                    return () => window.clearTimeout(n)
                }, [t, e]);
                let {
                    known: d,
                    seen: c
                } = (0, o.h)(), {
                    isSignedIn: f
                } = (0, r.Jd)(), b = d && !c && !!f, [S, T] = (0, i.useState)(!1);
                return ((0, i.useEffect)(() => {
                    if (!b || S || !(0, l.V3)()) return;
                    let e = () => T(!0),
                        t = 0,
                        n = () => t = "function" == typeof window.requestIdleCallback ? window.requestIdleCallback(e, {
                            timeout: m
                        }) : window.setTimeout(e, m);
                    return "complete" === document.readyState ? n() : window.addEventListener("load", n, {
                        once: !0
                    }), () => {
                        window.removeEventListener("load", n), "function" == typeof window.cancelIdleCallback && window.cancelIdleCallback(t), window.clearTimeout(t)
                    }
                }, [b, S]), e && (t && n === g || S && b)) ? (0, a.jsx)("iframe", {
                    ref: e => void(y = e),
                    name: u.rf,
                    src: u.f7,
                    style: h,
                    tabIndex: -1,
                    "aria-hidden": !0,
                    title: "The editor, on the founder's resume"
                }, v) : null
            }
            let d = () => y;

            function c() {
                return w++, g++, S(), () => {
                    w--, (null == y ? void 0 : y.hasAttribute(f)) && v++, S()
                }
            }
            let f = "data-taken",
                m = 3e3,
                p = 1e3,
                h = {
                    position: "fixed",
                    inset: 0,
                    zIndex: 89,
                    width: "100%",
                    height: "100%",
                    border: 0,
                    pointerEvents: "none",
                    visibility: "hidden"
                },
                y = null,
                w = 0,
                g = 0,
                v = 0,
                k = 1,
                b = new Set,
                S = () => {
                    k++, b.forEach(e => e())
                },
                E = e => (b.add(e), () => void b.delete(e))
        }
    }
]);