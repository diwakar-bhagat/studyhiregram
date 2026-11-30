(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [34219], {
        48748: (e, r, n) => {
            Promise.resolve().then(n.bind(n, 54062))
        },
        54062: (e, r, n) => {
            "use strict";
            n.r(r), n.d(r, {
                default: () => i
            });
            var t = n(95155);

            function i(e) {
                let {
                    error: r,
                    reset: n
                } = e;
                return (0, t.jsx)("html", {
                    lang: "en",
                    children: (0, t.jsx)("body", {
                        style: {
                            margin: 0,
                            minHeight: "100vh",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "1.5rem",
                            background: "#000",
                            color: "#fff",
                            fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif'
                        },
                        children: (0, t.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                maxWidth: "28rem"
                            },
                            children: [(0, t.jsx)("h2", {
                                style: {
                                    margin: 0,
                                    fontSize: "1.25rem",
                                    fontWeight: 600
                                },
                                children: "Something went wrong"
                            }), (0, t.jsx)("p", {
                                style: {
                                    margin: "0.75rem 0 0",
                                    fontSize: "0.875rem",
                                    color: "rgba(255,255,255,0.6)"
                                },
                                children: "The page failed to load. Try again, or head back to the homepage."
                            }), (0, t.jsxs)("div", {
                                style: {
                                    marginTop: "1.25rem",
                                    display: "flex",
                                    gap: "0.75rem",
                                    justifyContent: "center"
                                },
                                children: [(0, t.jsx)("button", {
                                    onClick: () => n(),
                                    style: {
                                        borderRadius: "0.375rem",
                                        border: "1px solid rgba(255,255,255,0.2)",
                                        background: "transparent",
                                        color: "#fff",
                                        padding: "0.375rem 0.75rem",
                                        font: "inherit",
                                        cursor: "pointer"
                                    },
                                    children: "Try again"
                                }), (0, t.jsx)("a", {
                                    href: "/",
                                    style: {
                                        borderRadius: "0.375rem",
                                        border: "1px solid rgba(255,255,255,0.2)",
                                        padding: "0.375rem 0.75rem",
                                        color: "#fff",
                                        textDecoration: "none"
                                    },
                                    children: "Go home"
                                })]
                            }), r.digest && (0, t.jsxs)("p", {
                                style: {
                                    margin: "1.25rem 0 0",
                                    fontSize: "0.75rem",
                                    color: "rgba(255,255,255,0.35)"
                                },
                                children: ["Reference: ", r.digest]
                            })]
                        })
                    })
                })
            }
        }
    },
    e => {
        e.O(0, [28441, 8229, 31255, 77358], () => e(e.s = 48748)), _N_E = e.O()
    }
]);