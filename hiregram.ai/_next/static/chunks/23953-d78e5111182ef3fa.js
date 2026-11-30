"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [23953], {
        11526: (e, r, t) => {
            t.d(r, {
                APIKeys: () => o.Lq,
                CreateOrganization: () => o.ul,
                GoogleOneTap: () => o.PQ,
                OrganizationList: () => o.oE,
                OrganizationProfile: () => p,
                OrganizationSwitcher: () => o.NC,
                PricingTable: () => o.nm,
                SignIn: () => u,
                SignInButton: () => o.hZ,
                SignInWithMetamaskButton: () => o.M_,
                SignOutButton: () => o.ct,
                SignUp: () => d,
                SignUpButton: () => o.Ny,
                TaskChooseOrganization: () => o.i9,
                TaskResetPassword: () => o.eN,
                TaskSetupMFA: () => o.xy,
                UserAvatar: () => o.H8,
                UserButton: () => o.uF,
                UserProfile: () => s,
                Waitlist: () => o.cP
            });
            var o = t(94018),
                a = t(12115),
                n = t(633),
                l = t(23367),
                i = t(79194);

            function c(e, r, s = !0) {
                let p = (() => {
                        let e = a.useRef(),
                            {
                                pagesRouter: r
                            } = (0, i.r)();
                        if (r)
                            if (e.current) return e.current;
                            else return e.current = r.pathname.replace(/\/\[\[\.\.\..*/, ""), e.current;
                        let o = t(20063).usePathname,
                            n = t(20063).useParams,
                            l = (o() || "").split("/").filter(Boolean),
                            c = Object.values(n() || {}).filter(e => Array.isArray(e)).flat(1 / 0);
                        return e.current || (e.current = `/${l.slice(0,l.length-c.length).join("/")}`), e.current
                    })(),
                    u = (0, n.yC)(e, r, {
                        path: p
                    });
                return ((e, r, t, n = !0) => {
                    let c = a.useRef(0),
                        {
                            pagesRouter: s
                        } = (0, i.r)(),
                        {
                            session: p,
                            isLoaded: u
                        } = (0, o.wV)();
                    (0, l.Fj)() || a.useEffect(() => {
                        if (!u || t && "path" !== t || n && !p) return;
                        let o = new AbortController,
                            a = () => {
                                let t = s ? `${r}/[[...index]].tsx` : `${r}/[[...rest]]/page.tsx`;
                                throw Error(`
Clerk: The <${e}/> component is not configured correctly. The most likely reasons for this error are:

1. The "${r}" route is not a catch-all route.
It is recommended to convert this route to a catch-all route, eg: "${t}". Alternatively, you can update the <${e}/> component to use hash-based routing by setting the "routing" prop to "hash".

2. The <${e}/> component is mounted in a catch-all route, but all routes under "${r}" are protected by the middleware.
To resolve this, ensure that the middleware does not protect the catch-all route or any of its children. If you are using the "createRouteMatcher" helper, consider adding "(.*)" to the end of the route pattern, eg: "${r}(.*)". For more information, see: https://clerk.com/docs/reference/nextjs/clerk-middleware#create-route-matcher
`)
                            };
                        return s ? s.pathname.match(/\[\[\.\.\..+]]/) || a() : (async () => {
                            let r;
                            if (c.current++, !(c.current > 1)) {
                                try {
                                    let t = `${window.location.origin}${window.location.pathname}/${e}_clerk_catchall_check_${Date.now()}`;
                                    r = await fetch(t, {
                                        signal: o.signal
                                    })
                                } catch {}(null == r ? void 0 : r.status) === 404 && a()
                            }
                        })(), () => {
                            c.current > 1 && o.abort()
                        }
                    }, [u])
                })(e, p, u.routing, s), u
            }
            let s = Object.assign(e => a.createElement(o.Fv, { ...c("UserProfile", e)
                }), { ...o.Fv
                }),
                p = Object.assign(e => a.createElement(o.nC, { ...c("OrganizationProfile", e)
                }), { ...o.nC
                }),
                u = e => a.createElement(o.Ls, { ...c("SignIn", e, !1)
                }),
                d = e => a.createElement(o.Hx, { ...c("SignUp", e, !1)
                })
        },
        17250: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = {};
            ((e, r) => {
                for (var t in r) o(e, t, {
                    get: r[t],
                    enumerable: !0
                })
            })(i, {
                shadcn: () => c
            }), e.exports = ((e, r, t, i) => {
                if (r && "object" == typeof r || "function" == typeof r)
                    for (let t of n(r)) l.call(e, t) || void 0 === t || o(e, t, {
                        get: () => r[t],
                        enumerable: !(i = a(r, t)) || i.enumerable
                    });
                return e
            })(o({}, "__esModule", {
                value: !0
            }), i);
            let c = (0, t(82799).experimental_createTheme)({
                name: "shadcn",
                cssLayerName: "components",
                variables: {
                    colorBackground: "var(--card)",
                    colorDanger: "var(--destructive)",
                    colorForeground: "var(--card-foreground)",
                    colorInput: "var(--input)",
                    colorInputForeground: "var(--card-foreground)",
                    colorModalBackdrop: "var(--color-black)",
                    colorMuted: "var(--muted)",
                    colorMutedForeground: "var(--muted-foreground)",
                    colorNeutral: "var(--foreground)",
                    colorPrimary: "var(--primary)",
                    colorPrimaryForeground: "var(--primary-foreground)",
                    colorRing: "var(--ring)",
                    fontWeight: {
                        normal: "var(--font-weight-normal)",
                        medium: "var(--font-weight-medium)",
                        semibold: "var(--font-weight-semibold)",
                        bold: "var(--font-weight-semibold)"
                    }
                },
                elements: {
                    input: "bg-transparent dark:bg-input/30",
                    cardBox: "shadow-sm border",
                    popoverBox: "shadow-sm border",
                    button: {
                        '&[data-variant="solid"]::after': {
                            display: "none"
                        }
                    },
                    providerIcon__apple: "dark:invert",
                    providerIcon__github: "dark:invert",
                    providerIcon__okx_wallet: "dark:invert",
                    providerIcon__vercel: "dark:invert"
                }
            })
        },
        20224: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = {};
            ((e, r) => {
                for (var t in r) o(e, t, {
                    get: r[t],
                    enumerable: !0
                })
            })(i, {
                shadesOfPurple: () => p
            }), e.exports = ((e, r, t, i) => {
                if (r && "object" == typeof r || "function" == typeof r)
                    for (let t of n(r)) l.call(e, t) || void 0 === t || o(e, t, {
                        get: () => r[t],
                        enumerable: !(i = a(r, t)) || i.enumerable
                    });
                return e
            })(o({}, "__esModule", {
                value: !0
            }), i);
            var c = t(82799),
                s = t(75977);
            let p = (0, c.experimental_createTheme)({
                name: "shadesOfPurple",
                baseTheme: s.dark,
                variables: {
                    colorBackground: "#3f3c77",
                    colorPrimary: "#f8d80d",
                    colorPrimaryForeground: "#38375f",
                    colorInputForeground: "#a1fdfe",
                    colorShimmer: "rgba(161,253,254,0.36)"
                }
            })
        },
        25531: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = {};
            ((e, r) => {
                for (var t in r) o(e, t, {
                    get: r[t],
                    enumerable: !0
                })
            })(i, {
                experimental__simple: () => c
            }), e.exports = ((e, r, t, i) => {
                if (r && "object" == typeof r || "function" == typeof r)
                    for (let t of n(r)) l.call(e, t) || void 0 === t || o(e, t, {
                        get: () => r[t],
                        enumerable: !(i = a(r, t)) || i.enumerable
                    });
                return e
            })(o({}, "__esModule", {
                value: !0
            }), i);
            let c = (0, t(82799).experimental_createTheme)({
                name: "simple",
                simpleStyles: !0
            })
        },
        60323: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = (e, r, t, i) => {
                    if (r && "object" == typeof r || "function" == typeof r)
                        for (let c of n(r)) l.call(e, c) || c === t || o(e, c, {
                            get: () => r[c],
                            enumerable: !(i = a(r, c)) || i.enumerable
                        });
                    return e
                },
                c = (e, r, t) => (i(e, r, "default"), t && i(t, r, "default")),
                s = {};
            e.exports = i(o({}, "__esModule", {
                value: !0
            }), s), c(s, t(75977), e.exports), c(s, t(20224), e.exports), c(s, t(81972), e.exports), c(s, t(17250), e.exports), c(s, t(25531), e.exports)
        },
        75977: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = {};
            ((e, r) => {
                for (var t in r) o(e, t, {
                    get: r[t],
                    enumerable: !0
                })
            })(i, {
                dark: () => c
            }), e.exports = ((e, r, t, i) => {
                if (r && "object" == typeof r || "function" == typeof r)
                    for (let t of n(r)) l.call(e, t) || void 0 === t || o(e, t, {
                        get: () => r[t],
                        enumerable: !(i = a(r, t)) || i.enumerable
                    });
                return e
            })(o({}, "__esModule", {
                value: !0
            }), i);
            let c = (0, t(82799).experimental_createTheme)({
                name: "dark",
                variables: {
                    colorBackground: "#212126",
                    colorNeutral: "white",
                    colorPrimary: "#ffffff",
                    colorPrimaryForeground: "black",
                    colorForeground: "white",
                    colorInputForeground: "white",
                    colorInput: "#26262B"
                },
                elements: {
                    providerIcon__apple: {
                        filter: "invert(1)"
                    },
                    providerIcon__github: {
                        filter: "invert(1)"
                    },
                    providerIcon__okx_wallet: {
                        filter: "invert(1)"
                    },
                    providerIcon__vercel: {
                        filter: "invert(1)"
                    },
                    activeDeviceIcon: {
                        "--cl-chassis-bottom": "#d2d2d2",
                        "--cl-chassis-back": "#e6e6e6",
                        "--cl-chassis-screen": "#e6e6e6",
                        "--cl-screen": "#111111"
                    }
                }
            })
        },
        79194: (e, r, t) => {
            t.d(r, {
                r: () => a
            });
            var o = t(19268);
            let a = () => ({
                pagesRouter: (0, o.useRouter)()
            })
        },
        81972: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = {};
            ((e, r) => {
                for (var t in r) o(e, t, {
                    get: r[t],
                    enumerable: !0
                })
            })(i, {
                neobrutalism: () => u
            }), e.exports = ((e, r, t, i) => {
                if (r && "object" == typeof r || "function" == typeof r)
                    for (let t of n(r)) l.call(e, t) || void 0 === t || o(e, t, {
                        get: () => r[t],
                        enumerable: !(i = a(r, t)) || i.enumerable
                    });
                return e
            })(o({}, "__esModule", {
                value: !0
            }), i);
            var c = t(82799);
            let s = {
                    boxShadow: "3px 3px 0px #000",
                    border: "2px solid #000",
                    "&:focus": {
                        boxShadow: "4px 4px 0px #000",
                        border: "2px solid #000",
                        transform: "scale(1.01)"
                    },
                    "&:active": {
                        boxShadow: "2px 2px 0px #000",
                        transform: "translate(1px)"
                    }
                },
                p = {
                    boxShadow: "3px 3px 0px #000",
                    border: "2px solid #000"
                },
                u = (0, c.experimental_createTheme)({
                    name: "neobrutalism",
                    simpleStyles: !0,
                    variables: {
                        colorPrimary: "#DF1B1B",
                        colorShimmer: "rgba(255,255,255,0.64)",
                        fontWeight: {
                            normal: 500,
                            medium: 600,
                            bold: 700
                        }
                    },
                    elements: {
                        cardBox: {
                            boxShadow: "7px 7px 0px #000",
                            border: "3px solid #000"
                        },
                        card: {
                            borderRadius: "0"
                        },
                        headerSubtitle: {
                            color: "#212126"
                        },
                        alternativeMethodsBlockButton: s,
                        socialButtonsIconButton: { ...s
                        },
                        selectButton: { ...s,
                            ...p,
                            transition: "all 0.2s ease-in-out",
                            "&:focus": {
                                boxShadow: "4px 4px 0px #000",
                                border: "2px solid #000",
                                transform: "scale(1.01)"
                            }
                        },
                        socialButtonsBlockButton: { ...s,
                            color: "#212126"
                        },
                        profileSectionPrimaryButton: s,
                        profileSectionItem: {
                            color: "#212126"
                        },
                        avatarImageActionsUpload: s,
                        menuButton: p,
                        menuList: p,
                        formButtonPrimary: s,
                        navbarButton: s,
                        formFieldAction: {
                            fontWeight: "700"
                        },
                        formFieldInput: { ...p,
                            transition: "all 0.2s ease-in-out",
                            "&:focus": {
                                boxShadow: "4px 4px 0px #000",
                                border: "2px solid #000",
                                transform: "scale(1.01)"
                            },
                            "&:hover": { ...p,
                                transform: "scale(1.01)"
                            }
                        },
                        table: p,
                        tableHead: {
                            color: "#212126"
                        },
                        dividerLine: {
                            background: "#000"
                        },
                        dividerText: {
                            fontWeight: "700",
                            color: "#212126"
                        },
                        footer: {
                            background: "#fff",
                            "& div": {
                                color: "#212126"
                            }
                        },
                        footerActionText: {
                            color: "#212126"
                        },
                        footerActionLink: {
                            fontWeight: "700",
                            borderBottom: "3px solid",
                            "&:focus": {
                                boxShadow: "none"
                            }
                        },
                        actionCard: { ...p
                        },
                        badge: {
                            border: "1px solid #000",
                            background: "#fff",
                            color: "#212126"
                        }
                    }
                })
        },
        82799: e => {
            var r = Object.defineProperty,
                t = Object.getOwnPropertyDescriptor,
                o = Object.getOwnPropertyNames,
                a = Object.prototype.hasOwnProperty,
                n = {};
            ((e, t) => {
                for (var o in t) r(e, o, {
                    get: t[o],
                    enumerable: !0
                })
            })(n, {
                experimental_createTheme: () => l
            }), e.exports = ((e, n, l, i) => {
                if (n && "object" == typeof n || "function" == typeof n)
                    for (let l of o(n)) a.call(e, l) || void 0 === l || r(e, l, {
                        get: () => n[l],
                        enumerable: !(i = t(n, l)) || i.enumerable
                    });
                return e
            })(r({}, "__esModule", {
                value: !0
            }), n);
            let l = e => ({ ...e,
                __type: "prebuilt_appearance"
            })
        },
        98806: (e, r, t) => {
            var o = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                n = Object.getOwnPropertyNames,
                l = Object.prototype.hasOwnProperty,
                i = (e, r, t, i) => {
                    if (r && "object" == typeof r || "function" == typeof r)
                        for (let c of n(r)) l.call(e, c) || c === t || o(e, c, {
                            get: () => r[c],
                            enumerable: !(i = a(r, c)) || i.enumerable
                        });
                    return e
                },
                c = (e, r, t) => (i(e, r, "default"), t && i(t, r, "default")),
                s = {};
            e.exports = i(o({}, "__esModule", {
                value: !0
            }), s), c(s, t(82799), e.exports), c(s, t(60323), e.exports)
        }
    }
]);