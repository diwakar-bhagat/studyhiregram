(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [87990], {
        20063: (e, t, n) => {
            "use strict";
            var r = n(47260);
            n.o(r, "notFound") && n.d(t, {
                notFound: function() {
                    return r.notFound
                }
            }), n.o(r, "useParams") && n.d(t, {
                useParams: function() {
                    return r.useParams
                }
            }), n.o(r, "usePathname") && n.d(t, {
                usePathname: function() {
                    return r.usePathname
                }
            }), n.o(r, "useRouter") && n.d(t, {
                useRouter: function() {
                    return r.useRouter
                }
            }), n.o(r, "useSearchParams") && n.d(t, {
                useSearchParams: function() {
                    return r.useSearchParams
                }
            }), n.o(r, "useSelectedLayoutSegments") && n.d(t, {
                useSelectedLayoutSegments: function() {
                    return r.useSelectedLayoutSegments
                }
            })
        },
        49447: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                default: () => o
            });
            var r = n(95155),
                s = n(12115),
                u = n(20063);
            let a = [
                ["/resume", "resume"],
                ["/reports", "reports"],
                ["/interviews", "interviews"]
            ];

            function o(e) {
                let {
                    error: t,
                    reset: n
                } = e, o = function(e) {
                    var t;
                    let n = a.find(t => {
                        let [n] = t;
                        return e.startsWith(n)
                    });
                    return null != (t = null == n ? void 0 : n[1]) ? t : "app"
                }((0, u.usePathname)() || "/");
                return (0, s.useEffect)(() => {}, [t]), (0, r.jsx)("div", {
                    className: "min-h-screen flex items-center justify-center bg-black text-white p-6",
                    children: (0, r.jsxs)("div", {
                        className: "text-center space-y-4",
                        children: [(0, r.jsx)("h2", {
                            className: "text-xl font-semibold",
                            children: "app" === o ? "Something went wrong" : "Failed to load ".concat(o)
                        }), (0, r.jsx)("button", {
                            className: "rounded-md border border-white/20 px-3 py-1.5",
                            onClick: () => n(),
                            children: "Try again"
                        })]
                    })
                })
            }
        },
        66777: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 49447))
        }
    },
    e => {
        e.O(0, [28441, 8229, 31255, 77358], () => e(e.s = 66777)), _N_E = e.O()
    }
]);