"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [99299], {
        2186: (e, t, n) => {
            n.d(t, {
                A: () => r
            });
            let r = (0, n(30313).A)("outline", "x", "X", [
                ["path", {
                    d: "M18 6l-12 12",
                    key: "svg-0"
                }],
                ["path", {
                    d: "M6 6l12 12",
                    key: "svg-1"
                }]
            ])
        },
        26497: (e, t, n) => {
            n.d(t, {
                N: () => E
            });
            var r = n(95155),
                o = n(12115),
                l = n(60296),
                u = n(94416),
                i = n(46436),
                s = n(59686),
                c = n(81402),
                a = n(53127);

            function p(e, t) {
                if ("function" == typeof e) return e(t);
                null != e && (e.current = t)
            }
            class f extends o.Component {
                getSnapshotBeforeUpdate(e) {
                    let t = this.props.childRef.current;
                    if ((0, c.s)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
                        let e = t.offsetParent,
                            n = (0, c.s)(e) && e.offsetWidth || 0,
                            r = (0, c.s)(e) && e.offsetHeight || 0,
                            o = getComputedStyle(t),
                            l = this.props.sizeRef.current;
                        l.height = parseFloat(o.height), l.width = parseFloat(o.width), l.top = t.offsetTop, l.left = t.offsetLeft, l.right = n - l.width - l.left, l.bottom = r - l.height - l.top, l.direction = o.direction
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function h(e) {
                var t, n;
                let {
                    children: l,
                    isPresent: u,
                    anchorX: i,
                    anchorY: s,
                    root: c,
                    pop: h
                } = e, d = (0, o.useId)(), m = (0, o.useRef)(null), g = (0, o.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    direction: "ltr"
                }), {
                    nonce: v
                } = (0, o.useContext)(a.Q), x = function(...e) {
                    return o.useCallback(function(...e) {
                        return t => {
                            let n = !1,
                                r = e.map(e => {
                                    let r = p(e, t);
                                    return n || "function" != typeof r || (n = !0), r
                                });
                            if (n) return () => {
                                for (let t = 0; t < r.length; t++) {
                                    let n = r[t];
                                    "function" == typeof n ? n() : p(e[t], null)
                                }
                            }
                        }
                    }(...e), e)
                }(m, !1 !== h ? null != (n = null == (t = l.props) ? void 0 : t.ref) ? n : null == l ? void 0 : l.ref : void 0);
                return (0, o.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: n,
                        left: r,
                        right: o,
                        bottom: l,
                        direction: a
                    } = g.current;
                    if (u || !1 === h || !m.current || !e || !t) return;
                    let p = "rtl" === a;
                    m.current.dataset.motionPopId = d;
                    let f = document.createElement("style");
                    v && (f.nonce = v);
                    let x = null != c ? c : document.head;
                    return x.appendChild(f), f.sheet && f.sheet.insertRule('\n          [data-motion-pop-id="'.concat(d, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            ").concat("left" === i ? p ? "right: ".concat(o) : "left: ".concat(r) : p ? "left: ".concat(r) : "right: ".concat(o), "px !important;\n            ").concat("bottom" === s ? "bottom: ".concat(l) : "top: ".concat(n), "px !important;\n          }\n        ")), () => {
                        var e;
                        null == (e = m.current) || e.removeAttribute("data-motion-pop-id"), x.contains(f) && x.removeChild(f)
                    }
                }, [u]), (0, r.jsx)(f, {
                    isPresent: u,
                    childRef: m,
                    sizeRef: g,
                    pop: h,
                    children: !1 === h ? l : o.cloneElement(l, {
                        ref: x
                    })
                })
            }
            let d = e => {
                let {
                    children: t,
                    initial: n,
                    isPresent: l,
                    onExitComplete: c,
                    custom: a,
                    presenceAffectsLayout: p,
                    mode: f,
                    anchorX: d,
                    anchorY: g,
                    root: v
                } = e, x = (0, u.M)(m), E = (0, o.useId)(), C = (0, o.useRef)(l), y = (0, o.useRef)(c);
                (0, i.E)(() => {
                    C.current = l, y.current = c
                });
                let R = !0,
                    k = (0, o.useMemo)(() => (R = !1, {
                        id: E,
                        initial: n,
                        isPresent: l,
                        custom: a,
                        onExitComplete: e => {
                            for (let t of (x.set(e, !0), x.values()))
                                if (!t) return;
                            c && c()
                        },
                        register: e => (x.set(e, !1), () => {
                            var t;
                            x.delete(e), C.current || x.size || null == (t = y.current) || t.call(y)
                        })
                    }), [l, x, c]);
                return p && R && (k = { ...k
                }), (0, o.useMemo)(() => {
                    x.forEach((e, t) => x.set(t, !1))
                }, [l]), o.useEffect(() => {
                    l || x.size || !c || c()
                }, [l]), t = (0, r.jsx)(h, {
                    pop: "popLayout" === f,
                    isPresent: l,
                    anchorX: d,
                    anchorY: g,
                    root: v,
                    children: t
                }), (0, r.jsx)(s.t.Provider, {
                    value: k,
                    children: t
                })
            };

            function m() {
                return new Map
            }
            var g = n(75601);
            let v = e => e.key || "";

            function x(e) {
                let t = [];
                return o.Children.forEach(e, e => {
                    (0, o.isValidElement)(e) && t.push(e)
                }), t
            }
            let E = e => {
                let {
                    children: t,
                    custom: n,
                    initial: s = !0,
                    onExitComplete: c,
                    presenceAffectsLayout: a = !0,
                    mode: p = "sync",
                    propagate: f = !1,
                    anchorX: h = "left",
                    anchorY: m = "top",
                    root: E
                } = e, [C, y] = (0, g.xQ)(f), R = (0, o.useMemo)(() => x(t), [t]), k = f && !C ? [] : R.map(v), w = (0, o.useRef)(!0), M = (0, o.useRef)(R), b = (0, u.M)(() => new Map), P = (0, o.useRef)(new Set), [j, A] = (0, o.useState)(R), [S, I] = (0, o.useState)(R);
                (0, i.E)(() => {
                    w.current = !1, M.current = R;
                    for (let e = 0; e < S.length; e++) {
                        let t = v(S[e]);
                        k.includes(t) ? (b.delete(t), P.current.delete(t)) : !0 !== b.get(t) && b.set(t, !1)
                    }
                }, [S, k.length, k.join("-")]);
                let z = [];
                if (R !== j) {
                    let e = [...R];
                    for (let t = 0; t < S.length; t++) {
                        let n = S[t],
                            r = v(n);
                        k.includes(r) || (e.splice(t, 0, n), z.push(n))
                    }
                    return "wait" === p && z.length && (e = z), I(x(e)), A(R), null
                }
                let {
                    forceRender: L
                } = (0, o.useContext)(l.L);
                return (0, r.jsx)(r.Fragment, {
                    children: S.map(e => {
                        let t = v(e),
                            o = (!f || !!C) && (R === S || k.includes(t));
                        return (0, r.jsx)(d, {
                            isPresent: o,
                            initial: (!w.current || !!s) && void 0,
                            custom: n,
                            presenceAffectsLayout: a,
                            mode: p,
                            root: E,
                            onExitComplete: o ? void 0 : () => {
                                if (P.current.has(t) || !b.has(t)) return;
                                P.current.add(t), b.set(t, !0);
                                let e = !0;
                                b.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == L || L(), I(M.current), f && (null == y || y()), c && c())
                            },
                            anchorX: h,
                            anchorY: m,
                            children: e
                        }, t)
                    })
                })
            }
        },
        41407: (e, t, n) => {
            n.d(t, {
                I: () => u
            });
            var r = n(40031),
                o = n(15824),
                l = n(12115);

            function u() {
                r.r.current || (0, o.Uu)();
                let [e] = (0, l.useState)(r.O.current);
                return e
            }
        },
        47522: (e, t, n) => {
            n.d(t, {
                A: () => r
            });
            let r = (0, n(30313).A)("outline", "check", "Check", [
                ["path", {
                    d: "M5 12l5 5l10 -10",
                    key: "svg-0"
                }]
            ])
        }
    }
]);