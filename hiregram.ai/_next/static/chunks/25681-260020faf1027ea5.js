"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [25681], {
        14829: (e, r, t) => {
            t.d(r, {
                NW: () => n,
                s1: () => s
            });
            let n = {
                    admin: "/admin/dashboard",
                    sponsor: "/sponsor",
                    ambassador: "/ambassador"
                },
                s = "/resume"
        },
        17378: (e, r, t) => {
            t.d(r, {
                LO: () => R,
                TD: () => o,
                lz: () => j,
                PH: () => x,
                NY: () => g,
                sP: () => A,
                uW: () => S,
                me: () => E,
                k7: () => N,
                V5: () => f,
                Tn: () => m,
                ek: () => h,
                Ec: () => w,
                _X: () => q
            });
            var n = t(13329),
                s = t(58316);
            let i = ["/", "/about", "/pricing", "/pricing/india", "/privacy", "/terms", "/sign-in(.*)", "/sign-up(.*)", "/join/(.*)", "/gift/(.*)", "/ambassador-card/(.*)", "/robots.txt", "/sitemap.xml", "/llms.txt", "/og", "/print/resume", "/tour-stage", "/interviews", "/resume", "/api/interview-types", "/api/billing/me", "/api/billing/code", "/api/partner/v1(.*)", "/interviews/behavioral", "/interviews/dsa", "/interviews/fundamentals", "/interviews/guesstimate", "/interviews/maang", "/interviews/puzzles", "/interviews/resume"],
                a = ["/interviews/(.*)", "/reports", "/reports/(.*)", "/resume/(.*)", "/billing", "/billing/(.*)", "/ambassador", "/ambassador/(.*)", "/sponsor", "/sponsor/(.*)", "/admin", "/admin/(.*)", "/dev", "/dev/(.*)", "/i/(.*)", "/start/(.*)", "/email/(.*)"];
            var l = t(14829);
            let o = [{
                    title: "Resume",
                    href: "/resume"
                }, {
                    title: "Interviews",
                    href: "/interviews"
                }, {
                    title: "Reports",
                    href: "/reports"
                }],
                u = {
                    admin: {
                        title: "Admin",
                        href: l.NW.admin
                    },
                    sponsor: {
                        title: "Dashboard",
                        href: l.NW.sponsor
                    },
                    ambassador: {
                        title: "Dashboard",
                        href: l.NW.ambassador
                    }
                };

            function m(e) {
                return "admin" === e || "sponsor" === e || "ambassador" === e ? u[e] : null
            }
            let p = "/dev/interview-preview",
                d = ["/sign-in", "/sign-up", p, "/admin"];

            function c(e, r) {
                return r.endsWith("(.*)") ? e.startsWith(r.slice(0, -4)) : e === r
            }

            function f(e) {
                return !i.some(r => c(e, r)) && a.some(r => c(e, r))
            }

            function b(e, r) {
                return e === r || e.startsWith(r + "/")
            }
            let v = ["/", "/about", "/privacy", "/terms"];

            function h(e) {
                return !(v.some(r => r === e) || (0, s.G)(e)) && !d.some(r => b(e, r))
            }

            function w(e) {
                return !(v.some(r => r === e) || g(e)) && !["/sign-in", "/sign-up"].some(r => b(e, r))
            }

            function g(e) {
                return (0, s.G)(e) || b(e, p)
            }

            function x(e, r) {
                return b(e, r)
            }

            function N(e, r) {
                if (b(e, r)) return e === r ? "page" : "true"
            }

            function A(e) {
                return "/resume/new" === e
            }

            function E(e) {
                return "/resume" === e
            }

            function S(e) {
                return /^\/resume\/[^/]+/.test(e) && !A(e)
            }
            let _ = {
                    [n.qN.GUESSTIMATE]: "Guesstimate",
                    [n.qN.PUZZLES]: "Puzzles",
                    [n.qN.DSA]: "DSA",
                    [n.qN.FUNDAMENTALS]: "Fundamentals",
                    [n.qN.MAANG]: "MAANG",
                    [n.qN.RESUME]: "Resume",
                    [n.qN.BEHAVIORAL]: "Behavioral"
                },
                R = "py-1.5 font-serif text-[20px] sm:text-[24px]",
                k = {
                    label: "Admin",
                    href: "/admin/dashboard"
                },
                W = {
                    label: "Users",
                    href: "/admin/users"
                };

            function j(e) {
                if (/^\/reports\/[^/]+/.test(e)) return [{
                    label: "Reports",
                    href: "/reports"
                }, {
                    label: "Report",
                    named: "wait"
                }];
                let r = function(e) {
                    var r;
                    let t = /^\/interviews\/([^/]+)\/?$/.exec(e);
                    return t && null != (r = _[t[1].replaceAll("-", "_")]) ? r : null
                }(e);
                if (r) return [{
                    label: "Interviews",
                    href: "/interviews"
                }, {
                    label: r
                }];
                let t = /^\/admin\/users\/([^/]+)\/interviews\/[^/]+\/report$/.exec(e);
                if (t) return [k, W, {
                    label: "Interviews",
                    href: "/admin/users/".concat(t[1], "/interviews")
                }, {
                    label: "Report",
                    named: "wait"
                }];
                if (/^\/admin\/users\/[^/]+\/interviews$/.test(e)) return [k, W, {
                    label: "Interviews"
                }];
                let n = /^\/sponsor\/([^/]+)\/reports\/[^/]+$/.exec(e);
                return n ? [{
                    label: "Dashboard",
                    href: "/sponsor/".concat(n[1])
                }, {
                    label: "Report",
                    named: "wait"
                }] : []
            }

            function q(e, r) {
                let t = e.at(-1);
                return (null == t ? void 0 : t.named) ? r ? [...e.slice(0, -1), {
                    label: r
                }] : e.slice(0, -1) : e
            }
        },
        53724: (e, r, t) => {
            t.d(r, {
                TG: () => i,
                p3: () => n,
                rS: () => s
            });
            let n = t(87008).S,
                s = "font-serif font-normal whitespace-nowrap text-[17px] sm:text-[20px]",
                i = "".concat(s, " shrink-0 rounded-md py-1.5 text-[var(--hg-ink)] ").concat(n)
        },
        76650: (e, r, t) => {
            t.d(r, {
                J: () => o,
                S: () => a
            });
            var n = t(95155),
                s = t(64269),
                i = t(17378);

            function a(e) {
                let {
                    children: r,
                    end: t,
                    className: i
                } = e;
                return (0, n.jsxs)("div", {
                    className: (0, s.cn)("flex items-center justify-between gap-3 [--hg-bar-inset:28px] sm:[--hg-bar-inset:32px] lg:[--hg-bar-inset:40px]", "h-[calc(var(--hg-bar-inset)*2_+_24px)] pl-[var(--hg-bar-inset)] pr-[calc(var(--hg-bar-inset)_-_6px)]", i),
                    children: [(0, n.jsx)(l, {
                        children: r
                    }), t]
                })
            }

            function l(e) {
                let {
                    children: r
                } = e;
                return (0, n.jsxs)("div", {
                    className: "flex min-w-0 items-baseline gap-3 sm:gap-4",
                    children: [(0, n.jsx)(o, {
                        className: "-mr-3 sm:-mr-4"
                    }), r]
                })
            }

            function o(e) {
                let {
                    className: r
                } = e;
                return (0, n.jsx)("span", {
                    "aria-hidden": !0,
                    className: (0, s.cn)(i.LO, "invisible w-0", r),
                    children: "​"
                })
            }
        }
    }
]);