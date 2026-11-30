(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [77146], {
        21531: (e, t, s) => {
            "use strict";
            s.d(t, {
                L5: () => i,
                dq: () => u,
                lv: () => o,
                mD: () => r,
                pI: () => d,
                q4: () => n,
                qr: () => a,
                y: () => l
            });
            let n = e => e.startsWith("convert:") ? e.slice(8) : null,
                i = e => "copy" === e || null !== n(e),
                o = e => (null == e ? void 0 : e.kind) === "questions",
                a = e => (null == e ? void 0 : e.kind) === "copy",
                r = e => {
                    var t, s;
                    return null != (s = o(e) ? null == (t = e.items[0]) ? void 0 : t.question : e.question) ? s : ""
                };

            function d(e, t) {
                if (o(e) || a(e)) return null;
                let s = e.options[t];
                return (null == s ? void 0 : s.edits) ? {
                    label: s.label,
                    edits: s.edits
                } : null
            }
            let l = e => ({
                    focus: e.focus,
                    pasted: e.pasted,
                    quotes: e.quotes,
                    files: e.files,
                    voice: e.voice
                }),
                u = {
                    apply_edits: {
                        doing: "Writing the edits",
                        did: "Edited the resume"
                    },
                    read_resume: {
                        doing: "Reading the resume",
                        did: "Read the resume"
                    },
                    view_resume: {
                        doing: "Looking at the page",
                        did: "Looked at the page"
                    },
                    undo: {
                        doing: "Undoing",
                        did: "Undid a change"
                    },
                    redo: {
                        doing: "Redoing",
                        did: "Redid a change"
                    },
                    download_resume: {
                        doing: "Opening the download",
                        did: "Opened the download"
                    },
                    ask_questions: {
                        doing: "Asking you",
                        did: "Asked you"
                    },
                    offer_versions: {
                        doing: "Writing versions",
                        did: "Offered versions"
                    },
                    offer_copy: {
                        doing: "Offering a copy",
                        did: "Offered a copy"
                    },
                    web_search: {
                        doing: "Searching the web",
                        did: "Searched the web"
                    }
                }
        },
        24367: (e, t, s) => {
            "use strict";
            s.d(t, {
                DK: () => r,
                Fn: () => m,
                GZ: () => u,
                M8: () => y,
                RC: () => f,
                Si: () => i,
                Sk: () => a,
                YX: () => d,
                ec: () => c,
                hZ: () => h,
                if: () => p,
                sV: () => g,
                wH: () => l
            });
            var n = s(25959);
            let i = e => "".concat(e, "_").concat(Date.now().toString(36)).concat(Math.random().toString(36).slice(2, 8)),
                o = new Set,
                a = () => (e => (o.add(e), e))(crypto.randomUUID()),
                r = e => o.has(e),
                d = new Map,
                l = (0, n.v)()(() => ({
                    resumeId: null,
                    chatId: null,
                    seq: 0,
                    chatEpoch: 0,
                    putAway: 0,
                    cut: 0,
                    loaded: !1,
                    clearing: !1,
                    problem: null,
                    messages: [],
                    running: !1,
                    queue: [],
                    truncated: !1,
                    note: null,
                    refill: null,
                    suggestion: null
                })),
                u = e => l.getState().messages.find(t => "assistant" === t.role && t.id === e),
                p = e => {
                    for (let t = e.messages.length - 1; t >= 0; t--) {
                        let s = e.messages[t];
                        if ("assistant" === s.role) return s
                    }
                    return null
                },
                h = e => {
                    var t;
                    return e.running || (null == (t = p(e)) ? void 0 : t.status) === "running"
                },
                c = e => {
                    let t = e.messages[e.messages.length - 1];
                    return (null == t ? void 0 : t.role) === "assistant" && "asked" === t.status && t.question && void 0 === t.question.answer ? t.question : null
                },
                g = e => {
                    var t;
                    let s = null == (t = p(e)) ? void 0 : t.status;
                    return "stopped" === s || "failed" === s
                },
                m = e => e.queue.length > 0 && e.loaded && !e.clearing && !e.running && g(e);

            function y(e, t) {
                l.setState(s => ({
                    messages: s.messages.map(s => s.id === e && "assistant" === s.role ? t(s) : s)
                }))
            }
            let f = () => l(e => e.running ? "working" : c(e) ? "asking" : "idle")
        },
        26169: () => {},
        77815: (e, t, s) => {
            "use strict";
            s.d(t, {
                w4: () => m,
                Ef: () => l,
                Lz: () => u
            });
            var n = s(81100),
                i = s(40823);
            let o = ["apply_edits", "read_resume", "view_resume", "undo", "redo", "download_resume", "ask_questions", "offer_versions", "offer_copy"],
                a = function(e, t, s) {
                    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                    return {
                        type: "function",
                        name: e,
                        description: t,
                        strict: !1,
                        parameters: {
                            type: "object",
                            properties: s,
                            required: n,
                            additionalProperties: !1
                        }
                    }
                };
            a("apply_edits", "Change the resume: a batch of ops, applied in order, all or nothing. Put every edit you already know you want into ONE call (a long rewrite: calls of about six descriptions). The result says what was applied, the ids of anything you inserted, anything the editor adjusted, and the page count afterwards. If it is rejected nothing was applied: read the reason, fix the op it names, and call again.", {
                ops: {
                    type: "array",
                    minItems: 1,
                    maxItems: i.q0,
                    description: "The ops, in the grammar the instructions describe.",
                    items: {
                        type: "object",
                        properties: {
                            op: {
                                type: "string",
                                enum: ["set", "unset", "insert", "remove", "move"]
                            },
                            path: {
                                type: "string",
                                description: "set/unset: the address, e.g. exp_ab12cd34ef.position, theme.layout.margins.vertical"
                            },
                            value: {
                                description: "set: the value the address holds. insert: the new node, without ids."
                            },
                            in: {
                                type: "string",
                                description: "insert: the list, e.g. data.sections, sec_ab12cd34ef.entries, sg_ab12cd34ef.skills, data.basics.details"
                            },
                            id: {
                                type: "string",
                                description: "remove/move: the node's id"
                            },
                            before: {
                                type: "string",
                                description: "insert/move: the id of the sibling to land before"
                            },
                            after: {
                                type: "string",
                                description: "insert/move: the id of the sibling to land after"
                            },
                            to: {
                                type: "string",
                                enum: ["start", "end"],
                                description: "move: an edge of the list"
                            }
                        },
                        required: ["op"]
                    }
                }
            }, ["ops"]), a("read_resume", "Read the resume as it stands now, with every id: the whole document, or one node and everything under it. Use it when you are not sure what the document holds — for instance after the person has edited by hand, or undone something.", {
                id: {
                    type: "string",
                    description: "A section, entry, skill group or header detail id. Omit for the whole document."
                }
            }), a("view_resume", "Look at the rendered pages as images, exactly as the person sees them. Use it before answering any question about how the page looks — clean, balanced, cramped, ready to send — and once as a last check after layout work. The page count and how full each page is come with every apply_edits result, so do not call this just to count pages.", {
                pages: {
                    type: "array",
                    items: {
                        type: "integer",
                        minimum: 1
                    },
                    description: "Which pages, from 1. Omit for the first ".concat(i.hR, ".")
                }
            }), a("undo", "Undo the most recent change to the resume, as the editor's Undo does — yours or the person's. Everything you changed in one reply is one step, however many apply_edits calls it took: to take back your last reply, undo 1 step.", {
                steps: {
                    type: "integer",
                    minimum: 1,
                    maximum: i.J1,
                    description: "How many steps back. Default 1."
                }
            }), a("redo", "Redo what was just undone.", {
                steps: {
                    type: "integer",
                    minimum: 1,
                    maximum: i.J1,
                    description: "Default 1."
                }
            }), a("download_resume", "Start the PDF download, as the Download button does. The editor checks the page first, then makes the PDF and saves it to their downloads by itself, with nothing for them to click or choose. Only if the file cannot be made does the browser's print window open instead. Only when they ask for the file.", {}), a("ask_questions", "Ask the person what you need to know before you act: one to four questions shown one at a time, each answered with a click or their own words. The turn ends and their answers are their next message. For a vague request (which parts, which role, how bold), for which things to remove, and for the fixes a review found (one multiple-choice question). Never ask what the resume already says, and never ask for what they would have to type (a name, an email, dates, a figure): that is a plain question as your reply, with no card (in say only beside questions that need one). What you want to tell them goes in say, not in a final reply of its own: a final reply ends your turn before the questions are shown.", {
                say: {
                    type: "string",
                    description: "Your reply, shown above the questions: what stands out, the review, why you are asking, and a plain question for anything they would have to type. In their language; it does not repeat the questions on the card."
                },
                questions: {
                    type: "array",
                    minItems: 1,
                    maxItems: 4,
                    items: {
                        type: "object",
                        properties: {
                            header: {
                                type: "string",
                                description: 'A short label for the question, a word or two ("Focus", "Role"), in their language.'
                            },
                            question: {
                                type: "string",
                                description: "One short sentence, in the language and script the person writes in."
                            },
                            options: {
                                type: "array",
                                minItems: 2,
                                maxItems: 4,
                                items: {
                                    type: "object",
                                    properties: {
                                        label: {
                                            type: "string",
                                            description: "The choice, in a few words."
                                        },
                                        detail: {
                                            type: "string",
                                            description: "Optional: one line on what choosing it means."
                                        }
                                    },
                                    required: ["label"]
                                }
                            },
                            multiple: {
                                type: "boolean",
                                description: "True when several may be picked. Default false."
                            },
                            recommended: {
                                type: "integer",
                                minimum: 0,
                                description: "Optional, single choice only: the index (from 0) of the option you would pick; it is shown first."
                            }
                        },
                        required: ["header", "question", "options"]
                    }
                }
            }, ["questions"]), a("offer_versions", "Offer versions of one change you have written as edits (two wordings of a bullet, arrangements, a regrouping, a look): the person previews each on the page and applies the one they want. The turn ends; an applied version is on the resume before you are asked, so do not apply it again. Each version's edits are checked before the card is shown. What you want to tell them goes in say.", {
                say: {
                    type: "string",
                    description: "Your reply, shown above the versions. In their language."
                },
                question: {
                    type: "string",
                    description: "One short sentence, in the language and script the person writes in."
                },
                options: {
                    type: "array",
                    minItems: 2,
                    maxItems: 5,
                    items: {
                        type: "object",
                        properties: {
                            label: {
                                type: "string",
                                description: "The version, in a few words — or the full wording when the version IS a wording."
                            },
                            detail: {
                                type: "string",
                                description: "Optional: one line on what it changes."
                            },
                            edits: {
                                type: "array",
                                minItems: 1,
                                description: "The ops this version applies, in apply_edits' grammar. You do not apply them.",
                                items: {
                                    type: "object"
                                }
                            }
                        },
                        required: ["label", "edits"]
                    }
                }
            }, ["question", "options"]), a("offer_copy", 'Offer to work on a copy of this resume, or to convert it to another template, which is always a copy: the person presses an option, and the copy opens with this conversation, their press as its next message, so you carry on there. The turn ends. You never make a copy without this card. To work on a copy: one option with action "copy" (recommended, first) and one with "here" (edit this resume), and the copy\'s name. To convert: one option per template to convert to (action "convert:<template id>", a template they named first), one with "compare" (see them side by side first) and one with "keep" (keep the template it has). Labels and details in their language.', {
                say: {
                    type: "string",
                    description: "Your reply, shown above the card. In their language."
                },
                question: {
                    type: "string",
                    description: "One short sentence, in the language and script the person writes in."
                },
                name: {
                    type: "string",
                    description: 'To work on a copy: its name, the person\'s name from the header, then " – " and the role it is aimed at in a few words ("Asha Verma – Backend Engineer"). Not for a conversion.'
                },
                options: {
                    type: "array",
                    minItems: 2,
                    maxItems: 5,
                    items: {
                        type: "object",
                        properties: {
                            label: {
                                type: "string",
                                description: "What pressing it does, in a few words."
                            },
                            detail: {
                                type: "string",
                                description: "Optional: one line on what it means (who a template suits; that the original stays as it is)."
                            },
                            action: {
                                type: "string",
                                description: "copy | here | convert:<template id> | compare | keep"
                            }
                        },
                        required: ["label", "action"]
                    }
                }
            }, ["question", "options"]);
            var r = s(21531);
            let d = new Set(["ask_questions", "offer_versions", "offer_copy"]);

            function l(e, t) {
                switch (t.kind) {
                    case "round-started":
                        {
                            let t = (0, r.lv)(e.question) && e.question.partial ? void 0 : e.question;
                            return { ...e,
                                waiting: void 0,
                                question: t,
                                attempt: {
                                    text: e.text.length,
                                    steps: e.steps.length,
                                    sources: e.sources,
                                    question: t
                                }
                            }
                        }
                    case "attempt-discarded":
                        {
                            let t = e.attempt;
                            return t ? { ...e,
                                text: e.text.slice(0, t.text),
                                steps: e.steps.slice(0, t.steps),
                                sources: t.sources,
                                question: t.question
                            } : e
                        }
                    case "waiting":
                        return { ...e,
                            waiting: {
                                until: Date.now() + t.ms,
                                reason: t.reason
                            }
                        };
                    case "usage":
                    case "tool-started":
                    default:
                        return e;
                    case "tool-finished":
                        return p(e, t.call.callId, e => "tool" === e.kind && "running" === e.status ? { ...e,
                            status: "done"
                        } : e);
                    case "applied":
                        return { ...p(e, t.callId, e => {
                                var s;
                                return "tool" === e.kind ? { ...e,
                                    status: "done",
                                    did: t.did,
                                    ...(null == (s = t.batch) ? void 0 : s.length) && {
                                        said: t.batch.map(e => e.summary)
                                    }
                                } : e
                            }),
                            changes: t.changes
                        };
                    case "history":
                        return { ...p(e, t.callId, e => "tool" === e.kind ? { ...e,
                                status: "done",
                                did: t.did
                            } : e),
                            changes: t.changes
                        };
                    case "step":
                        return { ...e,
                            steps: [...e.steps, t.step]
                        };
                    case "rejected":
                        return p(e, t.callId, e => "tool" === e.kind ? { ...e,
                            status: "failed"
                        } : e);
                    case "viewed":
                        return p(e, t.callId, e => "tool" === e.kind ? { ...e,
                            status: "done",
                            images: t.images
                        } : e);
                    case "asked":
                        var s;
                        return { ...e,
                            question: t.question,
                            text: e.text || (null == (s = t.say) ? void 0 : s.trim()) || ""
                        };
                    case "stream":
                        return function(e, t) {
                            switch (t.kind) {
                                case "item-started":
                                    {
                                        let s, {
                                                item: n
                                            } = t,
                                            i = String("function_call" === n.type ? n.call_id : n.id);
                                        if ("message" === n.type && "commentary" === n.phase) return { ...e,
                                            steps: [...e.steps, {
                                                kind: "note",
                                                id: i,
                                                text: ""
                                            }]
                                        };
                                        if ("reasoning" === n.type) return { ...e,
                                            steps: [...e.steps, {
                                                kind: "thought",
                                                id: i,
                                                text: ""
                                            }]
                                        };
                                        if ("web_search_call" === n.type) return { ...e,
                                            steps: [...e.steps, {
                                                kind: "tool",
                                                id: i,
                                                tool: "web_search",
                                                status: "running",
                                                ...r.dq.web_search
                                            }]
                                        };
                                        if ("function_call" === n.type && "string" == typeof(s = n.name) && o.includes(s) && !d.has(n.name)) return { ...e,
                                            steps: [...e.steps, {
                                                kind: "tool",
                                                id: i,
                                                tool: n.name,
                                                status: "running",
                                                ...r.dq[n.name]
                                            }]
                                        };
                                        return e
                                    }
                                case "text-delta":
                                    return h(e, t.itemId) ? p(e, t.itemId, e => "note" === e.kind ? { ...e,
                                        text: e.text + t.delta
                                    } : e) : { ...e,
                                        text: e.text + t.delta
                                    };
                                case "reasoning-delta":
                                    return p(e, t.itemId, e => "thought" === e.kind ? { ...e,
                                        text: e.text + t.delta
                                    } : e);
                                case "arguments-delta":
                                    return e;
                                case "item-done":
                                    {
                                        var s, n, i, a, l;
                                        let {
                                            item: o
                                        } = t;
                                        if ("web_search_call" === o.type) {
                                            let t = null != (n = o.action) ? n : {},
                                                r = null != (i = t.query) ? i : null == (s = t.queries) ? void 0 : s[0],
                                                d = g((Array.isArray(a = t.sources) ? a : []).filter(e => "string" == typeof(null == e ? void 0 : e.url) && /^https?:/.test(e.url)).map(e => ({
                                                    url: String(e.url),
                                                    title: "string" == typeof e.title && e.title ? e.title : m(String(e.url))
                                                })));
                                            return { ...p(e, String(o.id), e => "tool" === e.kind ? { ...e,
                                                    status: "done",
                                                    ...r ? {
                                                        query: r
                                                    } : {},
                                                    ...d.length > 0 ? {
                                                        sources: d
                                                    } : {}
                                                } : e),
                                                sources: g([...e.sources, ...d])
                                            }
                                        }
                                        if ("reasoning" === o.type) return { ...e,
                                            steps: e.steps.filter(e => "thought" !== e.kind || e.id !== o.id || "" !== e.text.trim())
                                        };
                                        if ("message" === o.type) {
                                            let t = h(e, String(o.id)) ? p(e, String(o.id), e => "note" === e.kind ? { ...e,
                                                    text: c(e.text)
                                                } : e) : { ...e,
                                                    text: c(e.text)
                                                },
                                                s = (Array.isArray((l = o).content) ? l.content : []).flatMap(e => {
                                                    var t;
                                                    return null != (t = e.annotations) ? t : []
                                                }).filter(e => "url_citation" === e.type && "string" == typeof e.url).map(e => ({
                                                    url: String(e.url),
                                                    title: e.title || m(String(e.url))
                                                }));
                                            return s.length > 0 ? { ...t,
                                                sources: g([...s, ...t.sources])
                                            } : t
                                        }
                                        return e
                                    }
                                default:
                                    return t
                            }
                        }(e.waiting ? { ...e,
                            waiting: void 0
                        } : e, t.event)
                }
            }

            function u(e) {
                let t = { ...e,
                        waiting: void 0,
                        attempt: void 0,
                        ...(0, r.lv)(e.question) && e.question.partial && {
                            question: void 0
                        }
                    },
                    s = t.steps.map(e => "tool" === e.kind && "running" === e.status ? { ...e,
                        status: "failed"
                    } : e);
                if ("" !== t.text.trim() || "asked" !== t.status && "done" !== t.status) return { ...t,
                    steps: s
                };
                let n = s.map(e => e.kind).lastIndexOf("note"),
                    i = s[n];
                return i && "note" === i.kind && "" !== i.text.trim() ? { ...t,
                    text: i.text,
                    steps: s.filter((e, t) => t !== n)
                } : { ...t,
                    steps: s
                }
            }

            function p(e, t, s) {
                return { ...e,
                    steps: e.steps.map(e => e.id === t ? s(e) : e)
                }
            }
            let h = (e, t) => e.steps.some(e => "note" === e.kind && e.id === t),
                c = e => (0, n.mu)(e).replace(/\s*[+#]{6,}\s*$/, "");

            function g(e) {
                let t = new Map;
                for (let s of e) t.has(s.url) || t.set(s.url, s);
                return [...t.values()]
            }

            function m(e) {
                try {
                    return new URL(e).hostname.replace(/^www\./, "")
                } catch (t) {
                    return e
                }
            }
        },
        81100: (e, t, s) => {
            "use strict";
            s.d(t, {
                JP: () => i,
                mu: () => n
            }), s(21531);
            let n = e => e.replace(/[ \t]*(?:\ue200cite[^\ue200\ue201\s]*\ue201|\ue200?cite(?:\ue202?turn\d+[a-z]+\d+)+\ue201?|\ue200cite)|[ \t]+/g, e => "" === e.trim() ? e : "").replace(/[\ue200-\ue2ff]/g, ""),
                i = e => n(e.replace(/(?:\ue200|cite\ue202)[^\ue200\ue201\s]*$/, ""))
        },
        87844: (e, t, s) => {
            "use strict";
            s.d(t, {
                l8: () => p,
                me: () => o,
                uO: () => i
            });
            var n = s(24367);

            function i(e) {
                if (!e) return d;
                if (e.waiting) return r;
                let t = e.steps[e.steps.length - 1];
                return (null == t ? void 0 : t.kind) === "tool" && "running" === t.status ? u[t.tool] : e.text ? l : 0 === e.steps.length && 0 === e.changes.length ? a : d
            }
            let o = () => u.apply_edits,
                a = {
                    state: "searching",
                    speed: .3
                },
                r = {
                    state: "breathing",
                    speed: .3
                },
                d = {
                    state: "solving",
                    speed: .5
                },
                l = {
                    state: "composing",
                    speed: .6
                },
                u = {
                    read_resume: a,
                    view_resume: a,
                    web_search: {
                        state: "connecting",
                        speed: .5
                    },
                    apply_edits: {
                        state: "weaving",
                        speed: 1
                    },
                    undo: {
                        state: "solving",
                        speed: 1
                    },
                    redo: {
                        state: "solving",
                        speed: 1
                    },
                    download_resume: {
                        state: "shaping",
                        speed: 1
                    },
                    offer_copy: l,
                    ask_questions: l,
                    offer_versions: l
                },
                p = () => (0, n.wH)(e => e.running ? i((0, n.if)(e)) : null)
        },
        95535: (e, t, s) => {
            "use strict";
            s.d(t, {
                U: () => r
            });
            var n = s(95155),
                i = s(74782),
                o = s(7994),
                a = s(64269);

            function r(e) {
                let {
                    state: t = "idle",
                    orb: s = d,
                    size: r = 14,
                    className: u
                } = e;
                return (0, n.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, a.cn)("rs-as-mark", u),
                    "data-state": t,
                    style: {
                        "--rs-as-mark": "".concat(r, "px")
                    },
                    children: "working" === t ? (0, n.jsx)(o.Orb, {
                        state: s.state,
                        speed: s.speed,
                        size: r + 2
                    }) : (0, n.jsx)(i.g, {
                        viewBox: l,
                        className: "rs-as-mark-ink"
                    })
                })
            }
            let d = {
                    state: "solving",
                    speed: .5
                },
                l = "5.5 4 36 36"
        }
    }
]);