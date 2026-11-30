"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [35367, 68270], {
        10254: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "circle-check", "CircleCheck", [
                ["path", {
                    d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M9 12l2 2l4 -4",
                    key: "svg-1"
                }]
            ])
        },
        44748: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "alert-triangle", "AlertTriangle", [
                ["path", {
                    d: "M12 9v4",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M12 16h.01",
                    key: "svg-2"
                }]
            ])
        },
        49319: (t, e, r) => {
            function n(t) {
                if (!isFinite(t)) return "0:00";
                let e = Math.floor(t / 60),
                    r = Math.floor(t % 60).toString().padStart(2, "0");
                return "".concat(e, ":").concat(r)
            }

            function a(t) {
                if (!t) return null;
                let e = new Date(t);
                return Number.isNaN(e.getTime()) ? null : e
            }

            function o(t) {
                let e = a(t);
                return e ? e.toLocaleDateString(void 0, {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                }) : "—"
            }

            function i(t) {
                let e = a(t);
                return e ? e.toLocaleDateString(void 0, {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }) : "—"
            }

            function s(t) {
                let e = a(t);
                return e ? e.toLocaleTimeString(void 0, {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: !0
                }) : "—"
            }

            function u(t) {
                let e = a(t);
                return e ? e.toLocaleString(void 0, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: !0
                }) : "—"
            }
            r.d(e, {
                Z2: () => n,
                _A: () => s,
                im: () => i,
                k7: () => u,
                vh: () => o
            })
        },
        54025: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "player-play", "PlayerPlay", [
                ["path", {
                    d: "M7 4v16l13 -8z",
                    key: "svg-0"
                }]
            ])
        },
        59493: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "headphones", "Headphones", [
                ["path", {
                    d: "M4 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M15 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M4 15v-3a8 8 0 0 1 16 0v3",
                    key: "svg-2"
                }]
            ])
        },
        61508: (t, e, r) => {
            r.d(e, {
                $c: () => k,
                Ob: () => s,
                PK: () => u,
                Q0: () => a.Q0,
                SI: () => m,
                TB: () => o,
                WE: () => M,
                Zt: () => i,
                _s: () => y,
                uW: () => p,
                w7: () => w,
                yV: () => g
            });
            var n = r(89678),
                a = r(63621);

            function o(t) {
                return t !== a.Q0.sponsor
            }

            function i(t, e) {
                switch (e) {
                    case a.Q0.user:
                        return a.vZ.learnMore(t);
                    case a.Q0.admin:
                        return a.vZ.adminLearnMore(t);
                    case a.Q0.sponsor:
                        throw Error("getLearnMoreUrl: a sponsor report has no Learn More");
                    default:
                        throw Error("getLearnMoreUrl: unsupported report source ".concat(String(e)))
                }
            }

            function s(t) {
                if (t instanceof n.j$) {
                    if (t.body && "object" == typeof t.body) {
                        let e = t.body;
                        if ("string" == typeof e.error) return e.error;
                        if ("string" == typeof e.message) return e.message
                    }
                    return ({
                        0: "Unable to connect. Please check your connection.",
                        403: "You don't have permission to access this",
                        404: "Not found",
                        422: "Invalid request",
                        502: "Service temporarily unavailable. Please try again.",
                        503: "Service temporarily unavailable. Please try again.",
                        504: "Request timed out. Please try again."
                    })[t.status] || t.message || "Something went wrong"
                }
                return t instanceof Error ? t.message : "An unexpected error occurred"
            }

            function u(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.Q0.user;
                return c(t), {
                    evaluationUrl: (0, a.Uf)(e, t, "evaluation"),
                    transcriptUrl: (0, a.Uf)(e, t, "transcript"),
                    audioUrl: (0, a.Uf)(e, t, "audio"),
                    finalCodeUrl: (0, a.Uf)(e, t, "final-code"),
                    finalExecutionUrl: (0, a.Uf)(e, t, "final-execution")
                }
            }

            function l(t) {
                return new n.j$("Invalid response format", 500, {
                    message: t
                })
            }

            function c(t) {
                if (!t) throw new n.j$("Missing interviewId", 400)
            }
            async function h(t) {
                let e = await t.text().catch(() => "");
                return new n.j$(t.statusText, t.status, function(t) {
                    if (!(t.trim().startsWith("{") || t.trim().startsWith("["))) return t;
                    try {
                        return JSON.parse(t)
                    } catch (e) {
                        return t
                    }
                }(e))
            }
            async function d(t, e) {
                let r = await fetch(t, {
                    method: "GET",
                    cache: "no-store"
                });
                if (!r.ok) throw await h(r);
                let n = await r.text();
                try {
                    return JSON.parse(n)
                } catch (t) {
                    throw l(e)
                }
            }
            async function v(t) {
                let e = await d(t, "Transcript response was not valid JSON");
                if (!e || "object" != typeof e || !Array.isArray(e.interview_transcript)) throw l("Transcript response was not valid JSON");
                return e
            }
            async function f(t) {
                let e = await d(t, "Evaluation response was not valid JSON");
                if (!e || "object" != typeof e) throw l("Evaluation response was not valid JSON");
                return e
            }
            async function p(t) {
                return c(t), (await n.LV.get(a.vZ.interviewShare(t))).data
            }
            async function y(t, e) {
                return c(t), (await n.LV.post(a.vZ.interviewShare(t), {
                    shared: e
                })).data
            }
            async function g(t) {
                var e, r, o, i;
                let s;
                c(t);
                try {
                    s = await n.LV.get("".concat(a.vZ.interviewDetails, "?interview_id=").concat(encodeURIComponent(t)))
                } catch (t) {
                    if (t instanceof n.j$ && 404 === t.status) return null;
                    throw t
                }
                let u = null != (r = null == s ? void 0 : s.data) ? r : {};
                return {
                    typeKey: String(null != (o = u.interview_type) ? o : ""),
                    typeTitle: (null == (e = u.interview_type_title) ? void 0 : e.trim()) || null,
                    scheduledAt: null != (i = u.scheduled_at) ? i : null
                }
            }
            async function w(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.Q0.user,
                    {
                        transcriptUrl: r
                    } = u(t, e);
                return v(r)
            }
            async function m(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.Q0.user,
                    {
                        evaluationUrl: r
                    } = u(t, e);
                return f(r)
            }
            async function k(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.Q0.user,
                    {
                        finalCodeUrl: r
                    } = u(t, e),
                    n = await fetch(r, {
                        method: "GET",
                        cache: "no-store"
                    });
                if (404 === n.status) return null;
                if (!n.ok) throw await h(n);
                return await n.text()
            }
            async function M(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.Q0.user,
                    {
                        finalExecutionUrl: r
                    } = u(t, e),
                    n = await fetch(r, {
                        method: "GET",
                        cache: "no-store"
                    });
                if (404 === n.status) return null;
                if (!n.ok) throw await h(n);
                return await n.text()
            }
        },
        83372: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "target-arrow", "TargetArrow", [
                ["path", {
                    d: "M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M12 7a5 5 0 1 0 5 5",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M13 3.055a9 9 0 1 0 7.941 7.945",
                    key: "svg-2"
                }],
                ["path", {
                    d: "M15 6v3h3l3 -3h-3v-3z",
                    key: "svg-3"
                }],
                ["path", {
                    d: "M15 9l-3 3",
                    key: "svg-4"
                }]
            ])
        },
        86804: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "microphone", "Microphone", [
                ["path", {
                    d: "M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M5 10a7 7 0 0 0 14 0",
                    key: "svg-1"
                }],
                ["path", {
                    d: "M8 21l8 0",
                    key: "svg-2"
                }],
                ["path", {
                    d: "M12 17l0 4",
                    key: "svg-3"
                }]
            ])
        },
        96435: (t, e, r) => {
            r.r(e), r.d(e, {
                default: () => i
            });
            var n = r(95155),
                a = r(469),
                o = r(16382);

            function i(t) {
                let {
                    interviewType: e
                } = t;
                return (0, n.jsx)(a.A, {
                    previewType: (0, o.ve)(e),
                    sampleMode: !0
                })
            }
        },
        99099: (t, e, r) => {
            r.d(e, {
                A: () => n
            });
            let n = (0, r(30313).A)("outline", "chevron-down", "ChevronDown", [
                ["path", {
                    d: "M6 9l6 6l6 -6",
                    key: "svg-0"
                }]
            ])
        }
    }
]);