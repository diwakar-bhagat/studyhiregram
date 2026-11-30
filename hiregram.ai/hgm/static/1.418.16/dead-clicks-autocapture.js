! function() {
    "use strict";

    function t() {
        return t = Object.assign ? Object.assign.bind() : function(t) {
            for (var i = 1; arguments.length > i; i++) {
                var r = arguments[i];
                for (var e in r)({}).hasOwnProperty.call(r, e) && (t[e] = r[e])
            }
            return t
        }, t.apply(null, arguments)
    }
    var i = "undefined" != typeof window ? window : void 0,
        r = "undefined" != typeof globalThis ? globalThis : i,
        e = null == r ? void 0 : r.document;
    null != r && r.XMLHttpRequest && new r.XMLHttpRequest;
    var n = "undefined" != typeof globalThis ? globalThis : i;
    n && "undefined" == typeof self && (n.self = n), n && "undefined" == typeof File && (n.File = function() {});
    var a = null != i ? i : {};

    function s(t, i) {
        return -1 !== t.indexOf(i)
    }
    var o = function(t) {
            return t.trim()
        },
        u = Object.prototype,
        l = u.hasOwnProperty,
        c = u.toString,
        h = Array.isArray || function(t) {
            return "[object Array]" === c.call(t)
        },
        v = t => "function" == typeof t,
        f = t => void 0 === t,
        d = t => "[object String]" == c.call(t),
        _ = t => null === t,
        p = t => f(t) || _(t),
        b = t => "[object Number]" == c.call(t) && t == t,
        g = t => t instanceof FormData;

    function m(t) {
        return t ? t.split("#")[0] : t
    }
    var w = function(t, r) {
            var e = (void 0 === r ? {} : r).debugEnabled,
                n = {
                    F(r) {
                        if (i && (i.POSTHOG_DEBUG || e) && !f(i.console) && i.console) {
                            for (var n = ("__rrweb_original__" in i.console[r] ? i.console[r].__rrweb_original__ : i.console[r]), a = arguments.length, s = new Array(a > 1 ? a - 1 : 0), o = 1; a > o; o++) s[o - 1] = arguments[o];
                            n(t, ...s)
                        }
                    },
                    debug() {
                        for (var t = arguments.length, i = new Array(t), r = 0; t > r; r++) i[r] = arguments[r];
                        n.F("debug", ...i)
                    },
                    info() {
                        for (var t = arguments.length, i = new Array(t), r = 0; t > r; r++) i[r] = arguments[r];
                        n.F("log", ...i)
                    },
                    warn() {
                        for (var t = arguments.length, i = new Array(t), r = 0; t > r; r++) i[r] = arguments[r];
                        n.F("warn", ...i)
                    },
                    error() {
                        for (var t = arguments.length, i = new Array(t), r = 0; t > r; r++) i[r] = arguments[r];
                        n.F("error", ...i)
                    },
                    critical() {
                        for (var i = arguments.length, r = new Array(i), e = 0; i > e; e++) r[e] = arguments[e];
                        console.error(t, ...r)
                    },
                    uninitializedWarning(t) {
                        n.error("You must initialize PostHog before calling " + t)
                    },
                    createLogger: (i, r) => w(t + " " + i, r)
                };
            return n
        },
        y = w("[PostHog.js]"),
        k = y.createLogger;

    function A(t, i) {
        if (!p(t))
            if (h(t)) t.forEach(i);
            else if (g(t)) t.forEach(((t, r) => i(t, r)));
        else
            for (var r in t) l.call(t, r) && i(t[r], r)
    }
    var x = function(t) {
        for (var i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), e = 1; i > e; e++) r[e - 1] = arguments[e];
        for (var n of r)
            for (var a in n) void 0 !== n[a] && (t[a] = n[a]);
        return t
    };

    function C(t) {
        for (var i = Object.keys(t), r = i.length, e = new Array(r); r--;) e[r] = [i[r], t[i[r]]];
        return e
    }

    function D(t, i, r, e) {
        var n = null != e ? e : {},
            a = n.capture,
            s = n.passive;
        null == t || t.addEventListener(i, r, {
            capture: void 0 !== a && a,
            passive: void 0 === s || s
        })
    }
    var O = 1,
        j = 3,
        M = 11;

    function E(t) {
        return !!t && t.nodeType === O
    }

    function S(t, i) {
        return !!t && !!t.tagName && t.tagName.toLowerCase() === i.toLowerCase()
    }

    function T(t) {
        return !!t && t.nodeType === M && E(t.host)
    }
    var L = 1e3;

    function z(t) {
        return t ? o(t).split(/\s+/) : []
    }

    function H(t) {
        var i = "";
        switch (typeof t.className) {
            case "string":
                i = t.className;
                break;
            case "object":
                i = (t.className && "baseVal" in t.className ? t.className.baseVal : null) || t.getAttribute("class") || "";
                break;
            default:
                i = ""
        }
        return z(i)
    }

    function R(t) {
        var i = "";
        return W(t) && !q(t) && t.childNodes && t.childNodes.length && A(t.childNodes, (function(t) {
            var r, e;
            (function(t) {
                return !!t && t.nodeType === j
            })(t) && t.textContent && (i += null !== (r = p(e = t.textContent) ? null : o(e).split(/(\s+)/).filter((t => Q(t))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)) && void 0 !== r ? r : "")
        })), o(i)
    }
    var P = ["a", "button", "form", "input", "select", "textarea", "label"];

    function U(t) {
        var i = t.parentNode;
        return !(!i || !E(i)) && i
    }
    var Z = [".ph-no-deadclick", ".ph-no-capture"];
    var F = t => !t || S(t, "html") || !E(t),
        I = (t, r) => {
            if (!i || F(t)) return {
                parentIsUsefulElement: !1,
                targetElementList: []
            };
            for (var e = !1, n = [t], a = t; a.parentNode && !S(a, "body");)
                if (T(a.parentNode)) n.push(a.parentNode.host), a = a.parentNode.host;
                else {
                    var s = U(a);
                    if (!s) break;
                    if (P.indexOf(s.tagName.toLowerCase()) > -1) e = !0;
                    else try {
                        var o = i.getComputedStyle(s);
                        o && "pointer" === o.getPropertyValue("cursor") && (e = !0)
                    } catch (t) {}
                    n.push(s), a = s
                }
            return {
                parentIsUsefulElement: e,
                targetElementList: n
            }
        };

    function W(t) {
        for (var i = new Set, r = 0, e = t; e.parentNode && !S(e, "body"); e = e.parentNode) {
            if (r++ >= L || i.has(e)) return !1;
            i.add(e);
            var n = H(e);
            if (s(n, "ph-sensitive") || s(n, "ph-no-capture")) return !1
        }
        if (s(H(t), "ph-include")) return !0;
        var a = t.type || "";
        if (d(a)) switch (a.toLowerCase()) {
            case "hidden":
            case "password":
                return !1
        }
        var o = t.name || t.id || "";
        return !d(o) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(o.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function q(t) {
        return !!(S(t, "input") && !["button", "checkbox", "submit", "reset"].includes(t.type) || S(t, "select") || S(t, "textarea") || "true" === t.getAttribute("contenteditable"))
    }
    var B = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        N = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        V = [16, 15, 14, 13],
        G = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        K = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Y = /[0-9A-Za-z_]/;

    function J(t) {
        for (var i = 0, r = !1, e = t.length - 1; e >= 0; e--) {
            var n = t.charCodeAt(e) - 48;
            r && (n *= 2) > 9 && (n -= 9), i += n, r = !r
        }
        return i % 10 == 0
    }

    function Q(t, i) {
        if (void 0 === i && (i = !0), p(t)) return !1;
        if (d(t)) {
            t = o(t);
            var r = i ? B.test((t || "").replace(/[- ]/g, "")) : function(t) {
                var i;
                for (N.lastIndex = 0; i = N.exec(t);) {
                    var r = i[2];
                    if (r)
                        for (var e = r.replace(/[- ]/g, ""), n = 0; e.length > n; n++)
                            for (var a of V) {
                                var s = n + a;
                                if (e.length >= s) {
                                    var o = e.slice(n, s);
                                    if (B.test(o) && J(o)) return !0
                                }
                            }
                }
                return !1
            }(t);
            if (r) return !1;
            var e = i ? G.test(t) : function(t) {
                var i;
                for (K.lastIndex = 0; i = K.exec(t);) {
                    var r = i[1],
                        e = i[3];
                    if (!(r && e && Y.test(r) && Y.test(e))) return !0
                }
                return !1
            }(t);
            if (e) return !1
        }
        return !0
    }

    function X(t) {
        var i = R(t);
        return Q(i = (i + " " + tt(t)).trim()) ? i : ""
    }

    function tt(t) {
        var i = "";
        return t && t.childNodes && t.childNodes.length && A(t.childNodes, (function(t) {
            var r;
            if (t && "span" === (null == (r = t.tagName) ? void 0 : r.toLowerCase())) try {
                var e = R(t);
                i = (i + " " + e).trim(), t.childNodes && t.childNodes.length && (i = (i + " " + tt(t)).trim())
            } catch (t) {
                y.error("[AutoCapture]", t)
            }
        })), i
    }

    function it(t) {
        return t.replace(/"|\\"/g, '\\"')
    }

    function rt(t) {
        var i = t.attr__class;
        if (i) return h(i) ? i : z(i)
    }

    function et(t, i) {
        return i.length > t ? i.slice(0, t) + "..." : i
    }

    function nt(t) {
        if (t.previousElementSibling) return t.previousElementSibling;
        var i = t;
        do {
            i = i.previousSibling
        } while (i && !E(i));
        return i
    }

    function at(r, n) {
        var a, o, u = n.e,
            l = n.maskAllElementAttributes,
            c = n.maskAllText,
            h = n.elementAttributeIgnoreList,
            v = n.disableCaptureUrlHashes;
        if (!E(r)) return {
            props: {}
        };
        for (var _ = [r], p = new Set([r]), b = r; b.parentNode && !S(b, "body") && L > _.length;)
            if (T(b.parentNode)) {
                var g = b.parentNode.host;
                if (p.has(g)) break;
                p.add(g), _.push(g), b = g
            } else {
                if (!E(b.parentNode)) break;
                if (p.has(b.parentNode)) break;
                p.add(b.parentNode), _.push(b.parentNode), b = b.parentNode
            }
        var w, y, k, D, O = [],
            j = {},
            M = !1,
            U = !1;
        if (A(_, (t => {
                var i = W(t);
                if (S(t, "a")) {
                    var r = t.getAttribute("href");
                    M = !!(i && r && Q(r)) && (v ? m(r) : r)
                }
                s(H(t), "ph-no-capture") && (U = !0), O.push(function(t, i, r, e, n) {
                    void 0 === n && (n = !1);
                    var a = t.tagName.toLowerCase(),
                        s = {
                            tag_name: a
                        };
                    P.indexOf(a) > -1 && !r && (s.$el_text = "a" === a.toLowerCase() || "button" === a.toLowerCase() ? et(1024, X(t)) : et(1024, R(t)));
                    var o = H(t);
                    o.length > 0 && (s.classes = o.filter((function(t) {
                        return "" !== t
                    }))), A(t.attributes, (function(r) {
                        var a;
                        if ((!q(t) || -1 !== ["name", "id", "class", "aria-label"].indexOf(r.name)) && (null == e || !e.includes(r.name)) && !i && Q(r.value) && (!d(a = r.name) || "_ngcontent" !== a.substring(0, 10) && "_nghost" !== a.substring(0, 7))) {
                            var o = r.value;
                            "class" === r.name && (o = z(o).join(" ")), s["attr__" + r.name] = et(1024, "href" === r.name && n ? m(o) : o)
                        }
                    }));
                    for (var u = 1, l = 1, c = t; c = nt(c);) u++, c.tagName === t.tagName && l++;
                    return s.nth_child = u, s.nth_of_type = l, s
                }(t, l, c, h, v));
                var e = function(t) {
                    if (!W(t)) return {};
                    var i = {};
                    return A(t.attributes, (function(t) {
                        if (t.name && 0 === t.name.indexOf("data-ph-capture-attribute")) {
                            var r = t.name.replace("data-ph-capture-attribute-", ""),
                                e = t.value;
                            r && e && Q(e) && (i[r] = e)
                        }
                    })), i
                }(t);
                x(j, e)
            })), U) return {
            props: {},
            explicitNoCapture: U
        };
        if (c || (O[0].$el_text = S(r, "a") || S(r, "button") ? X(r) : R(r)), M) {
            var Z, F;
            O[0].attr__href = M;
            var I = null == (y = M, k = null == e ? void 0 : e.createElement("a"), Z = f(k) ? null : (k.href = y, k)) ? void 0 : Z.host,
                B = null == i || null == (F = i.location) ? void 0 : F.host;
            I && B && I !== B && (w = M)
        }
        return {
            props: x({
                $event_type: u.type,
                $ce_version: 1
            }, {
                $elements: O
            }, {
                $elements_chain: (D = O, function(i) {
                    return i.map((i => {
                        var r, e, n = "";
                        if (i.tag_name && (n += i.tag_name), i.attr_class)
                            for (var a of (i.attr_class.sort(), i.attr_class)) n += "." + a.replace(/"/g, "");
                        var s = t({}, i.text ? {
                                text: i.text
                            } : {}, {
                                "nth-child": null !== (r = i.nth_child) && void 0 !== r ? r : 0,
                                "nth-of-type": null !== (e = i.nth_of_type) && void 0 !== e ? e : 0
                            }, i.href ? {
                                href: i.href
                            } : {}, i.attr_id ? {
                                attr_id: i.attr_id
                            } : {}, i.attributes),
                            o = {};
                        return C(s).sort(((t, i) => t[0].localeCompare(i[0]))).forEach((t => {
                            var i = t[1];
                            return o[it(t[0].toString())] = it(i.toString())
                        })), (n += ":") + C(o).map((t => t[0] + '="' + t[1] + '"')).join("")
                    })).join(";")
                }(function(t) {
                    return t.map((t => {
                        var i, r, e = {
                            text: null == (i = t.$el_text) ? void 0 : i.slice(0, 400),
                            tag_name: t.tag_name,
                            href: null == (r = t.attr__href) ? void 0 : r.slice(0, 2048),
                            attr_class: rt(t),
                            attr_id: t.attr__id,
                            nth_child: t.nth_child,
                            nth_of_type: t.nth_of_type,
                            attributes: {}
                        };
                        return C(t).filter((t => 0 === t[0].indexOf("attr__"))).forEach((t => e.attributes[t[0]] = t[1])), e
                    }))
                }(D)))
            }, null != (a = O[0]) && a.$el_text ? {
                $el_text: null == (o = O[0]) ? void 0 : o.$el_text
            } : {}, w && "click" === u.type ? {
                $external_click_url: w
            } : {}, j)
        }
    }
    k("[AutoCapture]");
    var st = {};

    function ot(t, r) {
        var e = st[t];
        if (e) return e;
        var n, a = r[t];
        if (v(n = a) && -1 !== n.toString().indexOf("[native code]") && (null == i || !i.Zone)) return st[t] = a.bind(r);
        var o, u = r.document;
        if (u && v(u.createElement)) {
            var l, c = !1;
            try {
                (l = u.createElement("iframe")).hidden = !0, u.head.appendChild(l);
                var h, f, d = l.contentWindow;
                d && d[t] && (a = d[t], "MutationObserver" === t && s(o = null !== (h = null == (f = r.navigator) ? void 0 : f.userAgent) && void 0 !== h ? h : "", "AppleWebKit") && !s(o, "Chrome") && (l.classList.add("rr-block", "ph-no-capture"), c = !0))
            } catch (i) {
                y.warn("Could not create sandbox iframe for " + t + " check, bailing to assignableWindow." + t + ": ", i)
            } finally {
                var _;
                !c && null != (_ = l) && _.parentNode && l.parentNode.removeChild(l)
            }
        }
        return a && v(a) ? st[t] = a.bind(r) : a
    }

    function ut(i, r) {
        var e, n, a = f((e = i).target) ? e.srcElement || null : null != (n = e.target) && n.shadowRoot ? e.composedPath()[0] || null : e.target || null;
        return a ? t({
            node: a,
            originalEvent: i,
            timestamp: Date.now()
        }, r) : null
    }

    function lt(t, i) {
        return Math.abs(t) < Math.abs(i) ? 0 > i ? "up" : "down" : 0 > t ? "left" : "right"
    }

    function ct(t) {
        return "swipe" === t.type ? "$dead_swipe" : "$dead_click"
    }
    var ht = "canvas,video,audio,embed,object",
        vt = 1e3;

    function ft(t, i) {
        return b(t) && t >= i
    }

    function dt(t) {
        return t >= 0 && vt > t ? t : void 0
    }

    function _t(t, i) {
        return i ? dt(t - i) : void 0
    }
    class pt {
        mi(t) {
            var i, r, e, n, a, s, o, u, l = this.gi((null == t ? void 0 : t.__onCapture) || this.yi.bind(this));
            return {
                element_attribute_ignorelist: null !== (i = null == t ? void 0 : t.element_attribute_ignorelist) && void 0 !== i ? i : l.element_attribute_ignorelist,
                scroll_threshold_ms: null !== (r = null == t ? void 0 : t.scroll_threshold_ms) && void 0 !== r ? r : l.scroll_threshold_ms,
                selection_change_threshold_ms: null !== (e = null == t ? void 0 : t.selection_change_threshold_ms) && void 0 !== e ? e : l.selection_change_threshold_ms,
                mutation_threshold_ms: null !== (n = null == t ? void 0 : t.mutation_threshold_ms) && void 0 !== n ? n : l.mutation_threshold_ms,
                capture_clicks_with_modifier_keys: null !== (a = null == t ? void 0 : t.capture_clicks_with_modifier_keys) && void 0 !== a ? a : l.capture_clicks_with_modifier_keys,
                capture_dead_swipes: null !== (s = null == t ? void 0 : t.capture_dead_swipes) && void 0 !== s ? s : l.capture_dead_swipes,
                swipe_threshold_px: null !== (o = null == t ? void 0 : t.swipe_threshold_px) && void 0 !== o ? o : l.swipe_threshold_px,
                max_dead_swipes_per_page_load: null !== (u = null == t ? void 0 : t.max_dead_swipes_per_page_load) && void 0 !== u ? u : l.max_dead_swipes_per_page_load,
                css_selector_ignorelist: null == t ? void 0 : t.css_selector_ignorelist,
                __onCapture: l.__onCapture
            }
        }
        constructor(t, i) {
            this.bi = [], this.wi = 0, this.gi = t => ({
                element_attribute_ignorelist: [],
                scroll_threshold_ms: 100,
                selection_change_threshold_ms: 100,
                mutation_threshold_ms: 2500,
                capture_clicks_with_modifier_keys: !1,
                capture_dead_swipes: !0,
                swipe_threshold_px: 30,
                max_dead_swipes_per_page_load: 10,
                __onCapture: t
            }), this.ki = t => {
                var i = ut(t, {
                    type: "click"
                });
                _(i) || this.Si(i) || this.xi(i), this.Ci()
            }, this.Mi = () => {
                var t = Date.now();
                this.Ti = t, t % 50 == 0 && this.bi.forEach((i => {
                    f(i.scrollDelayMs) && (i.scrollDelayMs = t - i.timestamp)
                }))
            }, this.Ii = () => {
                this.Ei = Date.now()
            }, this.It = () => {
                var t = Date.now();
                this.Ri = t, this.Ai("visibilityChangedDelayMs", t)
            }, this.Li = () => {
                var t = Date.now();
                this.Oi = t, this.Ai("focusChangedDelayMs", t)
            }, this.Fi = t => {
                var i = t.touches,
                    r = 1 === (null == i ? void 0 : i.length) ? i[0] : void 0;
                this.Di = r ? {
                    x: r.clientX,
                    y: r.clientY,
                    timestamp: Date.now()
                } : void 0
            }, this.Ni = () => {
                this.Di = void 0
            }, this.Pi = t => {
                var i, r = this.Di;
                if (this.Di = void 0, !f(r) && this.qi.max_dead_swipes_per_page_load > this.wi) {
                    var n = t,
                        a = null == (i = n.changedTouches) ? void 0 : i[0];
                    if (a) {
                        var s = a.clientX - r.x,
                            o = a.clientY - r.y,
                            u = s * s + o * o,
                            l = this.qi.swipe_threshold_px;
                        if (u >= l * l && ![this.Ti, this.ji, this.Ei].some((t => b(t) && t >= r.timestamp))) {
                            var c;
                            if (this.Bi() && (null !== (c = null == e || null == e.elementsFromPoint ? void 0 : e.elementsFromPoint(r.x, r.y)) && void 0 !== c ? c : []).some((t => null == t.matches ? void 0 : t.matches(ht)))) return;
                            var h = ut(n, {
                                type: "swipe",
                                swipeDirection: lt(s, o),
                                swipeDistancePx: Math.round(Math.sqrt(u))
                            });
                            _(h) || this.Si(h) || this.xi(h), this.Ci()
                        }
                    }
                }
            }, this.instance = t, this.qi = this.mi(i), this._onCapture = this.qi.__onCapture
        }
        start(t) {
            this.Hi(), this.$i(), this.Ui(), this.Wi(), this.zi(), this.Vi(t), this.qi.capture_dead_swipes && this.Zi()
        }
        Vi(t) {
            if (!this.Gi) {
                var i = function(t) {
                    return ot("MutationObserver", t)
                }(a);
                this.Gi = new i((t => {
                    this.Qi(t)
                })), this.Gi.observe(t, {
                    attributes: !0,
                    characterData: !0,
                    childList: !0,
                    subtree: !0
                })
            }
        }
        stop() {
            var t;
            null == (t = this.Gi) || t.disconnect(), this.Gi = void 0, a.removeEventListener("click", this.ki), a.removeEventListener("scroll", this.Mi, {
                capture: !0
            }), a.removeEventListener("selectionchange", this.Ii), a.removeEventListener("touchstart", this.Fi, {
                capture: !0
            }), a.removeEventListener("touchend", this.Pi, {
                capture: !0
            }), a.removeEventListener("touchcancel", this.Ni, {
                capture: !0
            }), null == e || e.removeEventListener("visibilitychange", this.It), a.removeEventListener("blur", this.Li), a.removeEventListener("focus", this.Li), this.Di = void 0
        }
        Qi(t) {
            this.ji = Date.now()
        }
        Hi() {
            D(a, "click", this.ki)
        }
        xi(t) {
            t.visibilityChangedDelayMs = _t(t.timestamp, this.Ri), t.focusChangedDelayMs = _t(t.timestamp, this.Oi), this.bi.push(t)
        }
        Ci() {
            this.bi.length && f(this.Yi) && (this.Yi = a.setTimeout((() => {
                this.Ji()
            }), 1e3))
        }
        $i() {
            D(a, "scroll", this.Mi, {
                capture: !0
            })
        }
        Ui() {
            D(a, "selectionchange", this.Ii)
        }
        Wi() {
            D(e, "visibilitychange", this.It)
        }
        zi() {
            D(a, "blur", this.Li), D(a, "focus", this.Li)
        }
        Ai(t, i) {
            this.bi.forEach((r => {
                var e = dt(i - r.timestamp);
                b(e) && (f(r[t]) || r[t] > e) && (r[t] = e)
            }))
        }
        Zi() {
            D(a, "touchstart", this.Fi, {
                capture: !0,
                passive: !0
            }), D(a, "touchend", this.Pi, {
                capture: !0,
                passive: !0
            }), D(a, "touchcancel", this.Ni, {
                capture: !0,
                passive: !0
            })
        }
        Bi() {
            var t = f(this.Ki) || b(this.ji) && this.ji > this.Ki;
            return (f(this.Xi) || t) && (this.Ki = Date.now(), this.Xi = !(null == e || !e.querySelector(ht))), !!this.Xi
        }
        Si(t) {
            return !t || ("swipe" === t.type ? this.en(t) : this.tn(t))
        }
        en(t) {
            return !(!((r = t.node) instanceof Element && ("__POSTHOG_TOOLBAR__" === r.id || null != r.closest && r.closest(".toolbar-global-fade-container"))) && !this.bi.some((i => i.type === t.type && i.node === t.node && 1e3 > Math.abs(i.timestamp - t.timestamp))) && !S(t.node, "html") && E(t.node) && function(t, r) {
                var e;
                if (!i || F(t)) return !1;
                var n = "[object Boolean]" === c.call(r) ? Z : null !== (e = null == r ? void 0 : r.css_selector_ignorelist) && void 0 !== e ? e : Z;
                return ! function(t, i) {
                    if (f(i)) return !0;
                    var r, e = function(t) {
                        if (i.some((i => function(t, i) {
                                var r = t.matches || t.matchesSelector || t.msMatchesSelector || t.mozMatchesSelector || t.webkitMatchesSelector || t.oMatchesSelector;
                                try {
                                    return !!r && r.call(t, i)
                                } catch (t) {
                                    return !1
                                }
                            }(t, i)))) return {
                            v: !0
                        }
                    };
                    for (var n of t)
                        if (r = e(n)) return r.v;
                    return !1
                }(I(t).targetElementList, n)
            }(t.node, {
                css_selector_ignorelist: this.qi.css_selector_ignorelist
            }));
            var r
        }
        tn(t) {
            return !(this.qi.capture_clicks_with_modifier_keys || (r = t.originalEvent, !(r.ctrlKey || r.metaKey || r.altKey || r.shiftKey))) || !!this.en(t) || (e = t.node, !(!i || F(e)) && I(e).targetElementList.some((t => S(t, "a"))));
            var r, e
        }
        Ji() {
            if (this.bi.length) {
                clearTimeout(this.Yi), this.Yi = void 0;
                var t = this.bi;
                for (var i of (this.bi = [], t)) {
                    var r;
                    i.mutationDelayMs = null !== (r = i.mutationDelayMs) && void 0 !== r ? r : this.ji && this.ji >= i.timestamp ? this.ji - i.timestamp : void 0, i.absoluteDelayMs = Date.now() - i.timestamp, i.selectionChangedDelayMs = this.Ei && this.Ei >= i.timestamp ? this.Ei - i.timestamp : void 0;
                    var e = ft(i.scrollDelayMs, this.qi.scroll_threshold_ms),
                        n = ft(i.selectionChangedDelayMs, this.qi.selection_change_threshold_ms),
                        a = ft(i.mutationDelayMs, this.qi.mutation_threshold_ms),
                        s = ft(i.absoluteDelayMs, 1.1 * this.qi.mutation_threshold_ms),
                        o = b(i.scrollDelayMs) && this.qi.scroll_threshold_ms > i.scrollDelayMs,
                        u = b(i.mutationDelayMs) && this.qi.mutation_threshold_ms > i.mutationDelayMs,
                        l = b(i.selectionChangedDelayMs) && this.qi.selection_change_threshold_ms > i.selectionChangedDelayMs,
                        c = b(i.visibilityChangedDelayMs),
                        h = b(i.focusChangedDelayMs);
                    if (!(o || u || l || c || h))
                        if (e || a || s || n) {
                            var v = ct(i);
                            if ("$dead_swipe" === v) {
                                if (this.wi >= this.qi.max_dead_swipes_per_page_load) continue;
                                this.wi++
                            }
                            this._onCapture(i, {
                                [v + "_last_mutation_timestamp"]: this.ji,
                                [v + "_event_timestamp"]: i.timestamp,
                                [v + "_scroll_timeout"]: e,
                                [v + "_mutation_timeout"]: a,
                                [v + "_absolute_timeout"]: s,
                                [v + "_selection_changed_timeout"]: n,
                                [v + "_visibility_changed_timeout"]: !1
                            })
                        } else this.qi.mutation_threshold_ms > i.absoluteDelayMs && this.bi.push(i)
                }
                this.Ci()
            }
        }
        yi(i, r) {
            var e = ct(i);
            this.instance.capture(e, t({}, r, at(i.node, {
                e: i.originalEvent,
                maskAllElementAttributes: this.instance.config.mask_all_element_attributes,
                maskAllText: this.instance.config.mask_all_text,
                elementAttributeIgnoreList: this.qi.element_attribute_ignorelist,
                disableCaptureUrlHashes: this.instance.config.disable_capture_url_hashes
            }).props, {
                [e + "_scroll_delay_ms"]: i.scrollDelayMs,
                [e + "_mutation_delay_ms"]: i.mutationDelayMs,
                [e + "_absolute_delay_ms"]: i.absoluteDelayMs,
                [e + "_selection_changed_delay_ms"]: i.selectionChangedDelayMs,
                [e + "_visibility_changed_delay_ms"]: i.visibilityChangedDelayMs,
                [e + "_focus_changed_delay_ms"]: i.focusChangedDelayMs,
                $dead_swipe_direction: i.swipeDirection,
                $dead_swipe_distance_px: i.swipeDistancePx
            }), {
                timestamp: new Date(i.timestamp)
            })
        }
    }
    a.__PosthogExtensions__ = a.__PosthogExtensions__ || {}, a.__PosthogExtensions__.initDeadClicksAutocapture = (t, i) => new pt(t, i)
}();
//# sourceMappingURL=dead-clicks-autocapture.js.map