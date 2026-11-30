"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [76148], {
        9300: (e, t, r) => {
            r.d(t, {
                v: () => n,
                z: () => i
            });
            var a = r(95155);
            r(12115);
            var s = r(64269);

            function n(e) {
                let {
                    children: t,
                    className: r
                } = e;
                return (0, a.jsxs)("main", {
                    className: (0, s.cn)("relative min-h-screen text-white", r),
                    children: [(0, a.jsx)("div", {
                        className: "fixed inset-0 bg-gradient-to-b from-black to-neutral-900"
                    }), t]
                })
            }

            function i(e) {
                let {
                    title: t,
                    subtitle: r,
                    className: n,
                    titleClassName: i,
                    subtitleClassName: l
                } = e;
                return (0, a.jsxs)("div", {
                    className: (0, s.cn)("text-center mb-12", n),
                    children: [(0, a.jsx)("h1", {
                        className: (0, s.cn)("text-2xl font-semibold tracking-tight text-white sm:text-3xl", i),
                        children: t
                    }), r ? (0, a.jsx)("p", {
                        className: (0, s.cn)("mx-auto mt-3 max-w-md text-sm leading-7 text-white/50", (null == n ? void 0 : n.includes("text-left")) && "mx-0", l),
                        children: r
                    }) : null]
                })
            }
        },
        33469: (e, t, r) => {
            r.d(t, {
                G: () => l,
                n: () => i
            });
            var a = r(95155),
                s = r(12115);
            let n = (0, s.createContext)(null);

            function i() {
                let e = (0, s.useContext)(n);
                if (!e) throw Error("useAudio must be used within AudioProvider");
                return e
            }

            function l(e) {
                let {
                    children: t
                } = e, r = (0, s.useRef)(null), i = (0, s.useRef)(null), l = (0, s.useRef)(1), [o, c] = (0, s.useState)(0), [d, u] = (0, s.useState)(0), [h, x] = (0, s.useState)(!1), [m, b] = (0, s.useState)(1), [p, g] = (0, s.useState)(null), [f, w] = (0, s.useState)(0), v = (0, s.useCallback)(e => {
                    r.current && Number.isFinite(e) && (r.current.currentTime = e, c(e), w(e => e + 1))
                }, []), j = (0, s.useCallback)(e => {
                    l.current = e, r.current && (r.current.playbackRate = e), b(e)
                }, []), y = (0, s.useCallback)(() => {
                    r.current && r.current.play().catch(e => {
                        console.warn("Audio playback failed:", e)
                    })
                }, []), N = (0, s.useCallback)(() => {
                    r.current && r.current.pause()
                }, []), k = (0, s.useCallback)(() => {
                    g(null)
                }, []), _ = (0, s.useCallback)(e => {
                    if (g(null), i.current && (i.current(), i.current = null), r.current = e, !e) return;
                    e.playbackRate = l.current;
                    let t = () => {
                            c(e.currentTime)
                        },
                        a = () => {
                            u(Number.isFinite(e.duration) ? e.duration : 0)
                        },
                        s = () => {
                            var t;
                            switch (null == (t = e.error) ? void 0 : t.code) {
                                case MediaError.MEDIA_ERR_ABORTED:
                                    g("Audio loading was interrupted");
                                    break;
                                case MediaError.MEDIA_ERR_NETWORK:
                                    g("Network error while loading audio");
                                    break;
                                case MediaError.MEDIA_ERR_DECODE:
                                    g("Audio file could not be decoded");
                                    break;
                                case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
                                    g("Audio format not supported");
                                    break;
                                default:
                                    g("Failed to load audio")
                            }
                        },
                        n = () => x(!0),
                        o = () => x(!1),
                        d = () => x(!1),
                        h = () => {
                            g(null)
                        };
                    e.addEventListener("timeupdate", t), e.addEventListener("loadedmetadata", a), e.addEventListener("durationchange", a), e.addEventListener("play", n), e.addEventListener("pause", o), e.addEventListener("ended", d), e.addEventListener("error", s), e.addEventListener("canplay", h), i.current = () => {
                        e.removeEventListener("timeupdate", t), e.removeEventListener("loadedmetadata", a), e.removeEventListener("durationchange", a), e.removeEventListener("play", n), e.removeEventListener("pause", o), e.removeEventListener("ended", d), e.removeEventListener("error", s), e.removeEventListener("canplay", h)
                    }
                }, []);
                return s.useEffect(() => () => {
                    var e;
                    null == (e = r.current) || e.pause(), i.current && i.current()
                }, []), (0, a.jsx)(n.Provider, {
                    value: {
                        registerAudioElement: _,
                        currentTime: o,
                        duration: d,
                        playing: h,
                        playbackRate: m,
                        seekRevision: f,
                        seekTo: v,
                        play: y,
                        pause: N,
                        setPlaybackRate: j,
                        error: p,
                        clearError: k
                    },
                    children: t
                })
            }
        },
        46215: (e, t, r) => {
            r.d(t, {
                m: () => a
            });

            function a(e) {
                var t, r, a, s, n, i, l, o, c, d, u, h, x;
                if (null == e) return null;
                let m = null != (l = null == (t = e.technical) ? void 0 : t.evaluation_categories) ? l : [],
                    b = null != (o = null == (r = e.communication) ? void 0 : r.evaluation_categories) ? o : [],
                    p = null != (c = null == (a = e.dsa) ? void 0 : a.evaluation_categories) ? c : [],
                    g = (null != (d = e.technical) ? d : null) == null || m.length > 0 && m.every(e => "number" == typeof e.score),
                    f = b.length > 0 && b.every(e => "number" == typeof e.score);
                if (!g || !f) return null;
                let w = [],
                    v = Math.max(m.length, b.length);
                for (let e = 0; e < v; e++) e < m.length && w.push({
                    name: m[e].category_name,
                    score: m[e].score,
                    type: "technical"
                }), e < b.length && w.push({
                    name: b[e].category_name,
                    score: b[e].score,
                    type: "communication"
                });
                for (let e of p) "number" == typeof e.score && w.push({
                    name: e.category_name,
                    score: e.score,
                    type: "dsa"
                });
                for (let t of null != (u = null == (s = e.code_review) ? void 0 : s.evaluation_categories) ? u : []) "number" == typeof t.score && w.push({
                    name: t.category_name,
                    score: t.score,
                    type: "code_review"
                });
                for (let t of null != (h = null == (n = e.guesstimate) ? void 0 : n.evaluation_categories) ? h : []) "number" == typeof t.score && w.push({
                    name: t.category_name,
                    score: t.score,
                    type: "guesstimate"
                });
                for (let t of null != (x = null == (i = e.puzzles) ? void 0 : i.evaluation_categories) ? x : []) "number" == typeof t.score && w.push({
                    name: t.category_name,
                    score: t.score,
                    type: "puzzles"
                });
                return w
            }
        },
        46980: (e, t, r) => {
            r.d(t, {
                O: () => s
            });
            var a = r(95155);

            function s(e) {
                let {
                    title: t,
                    subtitle: r,
                    children: s
                } = e;
                return (0, a.jsxs)("section", {
                    className: "mb-8",
                    children: [(0, a.jsx)("h2", {
                        className: "text-xl font-semibold",
                        children: t
                    }), r ? (0, a.jsx)("p", {
                        className: "text-white/70 mt-1",
                        children: r
                    }) : null, (0, a.jsx)("div", {
                        className: "mt-3",
                        children: s
                    })]
                })
            }
            r(12115)
        },
        48856: (e, t, r) => {
            function a(e) {
                return (null == e ? void 0 : e.status) === "not_attempted"
            }

            function s(e) {
                let t = null == e ? void 0 : e.code_review;
                return null != t && "not_attempted" !== t.status
            }
            r.d(t, {
                X: () => a,
                t: () => s
            })
        },
        51805: (e, t, r) => {
            r.d(t, {
                E: () => c,
                l: () => d
            });
            var a = r(95155),
                s = r(12115),
                n = r(33469),
                i = r(49319),
                l = r(61306),
                o = r(71044);
            let c = "data-transcript-scroll-container";

            function d(e) {
                let {
                    messages: t,
                    viewerName: r,
                    activeTab: d = "technical"
                } = e, {
                    currentTime: u,
                    seekTo: h,
                    seekRevision: x
                } = (0, n.n)(), m = (0, s.useMemo)(() => t.filter(e => null !== e.at), [t]), b = (0, s.useMemo)(() => {
                    var e;
                    if (0 === m.length) return t.map(e => ({ ...e,
                        audioOffset: 0
                    }));
                    let r = null != (e = m[0].at) ? e : new Date;
                    return t.map(e => {
                        let t = void 0 !== e.offsetSeconds ? e.offsetSeconds : e.at ? (e.at.getTime() - r.getTime()) / 1e3 : 0;
                        return { ...e,
                            audioOffset: t
                        }
                    })
                }, [t, m]), p = s.useMemo(() => {
                    let e = -1;
                    for (let t = 0; t < b.length; t++)
                        if (b[t].audioOffset <= u) e = t;
                        else break;
                    return e
                }, [u, b]), g = (0, s.useRef)(null), f = (0, s.useRef)(null), w = (0, s.useRef)(!1), v = (0, s.useRef)(!1), j = (0, s.useRef)(null), y = (0, s.useRef)(0);
                return (0, s.useEffect)(() => {
                    let e = f.current;
                    if (!e) return;
                    let t = e.closest("[".concat(c, '="true"]'));
                    if (!t) return;
                    let r = () => {
                            w.current = !0, null !== j.current && clearTimeout(j.current), j.current = setTimeout(() => {
                                w.current = !1, j.current = null
                            }, 5e3)
                        },
                        a = () => {
                            v.current || r()
                        };
                    return t.addEventListener("wheel", r, {
                        passive: !0
                    }), t.addEventListener("touchmove", r, {
                        passive: !0
                    }), t.addEventListener("scroll", a, {
                        passive: !0
                    }), () => {
                        t.removeEventListener("wheel", r), t.removeEventListener("touchmove", r), t.removeEventListener("scroll", a), null !== j.current && (clearTimeout(j.current), j.current = null)
                    }
                }, []), (0, s.useEffect)(() => {
                    let e = x !== y.current;
                    if (e && (y.current = x, w.current = !1), w.current || !g.current || p < 0) return;
                    let t = g.current,
                        r = t.closest("[".concat(c, '="true"]'));
                    if (!r) return;
                    let a = r.getBoundingClientRect(),
                        s = t.getBoundingClientRect(),
                        n = s.top >= a.top + 24 && s.bottom <= a.bottom - 24;
                    if (e) {
                        if (n) return;
                        v.current = !0, t.scrollIntoView({
                            block: "center",
                            behavior: "smooth"
                        }), setTimeout(() => {
                            v.current = !1
                        }, 900);
                        return
                    }
                    if (s.top >= a.top && s.bottom <= a.bottom) return;
                    v.current = !0;
                    let i = s.top - a.top - a.height / 2 + s.height / 2;
                    r.scrollTo({
                        top: r.scrollTop + i,
                        behavior: "smooth"
                    }), setTimeout(() => {
                        v.current = !1
                    }, 900)
                }, [p, x]), (0, a.jsx)("div", {
                    ref: f,
                    className: "space-y-6",
                    children: b.map((e, t) => {
                        let s = t === p,
                            n = "interviewer" === e.role;
                        return (0, a.jsxs)("button", {
                            type: "button",
                            ref: s ? g : null,
                            onClick: () => {
                                h(e.audioOffset)
                            },
                            className: "group relative block w-full cursor-pointer text-left",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center gap-2 mb-2 ".concat(n ? "flex-row" : "flex-row-reverse"),
                                children: [(0, a.jsx)("span", {
                                    className: "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500 ".concat(s ? o.x[d].transcript.speakerText : "text-white/30 group-hover:text-white/50"),
                                    children: e.speaker || (n ? "Interviewer" : r)
                                }), e.at && (0, a.jsx)("span", {
                                    className: "text-[10px] tabular-nums font-mono px-1.5 py-0.5 rounded-md transition-colors duration-500 ".concat(s ? o.x[d].transcript.timeButton : "bg-white/5 text-white/20 group-hover:text-white/40"),
                                    children: (0, i.Z2)(e.audioOffset)
                                })]
                            }), (0, a.jsx)(l.PY1.div, {
                                animate: {
                                    scale: s ? 1.02 : 1,
                                    backgroundColor: s ? o.x[d].transcript.bubbleBg : n ? "rgba(255, 255, 255, 0.03)" : "rgba(255, 255, 255, 0.05)"
                                },
                                transition: {
                                    duration: .5
                                },
                                className: "relative p-4 rounded-2xl border transition-all duration-500 ".concat(s ? o.x[d].transcript.bubbleBorder : "border-white/5 group-hover:border-white/10", " ").concat(n ? "rounded-tl-none" : "rounded-tr-none"),
                                children: (0, a.jsx)("div", {
                                    className: "text-sm leading-relaxed transition-colors duration-500 ".concat(s ? "text-white" : "text-white/70 group-hover:text-white/90"),
                                    children: e.text
                                })
                            })]
                        }, t)
                    })
                })
            }
        },
        53387: (e, t, r) => {
            function a(e) {
                var t, r;
                let a = [];
                return null != e.behavioral && a.push("behavioral"), null != e.code_review && a.push("code_review"), null != e.dsa && a.push("dsa"), null != e.technical && a.push("technical"), null != e.guesstimate && a.push("guesstimate"), null != e.puzzles && a.push("puzzles"), a.push("communication"), (null == (t = e.puzzle_question) ? void 0 : t.solution) != null && a.push("puzzle_solution"), null != e.guesstimate_breakdown && a.push("breakdown"), (null == (r = e.guesstimate_question) ? void 0 : r.reference) != null && a.push("model_approach"), null != e.dsa && null != e.dsa_question && a.push("solution"), Object.prototype.hasOwnProperty.call(e, "qna") && a.push("qna"), a
            }

            function s(e) {
                return null != e.technical && null != e.dsa && null != e.code_review
            }
            r.d(t, {
                Y: () => s,
                k: () => a
            })
        },
        63128: (e, t, r) => {
            function a(e) {
                let {
                    hasDsa: t,
                    hasTechnical: r,
                    hasGuesstimate: a,
                    hasPuzzles: s
                } = e;
                return a ? "guesstimate" : s ? "puzzles" : t ? "dsa" : r ? "technical" : "communication"
            }

            function s(e) {
                let {
                    hasDsa: t,
                    hasTechnical: r,
                    hasCodeReview: s,
                    hasGuesstimate: n,
                    hasPuzzles: i,
                    hasBehavioral: l
                } = e;
                return l ? "behavioral" : t && s ? "code_review" : a({
                    hasDsa: t,
                    hasTechnical: r,
                    hasGuesstimate: n,
                    hasPuzzles: i
                })
            }
            r.d(t, {
                J: () => s,
                n: () => a
            })
        },
        66441: (e, t, r) => {
            function a(e) {
                return "behavioral" !== e && "qna" !== e && "solution" !== e && "model_approach" !== e && "breakdown" !== e && "puzzle_solution" !== e
            }

            function s(e) {
                return !a(e)
            }

            function n(e) {
                return "technical" !== e && "communication" !== e
            }
            r.d(t, {
                OG: () => n,
                WK: () => a,
                jq: () => s
            })
        },
        71044: (e, t, r) => {
            r.d(t, {
                x: () => a
            });
            let a = {
                get behavioral() {
                    return this.technical
                },
                technical: {
                    eval: {
                        gradientSoft: "bg-[rgba(59,130,246,0.12)]",
                        gradientStrong: "bg-[rgba(59,130,246,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(59,130,246,0.15)] to-transparent",
                        border: "border-[rgba(59,130,246,0.5)]",
                        borderActive: "border-[rgba(59,130,246,0.4)]",
                        borderHover: "group-hover:border-[rgba(59,130,246,0.50)]",
                        iconBorder: "border-[rgba(59,130,246,0.4)]",
                        textActive: "text-[rgb(59,130,246)]",
                        tabBg: "rgba(59,130,246,0.15)",
                        tabBgMuted: "rgba(59,130,246,0.1)",
                        tabBgSolid: "rgba(59,130,246,1)",
                        shadow: "shadow-[0_6px_18px_rgba(59,130,246,0.25)]",
                        focusDot: "bg-blue-500/60"
                    },
                    micCard: "bg-blue-500/10 border-blue-500/20 text-blue-500",
                    sliderProgress: "rgba(96,165,250,0.7)",
                    transcript: {
                        speakerText: "text-blue-400",
                        timeButton: "bg-blue-500/20 text-blue-300",
                        bubbleBg: "rgba(59, 130, 246, 0.1)",
                        bubbleBorder: "border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                    }
                },
                communication: {
                    eval: {
                        gradientSoft: "bg-[rgba(16,185,129,0.12)]",
                        gradientStrong: "bg-[rgba(16,185,129,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(16,185,129,0.15)] to-transparent",
                        border: "border-[rgba(16,185,129,0.5)]",
                        borderActive: "border-[rgba(16,185,129,0.4)]",
                        borderHover: "group-hover:border-[rgba(16,185,129,0.50)]",
                        iconBorder: "border-[rgba(16,185,129,0.4)]",
                        textActive: "text-[rgb(110,231,183)]",
                        tabBg: "rgba(16,185,129,0.15)",
                        tabBgMuted: "rgba(16,185,129,0.1)",
                        tabBgSolid: "rgba(16,185,129,1)",
                        shadow: "shadow-[0_6px_18px_rgba(16,185,129,0.25)]",
                        focusDot: "bg-emerald-400/60"
                    },
                    micCard: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
                    sliderProgress: "rgba(52,211,153,0.7)",
                    transcript: {
                        speakerText: "text-emerald-400",
                        timeButton: "bg-emerald-500/20 text-emerald-300",
                        bubbleBg: "rgba(16, 185, 129, 0.1)",
                        bubbleBorder: "border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                    }
                },
                qna: {
                    eval: {
                        gradientSoft: "bg-[rgba(168,85,247,0.12)]",
                        gradientStrong: "bg-[rgba(168,85,247,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(168,85,247,0.15)] to-transparent",
                        border: "border-[rgba(168,85,247,0.5)]",
                        borderActive: "border-[rgba(168,85,247,0.4)]",
                        borderHover: "group-hover:border-[rgba(168,85,247,0.50)]",
                        iconBorder: "border-[rgba(168,85,247,0.4)]",
                        textActive: "text-[rgb(216,180,254)]",
                        tabBg: "rgba(168,85,247,0.15)",
                        tabBgMuted: "rgba(168,85,247,0.1)",
                        tabBgSolid: "rgba(168,85,247,1)",
                        shadow: "shadow-[0_6px_18px_rgba(168,85,247,0.25)]",
                        focusDot: "bg-purple-400/60"
                    },
                    micCard: "bg-purple-500/10 border-purple-500/20 text-purple-400",
                    sliderProgress: "rgba(192,132,252,0.7)",
                    transcript: {
                        speakerText: "text-purple-400",
                        timeButton: "bg-purple-500/20 text-purple-300",
                        bubbleBg: "rgba(168, 85, 247, 0.1)",
                        bubbleBorder: "border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
                    }
                },
                dsa: {
                    eval: {
                        gradientSoft: "bg-[rgba(245,158,11,0.12)]",
                        gradientStrong: "bg-[rgba(245,158,11,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(245,158,11,0.15)] to-transparent",
                        border: "border-[rgba(245,158,11,0.5)]",
                        borderActive: "border-[rgba(245,158,11,0.4)]",
                        borderHover: "group-hover:border-[rgba(245,158,11,0.50)]",
                        iconBorder: "border-[rgba(245,158,11,0.4)]",
                        textActive: "text-[rgb(253,224,71)]",
                        tabBg: "rgba(245,158,11,0.15)",
                        tabBgMuted: "rgba(245,158,11,0.1)",
                        tabBgSolid: "rgba(245,158,11,1)",
                        shadow: "shadow-[0_6px_18px_rgba(245,158,11,0.25)]",
                        focusDot: "bg-amber-400/60"
                    },
                    micCard: "bg-amber-500/10 border-amber-500/20 text-amber-400",
                    sliderProgress: "rgba(251,191,36,0.7)",
                    transcript: {
                        speakerText: "text-amber-400",
                        timeButton: "bg-amber-500/20 text-amber-300",
                        bubbleBg: "rgba(245, 158, 11, 0.1)",
                        bubbleBorder: "border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.1)]"
                    }
                },
                solution: {
                    eval: {
                        gradientSoft: "bg-[rgba(45,212,191,0.12)]",
                        gradientStrong: "bg-[rgba(45,212,191,0.65)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(45,212,191,0.15)] to-transparent",
                        border: "border-[rgba(45,212,191,0.5)]",
                        borderActive: "border-[rgba(45,212,191,0.4)]",
                        borderHover: "group-hover:border-[rgba(45,212,191,0.50)]",
                        iconBorder: "border-[rgba(45,212,191,0.4)]",
                        textActive: "text-[rgb(153,246,228)]",
                        tabBg: "rgba(45,212,191,0.15)",
                        tabBgMuted: "rgba(45,212,191,0.1)",
                        tabBgSolid: "rgba(45,212,191,1)",
                        shadow: "shadow-[0_6px_18px_rgba(45,212,191,0.25)]",
                        focusDot: "bg-teal-300/60"
                    },
                    micCard: "bg-teal-400/10 border-teal-400/20 text-teal-300",
                    sliderProgress: "rgba(94,234,212,0.7)",
                    transcript: {
                        speakerText: "text-teal-300",
                        timeButton: "bg-teal-400/20 text-teal-200",
                        bubbleBg: "rgba(45, 212, 191, 0.1)",
                        bubbleBorder: "border-teal-400/30 shadow-[0_0_20px_rgba(45,212,191,0.1)]"
                    }
                },
                code_review: {
                    eval: {
                        gradientSoft: "bg-[rgba(99,102,241,0.12)]",
                        gradientStrong: "bg-[rgba(99,102,241,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(99,102,241,0.15)] to-transparent",
                        border: "border-[rgba(99,102,241,0.5)]",
                        borderActive: "border-[rgba(99,102,241,0.4)]",
                        borderHover: "group-hover:border-[rgba(99,102,241,0.50)]",
                        iconBorder: "border-[rgba(99,102,241,0.4)]",
                        textActive: "text-[rgb(199,210,254)]",
                        tabBg: "rgba(99,102,241,0.15)",
                        tabBgMuted: "rgba(99,102,241,0.1)",
                        tabBgSolid: "rgba(99,102,241,1)",
                        shadow: "shadow-[0_6px_18px_rgba(99,102,241,0.25)]",
                        focusDot: "bg-indigo-400/60"
                    },
                    micCard: "bg-indigo-500/10 border-indigo-500/20 text-indigo-300",
                    sliderProgress: "rgba(129,140,248,0.7)",
                    transcript: {
                        speakerText: "text-indigo-300",
                        timeButton: "bg-indigo-500/20 text-indigo-200",
                        bubbleBg: "rgba(99, 102, 241, 0.1)",
                        bubbleBorder: "border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                    }
                },
                guesstimate: {
                    eval: {
                        gradientSoft: "bg-[rgba(6,182,212,0.12)]",
                        gradientStrong: "bg-[rgba(6,182,212,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(6,182,212,0.15)] to-transparent",
                        border: "border-[rgba(6,182,212,0.5)]",
                        borderActive: "border-[rgba(6,182,212,0.4)]",
                        borderHover: "group-hover:border-[rgba(6,182,212,0.50)]",
                        iconBorder: "border-[rgba(6,182,212,0.4)]",
                        textActive: "text-[rgb(103,232,249)]",
                        tabBg: "rgba(6,182,212,0.15)",
                        tabBgMuted: "rgba(6,182,212,0.1)",
                        tabBgSolid: "rgba(6,182,212,1)",
                        shadow: "shadow-[0_6px_18px_rgba(6,182,212,0.25)]",
                        focusDot: "bg-cyan-400/60"
                    },
                    micCard: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
                    sliderProgress: "rgba(34,211,238,0.7)",
                    transcript: {
                        speakerText: "text-cyan-300",
                        timeButton: "bg-cyan-500/20 text-cyan-200",
                        bubbleBg: "rgba(6, 182, 212, 0.1)",
                        bubbleBorder: "border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
                    }
                },
                model_approach: {
                    eval: {
                        gradientSoft: "bg-[rgba(139,92,246,0.12)]",
                        gradientStrong: "bg-[rgba(139,92,246,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(139,92,246,0.15)] to-transparent",
                        border: "border-[rgba(139,92,246,0.5)]",
                        borderActive: "border-[rgba(139,92,246,0.4)]",
                        borderHover: "group-hover:border-[rgba(139,92,246,0.50)]",
                        iconBorder: "border-[rgba(139,92,246,0.4)]",
                        textActive: "text-[rgb(196,181,253)]",
                        tabBg: "rgba(139,92,246,0.15)",
                        tabBgMuted: "rgba(139,92,246,0.1)",
                        tabBgSolid: "rgba(139,92,246,1)",
                        shadow: "shadow-[0_6px_18px_rgba(139,92,246,0.25)]",
                        focusDot: "bg-violet-400/60"
                    },
                    micCard: "bg-violet-500/10 border-violet-500/20 text-violet-300",
                    sliderProgress: "rgba(167,139,250,0.7)",
                    transcript: {
                        speakerText: "text-violet-300",
                        timeButton: "bg-violet-500/20 text-violet-200",
                        bubbleBg: "rgba(139, 92, 246, 0.1)",
                        bubbleBorder: "border-violet-400/30 shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                    }
                },
                breakdown: {
                    eval: {
                        gradientSoft: "bg-[rgba(245,158,11,0.12)]",
                        gradientStrong: "bg-[rgba(245,158,11,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(245,158,11,0.15)] to-transparent",
                        border: "border-[rgba(245,158,11,0.5)]",
                        borderActive: "border-[rgba(245,158,11,0.4)]",
                        borderHover: "group-hover:border-[rgba(245,158,11,0.50)]",
                        iconBorder: "border-[rgba(245,158,11,0.4)]",
                        textActive: "text-[rgb(253,224,71)]",
                        tabBg: "rgba(245,158,11,0.15)",
                        tabBgMuted: "rgba(245,158,11,0.1)",
                        tabBgSolid: "rgba(245,158,11,1)",
                        shadow: "shadow-[0_6px_18px_rgba(245,158,11,0.25)]",
                        focusDot: "bg-amber-400/60"
                    },
                    micCard: "bg-amber-500/10 border-amber-500/20 text-amber-400",
                    sliderProgress: "rgba(251,191,36,0.7)",
                    transcript: {
                        speakerText: "text-amber-400",
                        timeButton: "bg-amber-500/20 text-amber-300",
                        bubbleBg: "rgba(245, 158, 11, 0.1)",
                        bubbleBorder: "border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.1)]"
                    }
                },
                puzzles: {
                    eval: {
                        gradientSoft: "bg-[rgba(249,115,22,0.12)]",
                        gradientStrong: "bg-[rgba(249,115,22,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(249,115,22,0.15)] to-transparent",
                        border: "border-[rgba(249,115,22,0.5)]",
                        borderActive: "border-[rgba(249,115,22,0.4)]",
                        borderHover: "group-hover:border-[rgba(249,115,22,0.50)]",
                        iconBorder: "border-[rgba(249,115,22,0.4)]",
                        textActive: "text-[rgb(253,186,116)]",
                        tabBg: "rgba(249,115,22,0.15)",
                        tabBgMuted: "rgba(249,115,22,0.1)",
                        tabBgSolid: "rgba(249,115,22,1)",
                        shadow: "shadow-[0_6px_18px_rgba(249,115,22,0.25)]",
                        focusDot: "bg-orange-400/60"
                    },
                    micCard: "bg-orange-500/10 border-orange-500/20 text-orange-300",
                    sliderProgress: "rgba(251,146,60,0.7)",
                    transcript: {
                        speakerText: "text-orange-300",
                        timeButton: "bg-orange-500/20 text-orange-200",
                        bubbleBg: "rgba(249, 115, 22, 0.1)",
                        bubbleBorder: "border-orange-400/30 shadow-[0_0_20px_rgba(249,115,22,0.1)]"
                    }
                },
                puzzle_solution: {
                    eval: {
                        gradientSoft: "bg-[rgba(168,85,247,0.12)]",
                        gradientStrong: "bg-[rgba(168,85,247,0.7)]",
                        pillGradient: "bg-gradient-to-r from-[rgba(168,85,247,0.15)] to-transparent",
                        border: "border-[rgba(168,85,247,0.5)]",
                        borderActive: "border-[rgba(168,85,247,0.4)]",
                        borderHover: "group-hover:border-[rgba(168,85,247,0.50)]",
                        iconBorder: "border-[rgba(168,85,247,0.4)]",
                        textActive: "text-[rgb(216,180,254)]",
                        tabBg: "rgba(168,85,247,0.15)",
                        tabBgMuted: "rgba(168,85,247,0.1)",
                        tabBgSolid: "rgba(168,85,247,1)",
                        shadow: "shadow-[0_6px_18px_rgba(168,85,247,0.25)]",
                        focusDot: "bg-purple-400/60"
                    },
                    micCard: "bg-purple-500/10 border-purple-500/20 text-purple-400",
                    sliderProgress: "rgba(192,132,252,0.7)",
                    transcript: {
                        speakerText: "text-purple-400",
                        timeButton: "bg-purple-500/20 text-purple-300",
                        bubbleBg: "rgba(168, 85, 247, 0.1)",
                        bubbleBorder: "border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
                    }
                }
            }
        },
        74069: (e, t, r) => {
            r.d(t, {
                f: () => n
            });
            var a = r(95155),
                s = r(12115);

            function n(e) {
                let {
                    children: t,
                    className: r,
                    innerClassName: n,
                    topOffset: i = 32,
                    bottomOffset: l = 32,
                    minWidth: o = 1024
                } = e, c = (0, s.useRef)(null), d = (0, s.useRef)(null);
                return (0, s.useEffect)(() => {
                    let e = c.current,
                        t = d.current;
                    if (!e || !t) return;
                    let r = window.matchMedia("(min-width: ".concat(o, "px)")),
                        a = function(e) {
                            var t;
                            for (let r = null != (t = null == e ? void 0 : e.parentElement) ? t : null; r && r !== document.body; r = r.parentElement) {
                                let e = getComputedStyle(r).overflowY;
                                if ("auto" === e || "scroll" === e) return r
                            }
                            return null
                        }(e),
                        s = null != a ? a : window,
                        n = () => a ? a.scrollTop : window.scrollY,
                        u = 0,
                        h = n(),
                        x = !1,
                        m = null,
                        b = e => {
                            e !== u && (t.style.transform = "translateY(".concat(e, "px)"), u = e)
                        },
                        p = () => {
                            var s, o, c;
                            let d;
                            if (m = null, !r.matches) {
                                b(0), h = n(), x = !1;
                                return
                            }
                            let p = n(),
                                g = p - h;
                            h = p;
                            let f = null == a ? void 0 : a.getBoundingClientRect(),
                                w = null != (s = null == f ? void 0 : f.top) ? s : 0,
                                v = null != (o = null == f ? void 0 : f.height) ? o : window.innerHeight,
                                j = e.getBoundingClientRect(),
                                y = j.top - w,
                                N = j.bottom - w,
                                k = j.height,
                                _ = t.getBoundingClientRect().height,
                                A = Math.max(l, Math.max(0, (null != (c = null == a ? void 0 : a.scrollHeight) ? c : document.documentElement.scrollHeight) - (p + N))),
                                z = k - _;
                            if (z <= 0) return void b(0);
                            if (_ <= v - i - l || !x) d = Math.max(i, y), x = !0;
                            else if (d = y + u, g > 0) {
                                let e = v - A - _;
                                d < e && (d = e)
                            } else g < 0 && d > i && (d = i);
                            let S = y + z;
                            d < y ? d = y : d > S && (d = S), b(d - y)
                        },
                        g = () => {
                            null == m && (m = requestAnimationFrame(p))
                        };
                    s.addEventListener("scroll", g, {
                        passive: !0
                    }), window.addEventListener("resize", g), r.addEventListener("change", g);
                    let f = new ResizeObserver(g);
                    return f.observe(t), f.observe(e), p(), () => {
                        s.removeEventListener("scroll", g), window.removeEventListener("resize", g), r.removeEventListener("change", g), f.disconnect(), null != m && cancelAnimationFrame(m)
                    }
                }, [i, l, o]), (0, a.jsx)("div", {
                    ref: c,
                    className: r,
                    children: (0, a.jsx)("div", {
                        ref: d,
                        className: n,
                        style: {
                            willChange: "transform",
                            display: "flow-root"
                        },
                        children: t
                    })
                })
            }
        },
        79947: (e, t, r) => {
            function a(e) {
                let t = [];
                for (let s of e.interview_transcript) {
                    var r, a;
                    let e, n = null == s ? void 0 : s.timestamp,
                        i = String(null != (r = null == s ? void 0 : s.speaker) ? r : "").trim(),
                        l = String(null != (a = null == s ? void 0 : s.text) ? a : "").trim();
                    if (!l) continue;
                    let o = null;
                    if ("number" == typeof n && isFinite(n)) o = new Date(1e3 * n), e = n;
                    else {
                        let e = String(null != n ? n : "").trim();
                        if (e) {
                            let t = new Date(e);
                            o = isNaN(t.getTime()) ? null : t
                        }
                    }
                    let c = i.toLowerCase().startsWith("interviewer") ? "interviewer" : "user";
                    t.push({
                        role: c,
                        speaker: i || null,
                        at: o,
                        offsetSeconds: e,
                        text: l
                    })
                }
                return t
            }

            function s(e) {
                var t, r;
                let a = e.replace(/\r\n/g, "\n"),
                    s = a.split("\n"),
                    n = null != (r = null == (t = s[0]) ? void 0 : t.trim()) ? r : "";
                return n.startsWith("# language:") ? {
                    language: n.replace(/^# language:\s*/i, "").trim() || null,
                    body: s.slice(1).join("\n").replace(/\n$/, "")
                } : {
                    language: null,
                    body: a.replace(/\n$/, "")
                }
            }
            r.d(t, {
                C: () => i,
                Fz: () => s,
                wh: () => a
            });
            let n = {
                wrong_answer: !0,
                runtime_error: !0,
                time_limit: !0,
                memory_limit: !0,
                skipped: !0
            };

            function i(e) {
                let t;
                try {
                    t = JSON.parse(e)
                } catch (e) {
                    return null
                }
                if (!t || "object" != typeof t) return null;
                let r = t.summary;
                if (!r || "object" != typeof r) return null;
                let a = "string" == typeof r.runId ? r.runId : null,
                    s = "string" == typeof r.language ? r.language : null,
                    i = "number" == typeof r.codeVersion ? r.codeVersion : null,
                    l = "string" == typeof r.startedAt ? r.startedAt : null,
                    o = "number" == typeof r.totalDurationMs ? r.totalDurationMs : null,
                    c = "boolean" == typeof r.compileOk ? r.compileOk : null,
                    d = "boolean" == typeof r.runtimeOk ? r.runtimeOk : null,
                    u = "number" == typeof r.testsPassed ? r.testsPassed : null,
                    h = "number" == typeof r.testsTotal ? r.testsTotal : null,
                    x = Array.isArray(r.perTest) ? r.perTest : null;
                if (null == a || null == s || null == i || null == l || null == o || null == c || null == d || null == u || null == h || null == x) return null;
                let m = [];
                for (let e of x) {
                    if (!e || "object" != typeof e) continue;
                    let t = "string" == typeof e.id ? e.id : null;
                    if (null != t) {
                        if (!0 === e.passed) {
                            let r = "number" == typeof e.durationMs ? e.durationMs : null;
                            m.push({
                                id: t,
                                status: "passed",
                                durationMs: r
                            });
                            continue
                        }
                        if (!1 === e.passed) {
                            var b;
                            if (!("string" == typeof(b = e.reason) && Object.hasOwn(n, b))) continue;
                            m.push({
                                id: t,
                                status: e.reason,
                                durationMs: null
                            })
                        }
                    }
                }
                return {
                    runId: a,
                    language: s,
                    codeVersion: i,
                    startedAt: l,
                    totalDurationMs: o,
                    compileOk: c,
                    runtimeOk: d,
                    testsPassed: u,
                    testsTotal: h,
                    tests: m
                }
            }
        },
        84745: (e, t, r) => {
            r.d(t, {
                U: () => o
            });
            var a = r(95155),
                s = r(12115),
                n = r(67812),
                i = r(64269);
            let l = {
                start: "left-0",
                center: "left-1/2 -translate-x-1/2",
                end: "right-0"
            };

            function o(e) {
                let {
                    text: t,
                    label: r,
                    align: o = "start",
                    anchorToParent: c = !1,
                    panelClassName: d,
                    className: u,
                    children: h,
                    triggerClassName: x
                } = e, [m, b] = (0, s.useState)(!1), p = (0, s.useId)();
                return (0, a.jsxs)("span", {
                    className: (0, i.cn)(c ? "inline-flex" : "relative inline-flex", u),
                    onMouseEnter: () => b(!0),
                    onMouseLeave: () => b(!1),
                    children: [(0, a.jsx)("button", {
                        type: "button",
                        className: h ? (0, i.cn)("focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30", x) : "translate-y-px text-white/30 hover:text-white/60 transition-colors rounded p-0.5 -m-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30",
                        "aria-label": h || null != r ? r : "More info",
                        "aria-describedby": m ? p : void 0,
                        onFocus: () => b(!0),
                        onBlur: () => b(!1),
                        children: null != h ? h : (0, a.jsx)(n.A, {
                            size: 14,
                            stroke: 1.8
                        })
                    }), m && (0, a.jsx)("div", {
                        id: p,
                        role: "tooltip",
                        className: (0, i.cn)("absolute top-full z-30 pt-2 w-max max-w-[min(18rem,calc(100vw-3rem))]", l[o], d),
                        children: (0, a.jsx)("div", {
                            className: "whitespace-pre-line p-3 rounded-lg bg-black/95 border border-white/15 text-xs leading-relaxed text-white/75 shadow-xl backdrop-blur-md",
                            children: t
                        })
                    })]
                })
            }
        },
        98599: (e, t, r) => {
            r.d(t, {
                e: () => tL
            });
            var a = r(95155),
                s = r(12115),
                n = r(46980),
                i = r(71044),
                l = r(53387),
                o = r(66441),
                c = r(61306),
                d = r(26497),
                u = r(93759),
                h = r(83372),
                x = r(19907),
                m = r(77252),
                b = r(27585),
                p = r(83818),
                g = r(49398),
                f = r(69424),
                w = r(34620),
                v = r(44191),
                j = r(58083),
                y = r(68724),
                N = r(26337),
                k = r(10254),
                _ = r(60252),
                A = r(86324),
                z = r(19758),
                S = r(5376),
                C = r(35440),
                E = r(47185),
                B = r(13175),
                T = r(47549),
                M = r(27559),
                P = r(99099);

            function q(e) {
                let {
                    defaultOpen: t = !1,
                    forceOpen: r,
                    delay: n = 0,
                    header: i,
                    children: l,
                    headerClassName: o = "items-start p-6",
                    bodyClassName: u = "px-6 pb-6 pt-2",
                    chevronSize: h = 20,
                    chevronClassName: x
                } = e, [m, b] = (0, s.useState)(t), p = (0, s.useRef)(null);
                return (0, s.useEffect)(() => {
                    if (r) {
                        b(!0);
                        let e = setTimeout(() => {
                            var e;
                            null == (e = p.current) || e.scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                            })
                        }, 100);
                        return () => clearTimeout(e)
                    }
                }, [r]), (0, a.jsxs)(c.PY1.div, {
                    ref: p,
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: n
                    },
                    className: "rounded-2xl border bg-gradient-to-br from-white/[0.06] via-transparent to-transparent ".concat(m ? "border-white/10" : "border-white/5", " overflow-hidden transition-all duration-300 group hover:border-white/10 hover:bg-white/[0.01] hover:shadow-[0_4px_24px_rgb(var(--hg-fg-ch,255_255_255)/0.015)]"),
                    children: [(0, a.jsxs)("div", {
                        role: "button",
                        tabIndex: 0,
                        "aria-expanded": m,
                        onClick: () => b(e => !e),
                        onKeyDown: e => {
                            ("Enter" === e.key || " " === e.key) && (e.preventDefault(), b(e => !e))
                        },
                        className: "w-full flex gap-4 cursor-pointer select-none transition-colors text-left ".concat(o),
                        children: [i(m), (0, a.jsx)(P.A, {
                            size: h,
                            className: "text-white/20 group-hover:text-white/40 shrink-0 transition-all duration-300 ".concat(m ? "rotate-180" : "", " ").concat(null != x ? x : "")
                        })]
                    }), (0, a.jsx)(d.N, {
                        initial: !1,
                        children: m && (0, a.jsx)(c.PY1.div, {
                            initial: {
                                height: 0,
                                opacity: 0
                            },
                            animate: {
                                height: "auto",
                                opacity: 1
                            },
                            exit: {
                                height: 0,
                                opacity: 0
                            },
                            transition: {
                                duration: .3,
                                ease: [.16, 1, .3, 1]
                            },
                            children: (0, a.jsx)("div", {
                                className: u,
                                children: l
                            })
                        }, "body")
                    })]
                })
            }

            function I(e) {
                let t = e.trimStart();
                return t ? e.slice(0, e.length - t.length) + t.charAt(0).toUpperCase() + t.slice(1) : e
            }
            var L = r(26545),
                R = r(47992),
                O = r(8234),
                D = r(93055);

            function F(e) {
                let {
                    summary: t
                } = e;
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent overflow-hidden transition-all duration-300 group hover:border-white/10 hover:bg-white/[0.01] hover:shadow-[0_4px_24px_rgb(var(--hg-fg-ch,255_255_255)/0.015)] px-6 pt-5 pb-6",
                    children: [(0, a.jsx)("h4", {
                        className: "text-base font-bold text-white/90 mb-3",
                        children: "Overview"
                    }), (0, a.jsx)("p", {
                        className: "text-sm leading-relaxed text-white/60",
                        children: t
                    })]
                })
            }
            var Y = r(68595);

            function H(e) {
                let {
                    heading: t,
                    items: r,
                    bullet: s = (0, a.jsx)(Y.A, {
                        size: 16,
                        strokeWidth: 2.5
                    }),
                    delay: n = 0,
                    className: i
                } = e;
                return r && 0 !== r.length ? (0, a.jsx)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: n
                    },
                    className: "rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent overflow-hidden transition-all duration-300 group hover:border-white/10 hover:bg-white/[0.01] hover:shadow-[0_4px_24px_rgb(var(--hg-fg-ch,255_255_255)/0.015)]" + (i ? " ".concat(i) : ""),
                    children: (0, a.jsxs)("div", {
                        className: "p-6",
                        children: [(0, a.jsx)("h4", {
                            className: "text-base font-bold text-white/90 mb-4",
                            children: t
                        }), (0, a.jsx)("div", {
                            className: "flex flex-col gap-4",
                            children: r.map((e, t) => (0, a.jsxs)("div", {
                                className: "flex gap-3",
                                children: [(0, a.jsx)("span", {
                                    className: "mt-1 shrink-0 text-white/30",
                                    "aria-hidden": !0,
                                    children: s
                                }), (0, a.jsxs)("div", {
                                    className: "min-w-0",
                                    children: [(0, a.jsx)("p", {
                                        className: "text-base font-medium text-white/80 whitespace-pre-wrap",
                                        children: e.title
                                    }), e.body && (0, a.jsx)("p", {
                                        className: "mt-1 text-sm text-white/40 whitespace-pre-wrap",
                                        children: e.body
                                    })]
                                })]
                            }, t))
                        })]
                    })
                }) : null
            }
            var W = r(67812),
                G = r(33469),
                Q = r(49319);
            let U = /\{\{cite:([\d.]+):([\s\S]*?)\}\}/g;

            function K(e) {
                let t = [],
                    r = 0;
                for (let a of e.matchAll(U)) {
                    let s = a.index;
                    s > r && t.push({
                        type: "text",
                        content: e.slice(r, s)
                    });
                    let n = parseFloat(a[1]);
                    t.push({
                        type: "citation",
                        text: a[2],
                        timestamp: Number.isFinite(n) ? n : 0
                    }), r = s + a[0].length
                }
                return r < e.length && t.push({
                    type: "text",
                    content: e.slice(r)
                }), t
            }

            function J(e) {
                return K(e).map(e => "citation" === e.type ? "“".concat(e.text, "”") : e.content).join("")
            }
            let V = /\{\{cite:[\d.]+:[\s\S]*?\}\}/;

            function X(e) {
                let {
                    seconds: t
                } = e, {
                    seekTo: r
                } = (0, G.n)();
                return (0, a.jsx)("button", {
                    type: "button",
                    onClick: () => r(t),
                    className: "inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-white/30 hover:text-white/60 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer ml-1",
                    children: (0, Q.Z2)(t)
                })
            }

            function Z(e) {
                let {
                    text: t,
                    timestamp: r
                } = e, {
                    seekTo: s
                } = (0, G.n)();
                return (0, a.jsxs)("span", {
                    role: "button",
                    tabIndex: 0,
                    onClick: () => s(r),
                    onKeyDown: e => {
                        ("Enter" === e.key || " " === e.key) && s(r)
                    },
                    className: "text-white/90 font-medium italic bg-white/5 px-1 rounded border border-white/5 mx-0.5 cursor-pointer hover:bg-white/10 hover:border-white/15 transition-all",
                    children: ["“", t, "”"]
                })
            }

            function $(e) {
                let {
                    references: t
                } = e;
                return t && 0 !== t.length ? (0, a.jsx)("span", {
                    className: "inline-flex items-center gap-0.5 ml-1",
                    children: t.map((e, t) => (0, a.jsx)(X, {
                        seconds: e.timestamp
                    }, t))
                }) : null
            }

            function ee(e) {
                let {
                    text: t,
                    className: r,
                    references: s
                } = e;
                if (V.test(t)) {
                    let e = K(t);
                    return (0, a.jsxs)("p", {
                        className: "whitespace-pre-wrap ".concat(null != r ? r : ""),
                        children: [e.map((e, t) => "citation" === e.type ? (0, a.jsx)(Z, {
                            text: e.text,
                            timestamp: e.timestamp
                        }, t) : (0, a.jsx)("span", {
                            children: e.content
                        }, t)), (0, a.jsx)($, {
                            references: s
                        })]
                    })
                }
                let n = t.split(/(".*?")/g);
                return (0, a.jsxs)("p", {
                    className: "whitespace-pre-wrap ".concat(null != r ? r : ""),
                    children: [n.map((e, t) => e.startsWith('"') && e.endsWith('"') ? (0, a.jsx)("span", {
                        className: "text-white/90 font-medium italic bg-white/5 px-1 rounded border border-white/5 mx-0.5",
                        children: e
                    }, t) : (0, a.jsx)("span", {
                        children: e
                    }, t)), (0, a.jsx)($, {
                        references: s
                    })]
                })
            }

            function et(e) {
                let {
                    score: t,
                    open: r,
                    tabType: s
                } = e;
                return (0, a.jsxs)("div", {
                    className: "mt-0.5 flex shrink-0 items-baseline gap-0.5 tabular-nums",
                    "aria-label": "Score ".concat(t.toFixed(1), " out of 5"),
                    children: [(0, a.jsx)("span", {
                        className: "text-lg font-bold leading-5 transition-colors duration-500 ".concat(r ? i.x[s].eval.textActive : "text-white/40 group-hover:text-white/70"),
                        children: t.toFixed(1)
                    }), (0, a.jsx)("span", {
                        className: "text-[11px] font-medium text-white/25",
                        children: "/5"
                    })]
                })
            }

            function er(e) {
                let {
                    category: t,
                    index: r,
                    forceExpand: n,
                    tabType: l,
                    icon: o,
                    bestPractice: u
                } = e, [x, m] = (0, s.useState)(!1), b = i.x[l].eval;
                return (0, a.jsxs)(q, {
                    defaultOpen: 0 === r,
                    forceOpen: n,
                    delay: .1 * r,
                    headerClassName: "items-start p-6",
                    bodyClassName: "px-6 pb-6 pt-2",
                    chevronClassName: "mt-1",
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "mt-1 p-2 rounded-lg ".concat(e ? "".concat(b.gradientSoft, " ").concat(b.textActive, " border ").concat(b.iconBorder) : "bg-white/5 text-white/40", " group-hover:text-white transition-all"),
                            children: null != o ? o : (0, a.jsx)(h.A, {
                                size: 18
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex-1 min-w-0",
                            children: [(0, a.jsx)("h4", {
                                className: "text-base font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: t.category_name
                            }), (0, a.jsx)("p", {
                                className: "mt-2 text-sm leading-relaxed ".concat(e ? "text-white/70" : "text-white/40", " transition-colors group-hover:text-white/60"),
                                children: t.assessment_summary
                            })]
                        }), (0, a.jsx)(et, {
                            score: t.score,
                            open: e,
                            tabType: l
                        })]
                    }),
                    children: [(0, a.jsx)("div", {
                        className: "h-px bg-white/5 mb-6"
                    }), u && (0, a.jsxs)("div", {
                        className: "mb-5",
                        children: [(0, a.jsxs)("button", {
                            type: "button",
                            onClick: e => {
                                e.stopPropagation(), m(e => !e)
                            },
                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-white/30 hover:text-white/60 transition-colors",
                            children: [(0, a.jsx)(W.A, {
                                size: 14
                            }), (0, a.jsx)("span", {
                                children: "Why this matters"
                            }), (0, a.jsx)(P.A, {
                                size: 12,
                                className: "transition-transform duration-200 ".concat(x ? "rotate-180" : "")
                            })]
                        }), (0, a.jsx)(d.N, {
                            initial: !1,
                            children: x && (0, a.jsx)(c.PY1.div, {
                                initial: {
                                    height: 0,
                                    opacity: 0
                                },
                                animate: {
                                    height: "auto",
                                    opacity: 1
                                },
                                exit: {
                                    height: 0,
                                    opacity: 0
                                },
                                transition: {
                                    duration: .25,
                                    ease: [.16, 1, .3, 1]
                                },
                                children: (0, a.jsx)("p", {
                                    className: "mt-3 text-sm leading-relaxed text-white/30 border-l-2 border-white/10 pl-4",
                                    children: u
                                })
                            })
                        })]
                    }), (0, a.jsx)(ee, {
                        text: t.assessment,
                        className: "text-sm leading-relaxed text-white/70",
                        references: t.references
                    })]
                })
            }
            let ea = {
                    problem_comprehension: "Before proposing any solution, restating the problem in your own words and asking about constraints (input size, character set, empty input) takes 15 seconds and virtually eliminates the risk of solving the wrong problem. Interviewers at top companies actively look for this — it is one of the clearest signals that a candidate thinks before they act. Even when you are confident you understand the problem, verbalizing it gives the interviewer confidence too.",
                    example_walkthrough: "Working through 1–2 examples by hand before writing any solution helps you spot patterns, understand the structure of the problem, and catch misunderstandings early. It also gives the interviewer a window into how you think. Many candidates skip this and lose 5–10 minutes solving a problem they misunderstood.",
                    solution_progression: "Starting with a brute force solution — even if you already know the optimal one — demonstrates structured thinking and gives you a safety net. Interviewers want to see that you can generate a working solution before optimizing it. Jumping to the optimal solution is risky: if you get stuck, you have nothing to fall back on. The ideal flow is: brute force → identify the bottleneck → optimize that bottleneck.",
                    complexity_analysis: 'Stating time and space complexity is not a formality — it is proof that you understand why your solution works at scale. Interviewers specifically listen for whether you can justify your complexity, not just state it. Saying "O(N)" without explaining why is incomplete. Saying "each element is visited at most twice by the two pointers, so it is O(N)" is what separates strong candidates.',
                    edge_cases: 'Proactively discussing edge cases shows the interviewer you think about robustness, not just the happy path. It is also your last chance to catch bugs before "submitting." Strong candidates trace their solution through at least one edge case (empty input, single character, all identical characters) and one normal case — the equivalent of writing test cases before running code.',
                    communication: "In a voice-based DSA interview, thinking aloud is not optional — it is the interview. The interviewer cannot see your code or your mental whiteboard. If you go silent for 30 seconds, the interviewer has no signal. Narrating your thought process — even when you are stuck — lets the interviewer give you credit for partial progress and offer targeted hints."
                },
                es = {
                    problem_comprehension: (0, a.jsx)(L.A, {
                        size: 18
                    }),
                    example_walkthrough: (0, a.jsx)(T.A, {
                        size: 18
                    }),
                    solution_progression: (0, a.jsx)(R.A, {
                        size: 18
                    }),
                    complexity_analysis: (0, a.jsx)(O.A, {
                        size: 18
                    }),
                    edge_cases: (0, a.jsx)(D.A, {
                        size: 18
                    }),
                    communication: (0, a.jsx)(E.A, {
                        size: 18
                    })
                };

            function en(e) {
                let {
                    focusAreas: t
                } = e;
                return (0, a.jsx)(H, {
                    heading: "What to Focus On Next",
                    items: (null != t ? t : []).map(e => ({
                        title: e.recommendation,
                        body: e.reason
                    })),
                    delay: .7
                })
            }

            function ei(e) {
                let {
                    categories: t,
                    overallSummary: r,
                    focusAreas: s,
                    forceExpandCategory: n
                } = e;
                return (0, a.jsxs)("div", {
                    className: "grid grid-cols-1 gap-4",
                    children: [r && (0, a.jsx)(F, {
                        summary: r
                    }), t.map((e, t) => {
                        var r;
                        return (0, a.jsx)(er, {
                            category: e,
                            index: t,
                            forceExpand: n === e.category_name,
                            tabType: "dsa",
                            icon: null != (r = es[e.best_practice_key]) ? r : (0, a.jsx)(h.A, {
                                size: 18
                            }),
                            bestPractice: ea[e.best_practice_key]
                        }, e.best_practice_key)
                    }), (0, a.jsx)(en, {
                        focusAreas: s
                    })]
                })
            }
            var el = r(47511),
                eo = r(59724),
                ec = r(42384);
            let ed = {
                    problem_framing: "Before touching numbers, the strongest candidates spend 15-20 seconds pinning down what they are actually estimating: the unit (revenue vs. units vs. people), the geography, and the time frame. Confirming scope out loud — and separating what you need to clarify from what you will simply assume — eliminates the most expensive failure mode in estimation: confidently solving the wrong problem.",
                    structure_approach: "Laying out a clear, MECE driver tree before plugging in any number is the single highest-signal behaviour in a guesstimate. It shows the interviewer the shape of your answer up front and gives you a scaffold to reason inside. Choosing the approach that fits the problem — a population funnel, a bottom-up build, a capacity model, a replacement cycle — and, when time allows, triangulating with a second route is what separates a structured thinker from someone improvising arithmetic.",
                    assumptions_judgment: "Every estimate is only as defensible as its inputs. State each assumption out loud, anchor it to something real (a population, a penetration rate, a price you can justify), and round to clean numbers. For durable goods, separate replacement demand from first-time buyers. Crucially, flag which assumption your answer is most sensitive to — knowing where the leverage sits is the mark of real quantitative judgment.",
                    quant_execution: "Narrate the arithmetic instead of going silent, keep the numbers round, and track your units so a factor-of-ten slip never sneaks through. A small arithmetic error on a sound structure is easily forgiven; what interviewers cannot assess is silent mental math they could not follow. Thinking in orders of magnitude keeps the calculation both fast and checkable.",
                    sanity_validation: 'A number without a gut-check is incomplete. Pause at the end to ask "is this plausible?" — compare against a known anchor or a second approach, and if it looks off, isolate the one assumption likely responsible rather than restarting. A deliberate validation loop is the cheapest way to catch an off assumption and signals real judgment.',
                    communication_synthesis: 'How you communicate the reasoning is graded as heavily as the reasoning itself. Think aloud so the interviewer can follow your structure, lead with a headline answer rather than burying it, flag the assumption you are least sure about, and close with the "so what" — what the number means for a decision-maker. Synthesis is what turns a calculation into an answer an executive could act on.',
                    structuring_approach: "Laying out a clear, MECE driver tree before plugging in any number is the single highest-signal behaviour in a guesstimate. It shows the interviewer the shape of your answer up front and gives you a scaffold to reason inside. Consciously choosing your approach — and, when time allows, triangulating with a second route — is what separates a structured thinker from someone improvising arithmetic.",
                    math_arithmetic: "Narrate the arithmetic instead of going silent, keep the numbers round, and track your units so a factor-of-ten slip never sneaks through. A small arithmetic error on a sound structure is easily forgiven; what interviewers cannot assess is silent mental math they could not follow. Thinking in orders of magnitude keeps the calculation both fast and checkable.",
                    sanity_implication: 'A number without a gut-check is incomplete. Pause at the end to ask "is this plausible?" — compare against a known anchor or a second approach, and if it looks off, isolate the one assumption likely responsible rather than restarting. Then close with the "so what": what the figure implies. That final loop is what turns a calculation into an answer.'
                },
                eu = {
                    problem_framing: (0, a.jsx)(el.A, {
                        size: 18
                    }),
                    structure_approach: (0, a.jsx)(B.A, {
                        size: 18
                    }),
                    assumptions_judgment: (0, a.jsx)(eo.A, {
                        size: 18
                    }),
                    quant_execution: (0, a.jsx)(O.A, {
                        size: 18
                    }),
                    sanity_validation: (0, a.jsx)(k.A, {
                        size: 18
                    }),
                    communication_synthesis: (0, a.jsx)(ec.A, {
                        size: 18
                    }),
                    structuring_approach: (0, a.jsx)(B.A, {
                        size: 18
                    }),
                    math_arithmetic: (0, a.jsx)(O.A, {
                        size: 18
                    }),
                    sanity_implication: (0, a.jsx)(k.A, {
                        size: 18
                    })
                },
                eh = {
                    structure_approach: 25,
                    assumptions_judgment: 20,
                    communication_synthesis: 20,
                    problem_framing: 15,
                    quant_execution: 10,
                    sanity_validation: 10,
                    structuring_approach: 25,
                    math_arithmetic: 10,
                    sanity_implication: 10
                };

            function ex(e) {
                let {
                    score: t
                } = e, r = t >= 4.3 ? {
                    label: "Exceptional",
                    blurb: "A polished, interview-ready performance — structured, well-reasoned, and clearly communicated.",
                    tone: "text-emerald-300"
                } : t >= 3.7 ? {
                    label: "Strong",
                    blurb: "A solid, well-structured answer. A few refinements would take it to the very top.",
                    tone: "text-cyan-300"
                } : t >= 3 ? {
                    label: "Solid",
                    blurb: "The fundamentals are there; tightening your structure, assumptions, or synthesis is the next step.",
                    tone: "text-sky-300"
                } : t >= 2 ? {
                    label: "Developing",
                    blurb: "Some good instincts, but the reasoning process needs more structure to be interview-ready.",
                    tone: "text-amber-300"
                } : {
                    label: "Needs work",
                    blurb: "Focus on the basics: scope the problem, structure it before you calculate, and reason out loud.",
                    tone: "text-rose-300"
                };
                return (0, a.jsx)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent overflow-hidden transition-all duration-300 hover:border-white/10",
                    children: (0, a.jsxs)("div", {
                        className: "flex items-center gap-5 p-6",
                        children: [(0, a.jsxs)("div", {
                            className: "flex shrink-0 flex-col items-center justify-center",
                            children: [(0, a.jsx)("span", {
                                className: "text-4xl font-bold leading-none ".concat(r.tone),
                                children: t.toFixed(1)
                            }), (0, a.jsx)("span", {
                                className: "mt-1 text-xs font-medium text-white/30",
                                children: "/ 5"
                            })]
                        }), (0, a.jsx)("div", {
                            className: "h-14 w-px bg-white/10"
                        }), (0, a.jsxs)("div", {
                            className: "min-w-0",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [(0, a.jsx)("span", {
                                    className: "text-base font-bold ".concat(r.tone),
                                    children: r.label
                                }), (0, a.jsx)("span", {
                                    className: "inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/40",
                                    children: "Weighted across 6 axes"
                                })]
                            }), (0, a.jsx)("p", {
                                className: "mt-1.5 text-sm leading-relaxed text-white/50",
                                children: r.blurb
                            })]
                        })]
                    })
                })
            }

            function em(e) {
                let {
                    focusAreas: t
                } = e;
                return (0, a.jsx)(H, {
                    heading: "What to Focus On Next",
                    items: (null != t ? t : []).map(e => ({
                        title: e.recommendation,
                        body: e.reason
                    })),
                    delay: .7
                })
            }

            function eb(e) {
                let {
                    categories: t,
                    overallSummary: r,
                    focusAreas: s,
                    forceExpandCategory: n
                } = e, i = function(e) {
                    let t = 0,
                        r = 0;
                    for (let a of e) {
                        let e = eh[a.best_practice_key];
                        Number.isFinite(a.score) && Number.isFinite(e) && (t += a.score * e, r += e)
                    }
                    if (0 === r) return null;
                    let a = t / r;
                    return Number.isFinite(a) ? a : null
                }(t);
                return (0, a.jsxs)("div", {
                    className: "grid grid-cols-1 gap-4",
                    children: [null != i && (0, a.jsx)(ex, {
                        score: i
                    }), r && (0, a.jsx)(F, {
                        summary: r
                    }), t.map((e, t) => {
                        var r;
                        return (0, a.jsx)(er, {
                            category: e,
                            index: t,
                            forceExpand: n === e.category_name,
                            tabType: "guesstimate",
                            icon: null != (r = eu[e.best_practice_key]) ? r : (0, a.jsx)(h.A, {
                                size: 18
                            }),
                            bestPractice: ed[e.best_practice_key]
                        }, e.best_practice_key)
                    }), (0, a.jsx)(em, {
                        focusAreas: s
                    })]
                })
            }
            var ep = r(69760);
            let eg = {
                    logical_reasoning: "The heart of every puzzle is a chain of deductions that each follow cleanly from what came before. The strongest solvers state what a fact rules IN and rules OUT before moving on, and never assume the thing they are trying to prove. Slowing down to justify each step — rather than leaping to a plausible-sounding conclusion — is what keeps the whole argument sound.",
                    quantitative_reasoning: "When a puzzle turns on numbers — timings, weighings, counting, parity — narrate the arithmetic out loud and keep the quantities clean. A silent calculation the interviewer cannot follow is worth far less than a slightly rough one they can. Thinking in terms of what must be conserved or counted keeps the math both fast and checkable.",
                    insight_creativity: 'Most classic puzzles hinge on a single reframe — burning a rope from both ends, a parity or colouring argument, using warmth instead of light. Training yourself to ask "is there an invariant here?" or "what am I allowed to do that I haven’t tried?" before grinding through cases is what surfaces that key idea. The insight is the puzzle; everything else is bookkeeping.',
                    structured_approach: "Before guessing, the best solvers lay out the cases, name what they know, and work the problem methodically — tracking what is settled versus still open. Breaking a multi-step puzzle into stages keeps you from flailing and makes it obvious where a hint would actually help. Structure is what turns a hard puzzle from luck into a repeatable method.",
                    thinking_aloud: 'A puzzle interview is really a window into how you think, so narrating your reasoning is half the signal. Signpost where you are ("so now I know X, which means…"), flag what you are unsure about, and make each step followable rather than announcing only a final answer. Clear think-aloud lets an interviewer probe and help — and shows the reasoning even when the answer does not come.',
                    composure_adaptability: "Getting stuck is normal; what matters is staying calm and probing rather than freezing. Treat a hint as a cue to change tack, and when a line of reasoning turns out wrong, abandon it cleanly and try another instead of spiralling. Composure under a hard problem is exactly the trait these rounds are built to develop."
                },
                ef = {
                    logical_reasoning: (0, a.jsx)(g.A, {
                        size: 18
                    }),
                    quantitative_reasoning: (0, a.jsx)(O.A, {
                        size: 18
                    }),
                    insight_creativity: (0, a.jsx)(E.A, {
                        size: 18
                    }),
                    structured_approach: (0, a.jsx)(B.A, {
                        size: 18
                    }),
                    thinking_aloud: (0, a.jsx)(ec.A, {
                        size: 18
                    }),
                    composure_adaptability: (0, a.jsx)(ep.A, {
                        size: 18
                    })
                };

            function ew(e) {
                let {
                    focusAreas: t
                } = e;
                return (0, a.jsx)(H, {
                    heading: "What to Focus On Next",
                    items: (null != t ? t : []).map(e => ({
                        title: e.recommendation,
                        body: e.reason
                    })),
                    delay: .7
                })
            }

            function ev(e) {
                let {
                    categories: t,
                    overallSummary: r,
                    focusAreas: s,
                    forceExpandCategory: n
                } = e;
                return (0, a.jsxs)("div", {
                    className: "grid grid-cols-1 gap-4",
                    children: [r && (0, a.jsx)(F, {
                        summary: r
                    }), t.map((e, t) => {
                        var r;
                        return (0, a.jsx)(er, {
                            category: e,
                            index: t,
                            forceExpand: n === e.category_name,
                            tabType: "puzzles",
                            icon: null != (r = ef[e.best_practice_key]) ? r : (0, a.jsx)(h.A, {
                                size: 18
                            }),
                            bestPractice: eg[e.best_practice_key]
                        }, e.best_practice_key)
                    }), (0, a.jsx)(ew, {
                        focusAreas: s
                    })]
                })
            }
            var ej = r(20998),
                ey = r(64269);
            let eN = {
                    strong: {
                        label: "Strong",
                        tone: "bg-emerald-400/15 text-emerald-300"
                    },
                    solid: {
                        label: "Solid",
                        tone: "bg-sky-400/15 text-sky-300"
                    },
                    borderline: {
                        label: "Borderline",
                        tone: "bg-amber-400/15 text-amber-300"
                    },
                    not_yet: {
                        label: "Not yet",
                        tone: "bg-rose-400/15 text-rose-300"
                    }
                },
                ek = i.x.behavioral.eval,
                e_ = i.x.behavioral.micCard;

            function eA(e) {
                var t, r;
                let {
                    level: s
                } = e, n = s ? eN[s] : void 0;
                return (0, a.jsx)("span", {
                    className: (0, ey.cn)("inline-block w-fit rounded px-1.5 py-px font-mono text-[10px] uppercase tracking-wider", null != (t = null == n ? void 0 : n.tone) ? t : "bg-white/10 text-white/50"),
                    children: null != (r = null == n ? void 0 : n.label) ? r : "Not rated"
                })
            }

            function ez(e) {
                let {
                    text: t
                } = e, r = J(t).split(/\n\s*\n/).filter(e => e.trim());
                return (0, a.jsx)("div", {
                    className: "space-y-3",
                    children: r.map((e, t) => (0, a.jsx)("p", {
                        className: "font-serif text-[15px] leading-relaxed text-white/85",
                        children: (function(e) {
                            let t = [],
                                r = 0;
                            for (let a of e.matchAll(/\{\{blank:([\s\S]*?)\}\}/g)) a.index > r && t.push({
                                type: "text",
                                value: e.slice(r, a.index)
                            }), t.push({
                                type: "blank",
                                value: a[1].trim()
                            }), r = a.index + a[0].length;
                            return r < e.length && t.push({
                                type: "text",
                                value: e.slice(r)
                            }), t
                        })(e).map((e, t) => "blank" === e.type ? (0, a.jsxs)("span", {
                            className: "rounded bg-sky-400/10 p-0.5 text-sky-300 [box-decoration-break:clone]",
                            children: ["[", e.value, "]"]
                        }, t) : (0, a.jsx)("span", {
                            children: e.value
                        }, t))
                    }, t))
                })
            }

            function eS(e) {
                let {
                    title: t,
                    children: r
                } = e;
                return (0, a.jsxs)("div", {
                    className: "relative space-y-2 after:absolute after:-left-[23px] after:top-[15px] after:-bottom-[27px] after:w-px after:bg-white/10 last:after:hidden",
                    children: [(0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className: "absolute -left-[28.5px] top-[3px] h-3 w-3 rounded-full border-2 border-black bg-white/20"
                    }), (0, a.jsx)("p", {
                        className: "text-xs font-semibold uppercase tracking-widest text-white/60",
                        children: t
                    }), r]
                })
            }

            function eC(e) {
                var t;
                let {
                    question: r,
                    index: s,
                    focused: n
                } = e, i = null != (t = r.context_points) ? t : [];
                return (0, a.jsx)(q, {
                    defaultOpen: 0 === s,
                    forceOpen: n,
                    delay: .05 * s,
                    headerClassName: "items-center p-6",
                    bodyClassName: "px-6 pb-8 pt-2",
                    header: e => {
                        var t;
                        return (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)("div", {
                                className: "p-2 rounded-lg ".concat(e ? "".concat(ek.gradientSoft, " ").concat(ek.textActive, " border ").concat(ek.iconBorder) : "bg-white/5 text-white/40", " group-hover:text-white transition-colors duration-300"),
                                children: (0, a.jsx)(N.A, {
                                    size: 18,
                                    stroke: 1.5
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex-1 min-w-0",
                                children: [(0, a.jsxs)("p", {
                                    className: "font-mono text-[11px] uppercase tracking-wider text-white/40",
                                    children: ["Question ", null != (t = r.question_number) ? t : s + 1, r.category_name ? " \xb7 ".concat(r.category_name) : ""]
                                }), r.question && (0, a.jsx)("h4", {
                                    className: "mt-0.5 text-base font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                    children: r.question
                                })]
                            })]
                        })
                    },
                    children: (0, a.jsxs)("div", {
                        className: "space-y-6 pl-[34px]",
                        children: [r.really_asking && (0, a.jsx)(eS, {
                            title: "What it was really asking",
                            children: (0, a.jsx)("p", {
                                className: "text-sm leading-relaxed text-white/70",
                                children: J(r.really_asking)
                            })
                        }), r.assessment && (0, a.jsx)(eS, {
                            title: "What you said",
                            children: (0, a.jsx)(ee, {
                                text: r.assessment,
                                className: "text-sm leading-relaxed text-white/70"
                            })
                        }), i.length > 0 && (0, a.jsx)(eS, {
                            title: "Moments that mattered",
                            children: (0, a.jsx)("ul", {
                                className: "space-y-3",
                                children: i.map((e, t) => (0, a.jsxs)("li", {
                                    className: "relative flex gap-3 after:absolute after:left-[3.5px] after:top-4 after:-bottom-4 after:w-px after:bg-white/15 last:after:hidden",
                                    children: [(0, a.jsx)("span", {
                                        className: (0, ey.cn)("mt-1.5 h-2 w-2 shrink-0 rounded-full", "helped" === e.label ? "bg-emerald-400" : "bg-rose-400"),
                                        "aria-hidden": !0
                                    }), (0, a.jsxs)("div", {
                                        className: "min-w-0",
                                        children: [(0, a.jsx)("p", {
                                            className: (0, ey.cn)("text-[11px] font-semibold uppercase tracking-wider", "helped" === e.label ? "text-emerald-300" : "text-rose-300"),
                                            children: "helped" === e.label ? "Helped" : "Cost you"
                                        }), (0, a.jsx)(ee, {
                                            text: e.observation,
                                            references: e.references,
                                            className: "text-sm leading-relaxed text-white/70"
                                        })]
                                    })]
                                }, t))
                            })
                        }), r.retell && (0, a.jsxs)(eS, {
                            title: "How to retell it",
                            children: [r.retell_note && (0, a.jsx)("p", {
                                className: "text-xs leading-relaxed text-white/50",
                                children: J(r.retell_note)
                            }), (0, a.jsx)("div", {
                                className: "rounded-xl border border-white/5 bg-white/[0.03] p-4",
                                children: (0, a.jsx)(ez, {
                                    text: r.retell
                                })
                            })]
                        }), r.bigger_story && (0, a.jsx)(eS, {
                            title: "A bigger story you’ve already told",
                            children: (0, a.jsx)("p", {
                                className: "text-sm leading-relaxed text-white/70",
                                children: J(r.bigger_story)
                            })
                        })]
                    })
                })
            }

            function eE(e) {
                let {
                    questions: t,
                    onOpenQuestion: r
                } = e;
                return (0, a.jsx)(q, {
                    defaultOpen: !0,
                    headerClassName: "items-center p-6",
                    bodyClassName: "px-6 pb-4 pt-0",
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "p-2 rounded-xl border transition-colors duration-500 ".concat(e ? e_ : "bg-white/5 border-white/10 text-white/40", " group-hover:text-white"),
                            children: (0, a.jsx)(ej.A, {
                                size: 18,
                                stroke: 1.5
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex-1 min-w-0",
                            children: [(0, a.jsx)("h4", {
                                className: "text-base font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: "Competencies"
                            }), (0, a.jsxs)("p", {
                                className: "mt-0.5 text-sm text-white/45",
                                children: [t.length, " ", 1 === t.length ? "competency" : "competencies", " from this round"]
                            })]
                        })]
                    }),
                    children: (0, a.jsx)("ul", {
                        className: "divide-y divide-white/5 border-t border-white/5",
                        children: t.map((e, t) => {
                            var s;
                            return (0, a.jsxs)("li", {
                                className: "grid grid-cols-1 gap-x-5 gap-y-1.5 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]",
                                children: [(0, a.jsxs)("div", {
                                    className: "flex flex-col gap-1.5",
                                    children: [(0, a.jsx)("span", {
                                        className: "text-sm font-semibold text-white/85",
                                        children: e.category_name
                                    }), (0, a.jsx)(eA, {
                                        level: e.level
                                    })]
                                }), (0, a.jsxs)("p", {
                                    className: "text-sm leading-relaxed text-white/60",
                                    children: [e.assessment_summary && J(e.assessment_summary), " ", (0, a.jsxs)("button", {
                                        type: "button",
                                        onClick: () => r(t),
                                        className: "text-white/45 underline underline-offset-2 hover:text-white/80",
                                        children: ["Question ", null != (s = e.question_number) ? s : t + 1]
                                    })]
                                })]
                            }, t)
                        })
                    })
                })
            }

            function eB(e) {
                var t;
                let {
                    evaluation: r
                } = e, n = null != (t = r.evaluation_categories) ? t : [], [i, l] = (0, s.useState)(null);
                return (0, a.jsxs)("div", {
                    className: "grid grid-cols-1 gap-4",
                    children: [r.overall_summary && (0, a.jsx)(F, {
                        summary: J(r.overall_summary)
                    }), n.length > 0 && (0, a.jsx)(eE, {
                        questions: n,
                        onOpenQuestion: e => {
                            l(null), requestAnimationFrame(() => l(e))
                        }
                    }), n.map((e, t) => (0, a.jsx)(eC, {
                        question: e,
                        index: t,
                        focused: i === t
                    }, t))]
                })
            }
            let eT = i.x.puzzle_solution.eval;

            function eM(e) {
                var t, r, s;
                let {
                    question: n
                } = e, {
                    title: i,
                    technique: l,
                    solution: o
                } = n, d = Array.isArray(o.steps) ? o.steps : [];
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "grid grid-cols-1 gap-4",
                    children: [(0, a.jsx)("div", {
                        className: "rounded-2xl border ".concat(eT.borderActive, " bg-black/60 backdrop-blur-xl overflow-hidden"),
                        children: (0, a.jsxs)("div", {
                            className: "p-6",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center gap-3",
                                children: [(0, a.jsx)("div", {
                                    className: "p-2 rounded-lg ".concat(eT.gradientSoft, " ").concat(eT.textActive, " border ").concat(eT.iconBorder, " shrink-0"),
                                    children: (0, a.jsx)(C.A, {
                                        size: 18
                                    })
                                }), (0, a.jsx)("h3", {
                                    className: "flex-1 min-w-0 text-lg font-bold text-white",
                                    children: i
                                })]
                            }), (null == l ? void 0 : l.trim()) && (0, a.jsxs)("div", {
                                className: "mt-4 border-t border-white/5 pt-4",
                                children: [(0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-white/40 block mb-1.5",
                                    children: "Technique"
                                }), (0, a.jsx)("p", {
                                    className: "text-sm leading-relaxed text-white/60",
                                    children: l
                                })]
                            })]
                        })
                    }), (null == (t = o.keyInsight) ? void 0 : t.trim()) && (0, a.jsx)("div", {
                        className: "rounded-2xl border ".concat(eT.border, " ").concat(eT.gradientSoft, " p-6"),
                        children: (0, a.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, a.jsx)("div", {
                                className: "mt-0.5 p-2 rounded-lg bg-black/30 ".concat(eT.textActive, " border ").concat(eT.iconBorder, " shrink-0"),
                                children: (0, a.jsx)(E.A, {
                                    size: 18
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex-1 min-w-0",
                                children: [(0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-white/50 block mb-1.5",
                                    children: "Key insight"
                                }), (0, a.jsx)("p", {
                                    className: "text-sm leading-relaxed text-white/80",
                                    children: o.keyInsight
                                })]
                            })]
                        })
                    }), d.length > 0 && (0, a.jsxs)("div", {
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-3 mb-3",
                            children: [(0, a.jsx)("h3", {
                                className: "text-base font-bold text-white/90",
                                children: "Step by step"
                            }), (0, a.jsxs)("span", {
                                className: "text-xs text-white/30",
                                children: [d.length, " step", 1 !== d.length ? "s" : ""]
                            })]
                        }), (0, a.jsx)("ol", {
                            className: "rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent p-5 sm:p-6",
                            children: d.map((e, t) => {
                                var r;
                                return (0, a.jsxs)(c.PY1.li, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    transition: {
                                        delay: .06 * t
                                    },
                                    className: "relative flex gap-4 pb-6 last:pb-0",
                                    children: [t < d.length - 1 && (0, a.jsx)("span", {
                                        "aria-hidden": !0,
                                        className: "absolute left-4 top-9 bottom-1 w-px -translate-x-1/2 bg-white/10"
                                    }), (0, a.jsx)("div", {
                                        className: "relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ".concat(eT.gradientSoft, " ").concat(eT.textActive, " ").concat(eT.iconBorder),
                                        children: t + 1
                                    }), (0, a.jsxs)("div", {
                                        className: "min-w-0 flex-1 pt-1",
                                        children: [(0, a.jsxs)("div", {
                                            className: "flex flex-wrap items-center gap-x-2 gap-y-1",
                                            children: [(0, a.jsx)("h4", {
                                                className: "text-sm font-bold text-white",
                                                children: e.title
                                            }), (null == (r = e.marker) ? void 0 : r.trim()) && (0, a.jsx)("span", {
                                                className: "inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/45",
                                                children: e.marker
                                            })]
                                        }), (0, a.jsx)("p", {
                                            className: "mt-1.5 text-sm leading-relaxed text-white/65",
                                            children: e.detail
                                        })]
                                    })]
                                }, "".concat(t, "-").concat(e.title))
                            })
                        })]
                    }), (null == (r = o.answer) ? void 0 : r.trim()) && (0, a.jsx)("div", {
                        className: "rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-6",
                        children: (0, a.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, a.jsx)("div", {
                                className: "mt-0.5 p-2 rounded-lg bg-black/30 text-emerald-300 border border-emerald-500/30 shrink-0",
                                children: (0, a.jsx)(k.A, {
                                    size: 18
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex-1 min-w-0",
                                children: [(0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-emerald-300/70 block mb-1.5",
                                    children: "Answer"
                                }), (0, a.jsx)("p", {
                                    className: "text-sm font-medium leading-relaxed text-white/85",
                                    children: o.answer
                                })]
                            })]
                        })
                    }), (null == (s = o.whyItWorks) ? void 0 : s.trim()) && (0, a.jsxs)("div", {
                        className: "rounded-2xl border border-white/10 bg-black/40 p-5",
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-2 mb-3",
                            children: [(0, a.jsx)(W.A, {
                                size: 16,
                                className: eT.textActive
                            }), (0, a.jsx)("span", {
                                className: "text-xs font-bold uppercase tracking-wider text-white/50",
                                children: "Why it works"
                            })]
                        }), (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70",
                            children: o.whyItWorks
                        })]
                    })]
                })
            }
            var eP = r(52576),
                eq = r(92264),
                eI = r(52292),
                eL = r(10955),
                eR = r(44748),
                eO = r(69343);
            let eD = i.x.model_approach.eval;

            function eF(e) {
                let {
                    approach: t,
                    index: r
                } = e;
                return (0, a.jsxs)(q, {
                    defaultOpen: 0 === r,
                    delay: .08 * r,
                    headerClassName: "items-center p-5",
                    bodyClassName: "px-5 pb-5 pt-1",
                    chevronSize: 18,
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ".concat(e ? "".concat(eD.gradientSoft, " ").concat(eD.textActive, " border ").concat(eD.iconBorder) : "bg-white/5 text-white/40 border border-white/10"),
                            children: r + 1
                        }), (0, a.jsx)("div", {
                            className: "flex-1 min-w-0",
                            children: (0, a.jsx)("h4", {
                                className: "text-sm font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: t.label
                            })
                        }), (0, a.jsx)("div", {
                            className: "hidden sm:block text-xs font-mono ".concat(eD.textActive),
                            children: t.estimate
                        })]
                    }),
                    children: [(0, a.jsx)("div", {
                        className: "h-px bg-white/5 mb-5"
                    }), (0, a.jsx)("div", {
                        className: "text-sm leading-relaxed text-white/70 mb-5 ".concat(eO.tC),
                        children: (0, a.jsx)(eP.oz, {
                            children: t.approach
                        })
                    }), (0, a.jsxs)("div", {
                        className: "mb-1",
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-2 mb-2",
                            children: [(0, a.jsx)(eq.A, {
                                size: 14,
                                className: "text-white/30"
                            }), (0, a.jsx)("span", {
                                className: "text-xs font-semibold text-white/30 uppercase tracking-wider",
                                children: "Driver tree"
                            })]
                        }), (0, a.jsx)("div", {
                            className: "rounded-xl bg-white/[0.03] border border-white/5 p-4 text-sm leading-relaxed text-white/70 ".concat(eO.tC),
                            children: (0, a.jsx)(eP.oz, {
                                children: t.tree
                            })
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "mt-4 flex items-center gap-2 sm:hidden",
                        children: [(0, a.jsx)("span", {
                            className: "text-[10px] font-bold uppercase tracking-wider text-white/30",
                            children: "Lands at"
                        }), (0, a.jsx)("span", {
                            className: "text-sm font-mono ".concat(eD.textActive),
                            children: t.estimate
                        })]
                    })]
                })
            }

            function eY(e) {
                let {
                    reference: t,
                    questionTitle: r,
                    questionPrompt: s
                } = e, n = Array.isArray(t.approaches) ? t.approaches : [], i = Array.isArray(t.key_drivers) ? t.key_drivers : [], l = Array.isArray(t.anchors) ? t.anchors : [], o = Array.isArray(t.traps) ? t.traps : [];
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "grid grid-cols-1 gap-4",
                    children: [(r || s) && (0, a.jsx)("div", {
                        className: "rounded-2xl border ".concat(eD.borderActive, " bg-black/60 backdrop-blur-xl overflow-hidden"),
                        children: (0, a.jsxs)("div", {
                            className: "p-6",
                            children: [r && (0, a.jsxs)("div", {
                                className: "flex items-center gap-3 mb-3",
                                children: [(0, a.jsx)("div", {
                                    className: "p-2 rounded-lg ".concat(eD.gradientSoft, " ").concat(eD.textActive, " border ").concat(eD.iconBorder),
                                    children: (0, a.jsx)(T.A, {
                                        size: 18
                                    })
                                }), (0, a.jsx)("h3", {
                                    className: "flex-1 min-w-0 text-lg font-bold text-white",
                                    children: r
                                })]
                            }), s && (0, a.jsx)("p", {
                                className: "text-sm leading-relaxed text-white/60",
                                children: s
                            })]
                        })
                    }), t.landing_zone && (0, a.jsx)("div", {
                        className: "rounded-2xl border ".concat(eD.border, " ").concat(eD.gradientSoft, " p-6"),
                        children: (0, a.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, a.jsx)("div", {
                                className: "mt-0.5 p-2 rounded-lg bg-black/30 ".concat(eD.textActive, " border ").concat(eD.iconBorder, " shrink-0"),
                                children: (0, a.jsx)(h.A, {
                                    size: 18
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex-1 min-w-0",
                                children: [(0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-white/50 block mb-1.5",
                                    children: "Defensible landing zone"
                                }), (0, a.jsx)("p", {
                                    className: "text-sm leading-relaxed text-white/80",
                                    children: t.landing_zone
                                })]
                            })]
                        })
                    }), n.length > 0 && (0, a.jsxs)("div", {
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-3 mb-3",
                            children: [(0, a.jsx)("h3", {
                                className: "text-base font-bold text-white/90",
                                children: "Worked approaches"
                            }), (0, a.jsxs)("span", {
                                className: "text-xs text-white/30",
                                children: [n.length, " route", 1 !== n.length ? "s" : ""]
                            })]
                        }), (0, a.jsx)("div", {
                            className: "flex flex-col gap-2",
                            children: n.map((e, t) => (0, a.jsx)(eF, {
                                approach: e,
                                index: t
                            }, "".concat(t, "-").concat(e.label)))
                        })]
                    }), t.reconciliation && (0, a.jsxs)("div", {
                        className: "rounded-xl bg-white/[0.03] border border-white/10 p-4 text-sm leading-relaxed text-white/70",
                        children: [(0, a.jsx)(eI.A, {
                            size: 14,
                            className: "".concat(eD.textActive, " inline-block align-[-0.15em] mr-2")
                        }), (0, a.jsx)("span", {
                            className: "font-semibold text-white/85",
                            children: "Reconciling the routes: "
                        }), t.reconciliation]
                    }), (i.length > 0 || l.length > 0) && (0, a.jsxs)("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
                        children: [i.length > 0 && (0, a.jsxs)("div", {
                            className: "rounded-2xl border border-white/10 bg-black/40 p-5",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center gap-2 mb-3",
                                children: [(0, a.jsx)(E.A, {
                                    size: 16,
                                    className: eD.textActive
                                }), (0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-white/50",
                                    children: "Key drivers"
                                })]
                            }), (0, a.jsx)("ul", {
                                className: "flex flex-col gap-2.5",
                                children: i.map((e, t) => (0, a.jsxs)("li", {
                                    className: "flex items-start gap-2.5 text-sm leading-relaxed text-white/70",
                                    children: [(0, a.jsx)("span", {
                                        className: "mt-1.5 h-1.5 w-1.5 rounded-full ".concat(eD.gradientStrong, " shrink-0")
                                    }), (0, a.jsx)("span", {
                                        children: e
                                    })]
                                }, t))
                            })]
                        }), l.length > 0 && (0, a.jsxs)("div", {
                            className: "rounded-2xl border border-white/10 bg-black/40 p-5",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center gap-2 mb-3",
                                children: [(0, a.jsx)(eL.A, {
                                    size: 16,
                                    className: eD.textActive
                                }), (0, a.jsx)("span", {
                                    className: "text-xs font-bold uppercase tracking-wider text-white/50",
                                    children: "Anchors to know"
                                })]
                            }), (0, a.jsx)("ul", {
                                className: "flex flex-col divide-y divide-white/[0.06]",
                                children: l.map((e, t) => (0, a.jsxs)("li", {
                                    className: "flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0",
                                    children: [(0, a.jsx)("span", {
                                        className: "text-xs leading-snug text-white/45",
                                        children: e.fact
                                    }), (0, a.jsx)("span", {
                                        className: "text-sm font-mono leading-snug text-white/90 break-words",
                                        children: e.value
                                    })]
                                }, t))
                            })]
                        })]
                    }), o.length > 0 && (0, a.jsxs)("div", {
                        className: "rounded-2xl border border-amber-500/15 bg-amber-500/[0.04] p-5",
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-2 mb-3",
                            children: [(0, a.jsx)(eR.A, {
                                size: 16,
                                className: "text-amber-400/80"
                            }), (0, a.jsx)("span", {
                                className: "text-xs font-bold uppercase tracking-wider text-amber-200/60",
                                children: "Common traps"
                            })]
                        }), (0, a.jsx)("ul", {
                            className: "flex flex-col gap-2.5",
                            children: o.map((e, t) => (0, a.jsxs)("li", {
                                className: "flex items-start gap-2.5 text-sm leading-relaxed text-white/70",
                                children: [(0, a.jsx)("span", {
                                    className: "mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400/60 shrink-0"
                                }), (0, a.jsx)("span", {
                                    children: e
                                })]
                            }, t))
                        })]
                    })]
                })
            }
            var eH = r(99419);
            let eW = i.x.breakdown.eval;

            function eG(e) {
                let {
                    icon: t,
                    title: r
                } = e;
                return (0, a.jsxs)("div", {
                    className: "flex items-center gap-2 mb-3",
                    children: [(0, a.jsx)("span", {
                        className: eW.textActive,
                        children: t
                    }), (0, a.jsx)("span", {
                        className: "text-xs font-bold uppercase tracking-wider text-white/50",
                        children: r
                    })]
                })
            }

            function eQ(e) {
                let {
                    breakdown: t
                } = e, {
                    approach_used: r,
                    structure: s,
                    sensitivity: n,
                    final_number: i
                } = t, l = function(e) {
                    switch (e) {
                        case "in_range":
                            return {
                                label: "In the landing zone",
                                className: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20"
                            };
                        case "outside_range":
                            return {
                                label: "Outside the landing zone",
                                className: "text-amber-300 bg-amber-500/10 border-amber-500/20"
                            };
                        case "no_final_number":
                            return {
                                label: "No final number reached",
                                className: "text-white/50 bg-white/5 border-white/10"
                            };
                        case "no_reference":
                            return {
                                label: "No reference to compare",
                                className: "text-white/50 bg-white/5 border-white/10"
                            };
                        default:
                            return {
                                label: String(e),
                                className: "text-white/40 bg-white/5 border-white/10"
                            }
                    }
                }(i.verdict);
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "grid grid-cols-1 gap-4",
                    children: [r && (0, a.jsxs)("div", {
                        className: "rounded-2xl border ".concat(eW.border, " ").concat(eW.gradientSoft, " p-5"),
                        children: [(0, a.jsx)("span", {
                            className: "text-xs font-bold uppercase tracking-wider text-white/50 block mb-1.5",
                            children: "Your approach"
                        }), (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/85",
                            children: r
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "rounded-2xl border border-white/10 bg-black/40 p-5",
                        children: [(0, a.jsx)(eG, {
                            icon: (0, a.jsx)(B.A, {
                                size: 16
                            }),
                            title: "How you built it"
                        }), s.summary && (0, a.jsx)("p", {
                            className: "mb-5 border-l-2 ".concat(eW.border, " pl-4 text-[15px] italic leading-relaxed text-white/70 [font-family:ui-serif,Georgia,serif]"),
                            children: s.summary
                        }), s.steps.length > 0 ? (0, a.jsx)("ol", {
                            className: "flex flex-col divide-y divide-white/[0.06]",
                            children: s.steps.map((e, t) => {
                                let r = function(e) {
                                    switch (e) {
                                        case "ok":
                                        default:
                                            return null;
                                        case "issue":
                                            return {
                                                label: "Needs work",
                                                className: "border-amber-500/30 bg-amber-500/10 text-amber-300/90"
                                            };
                                        case "missing":
                                            return {
                                                label: "Skipped",
                                                className: "border-white/15 bg-white/5 text-white/45"
                                            }
                                    }
                                }(e.status);
                                return (0, a.jsxs)("li", {
                                    className: "grid grid-cols-[2rem_1fr_40%] items-baseline gap-x-3 py-3 first:pt-0 last:pb-0",
                                    children: [(0, a.jsx)("span", {
                                        className: "font-mono text-xs tabular-nums text-white/25",
                                        children: (t + 1).toString().padStart(2, "0")
                                    }), (0, a.jsxs)("span", {
                                        className: "min-w-0 text-sm text-white/80",
                                        children: [e.label, r && (0, a.jsx)("span", {
                                            className: "ml-2 inline-block align-middle rounded border px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide ".concat(r.className),
                                            children: r.label
                                        })]
                                    }), (0, a.jsx)("span", {
                                        className: "min-w-0 break-words font-mono text-sm leading-snug text-white/85",
                                        children: e.value ? e.value : "—"
                                    }), e.note ? (0, a.jsx)("div", {
                                        className: "col-span-2 col-start-2",
                                        children: (0, a.jsx)(ee, {
                                            text: e.note,
                                            className: "mt-1 text-xs leading-relaxed text-white/50",
                                            references: e.references
                                        })
                                    }) : null]
                                }, t)
                            })
                        }) : (0, a.jsx)("p", {
                            className: "text-sm text-white/30 italic",
                            children: "No discernible structure was reconstructed."
                        })]
                    }), n && n.key_driver && (0, a.jsxs)("div", {
                        className: "rounded-2xl border border-white/10 bg-black/40 p-5",
                        children: [(0, a.jsx)(eG, {
                            icon: (0, a.jsx)(eH.A, {
                                size: 16
                            }),
                            title: "Most sensitive driver"
                        }), (0, a.jsx)("p", {
                            className: "text-sm font-semibold text-white/85 mb-1.5",
                            children: n.key_driver
                        }), n.explanation && (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70",
                            children: n.explanation
                        }), n.impact && (0, a.jsxs)("p", {
                            className: "mt-2 text-xs leading-relaxed text-white/50",
                            children: [(0, a.jsx)("span", {
                                className: "font-semibold text-white/70",
                                children: "Impact: "
                            }), n.impact]
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "rounded-2xl border ".concat(eW.border, " ").concat(eW.gradientSoft, " p-5"),
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center justify-between gap-3 mb-4",
                            children: [(0, a.jsx)(eG, {
                                icon: (0, a.jsx)(h.A, {
                                    size: 16
                                }),
                                title: "Your number vs. landing zone"
                            }), (0, a.jsx)("span", {
                                className: "shrink-0 -mt-3 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ".concat(l.className),
                                children: l.label
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                            children: [(0, a.jsxs)("div", {
                                className: "rounded-xl bg-black/30 border border-white/10 p-4",
                                children: [(0, a.jsx)("span", {
                                    className: "text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1",
                                    children: "Your answer"
                                }), (0, a.jsx)("span", {
                                    className: "text-sm font-mono text-white/85",
                                    children: i.your_value
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "rounded-xl bg-black/30 border border-white/10 p-4",
                                children: [(0, a.jsx)("span", {
                                    className: "text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1",
                                    children: "Defensible zone"
                                }), (0, a.jsx)("span", {
                                    className: "text-sm font-mono text-white/85",
                                    children: i.landing_zone
                                })]
                            })]
                        })]
                    })]
                })
            }
            var eU = r(61243),
                eK = r(7951),
                eJ = r(84193),
                eV = r(2186),
                eX = r(84745),
                eZ = r(79947),
                e$ = r(70802);
            let e0 = null,
                e1 = new Map;
            async function e5(e) {
                let t = await (null == e0 && (e0 = Promise.all([r.e(15376), r.e(10795)]).then(r.bind(r, 10795)).then(e => e.createHighlighter({
                    themes: ["github-dark", "github-light-default"],
                    langs: []
                }))), e0);
                return t.getLoadedLanguages().includes(e) || (e1.has(e) || e1.set(e, t.loadLanguage(e)), await e1.get(e)), t
            }

            function e2(e) {
                let t = e.split("\n");
                return t.length > 0 && "" === t[t.length - 1] && t.pop(), "<pre><code>" + t.map(e => '<span class="line">'.concat(e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), "</span>")).join("\n") + "</code></pre>"
            }
            var e4 = r(7237);
            let e6 = "text-slate-200 bg-slate-500/20 border border-slate-400/30",
                e3 = {
                    high: {
                        label: "High",
                        tone: e6
                    },
                    medium: {
                        label: "Medium",
                        tone: e6
                    },
                    low: {
                        label: "Low",
                        tone: e6
                    }
                };

            function e8(e) {
                let {
                    text: t
                } = e, {
                    before: r,
                    code: n,
                    after: i
                } = (0, s.useMemo)(() => (function(e) {
                    var t;
                    let r = e.match(/```(\w+)?\s*\n([\s\S]*?)\n```/);
                    if (null == r || null == r.index) {
                        let t = e.trim();
                        return {
                            before: t.length > 0 ? t : null,
                            code: null,
                            after: null
                        }
                    }
                    let a = e.slice(0, r.index).trim(),
                        s = e.slice(r.index + r[0].length).trim();
                    return {
                        before: a.length > 0 ? a : null,
                        code: {
                            body: r[2],
                            language: null != (t = r[1]) ? t : null
                        },
                        after: s.length > 0 ? s : null
                    }
                })(t), [t]);
                return null == n ? (0, a.jsxs)("div", {
                    className: "mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3",
                    children: [(0, a.jsxs)("div", {
                        className: "mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-white/50",
                        children: [(0, a.jsx)(e4.A, {
                            size: 12,
                            stroke: 2.2,
                            className: "text-indigo-300"
                        }), "Suggested fix"]
                    }), (0, a.jsx)("p", {
                        className: "text-sm leading-relaxed text-white/75 whitespace-pre-wrap",
                        children: t
                    })]
                }) : (0, a.jsxs)("div", {
                    className: "mt-3 rounded-xl border border-white/10 bg-black/40 overflow-hidden",
                    children: [(0, a.jsxs)("div", {
                        className: "flex items-center gap-2 px-4 py-2 border-b border-white/5 text-[11px] font-bold uppercase tracking-wide text-white/50",
                        children: [(0, a.jsx)(e4.A, {
                            size: 12,
                            stroke: 2.2,
                            className: "text-indigo-300"
                        }), "Suggested fix", n.language && (0, a.jsx)("span", {
                            className: "ml-auto text-white/40 font-mono normal-case",
                            children: n.language
                        })]
                    }), r && (0, a.jsx)("p", {
                        className: "px-4 pt-3 text-[12px] leading-relaxed text-white/75 whitespace-pre-wrap",
                        children: r
                    }), (0, a.jsx)("pre", {
                        className: "px-4 py-3 text-xs leading-relaxed text-white/85 font-mono overflow-x-auto whitespace-pre",
                        children: n.body
                    }), i && (0, a.jsx)("p", {
                        className: "px-4 pb-3 text-[12px] leading-relaxed text-white/75 whitespace-pre-wrap",
                        children: i
                    })]
                })
            }

            function e9(e) {
                let {
                    body: t,
                    language: r,
                    pulseLine: n,
                    lineMarkers: i,
                    onFocusLine: l,
                    onboardingHintText: o,
                    onAnyDotEngagement: c
                } = e, d = (0, s.useRef)(null), u = (0, s.useRef)(null), {
                    html: h,
                    loading: x
                } = function(e, t) {
                    let [r, a] = (0, s.useState)(null), [n, i] = (0, s.useState)(!0);
                    return (0, s.useEffect)(() => {
                        let r = !1;
                        return async function() {
                            let s = (0, e$.mF)(t);
                            try {
                                if (null == s) {
                                    r || (a(e2(e)), i(!1));
                                    return
                                }
                                let t = (await e5(s)).codeToHtml(e, {
                                    lang: s,
                                    themes: {
                                        dark: "github-dark",
                                        light: "github-light-default"
                                    },
                                    defaultColor: "dark",
                                    transformers: [{
                                        name: "cr:line-numbers",
                                        line: (e, t) => (e.properties["data-cr-line"] = String(t), e)
                                    }]
                                });
                                r || (a(t), i(!1))
                            } catch (t) {
                                r || (a(e2(e)), i(!1))
                            }
                        }(), () => {
                            r = !0
                        }
                    }, [e, t]), {
                        html: r,
                        loading: n
                    }
                }(t, r);
                (0, s.useLayoutEffect)(() => {
                    null != h && null != u.current && u.current.querySelectorAll(".line").forEach((e, t) => {
                        e.dataset.crLine || (e.dataset.crLine = String(t + 1))
                    })
                }, [h]), (0, s.useEffect)(() => {
                    if (null == n || null == u.current) return;
                    let e = Math.abs(n),
                        t = u.current.querySelector('.line[data-cr-line="'.concat(e, '"]'));
                    if (null == t) return;
                    t.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    }), t.classList.add("cr-line-pulse");
                    let r = setTimeout(() => t.classList.remove("cr-line-pulse"), 1400);
                    return () => clearTimeout(r)
                }, [n]);
                let [m, b] = (0, s.useState)([]), p = null != i && i.size > 0;
                return ((0, s.useLayoutEffect)(() => {
                    if (!p) return void b(e => 0 === e.length ? e : []);
                    let e = d.current,
                        t = u.current;
                    if (null == e || null == t) return;
                    let r = () => {
                        let r = t.querySelectorAll(".line[data-cr-line]"),
                            a = e.getBoundingClientRect().top,
                            s = [];
                        r.forEach(e => {
                            var t;
                            let r = parseInt(null != (t = e.getAttribute("data-cr-line")) ? t : "0", 10);
                            if (0 === r || !i.has(r)) return;
                            let n = e.getBoundingClientRect();
                            s.push({
                                line: r,
                                top: n.top - a + n.height / 2
                            })
                        }), b(e => ! function(e, t) {
                            if (e === t) return !0;
                            if (e.length !== t.length) return !1;
                            for (let r = 0; r < e.length; r++) {
                                let a = e[r],
                                    s = t[r];
                                if (a.line !== s.line || Math.abs(a.top - s.top) > .5) return !1
                            }
                            return !0
                        }(e, s) ? s : e)
                    };
                    r();
                    let a = new MutationObserver(r);
                    a.observe(t, {
                        childList: !0,
                        subtree: !0
                    });
                    let s = new ResizeObserver(r);
                    return s.observe(t), () => {
                        a.disconnect(), s.disconnect()
                    }
                }, [h, i, p]), x || null == h) ? (0, a.jsxs)("div", {
                    className: "space-y-2 animate-pulse p-4",
                    "aria-busy": "true",
                    "aria-label": "Highlighting code",
                    children: [(0, a.jsx)("div", {
                        className: "h-4 w-2/3 rounded bg-white/5"
                    }), (0, a.jsx)("div", {
                        className: "h-4 w-5/6 rounded bg-white/5"
                    }), (0, a.jsx)("div", {
                        className: "h-4 w-4/5 rounded bg-white/5"
                    }), (0, a.jsx)("div", {
                        className: "h-4 w-3/4 rounded bg-white/5"
                    }), (0, a.jsx)("div", {
                        className: "h-4 w-3/5 rounded bg-white/5"
                    })]
                }) : (0, a.jsxs)("div", {
                    ref: d,
                    className: "relative",
                    children: [(0, a.jsx)("div", {
                        ref: u,
                        className: "cr-code-block",
                        dangerouslySetInnerHTML: {
                            __html: h
                        }
                    }), p && (0, a.jsx)(e7, {
                        positions: m,
                        markers: i,
                        onFocusLine: l,
                        onboardingHintText: o,
                        onAnyDotEngagement: c
                    })]
                })
            }

            function e7(e) {
                let {
                    positions: t,
                    markers: r,
                    onFocusLine: s,
                    onboardingHintText: n,
                    onAnyDotEngagement: i
                } = e;
                return (0, a.jsx)("div", {
                    className: "absolute inset-y-0 right-0 w-8 pointer-events-none",
                    "aria-hidden": null == s,
                    children: t.map((e, t) => {
                        var l;
                        let {
                            line: o,
                            top: c
                        } = e;
                        return (0, a.jsx)(te, {
                            line: o,
                            top: c,
                            items: null != (l = r.get(o)) ? l : [],
                            onFocusLine: s,
                            onboardingHintText: 0 === t ? n : null,
                            onAnyDotEngagement: i
                        }, o)
                    })
                })
            }

            function te(e) {
                let {
                    line: t,
                    top: r,
                    items: n,
                    onFocusLine: i,
                    onboardingHintText: l,
                    onAnyDotEngagement: o
                } = e, [d, h] = (0, s.useState)(!1), x = (0, s.useId)(), m = (0, s.useRef)(null), b = (0, s.useRef)(null), [p, g] = (0, s.useState)(0), f = "Line ".concat(t, ": issue");
                (0, s.useLayoutEffect)(() => {
                    if (!d) return;
                    let e = m.current,
                        t = b.current;
                    if (null == e || null == t) return;
                    let r = null,
                        a = e.parentElement;
                    for (; null != a;) {
                        if ("visible" !== window.getComputedStyle(a).overflowY) {
                            r = a;
                            break
                        }
                        a = a.parentElement
                    }
                    let s = null != r ? r.getBoundingClientRect() : {
                            top: 0,
                            bottom: window.innerHeight
                        },
                        n = e.getBoundingClientRect(),
                        i = n.top + n.height / 2,
                        l = t.offsetHeight / 2,
                        o = i - l,
                        c = i + l,
                        u = 0;
                    o < s.top + 8 ? u = s.top + 8 - o : c > s.bottom - 8 && (u = s.bottom - 8 - c), g(e => Math.round(e) === Math.round(u) ? e : u)
                }, [d]);
                let w = (0, a.jsx)(u.A, {
                        "aria-hidden": "true",
                        size: 14,
                        stroke: 2,
                        className: "text-rose-400"
                    }),
                    v = () => {
                        h(!0), null == o || o()
                    };
                return (0, a.jsxs)("div", {
                    ref: m,
                    style: {
                        top: r
                    },
                    "data-tour": "code-note",
                    className: "absolute right-2 -translate-y-1/2 pointer-events-auto",
                    onMouseEnter: v,
                    onMouseLeave: () => h(!1),
                    children: [null != i ? (0, a.jsx)("button", {
                        type: "button",
                        onClick: () => i(t),
                        onFocus: v,
                        onBlur: () => h(!1),
                        "aria-label": f,
                        "aria-describedby": d ? x : void 0,
                        className: "flex items-center gap-1 rounded-full p-1 -m-1 transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                        children: w
                    }) : (0, a.jsx)("span", {
                        "aria-label": f,
                        className: "flex items-center gap-1 p-1 -m-1",
                        children: w
                    }), d && n.length > 0 && (0, a.jsxs)("div", {
                        ref: b,
                        id: x,
                        role: "tooltip",
                        className: "absolute right-full top-1/2 pr-4 z-40 w-96 max-w-[calc(100vw-3rem)]",
                        style: {
                            transform: "translateY(calc(-50% + ".concat(p, "px))")
                        },
                        children: [(0, a.jsx)("div", {
                            className: "rounded-lg border border-white/15 bg-black/95 shadow-xl backdrop-blur-md max-h-[480px] overflow-auto transcript-scrollbar",
                            children: n.map((e, t) => (0, a.jsx)("div", {
                                className: t > 0 ? "border-t border-white/5" : void 0,
                                children: (0, a.jsx)(tt, {
                                    issue: e
                                })
                            }, t))
                        }), (0, a.jsx)("div", {
                            className: "absolute right-2 w-4 h-4 bg-black/95 border-t border-r border-white/15",
                            style: {
                                top: "calc(50% - ".concat(p, "px)"),
                                transform: "translateY(-50%) rotate(45deg)"
                            }
                        })]
                    }), null != l && !d && (0, a.jsxs)(c.PY1.div, {
                        initial: {
                            opacity: 0,
                            x: 8
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            duration: .3
                        },
                        role: "status",
                        "aria-live": "polite",
                        className: "absolute right-full top-1/2 -translate-y-1/2 pr-4 z-30 w-72 max-w-[calc(100vw-3rem)] pointer-events-none",
                        children: [(0, a.jsx)("div", {
                            className: "rounded-lg border border-white/15 bg-black px-4 py-3 shadow-lg shadow-black/40",
                            children: (0, a.jsx)("p", {
                                className: "text-[12px] leading-snug text-white/80",
                                children: l
                            })
                        }), (0, a.jsx)("div", {
                            className: "absolute right-2 w-4 h-4 bg-black border-t border-r border-white/15",
                            style: {
                                top: "50%",
                                transform: "translateY(-50%) rotate(45deg)"
                            }
                        })]
                    })]
                })
            }

            function tt(e) {
                let {
                    issue: t
                } = e, r = e3[t.severity];
                return (0, a.jsxs)("div", {
                    className: "px-3.5 py-3",
                    children: [(0, a.jsxs)("header", {
                        className: "mb-2 flex flex-wrap items-center gap-1.5",
                        children: [(0, a.jsx)(eR.A, {
                            size: 12,
                            stroke: 2.4,
                            className: "shrink-0 text-rose-300"
                        }), (0, a.jsx)("span", {
                            className: "inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ".concat(r.tone),
                            children: r.label
                        })]
                    }), (0, a.jsx)("h4", {
                        className: "mb-1 text-[13px] font-bold leading-snug text-white",
                        children: t.title
                    }), (0, a.jsx)("p", {
                        className: "text-[12px] leading-relaxed text-white/70 whitespace-pre-wrap",
                        children: t.explanation
                    }), t.suggested_fix && (0, a.jsx)(e8, {
                        text: t.suggested_fix
                    })]
                })
            }
            let tr = {
                    code_correctness: (0, a.jsx)(eU.A, {
                        size: 18
                    }),
                    efficiency: (0, a.jsx)(eK.A, {
                        size: 18
                    }),
                    code_quality: (0, a.jsx)(eJ.A, {
                        size: 18
                    })
                },
                ta = {
                    code_correctness: "Reviewers care first about whether your code does what it claims. The single most reliable signal a candidate can show is walking through the code on a couple of inputs — one canonical, one adversarial (empty input, single element, boundary index) — before declaring victory. A solution that is correct on the happy path but silently wrong on a single-element list looks the same in green text on the editor; the only thing that catches it is mentally running the algorithm on the case that breaks it.",
                    efficiency: "Achieving the optimal time and space complexity for the problem is a separate skill from getting the code to compile and run. Practising the brute-force → bottleneck-name → optimised-rewrite progression turns this into a habit: solve it the obvious way, name the inefficient step out loud, then justify the data structure that removes that step. Reviewers reward the candidate who lands on optimal AND can explain why the previous version was slower — both halves are part of the answer.",
                    code_quality: "Clear naming, sensible decomposition, and idiomatic use of the standard library cost almost no extra thinking once they become habit, but they make the difference between code a reviewer trusts on first read and code that needs a follow-up walkthrough. Treat each of: variable names that say what the thing IS (not what type it has), helper extraction at the right grain, and language-native idioms (mutable defaults in Python, copies vs references in C++, integer division in JS/Java) as a separate muscle to train."
                },
                ts = !1;

            function tn(e) {
                let {
                    parsed: t
                } = e, r = "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-transparent px-3 py-1 text-xs font-medium text-white/65 shadow-[0_2px_16px_rgb(var(--hg-shade-ch,0_0_0)/calc(0.18*var(--hg-shade-k,1)))] backdrop-blur-md";
                if (!t.compileOk) return (0, a.jsxs)("span", {
                    className: r,
                    children: [(0, a.jsx)(eV.A, {
                        size: 12,
                        stroke: 2.4,
                        className: "text-white/50 shrink-0"
                    }), "Compile failed"]
                });
                let s = t.testsTotal > 0,
                    n = s && t.testsPassed === t.testsTotal;
                return !s || n ? null : (0, a.jsxs)("span", {
                    className: r,
                    children: [t.testsPassed, " / ", t.testsTotal, " tests passed"]
                })
            }

            function ti(e) {
                var t, r, n;
                let {
                    review: l,
                    finalCodeRaw: o,
                    finalCodeLoading: d,
                    finalCodeError: u,
                    finalExecutionRaw: x,
                    finalExecutionLoading: m,
                    finalExecutionError: b,
                    forceExpandCategory: p
                } = e, g = (0, s.useMemo)(() => null != o ? (0, eZ.Fz)(o) : null, [o]), f = (0, s.useMemo)(() => null != x ? (0, eZ.C)(x) : null, [x]), w = null != (r = null == g ? void 0 : g.language) ? r : l.language, v = null != (n = null == g ? void 0 : g.body) ? n : "", y = v.length > 0, N = (0, s.useMemo)(() => (function(e) {
                    var t, r;
                    let a = new Map;
                    for (let s of null != (t = e.issues) ? t : []) {
                        let e = null != (r = a.get(s.line_start)) ? r : [];
                        e.push(s), a.set(s.line_start, e)
                    }
                    return a
                })(l), [l]), k = (0, s.useMemo)(() => {
                    var e;
                    return null != (e = l.evaluation_categories) ? e : []
                }, [l.evaluation_categories]), _ = (0, s.useMemo)(() => l.focus_areas && l.focus_areas.length > 0 ? l.focus_areas : l.takeaways && l.takeaways.length > 0 ? l.takeaways.map(e => ({
                    recommendation: e.title,
                    reason: e.content
                })) : [], [l.focus_areas, l.takeaways]), [A, z] = (0, s.useState)(null), S = (0, s.useCallback)(e => {
                    z(t => t === e ? -e : e)
                }, []), [C, E] = (0, s.useState)(!1);
                (0, s.useEffect)(() => {
                    if (ts || 0 === N.size) return;
                    let e = setTimeout(() => {
                        ts = !0, E(!0)
                    }, 1e4);
                    return () => clearTimeout(e)
                }, [N.size]);
                let B = (0, s.useCallback)(() => {
                        E(!1)
                    }, []),
                    T = (null == (t = l.summary) ? void 0 : t.trim()) ? l.summary : "A code-level summary was not produced for this submission. Hover the comment icons in the right gutter of the code block to read line-anchored feedback.";
                return (0, a.jsxs)("div", {
                    className: "space-y-4",
                    children: [(0, a.jsxs)(c.PY1.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        className: "rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent px-6 pt-5 pb-6",
                        children: [(0, a.jsx)("h3", {
                            className: "text-base font-bold text-white/90 mb-2",
                            children: "Summary"
                        }), (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70 whitespace-pre-wrap",
                            children: T
                        })]
                    }), (0, a.jsxs)(c.PY1.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: .05
                        },
                        className: "rounded-2xl border border-white/5 bg-black/40 overflow-hidden",
                        "data-tour": "code",
                        children: [(0, a.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-3 px-5 py-4 border-b border-white/5",
                            children: [(0, a.jsx)("div", {
                                className: "p-2 rounded-xl border ".concat(i.x.code_review.micCard),
                                children: (0, a.jsx)(j.A, {
                                    size: 16,
                                    stroke: 1.8
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex-1 min-w-0 flex items-center gap-2",
                                children: [(0, a.jsx)("h3", {
                                    className: "text-base font-bold text-white",
                                    children: "Your code"
                                }), (0, a.jsx)(eX.U, {
                                    label: "Section info",
                                    text: "The exact snapshot from your editor at session end. Hover any comment icon in the right gutter to read what's flagged at that line; click an icon to scroll to and briefly highlight the row."
                                })]
                            }), (0, a.jsx)("div", {
                                className: "flex flex-wrap items-center justify-end gap-2",
                                children: f && (0, a.jsx)(tn, {
                                    parsed: f
                                })
                            })]
                        }), (0, a.jsx)("div", {
                            children: d ? (0, a.jsxs)("div", {
                                className: "space-y-2 animate-pulse p-4",
                                children: [(0, a.jsx)("div", {
                                    className: "h-4 w-2/3 rounded bg-white/5"
                                }), (0, a.jsx)("div", {
                                    className: "h-4 w-5/6 rounded bg-white/5"
                                }), (0, a.jsx)("div", {
                                    className: "h-4 w-4/5 rounded bg-white/5"
                                })]
                            }) : u ? (0, a.jsx)("p", {
                                className: "text-sm text-white/50 px-5 py-6",
                                children: u
                            }) : y ? (0, a.jsx)(e9, {
                                body: v,
                                language: w,
                                pulseLine: A,
                                lineMarkers: N,
                                onFocusLine: S,
                                onboardingHintText: C ? "Hover any icon to read the issue flagged on that line." : null,
                                onAnyDotEngagement: B
                            }) : (0, a.jsx)("p", {
                                className: "text-sm text-white/40 italic px-5 py-6",
                                children: "No code was saved from the editor for this session."
                            })
                        })]
                    }), k.map((e, t) => {
                        var r;
                        return (0, a.jsx)(er, {
                            category: e,
                            index: t,
                            forceExpand: p === e.category_name,
                            tabType: "code_review",
                            icon: null != (r = tr[e.best_practice_key]) ? r : (0, a.jsx)(h.A, {
                                size: 18
                            }),
                            bestPractice: ta[e.best_practice_key]
                        }, e.best_practice_key)
                    }), _.length > 0 && (0, a.jsx)(H, {
                        heading: "What to Focus On Next",
                        items: _.map(e => ({
                            title: e.recommendation,
                            body: e.reason
                        })),
                        delay: .7
                    })]
                })
            }
            var tl = r(67412);
            let to = [{
                icon: (0, a.jsx)(eU.A, {
                    size: 18
                }),
                name: "Code Correctness"
            }, {
                icon: (0, a.jsx)(eK.A, {
                    size: 18
                }),
                name: "Efficiency"
            }, {
                icon: (0, a.jsx)(eJ.A, {
                    size: 18
                }),
                name: "Code Quality"
            }];

            function tc(e) {
                let {
                    onGoToDsa: t,
                    onGoToSolution: r
                } = e, s = i.x.code_review.eval;
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "relative min-h-[420px] overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent",
                    children: [(0, a.jsx)("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute inset-0 select-none space-y-3 p-5 opacity-30 blur-[2px]",
                        children: to.map(e => (0, a.jsxs)("div", {
                            className: "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4",
                            children: [(0, a.jsx)("div", {
                                className: "rounded-xl border p-2 ".concat(i.x.code_review.micCard),
                                children: e.icon
                            }), (0, a.jsxs)("div", {
                                className: "min-w-0 flex-1",
                                children: [(0, a.jsx)("div", {
                                    className: "h-3.5 w-40 rounded bg-white/15"
                                }), (0, a.jsx)("div", {
                                    className: "mt-2 h-2.5 w-3/4 rounded bg-white/10"
                                })]
                            })]
                        }, e.name))
                    }), (0, a.jsx)("div", {
                        className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80"
                    }), (0, a.jsxs)("div", {
                        className: "relative z-10 flex min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center",
                        children: [(0, a.jsx)("div", {
                            className: "mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border ".concat(i.x.code_review.micCard),
                            children: (0, a.jsx)(tl.A, {
                                size: 26,
                                stroke: 1.6
                            })
                        }), (0, a.jsx)("h3", {
                            className: "text-lg font-bold text-white/90",
                            children: "No code to review"
                        }), (0, a.jsx)("p", {
                            className: "mt-2 max-w-md text-balance text-sm leading-relaxed text-white/60",
                            children: "This tab reviews the actual solution you wrote and scores for correctness, efficiency, and code quality. You didn’t write any code in the editor this round, so there’s nothing to analyze yet."
                        }), (0, a.jsxs)("div", {
                            className: "mt-7 flex flex-col items-center gap-3 sm:flex-row-reverse",
                            children: [t && (0, a.jsxs)("button", {
                                type: "button",
                                onClick: t,
                                className: "group inline-flex items-center gap-2 rounded-xl border ".concat(s.border, " bg-indigo-500/15 px-5 py-2.5 text-sm font-semibold ").concat(s.textActive, " transition-colors hover:bg-indigo-500/25"),
                                children: ["See your DSA feedback", (0, a.jsx)(Y.A, {
                                    size: 16,
                                    className: "transition-transform group-hover:translate-x-0.5"
                                })]
                            }), r && (0, a.jsxs)("button", {
                                type: "button",
                                onClick: r,
                                className: "inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white/80",
                                children: [(0, a.jsx)(M.A, {
                                    size: 16
                                }), "See a model solution"]
                            })]
                        })]
                    })]
                })
            }
            var td = r(47650),
                tu = r(66468),
                th = r(99776),
                tx = r(94305),
                tm = r(61508),
                tb = r(97866);
            let tp = (0, r(67909).default)(() => Promise.all([r.e(10866), r.e(58367), r.e(8610), r.e(98499), r.e(32537)]).then(r.bind(r, 32537)).then(e => e.MermaidBlock), {
                loadableGenerated: {
                    webpack: () => [32537]
                },
                ssr: !1,
                loading: () => (0, a.jsx)("div", {
                    className: "my-4 flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] p-8",
                    children: (0, a.jsx)("p", {
                        className: "text-sm text-white/40 animate-pulse",
                        children: "Loading diagram…"
                    })
                })
            });

            function tg(e) {
                let {
                    content: t,
                    isStreaming: r = !1
                } = e, n = (0, s.useMemo)(() => ({
                    code(e) {
                        let {
                            className: t,
                            children: s,
                            ...n
                        } = e, i = "language-mermaid" === t, l = String(s).replace(/\n$/, "");
                        return i ? r ? (0, a.jsx)("div", {
                            className: "my-4 flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] p-8",
                            children: (0, a.jsx)("p", {
                                className: "text-sm text-white/40 animate-pulse",
                                children: "Rendering diagram…"
                            })
                        }) : (0, a.jsx)(tp, {
                            code: l
                        }) : t ? (0, a.jsx)("pre", {
                            className: "overflow-x-auto rounded-lg bg-white/5 p-4",
                            children: (0, a.jsx)("code", {
                                className: "".concat(null != t ? t : "", " !bg-transparent !p-0 !rounded-none"),
                                ...n,
                                children: s
                            })
                        }) : (0, a.jsx)("code", {
                            className: t,
                            ...n,
                            children: s
                        })
                    },
                    pre(e) {
                        let {
                            children: t
                        } = e;
                        return (0, a.jsx)(a.Fragment, {
                            children: t
                        })
                    }
                }), [r]);
                return (0, a.jsxs)("div", {
                    className: "relative",
                    children: [(0, a.jsx)("div", {
                        className: "prose prose-invert prose-sm max-w-none prose-p:my-2 prose-ul:my-1 prose-li:my-0 prose-code:text-emerald-300 prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-strong:text-white prose-table:border-collapse prose-th:border prose-th:border-white/10 prose-th:bg-white/5 prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:text-white/70 prose-td:border prose-td:border-white/10 prose-td:px-3 prose-td:py-2 prose-td:text-white/60",
                        children: (0, a.jsx)(eP.oz, {
                            remarkPlugins: [tb.A],
                            components: n,
                            children: t
                        })
                    }), r && (0, a.jsx)("span", {
                        className: "inline-block h-4 w-0.5 bg-white/60 animate-pulse ml-0.5"
                    })]
                })
            }

            function tf(e) {
                let {
                    interviewId: t,
                    questionIndex: r,
                    question: n,
                    correctAnswer: i,
                    candidateAnswer: l,
                    evaluation: o,
                    thread: u,
                    open: h,
                    onClose: x,
                    source: m
                } = e, [b, p] = (0, s.useState)(!1);
                (0, s.useEffect)(() => {
                    p(!0)
                }, []);
                let g = (0, tu.h)(h),
                    {
                        content: f,
                        isStreaming: w,
                        isLoading: v,
                        error: j,
                        retry: y
                    } = function(e) {
                        let {
                            interviewId: t,
                            questionIndex: r,
                            question: a,
                            correctAnswer: n,
                            candidateAnswer: i,
                            evaluation: l,
                            thread: o,
                            source: c,
                            enabled: d
                        } = e, u = (0, th.jE)(), h = (0, s.useMemo)(() => tx.l.learnMore(t, r), [t, r]), [x, m] = (0, s.useState)(""), [b, p] = (0, s.useState)(!1), [g, f] = (0, s.useState)(!1), [w, v] = (0, s.useState)(null), [j, y] = (0, s.useState)(0), N = (0, s.useRef)(null), k = (0, s.useRef)(!1), _ = (0, s.useCallback)(async e => {
                            let s = u.getQueryData(h);
                            if (s) {
                                m(s), f(!1);
                                return
                            }
                            f(!0), p(!1), v(null), m("");
                            let d = (0, tm.Zt)(t, c);
                            try {
                                var x;
                                let t = await fetch(d, {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json"
                                    },
                                    body: JSON.stringify({
                                        question_index: r,
                                        question: a,
                                        correct_answer: n,
                                        candidate_answer: i || void 0,
                                        evaluation: l || void 0,
                                        thread: o && o.length > 0 ? o : void 0
                                    }),
                                    signal: e
                                });
                                if (!t.ok) {
                                    let e = await t.text().catch(() => "");
                                    throw Error(e || "Request failed (".concat(t.status, ")"))
                                }
                                let s = null == (x = t.body) ? void 0 : x.getReader();
                                if (!s) throw Error("No response body");
                                let c = new TextDecoder,
                                    b = "",
                                    g = 0;
                                f(!1), p(!0);
                                try {
                                    for (;;) {
                                        let {
                                            done: e,
                                            value: t
                                        } = await s.read();
                                        if (e) break;
                                        b += c.decode(t, {
                                            stream: !0
                                        }), g || (g = requestAnimationFrame(() => {
                                            g = 0, m(b)
                                        }))
                                    }
                                } finally {
                                    cancelAnimationFrame(g)
                                }
                                b += c.decode(), m(b), p(!1), !e.aborted && b.length > 0 && u.setQueryData(h, b)
                            } catch (t) {
                                if (e.aborted) return;
                                f(!1), p(!1), v(t instanceof Error ? t : Error("Unknown error"))
                            }
                        }, [u, h, c, t, r, a, n, i, l, o]);
                        return (0, s.useEffect)(() => {
                            var e;
                            if (!d || k.current) return;
                            k.current = !0, null == (e = N.current) || e.abort();
                            let t = new AbortController;
                            N.current = t, _(t.signal)
                        }, [d, _, j]), (0, s.useEffect)(() => () => {
                            var e;
                            null == (e = N.current) || e.abort()
                        }, []), {
                            content: x,
                            isStreaming: b,
                            isLoading: g,
                            error: w,
                            retry: (0, s.useCallback)(() => {
                                var e;
                                v(null), m(""), k.current = !1, null == (e = N.current) || e.abort(), u.removeQueries({
                                    queryKey: h
                                }), y(e => e + 1)
                            }, [u, h])
                        }
                    }({
                        interviewId: t,
                        questionIndex: r,
                        question: n,
                        correctAnswer: i,
                        candidateAnswer: l,
                        evaluation: o,
                        thread: u,
                        source: m,
                        enabled: h
                    }),
                    N = (0, s.useCallback)(e => {
                        "Escape" === e.key && g() && x()
                    }, [x, g]);
                return ((0, s.useEffect)(() => {
                    if (!h) return;
                    let e = document.body.style.overflow;
                    return document.body.style.overflow = "hidden", document.addEventListener("keydown", N), () => {
                        document.body.style.overflow = e, document.removeEventListener("keydown", N)
                    }
                }, [h, N]), b) ? (0, td.createPortal)((0, a.jsx)(d.N, {
                    children: h && (0, a.jsx)(c.PY1.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        transition: {
                            duration: .2
                        },
                        className: "fixed inset-0 z-50 flex items-stretch justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6",
                        onClick: x,
                        children: (0, a.jsxs)(c.PY1.div, {
                            initial: {
                                opacity: 0,
                                y: 24,
                                scale: .97
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: 24,
                                scale: .97
                            },
                            transition: {
                                duration: .3,
                                ease: [.16, 1, .3, 1]
                            },
                            className: "relative flex w-full max-w-[50%] flex-col rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl",
                            onClick: e => e.stopPropagation(),
                            children: [(0, a.jsx)("div", {
                                className: "absolute right-4 top-4 z-10",
                                children: (0, a.jsx)("button", {
                                    type: "button",
                                    onClick: x,
                                    className: "rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/10 hover:text-white/80",
                                    children: (0, a.jsx)(eV.A, {
                                        size: 18
                                    })
                                })
                            }), (0, a.jsxs)("div", {
                                className: "min-h-0 flex-1 overflow-y-auto px-6 py-6",
                                children: [v && (0, a.jsxs)("div", {
                                    className: "flex flex-col items-center justify-center py-20",
                                    children: [(0, a.jsx)("div", {
                                        className: "relative h-10 w-10 mb-4",
                                        children: (0, a.jsx)("div", {
                                            className: "absolute inset-0 rounded-full border-2 border-white/5 border-t-white/40 animate-spin"
                                        })
                                    }), (0, a.jsx)("p", {
                                        className: "text-sm text-white/40 animate-pulse",
                                        children: "Generating article…"
                                    })]
                                }), j && (0, a.jsxs)("div", {
                                    className: "flex flex-col items-center justify-center py-20 text-center",
                                    children: [(0, a.jsx)("p", {
                                        className: "text-sm text-red-400/80 mb-4",
                                        children: "Something went wrong. Please try again."
                                    }), (0, a.jsx)("button", {
                                        type: "button",
                                        onClick: y,
                                        className: "rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10",
                                        children: "Try Again"
                                    })]
                                }), !v && !j && f && (0, a.jsx)(tg, {
                                    content: f,
                                    isStreaming: w
                                })]
                            })]
                        })
                    })
                }), document.body) : null
            }
            var tw = r(39378);
            let tv = i.x.solution.eval;

            function tj(e) {
                let {
                    question: t
                } = e;
                return (0, a.jsx)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "rounded-2xl border ".concat(tv.borderActive, " bg-black/60 backdrop-blur-xl overflow-hidden"),
                    children: (0, a.jsxs)("div", {
                        className: "p-6",
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-3 mb-4",
                            children: [(0, a.jsx)("div", {
                                className: "p-2 rounded-lg ".concat(tv.gradientSoft, " ").concat(tv.textActive, " border ").concat(tv.iconBorder),
                                children: (0, a.jsx)(j.A, {
                                    size: 18
                                })
                            }), (0, a.jsx)("h3", {
                                className: "flex-1 min-w-0 text-lg font-bold text-white",
                                children: t.title
                            })]
                        }), (0, a.jsx)("div", {
                            className: "text-sm leading-relaxed text-white/70 ".concat(eO.tC),
                            children: (0, a.jsx)(tw.U, {
                                statement: t.displayStatement,
                                images: t.images
                            })
                        })]
                    })
                })
            }
            var ty = r(45600),
                tN = r(73610);
            let tk = i.x.solution.eval;

            function t_(e) {
                let {
                    solution: t,
                    index: r,
                    total: s
                } = e;
                return (0, a.jsxs)(q, {
                    delay: .08 * r,
                    headerClassName: "items-center p-5",
                    bodyClassName: "px-5 pb-5 pt-1",
                    chevronSize: 18,
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ".concat(e ? "".concat(tk.gradientSoft, " ").concat(tk.textActive, " border ").concat(tk.iconBorder) : "bg-white/5 text-white/40 border border-white/10"),
                            children: r + 1
                        }), (0, a.jsx)("div", {
                            className: "flex-1 min-w-0",
                            children: (0, a.jsx)("h4", {
                                className: "text-sm font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: t.label
                            })
                        }), (0, a.jsx)("div", {
                            className: "text-xs text-white/30 font-mono hidden sm:block ".concat(eO.Ou, " prose-code:text-white/30 prose-p:my-0"),
                            children: (0, a.jsx)(eP.oz, {
                                children: t.timeComplexity.split("—")[0].split("–")[0].trim()
                            })
                        })]
                    }),
                    children: [(0, a.jsx)("div", {
                        className: "h-px bg-white/5 mb-5"
                    }), (0, a.jsx)("div", {
                        className: "text-sm leading-relaxed text-white/70 mb-5 ".concat(eO.tC),
                        children: (0, a.jsx)(eP.oz, {
                            children: t.approach
                        })
                    }), (0, a.jsxs)("div", {
                        className: "mb-5",
                        children: [(0, a.jsxs)("div", {
                            className: "flex items-center gap-2 mb-2",
                            children: [(0, a.jsx)(j.A, {
                                size: 14,
                                className: "text-white/30"
                            }), (0, a.jsx)("span", {
                                className: "text-xs font-semibold text-white/30 uppercase tracking-wider",
                                children: "Pseudocode"
                            })]
                        }), (0, a.jsx)("pre", {
                            className: "rounded-xl bg-white/[0.03] border border-white/5 p-4 text-xs leading-relaxed text-white/60 font-mono overflow-x-auto whitespace-pre-wrap",
                            children: t.pseudocode
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex flex-col sm:flex-row gap-3 mb-4",
                        children: [(0, a.jsxs)("div", {
                            className: "flex-1 flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/5 p-3",
                            children: [(0, a.jsx)(ty.A, {
                                size: 14,
                                className: "text-teal-400/60 mt-0.5 shrink-0"
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("span", {
                                    className: "text-[10px] font-bold uppercase tracking-wider text-white/30 block mb-1",
                                    children: "Time"
                                }), (0, a.jsx)("div", {
                                    className: "text-sm leading-relaxed text-white/70 ".concat(eO.op),
                                    children: (0, a.jsx)(eP.oz, {
                                        children: t.timeComplexity
                                    })
                                })]
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "flex-1 flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/5 p-3",
                            children: [(0, a.jsx)(tN.A, {
                                size: 14,
                                className: "text-teal-400/60 mt-0.5 shrink-0"
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("span", {
                                    className: "text-[10px] font-bold uppercase tracking-wider text-white/30 block mb-1",
                                    children: "Space"
                                }), (0, a.jsx)("div", {
                                    className: "text-sm leading-relaxed text-white/70 ".concat(eO.op),
                                    children: (0, a.jsx)(eP.oz, {
                                        children: t.spaceComplexity
                                    })
                                })]
                            })]
                        })]
                    }), t.limitation && r !== s - 1 && (0, a.jsxs)("div", {
                        className: "rounded-xl bg-teal-500/[0.05] border border-teal-500/10 p-3 text-sm leading-relaxed text-teal-200/50 ".concat(eO.ts),
                        children: [(0, a.jsx)(eI.A, {
                            size: 14,
                            className: "text-teal-400/50 inline-block align-[-0.15em] mr-2"
                        }), (0, a.jsx)("span", {
                            className: "font-semibold text-teal-200/70",
                            children: "Limitation: "
                        }), (0, a.jsx)(eP.oz, {
                            children: t.limitation
                        })]
                    })]
                })
            }

            function tA(e) {
                let {
                    solutions: t
                } = e;
                return (0, a.jsxs)(c.PY1.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: .15
                    },
                    children: [(0, a.jsxs)("div", {
                        className: "flex items-center gap-3 mb-3",
                        children: [(0, a.jsx)("h3", {
                            className: "text-base font-bold text-white/90",
                            children: "Solution Approaches"
                        }), (0, a.jsxs)("span", {
                            className: "text-xs text-white/30",
                            children: [t.length, " approach", 1 !== t.length ? "es" : ""]
                        })]
                    }), (0, a.jsx)("div", {
                        className: "flex flex-col gap-2",
                        children: t.map((e, r) => (0, a.jsx)(t_, {
                            solution: e,
                            index: r,
                            total: t.length
                        }, "".concat(r, "-").concat(e.label)))
                    })]
                })
            }
            var tz = r(63128),
                tS = r(48856);

            function tC(e) {
                let {
                    tabId: t,
                    icon: r,
                    label: s,
                    active: n,
                    onClick: l
                } = e, o = n === t, d = i.x[t].eval;
                return (0, a.jsxs)("button", {
                    onClick: l,
                    "data-tab": t,
                    className: "relative flex shrink-0 items-center gap-2 whitespace-nowrap px-4 sm:px-7 py-2 text-base font-medium transition-colors duration-200 ".concat(o ? "text-white" : "text-white/40 hover:text-white/60"),
                    children: [o && (0, a.jsx)(c.PY1.div, {
                        layoutId: "activeTabBg",
                        className: "absolute inset-0 rounded-t-md rounded-b-none",
                        style: {
                            background: d.tabBgMuted
                        },
                        transition: {
                            type: "spring",
                            bounce: .2,
                            duration: .5
                        }
                    }), (0, a.jsx)("span", {
                        className: "relative z-10 ".concat(o ? d.textActive : ""),
                        children: r
                    }), (0, a.jsx)("span", {
                        className: "relative z-10",
                        children: s
                    }), o && (0, a.jsx)(c.PY1.div, {
                        layoutId: "activeTab",
                        className: "absolute inset-x-0 -bottom-px h-0.5 rounded-full",
                        style: {
                            background: d.tabBgSolid
                        },
                        transition: {
                            type: "spring",
                            bounce: .2,
                            duration: .5
                        }
                    })]
                })
            }
            let tE = {
                "Clarity & Articulation": (0, a.jsx)(u.A, {
                    size: 18
                }),
                "Logical Structure & Coherence": (0, a.jsx)(h.A, {
                    size: 18
                }),
                "Tone, Energy & Confidence": (0, a.jsx)(x.A, {
                    size: 18
                }),
                "Depth of Knowledge": (0, a.jsx)(m.A, {
                    size: 18
                }),
                "Resume Alignment": (0, a.jsx)(b.A, {
                    size: 18
                }),
                "Technical Breadth": (0, a.jsx)(p.A, {
                    size: 18
                }),
                "Conceptual Depth": (0, a.jsx)(g.A, {
                    size: 18
                }),
                "Systems & Architecture Thinking": (0, a.jsx)(f.A, {
                    size: 18
                }),
                "Production & Performance Engineering": (0, a.jsx)(x.A, {
                    size: 18
                }),
                "Computer Networks": (0, a.jsx)(f.A, {
                    size: 18
                }),
                "Operating Systems": (0, a.jsx)(w.A, {
                    size: 18
                }),
                "Database Management Systems": (0, a.jsx)(v.A, {
                    size: 18
                }),
                "Object-Oriented Programming": (0, a.jsx)(j.A, {
                    size: 18
                })
            };

            function tB(e) {
                var t;
                let {
                    item: r,
                    onLearnMore: s
                } = e;
                return (0, a.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [(0, a.jsxs)("div", {
                        className: "group relative rounded-xl border border-white/10 bg-neutral-950 p-4 transition-all hover:border-white/15 hover:bg-neutral-950/80",
                        children: [(0, a.jsx)("div", {
                            className: "mb-3",
                            children: (0, a.jsx)("span", {
                                className: "inline-flex items-center text-xs font-bold uppercase tracking-tight text-white/50 group-hover:text-white/80 transition-all",
                                children: "Your Answer"
                            })
                        }), (null == (t = r.answer_verbatim_cleaned) ? void 0 : t.trim()) ? (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70 whitespace-pre-wrap",
                            children: r.answer_verbatim_cleaned
                        }) : (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/40 italic",
                            children: "No answer captured."
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "group relative rounded-xl border border-white/10 bg-neutral-950 p-4 transition-all hover:border-white/15 hover:bg-neutral-950/80",
                        children: [(0, a.jsx)("div", {
                            className: "mb-3",
                            children: (0, a.jsx)("span", {
                                className: "inline-flex items-center text-xs font-bold uppercase tracking-tight text-white/50 group-hover:text-white/80 transition-all",
                                children: "AI Evaluation"
                            })
                        }), (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70 whitespace-pre-wrap",
                            children: r.evaluation || "N/A"
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "group relative rounded-xl border border-white/10 bg-neutral-950 p-4 transition-all hover:border-white/15 hover:bg-neutral-950/80",
                        children: [(0, a.jsxs)("div", {
                            className: "mb-3 flex items-center gap-2",
                            children: [(0, a.jsx)("span", {
                                className: "inline-flex items-center text-xs font-bold uppercase tracking-tight text-white/50 group-hover:text-white/80 transition-all",
                                children: "Ideal Answer"
                            }), s && (0, a.jsxs)("button", {
                                type: "button",
                                onClick: s,
                                className: "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-bold uppercase tracking-tight text-white/40 transition-all hover:text-white/70",
                                children: [(0, a.jsx)(y.A, {
                                    size: 11,
                                    stroke: 1.5
                                }), "Learn More"]
                            })]
                        }), (0, a.jsx)("p", {
                            className: "text-sm leading-relaxed text-white/70 whitespace-pre-wrap",
                            children: r.correct_answer || "N/A"
                        })]
                    })]
                })
            }

            function tT(e) {
                let {
                    item: t,
                    index: r,
                    interviewId: n,
                    source: l
                } = e, [o, c] = (0, s.useState)(!1), d = i.x.qna.eval;
                return (0, a.jsx)(q, {
                    defaultOpen: 0 === r,
                    delay: .05 * r,
                    headerClassName: "items-center p-6",
                    bodyClassName: "px-6 pb-8 pt-2",
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "p-2 rounded-lg ".concat(e ? "".concat(d.gradientSoft, " ").concat(d.textActive, " border ").concat(d.iconBorder) : "bg-white/5 text-white/40", " group-hover:text-white transition-colors duration-300"),
                            children: (0, a.jsx)(N.A, {
                                size: 18,
                                stroke: 1.5
                            })
                        }), (0, a.jsx)("div", {
                            className: "flex-1 min-w-0",
                            children: (0, a.jsx)("h4", {
                                className: "text-base font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: I(t.question)
                            })
                        })]
                    }),
                    children: (0, a.jsxs)("div", {
                        className: "flex flex-col gap-6",
                        children: [(0, a.jsx)(tB, {
                            item: t,
                            onLearnMore: t.correct_answer && (0, tm.TB)(l) ? () => c(!0) : void 0
                        }), (0, a.jsx)(tf, {
                            interviewId: n,
                            questionIndex: r,
                            question: t.question,
                            correctAnswer: t.correct_answer,
                            candidateAnswer: t.answer_verbatim_cleaned,
                            evaluation: t.evaluation,
                            open: o,
                            onClose: () => c(!1),
                            source: l
                        }), Array.isArray(t.follow_ups) && t.follow_ups.length > 0 && (0, a.jsxs)("div", {
                            className: "mt-6 relative",
                            children: [(0, a.jsx)("div", {
                                className: "absolute top-8 bottom-4 left-6 w-px bg-white/10"
                            }), (0, a.jsxs)("div", {
                                className: "flex items-center gap-3 mb-6 ml-2",
                                children: [(0, a.jsx)("div", {
                                    className: "w-9 h-9 rounded-full flex items-center justify-center z-10 border ".concat(d.gradientSoft, " ").concat(d.textActive, " ").concat(d.iconBorder),
                                    children: (0, a.jsx)(N.A, {
                                        size: 14,
                                        stroke: 1.5
                                    })
                                }), (0, a.jsx)("span", {
                                    className: "text-sm font-semibold text-white/60 uppercase tracking-widest",
                                    children: "Follow-up Questions"
                                })]
                            }), (0, a.jsx)("div", {
                                className: "flex flex-col gap-8",
                                children: t.follow_ups.map((e, s) => (0, a.jsx)(tM, {
                                    followUp: e,
                                    followUpIndex: s,
                                    parentItem: t,
                                    parentIndex: r,
                                    interviewId: n,
                                    source: l
                                }, s))
                            })]
                        })]
                    })
                })
            }

            function tM(e) {
                var t;
                let {
                    followUp: r,
                    followUpIndex: n,
                    parentItem: i,
                    parentIndex: l,
                    interviewId: o,
                    source: c
                } = e, [d, u] = (0, s.useState)(!1), h = [{
                    question: i.question,
                    correct_answer: i.correct_answer
                }, ...(null != (t = i.follow_ups) ? t : []).slice(0, n).map(e => ({
                    question: e.question,
                    correct_answer: e.correct_answer
                }))];
                return (0, a.jsxs)("div", {
                    className: "relative pl-12 pr-2",
                    children: [(0, a.jsx)("div", {
                        className: "absolute left-[18px] top-[26px] w-3.5 h-3.5 rounded-full bg-white/20 border-2 border-black z-10"
                    }), (0, a.jsxs)("div", {
                        className: "bg-white/[0.02] border border-white/10 rounded-3xl p-6 shadow-sm",
                        children: [(0, a.jsx)("h5", {
                            className: "text-base font-medium text-white/90 leading-relaxed mb-6",
                            children: I(r.question)
                        }), (0, a.jsx)(tB, {
                            item: r,
                            onLearnMore: r.correct_answer && (0, tm.TB)(c) ? () => u(!0) : void 0
                        }), (0, a.jsx)(tf, {
                            interviewId: o,
                            questionIndex: l + (n + 1) * .01,
                            question: r.question,
                            correctAnswer: r.correct_answer,
                            candidateAnswer: r.answer_verbatim_cleaned,
                            evaluation: r.evaluation,
                            thread: h,
                            open: d,
                            onClose: () => u(!1),
                            source: c
                        })]
                    })]
                })
            }

            function tP(e) {
                let {
                    point: t
                } = e;
                return (0, a.jsxs)("div", {
                    className: "group relative rounded-xl border border-white/10 bg-black/40 p-4 transition-all hover:border-white/20 hover:bg-black/60",
                    children: [(0, a.jsx)("div", {
                        className: "mb-3",
                        children: (0, a.jsx)("span", {
                            className: "inline-flex items-center text-xs font-bold uppercase tracking-tight text-white/50 group-hover:text-white/80 transition-all",
                            children: t.label
                        })
                    }), (0, a.jsx)(ee, {
                        text: t.observation,
                        className: "text-sm text-white/70 leading-relaxed",
                        references: t.references
                    })]
                })
            }

            function tq(e) {
                var t;
                let {
                    category: r,
                    index: s,
                    forceExpand: n,
                    tabType: l = "technical"
                } = e;
                i.x[l].eval;
                let o = i.x[l].micCard,
                    c = tE[r.category_name] || (r.category_name.endsWith(" Breadth") ? tE["Technical Breadth"] : (0, a.jsx)(k.A, {
                        size: 18
                    }));
                return (0, a.jsxs)(q, {
                    defaultOpen: 0 === s,
                    forceOpen: n,
                    delay: .1 * s,
                    headerClassName: "items-start p-6",
                    bodyClassName: "px-6 pb-6 pt-2",
                    chevronClassName: "mt-1",
                    header: e => (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "mt-1 p-2 rounded-xl border transition-colors duration-500 ".concat(e ? o : "bg-white/5 border-white/10 text-white/40", " group-hover:text-white"),
                            children: c
                        }), (0, a.jsxs)("div", {
                            className: "flex-1 min-w-0",
                            children: [(0, a.jsx)("h4", {
                                className: "text-base font-bold ".concat(e ? "text-white" : "text-white/70", " transition-colors group-hover:text-white"),
                                children: r.category_name
                            }), (0, a.jsx)("p", {
                                className: "mt-2 text-sm leading-relaxed ".concat(e ? "text-white/70" : "text-white/40", " transition-colors group-hover:text-white/60"),
                                children: r.assessment_summary
                            })]
                        }), "number" == typeof r.score && (0, a.jsx)(et, {
                            score: r.score,
                            open: e,
                            tabType: l
                        })]
                    }),
                    children: [(0, a.jsx)("div", {
                        className: "h-px bg-white/5 mb-6"
                    }), (0, a.jsx)("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                        children: (null != (t = r.context_points) ? t : []).map((e, t) => (0, a.jsx)(tP, {
                            point: e
                        }, t))
                    }), (!r.context_points || 0 === r.context_points.length) && (0, a.jsx)("p", {
                        className: "text-sm text-white/30 italic",
                        children: "No specific observations recorded."
                    })]
                })
            }

            function tI(e) {
                let {
                    focusAreas: t
                } = e;
                return (0, a.jsx)(H, {
                    heading: "What to Focus On Next",
                    items: (null != t ? t : []).map(e => ({
                        title: e.recommendation,
                        body: e.reason
                    })),
                    delay: .7
                })
            }

            function tL(e) {
                let {
                    evaluation: t,
                    error: r,
                    loading: s,
                    activeTab: i,
                    onTabChange: l,
                    topSpiderChart: o,
                    forceExpandCategory: c,
                    interviewId: d,
                    source: u,
                    finalCodeRaw: h,
                    finalCodeLoading: x,
                    finalCodeError: m,
                    finalExecutionRaw: b,
                    finalExecutionLoading: p,
                    finalExecutionError: g
                } = e;
                return s ? (0, a.jsx)(n.O, {
                    title: "Evaluation",
                    subtitle: "Analyzing your performance across key categories",
                    children: (0, a.jsxs)("div", {
                        className: "flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] p-20 text-center",
                        children: [(0, a.jsx)("div", {
                            className: "relative h-12 w-12 mb-4",
                            children: (0, a.jsx)("div", {
                                className: "absolute inset-0 rounded-full border-2 border-white/5 border-t-white/40 animate-spin"
                            })
                        }), (0, a.jsx)("p", {
                            className: "text-white/40 text-sm font-medium animate-pulse",
                            children: "Synthesizing interview data..."
                        })]
                    })
                }) : r ? (0, a.jsx)(n.O, {
                    title: "Evaluation",
                    children: (0, a.jsx)("div", {
                        className: "rounded-3xl border border-white/10 bg-black/20 p-12",
                        children: (0, a.jsxs)("div", {
                            className: "flex flex-col items-center justify-center text-center",
                            children: [(0, a.jsx)("div", {
                                className: "w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/10 border border-red-500/20 flex items-center justify-center mb-6",
                                children: (0, a.jsx)(_.A, {
                                    size: 28,
                                    className: "text-red-400/70"
                                })
                            }), (0, a.jsx)("h3", {
                                className: "text-lg font-semibold text-white/90 mb-2",
                                children: "Evaluation Unavailable"
                            }), (0, a.jsx)("p", {
                                className: "text-sm text-white/50 max-w-sm",
                                children: r
                            })]
                        })
                    })
                }) : t ? (0, a.jsx)(tR, {
                    evaluation: t,
                    activeTab: i,
                    onTabChange: l,
                    topSpiderChart: o,
                    forceExpandCategory: c,
                    interviewId: d,
                    source: u,
                    finalCodeRaw: null != h ? h : null,
                    finalCodeLoading: null != x && x,
                    finalCodeError: null != m ? m : null,
                    finalExecutionRaw: null != b ? b : null,
                    finalExecutionLoading: null != p && p,
                    finalExecutionError: null != g ? g : null
                }) : null
            }

            function tR(e) {
                var t, r, n, i, h, x, m, b, p, f, w, v;
                let {
                    evaluation: j,
                    activeTab: y,
                    onTabChange: k,
                    topSpiderChart: P,
                    forceExpandCategory: q,
                    interviewId: I,
                    source: L,
                    finalCodeRaw: R,
                    finalCodeLoading: O,
                    finalCodeError: D,
                    finalExecutionRaw: Y,
                    finalExecutionLoading: H,
                    finalExecutionError: W
                } = e, G = (0, l.k)(j), Q = G.includes("dsa"), U = G.includes("technical"), K = null != (r = j.dsa_question) ? r : null, J = G.includes("solution"), V = null != (n = j.code_review) ? n : null, X = G.includes("code_review"), Z = (0, tS.X)(V), $ = (0, tS.t)(j), ee = null != (i = j.guesstimate) ? i : null, et = G.includes("guesstimate"), er = null != (h = j.guesstimate_question) ? h : null, ea = null != (x = null == er ? void 0 : er.reference) ? x : null, es = G.includes("model_approach"), en = null != (m = j.guesstimate_breakdown) ? m : null, el = G.includes("breakdown"), eo = null != (b = j.puzzles) ? b : null, ec = null != (p = j.behavioral) ? p : null, ed = G.includes("behavioral"), eu = G.includes("puzzles"), eh = null != (f = j.puzzle_question) ? f : null, ex = G.includes("puzzle_solution"), em = (0, l.Y)(j), ep = em ? "technical" : (0, tz.J)({
                    hasDsa: Q,
                    hasTechnical: U,
                    hasCodeReview: $,
                    hasGuesstimate: et,
                    hasPuzzles: eu,
                    hasBehavioral: ed
                }), [eg, ef] = (0, s.useState)(ep), ew = null != y ? y : eg, ej = G.includes("qna"), ey = (0, s.useCallback)(e => {
                    k ? k(e) : ef(e)
                }, [k]);
                (0, s.useEffect)(() => {
                    ("qna" !== ew || ej) && ("dsa" !== ew || Q) && ("solution" !== ew || J) && ("code_review" !== ew || X) && ("technical" !== ew || U) && ("guesstimate" !== ew || et) && ("model_approach" !== ew || es) && ("breakdown" !== ew || el) && ("puzzles" !== ew || eu) && ("puzzle_solution" !== ew || ex) && ("behavioral" !== ew || ed) || ey(ep)
                }, [ew, ed, ej, Q, J, X, U, et, es, el, eu, ex, ep, ey]);
                let eN = (0, o.OG)(ew) ? null : "technical" === ew ? null != (w = j.technical) ? w : null : j[ew],
                    ek = null != (v = null == (t = j.qna) ? void 0 : t.items) ? v : [],
                    e_ = Array.isArray(ek) && ek.length > 0,
                    eA = j.dsa;
                return (0, a.jsxs)("div", {
                    className: "space-y-4",
                    children: [(0, a.jsxs)("nav", {
                        className: "flex border-b border-white/10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        children: [ed && (0, a.jsx)(tC, {
                            tabId: "behavioral",
                            icon: (0, a.jsx)(A.A, {
                                size: 16
                            }),
                            label: "Behavioral",
                            active: ew,
                            onClick: () => ey("behavioral")
                        }), em ? (0, a.jsxs)(a.Fragment, {
                            children: [U && (0, a.jsx)(tC, {
                                tabId: "technical",
                                icon: (0, a.jsx)(_.A, {
                                    size: 16
                                }),
                                label: "Technical",
                                active: ew,
                                onClick: () => ey("technical")
                            }), Q && (0, a.jsx)(tC, {
                                tabId: "dsa",
                                icon: (0, a.jsx)(g.A, {
                                    size: 16
                                }),
                                label: "DSA",
                                active: ew,
                                onClick: () => ey("dsa")
                            }), X && (0, a.jsx)(tC, {
                                tabId: "code_review",
                                icon: (0, a.jsx)(z.A, {
                                    size: 16
                                }),
                                label: "Code Review",
                                active: ew,
                                onClick: () => ey("code_review")
                            })]
                        }) : (0, a.jsxs)(a.Fragment, {
                            children: [X && (0, a.jsx)(tC, {
                                tabId: "code_review",
                                icon: (0, a.jsx)(z.A, {
                                    size: 16
                                }),
                                label: "Code Review",
                                active: ew,
                                onClick: () => ey("code_review")
                            }), Q && (0, a.jsx)(tC, {
                                tabId: "dsa",
                                icon: (0, a.jsx)(g.A, {
                                    size: 16
                                }),
                                label: "DSA",
                                active: ew,
                                onClick: () => ey("dsa")
                            }), U && (0, a.jsx)(tC, {
                                tabId: "technical",
                                icon: (0, a.jsx)(_.A, {
                                    size: 16
                                }),
                                label: "Technical",
                                active: ew,
                                onClick: () => ey("technical")
                            })]
                        }), et && (0, a.jsx)(tC, {
                            tabId: "guesstimate",
                            icon: (0, a.jsx)(S.A, {
                                size: 16
                            }),
                            label: "Estimation",
                            active: ew,
                            onClick: () => ey("guesstimate")
                        }), eu && (0, a.jsx)(tC, {
                            tabId: "puzzles",
                            icon: (0, a.jsx)(C.A, {
                                size: 16
                            }),
                            label: "Puzzles",
                            active: ew,
                            onClick: () => ey("puzzles")
                        }), (0, a.jsx)(tC, {
                            tabId: "communication",
                            icon: (0, a.jsx)(u.A, {
                                size: 16
                            }),
                            label: "Communication",
                            active: ew,
                            onClick: () => ey("communication")
                        }), ex && (0, a.jsx)(tC, {
                            tabId: "puzzle_solution",
                            icon: (0, a.jsx)(E.A, {
                                size: 16
                            }),
                            label: "Solution",
                            active: ew,
                            onClick: () => ey("puzzle_solution")
                        }), el && (0, a.jsx)(tC, {
                            tabId: "breakdown",
                            icon: (0, a.jsx)(B.A, {
                                size: 16
                            }),
                            label: "Your Breakdown",
                            active: ew,
                            onClick: () => ey("breakdown")
                        }), es && (0, a.jsx)(tC, {
                            tabId: "model_approach",
                            icon: (0, a.jsx)(T.A, {
                                size: 16
                            }),
                            label: "Solution",
                            active: ew,
                            onClick: () => ey("model_approach")
                        }), J && (0, a.jsx)(tC, {
                            tabId: "solution",
                            icon: (0, a.jsx)(M.A, {
                                size: 16
                            }),
                            label: "Solution",
                            active: ew,
                            onClick: () => ey("solution")
                        }), ej && (0, a.jsx)(tC, {
                            tabId: "qna",
                            icon: (0, a.jsx)(N.A, {
                                size: 16
                            }),
                            label: "Q&A",
                            active: ew,
                            onClick: () => ey("qna")
                        })]
                    }), P && (0, a.jsx)("div", {
                        className: "lg:hidden flex justify-center pt-2",
                        children: P
                    }), (0, a.jsx)("div", {
                        className: "min-h-[400px]",
                        children: (0, a.jsx)(d.N, {
                            mode: "wait",
                            children: (0, a.jsx)(c.PY1.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                exit: {
                                    opacity: 0
                                },
                                transition: {
                                    duration: .2
                                },
                                className: "grid grid-cols-1 gap-4",
                                children: "behavioral" === ew && ec ? (0, a.jsx)(eB, {
                                    evaluation: ec
                                }) : "solution" === ew && J && K ? (0, a.jsxs)("div", {
                                    className: "grid grid-cols-1 gap-4",
                                    children: [(0, a.jsx)(tj, {
                                        question: K
                                    }), Array.isArray(K.solutions) && K.solutions.length > 0 && (0, a.jsx)(tA, {
                                        solutions: K.solutions
                                    })]
                                }) : "code_review" === ew && X && Z ? (0, a.jsx)(tc, {
                                    onGoToDsa: Q ? () => ey("dsa") : void 0,
                                    onGoToSolution: J ? () => ey("solution") : void 0
                                }) : "code_review" === ew && X && V ? (0, a.jsx)(ti, {
                                    review: V,
                                    finalCodeRaw: R,
                                    finalCodeLoading: O,
                                    finalCodeError: D,
                                    finalExecutionRaw: Y,
                                    finalExecutionLoading: H,
                                    finalExecutionError: W,
                                    forceExpandCategory: q
                                }) : "dsa" === ew && eA ? (0, a.jsx)(ei, {
                                    categories: eA.evaluation_categories,
                                    overallSummary: eA.overall_summary,
                                    focusAreas: eA.focus_areas,
                                    forceExpandCategory: q
                                }) : "guesstimate" === ew && ee ? (0, a.jsx)(eb, {
                                    categories: ee.evaluation_categories,
                                    overallSummary: ee.overall_summary,
                                    focusAreas: ee.focus_areas,
                                    forceExpandCategory: q
                                }) : "puzzles" === ew && eo ? (0, a.jsx)(ev, {
                                    categories: eo.evaluation_categories,
                                    overallSummary: eo.overall_summary,
                                    focusAreas: eo.focus_areas,
                                    forceExpandCategory: q
                                }) : "puzzle_solution" === ew && (null == eh ? void 0 : eh.solution) ? (0, a.jsx)(eM, {
                                    question: eh
                                }) : "model_approach" === ew && ea ? (0, a.jsx)(eY, {
                                    reference: ea,
                                    questionTitle: null == er ? void 0 : er.title,
                                    questionPrompt: null == er ? void 0 : er.prompt
                                }) : "breakdown" === ew && en ? (0, a.jsx)(eQ, {
                                    breakdown: en
                                }) : "qna" === ew && e_ ? ek.map((e, t) => (0, a.jsx)(tT, {
                                    item: e,
                                    index: t,
                                    interviewId: I,
                                    source: L
                                }, "".concat(t, "-").concat(e.question))) : !(0, o.OG)(ew) && eN ? (0, a.jsxs)(a.Fragment, {
                                    children: [eN.overall_summary && (0, a.jsx)(F, {
                                        summary: eN.overall_summary
                                    }), eN.evaluation_categories.map((e, t) => (0, a.jsx)(tq, {
                                        category: e,
                                        index: t,
                                        forceExpand: q === e.category_name,
                                        tabType: ew
                                    }, e.category_name)), eN.focus_areas && eN.focus_areas.length > 0 && (0, a.jsx)(tI, {
                                        focusAreas: eN.focus_areas,
                                        tabType: ew
                                    })]
                                }) : (0, a.jsx)("div", {
                                    className: "rounded-3xl border border-white/10 bg-black/20 p-12 text-center",
                                    children: (0, a.jsxs)("div", {
                                        className: "flex flex-col items-center justify-center",
                                        children: [(0, a.jsx)("div", {
                                            className: "w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center mb-6",
                                            children: (0, a.jsx)(N.A, {
                                                size: 28,
                                                className: "text-violet-200/70"
                                            })
                                        }), (0, a.jsx)("h3", {
                                            className: "text-lg font-semibold text-white/90 mb-2",
                                            children: "Q&A not available"
                                        }), (0, a.jsx)("p", {
                                            className: "text-sm text-white/50 max-w-sm",
                                            children: "This interview doesn’t have a question-by-question breakdown yet."
                                        })]
                                    })
                                })
                            }, ew)
                        })
                    })]
                })
            }
        }
    }
]);