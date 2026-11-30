(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1060], {
        633: (e, t, s) => {
            "use strict";
            s.d(t, {
                T5: () => i.T5,
                hP: () => r.hP,
                kX: () => i.kX,
                nO: () => i.nO,
                wV: () => r.wV,
                yC: () => n
            }), s(23836);
            var r = s(29767),
                i = s(99319);

            function n(e, t, s) {
                let i = t.path || (null == s ? void 0 : s.path);
                return "path" === (t.routing || (null == s ? void 0 : s.routing) || "path") ? i ? { ...s,
                    ...t,
                    routing: "path"
                } : r.sb.throw((0, r.kd)(e)) : t.path ? r.sb.throw((0, r.s7)(e)) : { ...s,
                    ...t,
                    path: void 0
                }
            }
        },
        1150: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return o
                }
            });
            let r = s(95155),
                i = s(12115),
                n = s(24437);

            function a(e) {
                return {
                    default: e && "default" in e ? e.default : e
                }
            }
            s(36552);
            let u = {
                    loader: () => Promise.resolve(a(() => null)),
                    loading: null,
                    ssr: !0
                },
                o = function(e) {
                    let t = { ...u,
                            ...e
                        },
                        s = (0, i.lazy)(() => t.loader().then(a)),
                        o = t.loading;

                    function l(e) {
                        let a = o ? (0, r.jsx)(o, {
                                isLoading: !0,
                                pastDelay: !0,
                                error: null
                            }) : null,
                            u = !t.ssr || !!t.loading,
                            l = u ? i.Suspense : i.Fragment,
                            c = t.ssr ? (0, r.jsxs)(r.Fragment, {
                                children: [null, (0, r.jsx)(s, { ...e
                                })]
                            }) : (0, r.jsx)(n.BailoutToCSR, {
                                reason: "next/dynamic",
                                children: (0, r.jsx)(s, { ...e
                                })
                            });
                        return (0, r.jsx)(l, { ...u ? {
                                fallback: a
                            } : {},
                            children: c
                        })
                    }
                    return l.displayName = "LoadableComponent", l
                }
        },
        8567: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "workAsyncStorage", {
                enumerable: !0,
                get: function() {
                    return r.workAsyncStorageInstance
                }
            });
            let r = s(17828)
        },
        16114: (e, t, s) => {
            "use strict";
            s.d(t, {
                A: () => r
            });
            let r = (0, s(30313).A)("outline", "send", "Send", [
                ["path", {
                    d: "M10 14l11 -11",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5",
                    key: "svg-1"
                }]
            ])
        },
        17828: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "workAsyncStorageInstance", {
                enumerable: !0,
                get: function() {
                    return r
                }
            });
            let r = (0, s(64054).createAsyncLocalStorage)()
        },
        19268: (e, t, s) => {
            e.exports = s(44637)
        },
        20063: (e, t, s) => {
            "use strict";
            var r = s(47260);
            s.o(r, "notFound") && s.d(t, {
                notFound: function() {
                    return r.notFound
                }
            }), s.o(r, "useParams") && s.d(t, {
                useParams: function() {
                    return r.useParams
                }
            }), s.o(r, "usePathname") && s.d(t, {
                usePathname: function() {
                    return r.usePathname
                }
            }), s.o(r, "useRouter") && s.d(t, {
                useRouter: function() {
                    return r.useRouter
                }
            }), s.o(r, "useSearchParams") && s.d(t, {
                useSearchParams: function() {
                    return r.useSearchParams
                }
            }), s.o(r, "useSelectedLayoutSegments") && s.d(t, {
                useSelectedLayoutSegments: function() {
                    return r.useSelectedLayoutSegments
                }
            })
        },
        24437: (e, t, s) => {
            "use strict";

            function r(e) {
                let {
                    reason: t,
                    children: s
                } = e;
                return s
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "BailoutToCSR", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), s(24553)
        },
        36552: (e, t, s) => {
            "use strict";

            function r(e) {
                let {
                    moduleIds: t
                } = e;
                return null
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "PreloadChunks", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), s(95155), s(47650), s(8567), s(77278)
        },
        38559: (e, t, s) => {
            "use strict";
            s.d(t, {
                $: () => u,
                s: () => a
            });
            var r = s(74268),
                i = s(69781),
                n = s(93049),
                a = class extends i.k {#
                    e;#
                    t;#
                    s;#
                    r;
                    constructor(e) {
                        super(), this.#e = e.client, this.mutationId = e.mutationId, this.#s = e.mutationCache, this.#t = [], this.state = e.state || u(), this.setOptions(e.options), this.scheduleGc()
                    }
                    setOptions(e) {
                        this.options = e, this.updateGcTime(this.options.gcTime)
                    }
                    get meta() {
                        return this.options.meta
                    }
                    addObserver(e) {
                        this.#t.includes(e) || (this.#t.push(e), this.clearGcTimeout(), this.#s.notify({
                            type: "observerAdded",
                            mutation: this,
                            observer: e
                        }))
                    }
                    removeObserver(e) {
                        this.#t = this.#t.filter(t => t !== e), this.scheduleGc(), this.#s.notify({
                            type: "observerRemoved",
                            mutation: this,
                            observer: e
                        })
                    }
                    optionalRemove() {
                        this.#t.length || ("pending" === this.state.status ? this.scheduleGc() : this.#s.remove(this))
                    }
                    continue () {
                        return this.#r ? .continue() ? ? this.execute(this.state.variables)
                    }
                    async execute(e) {
                        let t = () => {
                                this.#i({
                                    type: "continue"
                                })
                            },
                            s = {
                                client: this.#e,
                                meta: this.options.meta,
                                mutationKey: this.options.mutationKey
                            };
                        this.#r = (0, n.II)({
                            fn: () => this.options.mutationFn ? this.options.mutationFn(e, s) : Promise.reject(Error("No mutationFn found")),
                            onFail: (e, t) => {
                                this.#i({
                                    type: "failed",
                                    failureCount: e,
                                    error: t
                                })
                            },
                            onPause: () => {
                                this.#i({
                                    type: "pause"
                                })
                            },
                            onContinue: t,
                            retry: this.options.retry ? ? 0,
                            retryDelay: this.options.retryDelay,
                            networkMode: this.options.networkMode,
                            canRun: () => this.#s.canRun(this)
                        });
                        let r = "pending" === this.state.status,
                            i = !this.#r.canStart();
                        try {
                            if (r) t();
                            else {
                                this.#i({
                                    type: "pending",
                                    variables: e,
                                    isPaused: i
                                }), await this.#s.config.onMutate ? .(e, this, s);
                                let t = await this.options.onMutate ? .(e, s);
                                t !== this.state.context && this.#i({
                                    type: "pending",
                                    context: t,
                                    variables: e,
                                    isPaused: i
                                })
                            }
                            let n = await this.#r.start();
                            return await this.#s.config.onSuccess ? .(n, e, this.state.context, this, s), await this.options.onSuccess ? .(n, e, this.state.context, s), await this.#s.config.onSettled ? .(n, null, this.state.variables, this.state.context, this, s), await this.options.onSettled ? .(n, null, e, this.state.context, s), this.#i({
                                type: "success",
                                data: n
                            }), n
                        } catch (t) {
                            try {
                                throw await this.#s.config.onError ? .(t, e, this.state.context, this, s), await this.options.onError ? .(t, e, this.state.context, s), await this.#s.config.onSettled ? .(void 0, t, this.state.variables, this.state.context, this, s), await this.options.onSettled ? .(void 0, t, e, this.state.context, s), t
                            } finally {
                                this.#i({
                                    type: "error",
                                    error: t
                                })
                            }
                        } finally {
                            this.#s.runNext(this)
                        }
                    }#
                    i(e) {
                        this.state = (t => {
                            switch (e.type) {
                                case "failed":
                                    return { ...t,
                                        failureCount: e.failureCount,
                                        failureReason: e.error
                                    };
                                case "pause":
                                    return { ...t,
                                        isPaused: !0
                                    };
                                case "continue":
                                    return { ...t,
                                        isPaused: !1
                                    };
                                case "pending":
                                    return { ...t,
                                        context: e.context,
                                        data: void 0,
                                        failureCount: 0,
                                        failureReason: null,
                                        error: null,
                                        isPaused: e.isPaused,
                                        status: "pending",
                                        variables: e.variables,
                                        submittedAt: Date.now()
                                    };
                                case "success":
                                    return { ...t,
                                        data: e.data,
                                        failureCount: 0,
                                        failureReason: null,
                                        error: null,
                                        status: "success",
                                        isPaused: !1
                                    };
                                case "error":
                                    return { ...t,
                                        data: void 0,
                                        error: e.error,
                                        failureCount: t.failureCount + 1,
                                        failureReason: e.error,
                                        isPaused: !1,
                                        status: "error"
                                    }
                            }
                        })(this.state), r.jG.batch(() => {
                            this.#t.forEach(t => {
                                t.onMutationUpdate(e)
                            }), this.#s.notify({
                                mutation: this,
                                type: "updated",
                                action: e
                            })
                        })
                    }
                };

            function u() {
                return {
                    context: void 0,
                    data: void 0,
                    error: null,
                    failureCount: 0,
                    failureReason: null,
                    isPaused: !1,
                    status: "idle",
                    variables: void 0,
                    submittedAt: 0
                }
            }
        },
        44637: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "useRouter", {
                enumerable: !0,
                get: function() {
                    return n
                }
            });
            let r = s(12115),
                i = s(79862);

            function n() {
                return (0, r.useContext)(i.RouterContext)
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        47471: (e, t, s) => {
            "use strict";
            s.d(t, {
                PromisifiedAuthProvider: () => o,
                d: () => l
            });
            var r = s(94018),
                i = s(633),
                n = s(19268),
                a = s(12115);
            let u = a.createContext(null);

            function o(e) {
                let {
                    authPromise: t,
                    children: s
                } = e;
                return a.createElement(u.Provider, {
                    value: t
                }, s)
            }

            function l() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = (0, n.useRouter)(),
                    s = a.useContext(u),
                    o = s;
                return (s && "then" in s && (o = a.use(s)), "undefined" != typeof window) ? (0, r.As)({ ...o,
                    ...e
                }) : t ? (0, r.As)(e) : (0, i.hP)({ ...o,
                    ...e
                })
            }
        },
        64054: (e, t) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var s in t) Object.defineProperty(e, s, {
                    enumerable: !0,
                    get: t[s]
                })
            }(t, {
                bindSnapshot: function() {
                    return a
                },
                createAsyncLocalStorage: function() {
                    return n
                },
                createSnapshot: function() {
                    return u
                }
            });
            let s = Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"), "__NEXT_ERROR_CODE", {
                value: "E504",
                enumerable: !1,
                configurable: !0
            });
            class r {
                disable() {
                    throw s
                }
                getStore() {}
                run() {
                    throw s
                }
                exit() {
                    throw s
                }
                enterWith() {
                    throw s
                }
                static bind(e) {
                    return e
                }
            }
            let i = "undefined" != typeof globalThis && globalThis.AsyncLocalStorage;

            function n() {
                return i ? new i : new r
            }

            function a(e) {
                return i ? i.bind(e) : r.bind(e)
            }

            function u() {
                return i ? i.snapshot() : function(e, ...t) {
                    return e(...t)
                }
            }
        },
        67909: (e, t, s) => {
            "use strict";
            s.d(t, {
                default: () => i.a
            });
            var r = s(86278),
                i = s.n(r)
        },
        71847: (e, t, s) => {
            "use strict";
            s.d(t, {
                A: () => u
            });
            var r = s(12115);
            let i = function() {
                for (var e = arguments.length, t = Array(e), s = 0; s < e; s++) t[s] = arguments[s];
                return t.filter((e, t, s) => !!e && "" !== e.trim() && s.indexOf(e) === t).join(" ").trim()
            };
            var n = {
                xmlns: "http://www.w3.org/2000/svg",
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round"
            };
            let a = (0, r.forwardRef)((e, t) => {
                    let {
                        color: s = "currentColor",
                        size: a = 24,
                        strokeWidth: u = 2,
                        absoluteStrokeWidth: o,
                        className: l = "",
                        children: c,
                        iconNode: h,
                        ...d
                    } = e;
                    return (0, r.createElement)("svg", {
                        ref: t,
                        ...n,
                        width: a,
                        height: a,
                        stroke: s,
                        strokeWidth: o ? 24 * Number(u) / Number(a) : u,
                        className: i("lucide", l),
                        ...d
                    }, [...h.map(e => {
                        let [t, s] = e;
                        return (0, r.createElement)(t, s)
                    }), ...Array.isArray(c) ? c : [c]])
                }),
                u = (e, t) => {
                    let s = (0, r.forwardRef)((s, n) => {
                        let {
                            className: u,
                            ...o
                        } = s;
                        return (0, r.createElement)(a, {
                            ref: n,
                            iconNode: t,
                            className: i("lucide-".concat(e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()), u),
                            ...o
                        })
                    });
                    return s.displayName = "".concat(e), s
                }
        },
        74852: (e, t, s) => {
            "use strict";
            s.d(t, {
                E: () => y
            });
            var r = s(34049),
                i = s(31668),
                n = s(74268),
                a = s(38445),
                u = class extends a.Q {
                    constructor(e = {}) {
                        super(), this.config = e, this.#n = new Map
                    }#
                    n;
                    build(e, t, s) {
                        let n = t.queryKey,
                            a = t.queryHash ? ? (0, r.F$)(n, t),
                            u = this.get(a);
                        return u || (u = new i.X({
                            client: e,
                            queryKey: n,
                            queryHash: a,
                            options: e.defaultQueryOptions(t),
                            state: s,
                            defaultOptions: e.getQueryDefaults(n)
                        }), this.add(u)), u
                    }
                    add(e) {
                        this.#n.has(e.queryHash) || (this.#n.set(e.queryHash, e), this.notify({
                            type: "added",
                            query: e
                        }))
                    }
                    remove(e) {
                        let t = this.#n.get(e.queryHash);
                        t && (e.destroy(), t === e && this.#n.delete(e.queryHash), this.notify({
                            type: "removed",
                            query: e
                        }))
                    }
                    clear() {
                        n.jG.batch(() => {
                            this.getAll().forEach(e => {
                                this.remove(e)
                            })
                        })
                    }
                    get(e) {
                        return this.#n.get(e)
                    }
                    getAll() {
                        return [...this.#n.values()]
                    }
                    find(e) {
                        let t = {
                            exact: !0,
                            ...e
                        };
                        return this.getAll().find(e => (0, r.MK)(t, e))
                    }
                    findAll(e = {}) {
                        let t = this.getAll();
                        return Object.keys(e).length > 0 ? t.filter(t => (0, r.MK)(e, t)) : t
                    }
                    notify(e) {
                        n.jG.batch(() => {
                            this.listeners.forEach(t => {
                                t(e)
                            })
                        })
                    }
                    onFocus() {
                        n.jG.batch(() => {
                            this.getAll().forEach(e => {
                                e.onFocus()
                            })
                        })
                    }
                    onOnline() {
                        n.jG.batch(() => {
                            this.getAll().forEach(e => {
                                e.onOnline()
                            })
                        })
                    }
                },
                o = s(38559),
                l = class extends a.Q {
                    constructor(e = {}) {
                        super(), this.config = e, this.#a = new Set, this.#u = new Map, this.#o = 0
                    }#
                    a;#
                    u;#
                    o;
                    build(e, t, s) {
                        let r = new o.s({
                            client: e,
                            mutationCache: this,
                            mutationId: ++this.#o,
                            options: e.defaultMutationOptions(t),
                            state: s
                        });
                        return this.add(r), r
                    }
                    add(e) {
                        this.#a.add(e);
                        let t = c(e);
                        if ("string" == typeof t) {
                            let s = this.#u.get(t);
                            s ? s.push(e) : this.#u.set(t, [e])
                        }
                        this.notify({
                            type: "added",
                            mutation: e
                        })
                    }
                    remove(e) {
                        if (this.#a.delete(e)) {
                            let t = c(e);
                            if ("string" == typeof t) {
                                let s = this.#u.get(t);
                                if (s)
                                    if (s.length > 1) {
                                        let t = s.indexOf(e); - 1 !== t && s.splice(t, 1)
                                    } else s[0] === e && this.#u.delete(t)
                            }
                        }
                        this.notify({
                            type: "removed",
                            mutation: e
                        })
                    }
                    canRun(e) {
                        let t = c(e);
                        if ("string" != typeof t) return !0; {
                            let s = this.#u.get(t),
                                r = s ? .find(e => "pending" === e.state.status);
                            return !r || r === e
                        }
                    }
                    runNext(e) {
                        let t = c(e);
                        if ("string" != typeof t) return Promise.resolve(); {
                            let s = this.#u.get(t) ? .find(t => t !== e && t.state.isPaused);
                            return s ? .continue() ? ? Promise.resolve()
                        }
                    }
                    clear() {
                        n.jG.batch(() => {
                            this.#a.forEach(e => {
                                this.notify({
                                    type: "removed",
                                    mutation: e
                                })
                            }), this.#a.clear(), this.#u.clear()
                        })
                    }
                    getAll() {
                        return Array.from(this.#a)
                    }
                    find(e) {
                        let t = {
                            exact: !0,
                            ...e
                        };
                        return this.getAll().find(e => (0, r.nJ)(t, e))
                    }
                    findAll(e = {}) {
                        return this.getAll().filter(t => (0, r.nJ)(e, t))
                    }
                    notify(e) {
                        n.jG.batch(() => {
                            this.listeners.forEach(t => {
                                t(e)
                            })
                        })
                    }
                    resumePausedMutations() {
                        let e = this.getAll().filter(e => e.state.isPaused);
                        return n.jG.batch(() => Promise.all(e.map(e => e.continue().catch(r.lQ))))
                    }
                };

            function c(e) {
                return e.options.scope ? .id
            }
            var h = s(56195),
                d = s(63122);

            function f(e) {
                return {
                    onFetch: (t, s) => {
                        let i = t.options,
                            n = t.fetchOptions ? .meta ? .fetchMore ? .direction,
                            a = t.state.data ? .pages || [],
                            u = t.state.data ? .pageParams || [],
                            o = {
                                pages: [],
                                pageParams: []
                            },
                            l = 0,
                            c = async () => {
                                let s = !1,
                                    c = (0, r.ZM)(t.options, t.fetchOptions),
                                    h = async (e, i, n) => {
                                        if (s) return Promise.reject();
                                        if (null == i && e.pages.length) return Promise.resolve(e);
                                        let a = (() => {
                                                let e = {
                                                    client: t.client,
                                                    queryKey: t.queryKey,
                                                    pageParam: i,
                                                    direction: n ? "backward" : "forward",
                                                    meta: t.options.meta
                                                };
                                                return Object.defineProperty(e, "signal", {
                                                    enumerable: !0,
                                                    get: () => (t.signal.aborted ? s = !0 : t.signal.addEventListener("abort", () => {
                                                        s = !0
                                                    }), t.signal)
                                                }), e
                                            })(),
                                            u = await c(a),
                                            {
                                                maxPages: o
                                            } = t.options,
                                            l = n ? r.ZZ : r.y9;
                                        return {
                                            pages: l(e.pages, u, o),
                                            pageParams: l(e.pageParams, i, o)
                                        }
                                    };
                                if (n && a.length) {
                                    let e = "backward" === n,
                                        t = {
                                            pages: a,
                                            pageParams: u
                                        },
                                        s = (e ? function(e, {
                                            pages: t,
                                            pageParams: s
                                        }) {
                                            return t.length > 0 ? e.getPreviousPageParam ? .(t[0], t, s[0], s) : void 0
                                        } : p)(i, t);
                                    o = await h(t, s, e)
                                } else {
                                    let t = e ? ? a.length;
                                    do {
                                        let e = 0 === l ? u[0] ? ? i.initialPageParam : p(i, o);
                                        if (l > 0 && null == e) break;
                                        o = await h(o, e), l++
                                    } while (l < t)
                                }
                                return o
                            };
                        t.options.persister ? t.fetchFn = () => t.options.persister ? .(c, {
                            client: t.client,
                            queryKey: t.queryKey,
                            meta: t.options.meta,
                            signal: t.signal
                        }, s) : t.fetchFn = c
                    }
                }
            }

            function p(e, {
                pages: t,
                pageParams: s
            }) {
                let r = t.length - 1;
                return t.length > 0 ? e.getNextPageParam(t[r], t, s[r], s) : void 0
            }
            var y = class {#
                l;#
                s;#
                c;#
                h;#
                d;#
                f;#
                p;#
                y;
                constructor(e = {}) {
                    this.#l = e.queryCache || new u, this.#s = e.mutationCache || new l, this.#c = e.defaultOptions || {}, this.#h = new Map, this.#d = new Map, this.#f = 0
                }
                mount() {
                    this.#f++, 1 === this.#f && (this.#p = h.m.subscribe(async e => {
                        e && (await this.resumePausedMutations(), this.#l.onFocus())
                    }), this.#y = d.t.subscribe(async e => {
                        e && (await this.resumePausedMutations(), this.#l.onOnline())
                    }))
                }
                unmount() {
                    this.#f--, 0 === this.#f && (this.#p ? .(), this.#p = void 0, this.#y ? .(), this.#y = void 0)
                }
                isFetching(e) {
                    return this.#l.findAll({ ...e,
                        fetchStatus: "fetching"
                    }).length
                }
                isMutating(e) {
                    return this.#s.findAll({ ...e,
                        status: "pending"
                    }).length
                }
                getQueryData(e) {
                    let t = this.defaultQueryOptions({
                        queryKey: e
                    });
                    return this.#l.get(t.queryHash) ? .state.data
                }
                ensureQueryData(e) {
                    let t = this.defaultQueryOptions(e),
                        s = this.#l.build(this, t),
                        i = s.state.data;
                    return void 0 === i ? this.fetchQuery(e) : (e.revalidateIfStale && s.isStaleByTime((0, r.d2)(t.staleTime, s)) && this.prefetchQuery(t), Promise.resolve(i))
                }
                getQueriesData(e) {
                    return this.#l.findAll(e).map(({
                        queryKey: e,
                        state: t
                    }) => [e, t.data])
                }
                setQueryData(e, t, s) {
                    let i = this.defaultQueryOptions({
                            queryKey: e
                        }),
                        n = this.#l.get(i.queryHash),
                        a = n ? .state.data,
                        u = (0, r.Zw)(t, a);
                    if (void 0 !== u) return this.#l.build(this, i).setData(u, { ...s,
                        manual: !0
                    })
                }
                setQueriesData(e, t, s) {
                    return n.jG.batch(() => this.#l.findAll(e).map(({
                        queryKey: e
                    }) => [e, this.setQueryData(e, t, s)]))
                }
                getQueryState(e) {
                    let t = this.defaultQueryOptions({
                        queryKey: e
                    });
                    return this.#l.get(t.queryHash) ? .state
                }
                removeQueries(e) {
                    let t = this.#l;
                    n.jG.batch(() => {
                        t.findAll(e).forEach(e => {
                            t.remove(e)
                        })
                    })
                }
                resetQueries(e, t) {
                    let s = this.#l;
                    return n.jG.batch(() => (s.findAll(e).forEach(e => {
                        e.reset()
                    }), this.refetchQueries({
                        type: "active",
                        ...e
                    }, t)))
                }
                cancelQueries(e, t = {}) {
                    let s = {
                        revert: !0,
                        ...t
                    };
                    return Promise.all(n.jG.batch(() => this.#l.findAll(e).map(e => e.cancel(s)))).then(r.lQ).catch(r.lQ)
                }
                invalidateQueries(e, t = {}) {
                    return n.jG.batch(() => (this.#l.findAll(e).forEach(e => {
                        e.invalidate()
                    }), e ? .refetchType === "none") ? Promise.resolve() : this.refetchQueries({ ...e,
                        type: e ? .refetchType ? ? e ? .type ? ? "active"
                    }, t))
                }
                refetchQueries(e, t = {}) {
                    let s = { ...t,
                        cancelRefetch: t.cancelRefetch ? ? !0
                    };
                    return Promise.all(n.jG.batch(() => this.#l.findAll(e).filter(e => !e.isDisabled() && !e.isStatic()).map(e => {
                        let t = e.fetch(void 0, s);
                        return s.throwOnError || (t = t.catch(r.lQ)), "paused" === e.state.fetchStatus ? Promise.resolve() : t
                    }))).then(r.lQ)
                }
                fetchQuery(e) {
                    let t = this.defaultQueryOptions(e);
                    void 0 === t.retry && (t.retry = !1);
                    let s = this.#l.build(this, t);
                    return s.isStaleByTime((0, r.d2)(t.staleTime, s)) ? s.fetch(t) : Promise.resolve(s.state.data)
                }
                prefetchQuery(e) {
                    return this.fetchQuery(e).then(r.lQ).catch(r.lQ)
                }
                fetchInfiniteQuery(e) {
                    return e.behavior = f(e.pages), this.fetchQuery(e)
                }
                prefetchInfiniteQuery(e) {
                    return this.fetchInfiniteQuery(e).then(r.lQ).catch(r.lQ)
                }
                ensureInfiniteQueryData(e) {
                    return e.behavior = f(e.pages), this.ensureQueryData(e)
                }
                resumePausedMutations() {
                    return d.t.isOnline() ? this.#s.resumePausedMutations() : Promise.resolve()
                }
                getQueryCache() {
                    return this.#l
                }
                getMutationCache() {
                    return this.#s
                }
                getDefaultOptions() {
                    return this.#c
                }
                setDefaultOptions(e) {
                    this.#c = e
                }
                setQueryDefaults(e, t) {
                    this.#h.set((0, r.EN)(e), {
                        queryKey: e,
                        defaultOptions: t
                    })
                }
                getQueryDefaults(e) {
                    let t = [...this.#h.values()],
                        s = {};
                    return t.forEach(t => {
                        (0, r.Cp)(e, t.queryKey) && Object.assign(s, t.defaultOptions)
                    }), s
                }
                setMutationDefaults(e, t) {
                    this.#d.set((0, r.EN)(e), {
                        mutationKey: e,
                        defaultOptions: t
                    })
                }
                getMutationDefaults(e) {
                    let t = [...this.#d.values()],
                        s = {};
                    return t.forEach(t => {
                        (0, r.Cp)(e, t.mutationKey) && Object.assign(s, t.defaultOptions)
                    }), s
                }
                defaultQueryOptions(e) {
                    if (e._defaulted) return e;
                    let t = { ...this.#c.queries,
                        ...this.getQueryDefaults(e.queryKey),
                        ...e,
                        _defaulted: !0
                    };
                    return t.queryHash || (t.queryHash = (0, r.F$)(t.queryKey, t)), void 0 === t.refetchOnReconnect && (t.refetchOnReconnect = "always" !== t.networkMode), void 0 === t.throwOnError && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === r.hT && (t.enabled = !1), t
                }
                defaultMutationOptions(e) {
                    return e ? ._defaulted ? e : { ...this.#c.mutations,
                        ...e ? .mutationKey && this.getMutationDefaults(e.mutationKey),
                        ...e,
                        _defaulted : !0
                    }
                }
                clear() {
                    this.#l.clear(), this.#s.clear()
                }
            }
        },
        79862: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "RouterContext", {
                enumerable: !0,
                get: function() {
                    return r
                }
            });
            let r = s(28140)._(s(12115)).default.createContext(null)
        },
        86278: (e, t, s) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return i
                }
            });
            let r = s(28140)._(s(1150));

            function i(e, t) {
                var s;
                let i = {};
                "function" == typeof e && (i.loader = e);
                let n = { ...i,
                    ...t
                };
                return (0, r.default)({ ...n,
                    modules: null == (s = n.loadableGenerated) ? void 0 : s.modules
                })
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        }
    }
]);