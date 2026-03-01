var of = Object.defineProperty;
var uf = (e, t, n) => t in e ? of(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Yt = (e, t, n) => uf(e, typeof t != "symbol" ? t + "" : t, n);
function sf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Os = { exports: {} }, jl = {}, zs = { exports: {} }, M = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vr = Symbol.for("react.element"), af = Symbol.for("react.portal"), cf = Symbol.for("react.fragment"), ff = Symbol.for("react.strict_mode"), df = Symbol.for("react.profiler"), pf = Symbol.for("react.provider"), mf = Symbol.for("react.context"), hf = Symbol.for("react.forward_ref"), vf = Symbol.for("react.suspense"), gf = Symbol.for("react.memo"), yf = Symbol.for("react.lazy"), su = Symbol.iterator;
function wf(e) {
  return e === null || typeof e != "object" ? null : (e = su && e[su] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ls = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Rs = Object.assign, Is = {};
function Pn(e, t, n) {
  this.props = e, this.context = t, this.refs = Is, this.updater = n || Ls;
}
Pn.prototype.isReactComponent = {};
Pn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Pn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Fs() {
}
Fs.prototype = Pn.prototype;
function mi(e, t, n) {
  this.props = e, this.context = t, this.refs = Is, this.updater = n || Ls;
}
var hi = mi.prototype = new Fs();
hi.constructor = mi;
Rs(hi, Pn.prototype);
hi.isPureReactComponent = !0;
var au = Array.isArray, Ms = Object.prototype.hasOwnProperty, vi = { current: null }, Ds = { key: !0, ref: !0, __self: !0, __source: !0 };
function As(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) Ms.call(t, r) && !Ds.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1) l.children = n;
  else if (1 < u) {
    for (var s = Array(u), c = 0; c < u; c++) s[c] = arguments[c + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in u = e.defaultProps, u) l[r] === void 0 && (l[r] = u[r]);
  return { $$typeof: vr, type: e, key: o, ref: i, props: l, _owner: vi.current };
}
function Sf(e, t) {
  return { $$typeof: vr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function gi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === vr;
}
function kf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var cu = /\/+/g;
function Ql(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? kf("" + e.key) : t.toString(36);
}
function Hr(e, t, n, r, l) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else switch (o) {
    case "string":
    case "number":
      i = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case vr:
        case af:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Ql(i, 0) : r, au(l) ? (n = "", e != null && (n = e.replace(cu, "$&/") + "/"), Hr(l, t, n, "", function(c) {
    return c;
  })) : l != null && (gi(l) && (l = Sf(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(cu, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", au(e)) for (var u = 0; u < e.length; u++) {
    o = e[u];
    var s = r + Ql(o, u);
    i += Hr(o, t, n, s, l);
  }
  else if (s = wf(e), typeof s == "function") for (e = s.call(e), u = 0; !(o = e.next()).done; ) o = o.value, s = r + Ql(o, u++), i += Hr(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Er(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Hr(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function xf(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ve = { current: null }, Wr = { transition: null }, Ef = { ReactCurrentDispatcher: ve, ReactCurrentBatchConfig: Wr, ReactCurrentOwner: vi };
function $s() {
  throw Error("act(...) is not supported in production builds of React.");
}
M.Children = { map: Er, forEach: function(e, t, n) {
  Er(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Er(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Er(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!gi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
M.Component = Pn;
M.Fragment = cf;
M.Profiler = df;
M.PureComponent = mi;
M.StrictMode = ff;
M.Suspense = vf;
M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ef;
M.act = $s;
M.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Rs({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = vi.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
    for (s in t) Ms.call(t, s) && !Ds.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var c = 0; c < s; c++) u[c] = arguments[c + 2];
    r.children = u;
  }
  return { $$typeof: vr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
M.createContext = function(e) {
  return e = { $$typeof: mf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: pf, _context: e }, e.Consumer = e;
};
M.createElement = As;
M.createFactory = function(e) {
  var t = As.bind(null, e);
  return t.type = e, t;
};
M.createRef = function() {
  return { current: null };
};
M.forwardRef = function(e) {
  return { $$typeof: hf, render: e };
};
M.isValidElement = gi;
M.lazy = function(e) {
  return { $$typeof: yf, _payload: { _status: -1, _result: e }, _init: xf };
};
M.memo = function(e, t) {
  return { $$typeof: gf, type: e, compare: t === void 0 ? null : t };
};
M.startTransition = function(e) {
  var t = Wr.transition;
  Wr.transition = {};
  try {
    e();
  } finally {
    Wr.transition = t;
  }
};
M.unstable_act = $s;
M.useCallback = function(e, t) {
  return ve.current.useCallback(e, t);
};
M.useContext = function(e) {
  return ve.current.useContext(e);
};
M.useDebugValue = function() {
};
M.useDeferredValue = function(e) {
  return ve.current.useDeferredValue(e);
};
M.useEffect = function(e, t) {
  return ve.current.useEffect(e, t);
};
M.useId = function() {
  return ve.current.useId();
};
M.useImperativeHandle = function(e, t, n) {
  return ve.current.useImperativeHandle(e, t, n);
};
M.useInsertionEffect = function(e, t) {
  return ve.current.useInsertionEffect(e, t);
};
M.useLayoutEffect = function(e, t) {
  return ve.current.useLayoutEffect(e, t);
};
M.useMemo = function(e, t) {
  return ve.current.useMemo(e, t);
};
M.useReducer = function(e, t, n) {
  return ve.current.useReducer(e, t, n);
};
M.useRef = function(e) {
  return ve.current.useRef(e);
};
M.useState = function(e) {
  return ve.current.useState(e);
};
M.useSyncExternalStore = function(e, t, n) {
  return ve.current.useSyncExternalStore(e, t, n);
};
M.useTransition = function() {
  return ve.current.useTransition();
};
M.version = "18.3.1";
zs.exports = M;
var R = zs.exports;
const ue = /* @__PURE__ */ sf(R);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cf = R, Pf = Symbol.for("react.element"), Nf = Symbol.for("react.fragment"), _f = Object.prototype.hasOwnProperty, jf = Cf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Tf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Us(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) _f.call(t, r) && !Tf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Pf, type: e, key: o, ref: i, props: l, _owner: jf.current };
}
jl.Fragment = Nf;
jl.jsx = Us;
jl.jsxs = Us;
Os.exports = jl;
var N = Os.exports, Vs = { exports: {} }, Oe = {}, Bs = { exports: {} }, Hs = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(P, L) {
    var F = P.length;
    P.push(L);
    e: for (; 0 < F; ) {
      var T = F - 1 >>> 1, I = P[T];
      if (0 < l(I, L)) P[T] = L, P[F] = I, F = T;
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var L = P[0], F = P.pop();
    if (F !== L) {
      P[0] = F;
      e: for (var T = 0, I = P.length, re = I >>> 1; T < re; ) {
        var Ce = 2 * (T + 1) - 1, Ke = P[Ce], Rt = Ce + 1, xr = P[Rt];
        if (0 > l(Ke, F)) Rt < I && 0 > l(xr, Ke) ? (P[T] = xr, P[Rt] = F, T = Rt) : (P[T] = Ke, P[Ce] = F, T = Ce);
        else if (Rt < I && 0 > l(xr, F)) P[T] = xr, P[Rt] = F, T = Rt;
        else break e;
      }
    }
    return L;
  }
  function l(P, L) {
    var F = P.sortIndex - L.sortIndex;
    return F !== 0 ? F : P.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, u = i.now();
    e.unstable_now = function() {
      return i.now() - u;
    };
  }
  var s = [], c = [], m = 1, h = null, p = 3, v = !1, S = !1, x = !1, A = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function f(P) {
    for (var L = n(c); L !== null; ) {
      if (L.callback === null) r(c);
      else if (L.startTime <= P) r(c), L.sortIndex = L.expirationTime, t(s, L);
      else break;
      L = n(c);
    }
  }
  function g(P) {
    if (x = !1, f(P), !S) if (n(s) !== null) S = !0, U(k);
    else {
      var L = n(c);
      L !== null && Le(g, L.startTime - P);
    }
  }
  function k(P, L) {
    S = !1, x && (x = !1, d(j), j = -1), v = !0;
    var F = p;
    try {
      for (f(L), h = n(s); h !== null && (!(h.expirationTime > L) || P && !Z()); ) {
        var T = h.callback;
        if (typeof T == "function") {
          h.callback = null, p = h.priorityLevel;
          var I = T(h.expirationTime <= L);
          L = e.unstable_now(), typeof I == "function" ? h.callback = I : h === n(s) && r(s), f(L);
        } else r(s);
        h = n(s);
      }
      if (h !== null) var re = !0;
      else {
        var Ce = n(c);
        Ce !== null && Le(g, Ce.startTime - L), re = !1;
      }
      return re;
    } finally {
      h = null, p = F, v = !1;
    }
  }
  var E = !1, C = null, j = -1, z = 5, y = -1;
  function Z() {
    return !(e.unstable_now() - y < z);
  }
  function Q() {
    if (C !== null) {
      var P = e.unstable_now();
      y = P;
      var L = !0;
      try {
        L = C(!0, P);
      } finally {
        L ? ee() : (E = !1, C = null);
      }
    } else E = !1;
  }
  var ee;
  if (typeof a == "function") ee = function() {
    a(Q);
  };
  else if (typeof MessageChannel < "u") {
    var ye = new MessageChannel(), O = ye.port2;
    ye.port1.onmessage = Q, ee = function() {
      O.postMessage(null);
    };
  } else ee = function() {
    A(Q, 0);
  };
  function U(P) {
    C = P, E || (E = !0, ee());
  }
  function Le(P, L) {
    j = A(function() {
      P(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(P) {
    P.callback = null;
  }, e.unstable_continueExecution = function() {
    S || v || (S = !0, U(k));
  }, e.unstable_forceFrameRate = function(P) {
    0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : z = 0 < P ? Math.floor(1e3 / P) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(P) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = p;
    }
    var F = p;
    p = L;
    try {
      return P();
    } finally {
      p = F;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(P, L) {
    switch (P) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        P = 3;
    }
    var F = p;
    p = P;
    try {
      return L();
    } finally {
      p = F;
    }
  }, e.unstable_scheduleCallback = function(P, L, F) {
    var T = e.unstable_now();
    switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? T + F : T) : F = T, P) {
      case 1:
        var I = -1;
        break;
      case 2:
        I = 250;
        break;
      case 5:
        I = 1073741823;
        break;
      case 4:
        I = 1e4;
        break;
      default:
        I = 5e3;
    }
    return I = F + I, P = { id: m++, callback: L, priorityLevel: P, startTime: F, expirationTime: I, sortIndex: -1 }, F > T ? (P.sortIndex = F, t(c, P), n(s) === null && P === n(c) && (x ? (d(j), j = -1) : x = !0, Le(g, F - T))) : (P.sortIndex = I, t(s, P), S || v || (S = !0, U(k))), P;
  }, e.unstable_shouldYield = Z, e.unstable_wrapCallback = function(P) {
    var L = p;
    return function() {
      var F = p;
      p = L;
      try {
        return P.apply(this, arguments);
      } finally {
        p = F;
      }
    };
  };
})(Hs);
Bs.exports = Hs;
var Of = Bs.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zf = R, Te = Of;
function w(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Ws = /* @__PURE__ */ new Set(), qn = {};
function Kt(e, t) {
  yn(e, t), yn(e + "Capture", t);
}
function yn(e, t) {
  for (qn[e] = t, e = 0; e < t.length; e++) Ws.add(t[e]);
}
var lt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ko = Object.prototype.hasOwnProperty, Lf = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, fu = {}, du = {};
function Rf(e) {
  return ko.call(du, e) ? !0 : ko.call(fu, e) ? !1 : Lf.test(e) ? du[e] = !0 : (fu[e] = !0, !1);
}
function If(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Ff(e, t, n, r) {
  if (t === null || typeof t > "u" || If(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ge(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var ae = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ae[e] = new ge(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ae[t] = new ge(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ae[e] = new ge(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ae[e] = new ge(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ae[e] = new ge(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ae[e] = new ge(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ae[e] = new ge(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ae[e] = new ge(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ae[e] = new ge(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var yi = /[\-:]([a-z])/g;
function wi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    yi,
    wi
  );
  ae[t] = new ge(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(yi, wi);
  ae[t] = new ge(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(yi, wi);
  ae[t] = new ge(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ae[e] = new ge(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ae.xlinkHref = new ge("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ae[e] = new ge(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Si(e, t, n, r) {
  var l = ae.hasOwnProperty(t) ? ae[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Ff(t, n, l, r) && (n = null), r || l === null ? Rf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var st = zf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Cr = Symbol.for("react.element"), qt = Symbol.for("react.portal"), bt = Symbol.for("react.fragment"), ki = Symbol.for("react.strict_mode"), xo = Symbol.for("react.profiler"), Qs = Symbol.for("react.provider"), Ks = Symbol.for("react.context"), xi = Symbol.for("react.forward_ref"), Eo = Symbol.for("react.suspense"), Co = Symbol.for("react.suspense_list"), Ei = Symbol.for("react.memo"), ct = Symbol.for("react.lazy"), Xs = Symbol.for("react.offscreen"), pu = Symbol.iterator;
function jn(e) {
  return e === null || typeof e != "object" ? null : (e = pu && e[pu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var G = Object.assign, Kl;
function Dn(e) {
  if (Kl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Kl = t && t[1] || "";
  }
  return `
` + Kl + e;
}
var Xl = !1;
function Yl(e, t) {
  if (!e || Xl) return "";
  Xl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (c) {
        var r = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        r = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (var l = c.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, u = o.length - 1; 1 <= i && 0 <= u && l[i] !== o[u]; ) u--;
      for (; 1 <= i && 0 <= u; i--, u--) if (l[i] !== o[u]) {
        if (i !== 1 || u !== 1)
          do
            if (i--, u--, 0 > u || l[i] !== o[u]) {
              var s = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= i && 0 <= u);
        break;
      }
    }
  } finally {
    Xl = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Dn(e) : "";
}
function Mf(e) {
  switch (e.tag) {
    case 5:
      return Dn(e.type);
    case 16:
      return Dn("Lazy");
    case 13:
      return Dn("Suspense");
    case 19:
      return Dn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Yl(e.type, !1), e;
    case 11:
      return e = Yl(e.type.render, !1), e;
    case 1:
      return e = Yl(e.type, !0), e;
    default:
      return "";
  }
}
function Po(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case bt:
      return "Fragment";
    case qt:
      return "Portal";
    case xo:
      return "Profiler";
    case ki:
      return "StrictMode";
    case Eo:
      return "Suspense";
    case Co:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ks:
      return (e.displayName || "Context") + ".Consumer";
    case Qs:
      return (e._context.displayName || "Context") + ".Provider";
    case xi:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Ei:
      return t = e.displayName || null, t !== null ? t : Po(e.type) || "Memo";
    case ct:
      t = e._payload, e = e._init;
      try {
        return Po(e(t));
      } catch {
      }
  }
  return null;
}
function Df(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Po(t);
    case 8:
      return t === ki ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Nt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Ys(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Af(e) {
  var t = Ys(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(i) {
      r = "" + i, o.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Pr(e) {
  e._valueTracker || (e._valueTracker = Af(e));
}
function Gs(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Ys(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function tl(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function No(e, t) {
  var n = t.checked;
  return G({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function mu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Nt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Zs(e, t) {
  t = t.checked, t != null && Si(e, "checked", t, !1);
}
function _o(e, t) {
  Zs(e, t);
  var n = Nt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? jo(e, t.type, n) : t.hasOwnProperty("defaultValue") && jo(e, t.type, Nt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function hu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function jo(e, t, n) {
  (t !== "number" || tl(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var An = Array.isArray;
function dn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Nt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function To(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(w(91));
  return G({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function vu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(w(92));
      if (An(n)) {
        if (1 < n.length) throw Error(w(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Nt(n) };
}
function Js(e, t) {
  var n = Nt(t.value), r = Nt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function gu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function qs(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Oo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? qs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Nr, bs = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Nr = Nr || document.createElement("div"), Nr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Nr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function bn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Bn = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, $f = ["Webkit", "ms", "Moz", "O"];
Object.keys(Bn).forEach(function(e) {
  $f.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Bn[t] = Bn[e];
  });
});
function ea(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Bn.hasOwnProperty(e) && Bn[e] ? ("" + t).trim() : t + "px";
}
function ta(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = ea(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Uf = G({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function zo(e, t) {
  if (t) {
    if (Uf[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(w(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(w(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(w(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(w(62));
  }
}
function Lo(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Ro = null;
function Ci(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Io = null, pn = null, mn = null;
function yu(e) {
  if (e = wr(e)) {
    if (typeof Io != "function") throw Error(w(280));
    var t = e.stateNode;
    t && (t = Rl(t), Io(e.stateNode, e.type, t));
  }
}
function na(e) {
  pn ? mn ? mn.push(e) : mn = [e] : pn = e;
}
function ra() {
  if (pn) {
    var e = pn, t = mn;
    if (mn = pn = null, yu(e), t) for (e = 0; e < t.length; e++) yu(t[e]);
  }
}
function la(e, t) {
  return e(t);
}
function oa() {
}
var Gl = !1;
function ia(e, t, n) {
  if (Gl) return e(t, n);
  Gl = !0;
  try {
    return la(e, t, n);
  } finally {
    Gl = !1, (pn !== null || mn !== null) && (oa(), ra());
  }
}
function er(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Rl(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(w(231, t, typeof n));
  return n;
}
var Fo = !1;
if (lt) try {
  var Tn = {};
  Object.defineProperty(Tn, "passive", { get: function() {
    Fo = !0;
  } }), window.addEventListener("test", Tn, Tn), window.removeEventListener("test", Tn, Tn);
} catch {
  Fo = !1;
}
function Vf(e, t, n, r, l, o, i, u, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (m) {
    this.onError(m);
  }
}
var Hn = !1, nl = null, rl = !1, Mo = null, Bf = { onError: function(e) {
  Hn = !0, nl = e;
} };
function Hf(e, t, n, r, l, o, i, u, s) {
  Hn = !1, nl = null, Vf.apply(Bf, arguments);
}
function Wf(e, t, n, r, l, o, i, u, s) {
  if (Hf.apply(this, arguments), Hn) {
    if (Hn) {
      var c = nl;
      Hn = !1, nl = null;
    } else throw Error(w(198));
    rl || (rl = !0, Mo = c);
  }
}
function Xt(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function ua(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function wu(e) {
  if (Xt(e) !== e) throw Error(w(188));
}
function Qf(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Xt(e), t === null) throw Error(w(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var o = l.alternate;
    if (o === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === o.child) {
      for (o = l.child; o; ) {
        if (o === n) return wu(l), e;
        if (o === r) return wu(l), t;
        o = o.sibling;
      }
      throw Error(w(188));
    }
    if (n.return !== r.return) n = l, r = o;
    else {
      for (var i = !1, u = l.child; u; ) {
        if (u === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (u === r) {
          i = !0, r = l, n = o;
          break;
        }
        u = u.sibling;
      }
      if (!i) {
        for (u = o.child; u; ) {
          if (u === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (u === r) {
            i = !0, r = o, n = l;
            break;
          }
          u = u.sibling;
        }
        if (!i) throw Error(w(189));
      }
    }
    if (n.alternate !== r) throw Error(w(190));
  }
  if (n.tag !== 3) throw Error(w(188));
  return n.stateNode.current === n ? e : t;
}
function sa(e) {
  return e = Qf(e), e !== null ? aa(e) : null;
}
function aa(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = aa(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ca = Te.unstable_scheduleCallback, Su = Te.unstable_cancelCallback, Kf = Te.unstable_shouldYield, Xf = Te.unstable_requestPaint, q = Te.unstable_now, Yf = Te.unstable_getCurrentPriorityLevel, Pi = Te.unstable_ImmediatePriority, fa = Te.unstable_UserBlockingPriority, ll = Te.unstable_NormalPriority, Gf = Te.unstable_LowPriority, da = Te.unstable_IdlePriority, Tl = null, Je = null;
function Zf(e) {
  if (Je && typeof Je.onCommitFiberRoot == "function") try {
    Je.onCommitFiberRoot(Tl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var He = Math.clz32 ? Math.clz32 : bf, Jf = Math.log, qf = Math.LN2;
function bf(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Jf(e) / qf | 0) | 0;
}
var _r = 64, jr = 4194304;
function $n(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function ol(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var u = i & ~l;
    u !== 0 ? r = $n(u) : (o &= i, o !== 0 && (r = $n(o)));
  } else i = n & ~l, i !== 0 ? r = $n(i) : o !== 0 && (r = $n(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - He(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function ed(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function td(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - He(o), u = 1 << i, s = l[i];
    s === -1 ? (!(u & n) || u & r) && (l[i] = ed(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
  }
}
function Do(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function pa() {
  var e = _r;
  return _r <<= 1, !(_r & 4194240) && (_r = 64), e;
}
function Zl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function gr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - He(t), e[t] = n;
}
function nd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - He(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Ni(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - He(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var $ = 0;
function ma(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var ha, _i, va, ga, ya, Ao = !1, Tr = [], gt = null, yt = null, wt = null, tr = /* @__PURE__ */ new Map(), nr = /* @__PURE__ */ new Map(), dt = [], rd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ku(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      gt = null;
      break;
    case "dragenter":
    case "dragleave":
      yt = null;
      break;
    case "mouseover":
    case "mouseout":
      wt = null;
      break;
    case "pointerover":
    case "pointerout":
      tr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      nr.delete(t.pointerId);
  }
}
function On(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = wr(t), t !== null && _i(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function ld(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return gt = On(gt, e, t, n, r, l), !0;
    case "dragenter":
      return yt = On(yt, e, t, n, r, l), !0;
    case "mouseover":
      return wt = On(wt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return tr.set(o, On(tr.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, nr.set(o, On(nr.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function wa(e) {
  var t = Mt(e.target);
  if (t !== null) {
    var n = Xt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = ua(n), t !== null) {
          e.blockedOn = t, ya(e.priority, function() {
            va(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Qr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = $o(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ro = r, n.target.dispatchEvent(r), Ro = null;
    } else return t = wr(n), t !== null && _i(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function xu(e, t, n) {
  Qr(e) && n.delete(t);
}
function od() {
  Ao = !1, gt !== null && Qr(gt) && (gt = null), yt !== null && Qr(yt) && (yt = null), wt !== null && Qr(wt) && (wt = null), tr.forEach(xu), nr.forEach(xu);
}
function zn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ao || (Ao = !0, Te.unstable_scheduleCallback(Te.unstable_NormalPriority, od)));
}
function rr(e) {
  function t(l) {
    return zn(l, e);
  }
  if (0 < Tr.length) {
    zn(Tr[0], e);
    for (var n = 1; n < Tr.length; n++) {
      var r = Tr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (gt !== null && zn(gt, e), yt !== null && zn(yt, e), wt !== null && zn(wt, e), tr.forEach(t), nr.forEach(t), n = 0; n < dt.length; n++) r = dt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < dt.length && (n = dt[0], n.blockedOn === null); ) wa(n), n.blockedOn === null && dt.shift();
}
var hn = st.ReactCurrentBatchConfig, il = !0;
function id(e, t, n, r) {
  var l = $, o = hn.transition;
  hn.transition = null;
  try {
    $ = 1, ji(e, t, n, r);
  } finally {
    $ = l, hn.transition = o;
  }
}
function ud(e, t, n, r) {
  var l = $, o = hn.transition;
  hn.transition = null;
  try {
    $ = 4, ji(e, t, n, r);
  } finally {
    $ = l, hn.transition = o;
  }
}
function ji(e, t, n, r) {
  if (il) {
    var l = $o(e, t, n, r);
    if (l === null) io(e, t, r, ul, n), ku(e, r);
    else if (ld(l, e, t, n, r)) r.stopPropagation();
    else if (ku(e, r), t & 4 && -1 < rd.indexOf(e)) {
      for (; l !== null; ) {
        var o = wr(l);
        if (o !== null && ha(o), o = $o(e, t, n, r), o === null && io(e, t, r, ul, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else io(e, t, r, null, n);
  }
}
var ul = null;
function $o(e, t, n, r) {
  if (ul = null, e = Ci(r), e = Mt(e), e !== null) if (t = Xt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = ua(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return ul = e, null;
}
function Sa(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Yf()) {
        case Pi:
          return 1;
        case fa:
          return 4;
        case ll:
        case Gf:
          return 16;
        case da:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var mt = null, Ti = null, Kr = null;
function ka() {
  if (Kr) return Kr;
  var e, t = Ti, n = t.length, r, l = "value" in mt ? mt.value : mt.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return Kr = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Xr(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Or() {
  return !0;
}
function Eu() {
  return !1;
}
function ze(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Or : Eu, this.isPropagationStopped = Eu, this;
  }
  return G(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Or);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Or);
  }, persist: function() {
  }, isPersistent: Or }), t;
}
var Nn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Oi = ze(Nn), yr = G({}, Nn, { view: 0, detail: 0 }), sd = ze(yr), Jl, ql, Ln, Ol = G({}, yr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zi, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Ln && (Ln && e.type === "mousemove" ? (Jl = e.screenX - Ln.screenX, ql = e.screenY - Ln.screenY) : ql = Jl = 0, Ln = e), Jl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : ql;
} }), Cu = ze(Ol), ad = G({}, Ol, { dataTransfer: 0 }), cd = ze(ad), fd = G({}, yr, { relatedTarget: 0 }), bl = ze(fd), dd = G({}, Nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), pd = ze(dd), md = G({}, Nn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), hd = ze(md), vd = G({}, Nn, { data: 0 }), Pu = ze(vd), gd = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, yd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, wd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Sd(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = wd[e]) ? !!t[e] : !1;
}
function zi() {
  return Sd;
}
var kd = G({}, yr, { key: function(e) {
  if (e.key) {
    var t = gd[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Xr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zi, charCode: function(e) {
  return e.type === "keypress" ? Xr(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Xr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), xd = ze(kd), Ed = G({}, Ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Nu = ze(Ed), Cd = G({}, yr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zi }), Pd = ze(Cd), Nd = G({}, Nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), _d = ze(Nd), jd = G({}, Ol, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Td = ze(jd), Od = [9, 13, 27, 32], Li = lt && "CompositionEvent" in window, Wn = null;
lt && "documentMode" in document && (Wn = document.documentMode);
var zd = lt && "TextEvent" in window && !Wn, xa = lt && (!Li || Wn && 8 < Wn && 11 >= Wn), _u = " ", ju = !1;
function Ea(e, t) {
  switch (e) {
    case "keyup":
      return Od.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ca(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var en = !1;
function Ld(e, t) {
  switch (e) {
    case "compositionend":
      return Ca(t);
    case "keypress":
      return t.which !== 32 ? null : (ju = !0, _u);
    case "textInput":
      return e = t.data, e === _u && ju ? null : e;
    default:
      return null;
  }
}
function Rd(e, t) {
  if (en) return e === "compositionend" || !Li && Ea(e, t) ? (e = ka(), Kr = Ti = mt = null, en = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return xa && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Id = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Tu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Id[e.type] : t === "textarea";
}
function Pa(e, t, n, r) {
  na(r), t = sl(t, "onChange"), 0 < t.length && (n = new Oi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Qn = null, lr = null;
function Fd(e) {
  Ma(e, 0);
}
function zl(e) {
  var t = rn(e);
  if (Gs(t)) return e;
}
function Md(e, t) {
  if (e === "change") return t;
}
var Na = !1;
if (lt) {
  var eo;
  if (lt) {
    var to = "oninput" in document;
    if (!to) {
      var Ou = document.createElement("div");
      Ou.setAttribute("oninput", "return;"), to = typeof Ou.oninput == "function";
    }
    eo = to;
  } else eo = !1;
  Na = eo && (!document.documentMode || 9 < document.documentMode);
}
function zu() {
  Qn && (Qn.detachEvent("onpropertychange", _a), lr = Qn = null);
}
function _a(e) {
  if (e.propertyName === "value" && zl(lr)) {
    var t = [];
    Pa(t, lr, e, Ci(e)), ia(Fd, t);
  }
}
function Dd(e, t, n) {
  e === "focusin" ? (zu(), Qn = t, lr = n, Qn.attachEvent("onpropertychange", _a)) : e === "focusout" && zu();
}
function Ad(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return zl(lr);
}
function $d(e, t) {
  if (e === "click") return zl(t);
}
function Ud(e, t) {
  if (e === "input" || e === "change") return zl(t);
}
function Vd(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Qe = typeof Object.is == "function" ? Object.is : Vd;
function or(e, t) {
  if (Qe(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!ko.call(t, l) || !Qe(e[l], t[l])) return !1;
  }
  return !0;
}
function Lu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Ru(e, t) {
  var n = Lu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Lu(n);
  }
}
function ja(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ja(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Ta() {
  for (var e = window, t = tl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = tl(e.document);
  }
  return t;
}
function Ri(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Bd(e) {
  var t = Ta(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && ja(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ri(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Ru(n, o);
        var i = Ru(
          n,
          r
        );
        l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Hd = lt && "documentMode" in document && 11 >= document.documentMode, tn = null, Uo = null, Kn = null, Vo = !1;
function Iu(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Vo || tn == null || tn !== tl(r) || (r = tn, "selectionStart" in r && Ri(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Kn && or(Kn, r) || (Kn = r, r = sl(Uo, "onSelect"), 0 < r.length && (t = new Oi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = tn)));
}
function zr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var nn = { animationend: zr("Animation", "AnimationEnd"), animationiteration: zr("Animation", "AnimationIteration"), animationstart: zr("Animation", "AnimationStart"), transitionend: zr("Transition", "TransitionEnd") }, no = {}, Oa = {};
lt && (Oa = document.createElement("div").style, "AnimationEvent" in window || (delete nn.animationend.animation, delete nn.animationiteration.animation, delete nn.animationstart.animation), "TransitionEvent" in window || delete nn.transitionend.transition);
function Ll(e) {
  if (no[e]) return no[e];
  if (!nn[e]) return e;
  var t = nn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Oa) return no[e] = t[n];
  return e;
}
var za = Ll("animationend"), La = Ll("animationiteration"), Ra = Ll("animationstart"), Ia = Ll("transitionend"), Fa = /* @__PURE__ */ new Map(), Fu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function jt(e, t) {
  Fa.set(e, t), Kt(t, [e]);
}
for (var ro = 0; ro < Fu.length; ro++) {
  var lo = Fu[ro], Wd = lo.toLowerCase(), Qd = lo[0].toUpperCase() + lo.slice(1);
  jt(Wd, "on" + Qd);
}
jt(za, "onAnimationEnd");
jt(La, "onAnimationIteration");
jt(Ra, "onAnimationStart");
jt("dblclick", "onDoubleClick");
jt("focusin", "onFocus");
jt("focusout", "onBlur");
jt(Ia, "onTransitionEnd");
yn("onMouseEnter", ["mouseout", "mouseover"]);
yn("onMouseLeave", ["mouseout", "mouseover"]);
yn("onPointerEnter", ["pointerout", "pointerover"]);
yn("onPointerLeave", ["pointerout", "pointerover"]);
Kt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Kt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Kt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Kt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Kt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Kt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Un = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Kd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Un));
function Mu(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Wf(r, t, void 0, e), e.currentTarget = null;
}
function Ma(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var u = r[i], s = u.instance, c = u.currentTarget;
        if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
        Mu(l, u, c), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (u = r[i], s = u.instance, c = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
        Mu(l, u, c), o = s;
      }
    }
  }
  if (rl) throw e = Mo, rl = !1, Mo = null, e;
}
function H(e, t) {
  var n = t[Ko];
  n === void 0 && (n = t[Ko] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Da(t, e, 2, !1), n.add(r));
}
function oo(e, t, n) {
  var r = 0;
  t && (r |= 4), Da(n, e, r, t);
}
var Lr = "_reactListening" + Math.random().toString(36).slice(2);
function ir(e) {
  if (!e[Lr]) {
    e[Lr] = !0, Ws.forEach(function(n) {
      n !== "selectionchange" && (Kd.has(n) || oo(n, !1, e), oo(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Lr] || (t[Lr] = !0, oo("selectionchange", !1, t));
  }
}
function Da(e, t, n, r) {
  switch (Sa(t)) {
    case 1:
      var l = id;
      break;
    case 4:
      l = ud;
      break;
    default:
      l = ji;
  }
  n = l.bind(null, t, n, e), l = void 0, !Fo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function io(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var u = r.stateNode.containerInfo;
      if (u === l || u.nodeType === 8 && u.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var s = i.tag;
        if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        i = i.return;
      }
      for (; u !== null; ) {
        if (i = Mt(u), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        u = u.parentNode;
      }
    }
    r = r.return;
  }
  ia(function() {
    var c = o, m = Ci(n), h = [];
    e: {
      var p = Fa.get(e);
      if (p !== void 0) {
        var v = Oi, S = e;
        switch (e) {
          case "keypress":
            if (Xr(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = xd;
            break;
          case "focusin":
            S = "focus", v = bl;
            break;
          case "focusout":
            S = "blur", v = bl;
            break;
          case "beforeblur":
          case "afterblur":
            v = bl;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = Cu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = cd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = Pd;
            break;
          case za:
          case La:
          case Ra:
            v = pd;
            break;
          case Ia:
            v = _d;
            break;
          case "scroll":
            v = sd;
            break;
          case "wheel":
            v = Td;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = hd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = Nu;
        }
        var x = (t & 4) !== 0, A = !x && e === "scroll", d = x ? p !== null ? p + "Capture" : null : p;
        x = [];
        for (var a = c, f; a !== null; ) {
          f = a;
          var g = f.stateNode;
          if (f.tag === 5 && g !== null && (f = g, d !== null && (g = er(a, d), g != null && x.push(ur(a, g, f)))), A) break;
          a = a.return;
        }
        0 < x.length && (p = new v(p, S, null, n, m), h.push({ event: p, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", p && n !== Ro && (S = n.relatedTarget || n.fromElement) && (Mt(S) || S[ot])) break e;
        if ((v || p) && (p = m.window === m ? m : (p = m.ownerDocument) ? p.defaultView || p.parentWindow : window, v ? (S = n.relatedTarget || n.toElement, v = c, S = S ? Mt(S) : null, S !== null && (A = Xt(S), S !== A || S.tag !== 5 && S.tag !== 6) && (S = null)) : (v = null, S = c), v !== S)) {
          if (x = Cu, g = "onMouseLeave", d = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (x = Nu, g = "onPointerLeave", d = "onPointerEnter", a = "pointer"), A = v == null ? p : rn(v), f = S == null ? p : rn(S), p = new x(g, a + "leave", v, n, m), p.target = A, p.relatedTarget = f, g = null, Mt(m) === c && (x = new x(d, a + "enter", S, n, m), x.target = f, x.relatedTarget = A, g = x), A = g, v && S) t: {
            for (x = v, d = S, a = 0, f = x; f; f = Gt(f)) a++;
            for (f = 0, g = d; g; g = Gt(g)) f++;
            for (; 0 < a - f; ) x = Gt(x), a--;
            for (; 0 < f - a; ) d = Gt(d), f--;
            for (; a--; ) {
              if (x === d || d !== null && x === d.alternate) break t;
              x = Gt(x), d = Gt(d);
            }
            x = null;
          }
          else x = null;
          v !== null && Du(h, p, v, x, !1), S !== null && A !== null && Du(h, A, S, x, !0);
        }
      }
      e: {
        if (p = c ? rn(c) : window, v = p.nodeName && p.nodeName.toLowerCase(), v === "select" || v === "input" && p.type === "file") var k = Md;
        else if (Tu(p)) if (Na) k = Ud;
        else {
          k = Ad;
          var E = Dd;
        }
        else (v = p.nodeName) && v.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (k = $d);
        if (k && (k = k(e, c))) {
          Pa(h, k, n, m);
          break e;
        }
        E && E(e, p, c), e === "focusout" && (E = p._wrapperState) && E.controlled && p.type === "number" && jo(p, "number", p.value);
      }
      switch (E = c ? rn(c) : window, e) {
        case "focusin":
          (Tu(E) || E.contentEditable === "true") && (tn = E, Uo = c, Kn = null);
          break;
        case "focusout":
          Kn = Uo = tn = null;
          break;
        case "mousedown":
          Vo = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Vo = !1, Iu(h, n, m);
          break;
        case "selectionchange":
          if (Hd) break;
        case "keydown":
        case "keyup":
          Iu(h, n, m);
      }
      var C;
      if (Li) e: {
        switch (e) {
          case "compositionstart":
            var j = "onCompositionStart";
            break e;
          case "compositionend":
            j = "onCompositionEnd";
            break e;
          case "compositionupdate":
            j = "onCompositionUpdate";
            break e;
        }
        j = void 0;
      }
      else en ? Ea(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
      j && (xa && n.locale !== "ko" && (en || j !== "onCompositionStart" ? j === "onCompositionEnd" && en && (C = ka()) : (mt = m, Ti = "value" in mt ? mt.value : mt.textContent, en = !0)), E = sl(c, j), 0 < E.length && (j = new Pu(j, e, null, n, m), h.push({ event: j, listeners: E }), C ? j.data = C : (C = Ca(n), C !== null && (j.data = C)))), (C = zd ? Ld(e, n) : Rd(e, n)) && (c = sl(c, "onBeforeInput"), 0 < c.length && (m = new Pu("onBeforeInput", "beforeinput", null, n, m), h.push({ event: m, listeners: c }), m.data = C));
    }
    Ma(h, t);
  });
}
function ur(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function sl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = er(e, n), o != null && r.unshift(ur(e, o, l)), o = er(e, t), o != null && r.push(ur(e, o, l))), e = e.return;
  }
  return r;
}
function Gt(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Du(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, c = u.stateNode;
    if (s !== null && s === r) break;
    u.tag === 5 && c !== null && (u = c, l ? (s = er(n, o), s != null && i.unshift(ur(n, s, u))) : l || (s = er(n, o), s != null && i.push(ur(n, s, u)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Xd = /\r\n?/g, Yd = /\u0000|\uFFFD/g;
function Au(e) {
  return (typeof e == "string" ? e : "" + e).replace(Xd, `
`).replace(Yd, "");
}
function Rr(e, t, n) {
  if (t = Au(t), Au(e) !== t && n) throw Error(w(425));
}
function al() {
}
var Bo = null, Ho = null;
function Wo(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Qo = typeof setTimeout == "function" ? setTimeout : void 0, Gd = typeof clearTimeout == "function" ? clearTimeout : void 0, $u = typeof Promise == "function" ? Promise : void 0, Zd = typeof queueMicrotask == "function" ? queueMicrotask : typeof $u < "u" ? function(e) {
  return $u.resolve(null).then(e).catch(Jd);
} : Qo;
function Jd(e) {
  setTimeout(function() {
    throw e;
  });
}
function uo(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), rr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  rr(t);
}
function St(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Uu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var _n = Math.random().toString(36).slice(2), Ze = "__reactFiber$" + _n, sr = "__reactProps$" + _n, ot = "__reactContainer$" + _n, Ko = "__reactEvents$" + _n, qd = "__reactListeners$" + _n, bd = "__reactHandles$" + _n;
function Mt(e) {
  var t = e[Ze];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[ot] || n[Ze]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Uu(e); e !== null; ) {
        if (n = e[Ze]) return n;
        e = Uu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function wr(e) {
  return e = e[Ze] || e[ot], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function rn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(w(33));
}
function Rl(e) {
  return e[sr] || null;
}
var Xo = [], ln = -1;
function Tt(e) {
  return { current: e };
}
function W(e) {
  0 > ln || (e.current = Xo[ln], Xo[ln] = null, ln--);
}
function V(e, t) {
  ln++, Xo[ln] = e.current, e.current = t;
}
var _t = {}, pe = Tt(_t), ke = Tt(!1), Vt = _t;
function wn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return _t;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function xe(e) {
  return e = e.childContextTypes, e != null;
}
function cl() {
  W(ke), W(pe);
}
function Vu(e, t, n) {
  if (pe.current !== _t) throw Error(w(168));
  V(pe, t), V(ke, n);
}
function Aa(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(w(108, Df(e) || "Unknown", l));
  return G({}, n, r);
}
function fl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || _t, Vt = pe.current, V(pe, e), V(ke, ke.current), !0;
}
function Bu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(w(169));
  n ? (e = Aa(e, t, Vt), r.__reactInternalMemoizedMergedChildContext = e, W(ke), W(pe), V(pe, e)) : W(ke), V(ke, n);
}
var et = null, Il = !1, so = !1;
function $a(e) {
  et === null ? et = [e] : et.push(e);
}
function ep(e) {
  Il = !0, $a(e);
}
function Ot() {
  if (!so && et !== null) {
    so = !0;
    var e = 0, t = $;
    try {
      var n = et;
      for ($ = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      et = null, Il = !1;
    } catch (l) {
      throw et !== null && (et = et.slice(e + 1)), ca(Pi, Ot), l;
    } finally {
      $ = t, so = !1;
    }
  }
  return null;
}
var on = [], un = 0, dl = null, pl = 0, Re = [], Ie = 0, Bt = null, tt = 1, nt = "";
function It(e, t) {
  on[un++] = pl, on[un++] = dl, dl = e, pl = t;
}
function Ua(e, t, n) {
  Re[Ie++] = tt, Re[Ie++] = nt, Re[Ie++] = Bt, Bt = e;
  var r = tt;
  e = nt;
  var l = 32 - He(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - He(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, tt = 1 << 32 - He(t) + l | n << l | r, nt = o + e;
  } else tt = 1 << o | n << l | r, nt = e;
}
function Ii(e) {
  e.return !== null && (It(e, 1), Ua(e, 1, 0));
}
function Fi(e) {
  for (; e === dl; ) dl = on[--un], on[un] = null, pl = on[--un], on[un] = null;
  for (; e === Bt; ) Bt = Re[--Ie], Re[Ie] = null, nt = Re[--Ie], Re[Ie] = null, tt = Re[--Ie], Re[Ie] = null;
}
var je = null, _e = null, K = !1, Be = null;
function Va(e, t) {
  var n = Fe(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Hu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, je = e, _e = St(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, je = e, _e = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Bt !== null ? { id: tt, overflow: nt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Fe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, je = e, _e = null, !0) : !1;
    default:
      return !1;
  }
}
function Yo(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Go(e) {
  if (K) {
    var t = _e;
    if (t) {
      var n = t;
      if (!Hu(e, t)) {
        if (Yo(e)) throw Error(w(418));
        t = St(n.nextSibling);
        var r = je;
        t && Hu(e, t) ? Va(r, n) : (e.flags = e.flags & -4097 | 2, K = !1, je = e);
      }
    } else {
      if (Yo(e)) throw Error(w(418));
      e.flags = e.flags & -4097 | 2, K = !1, je = e;
    }
  }
}
function Wu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  je = e;
}
function Ir(e) {
  if (e !== je) return !1;
  if (!K) return Wu(e), K = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Wo(e.type, e.memoizedProps)), t && (t = _e)) {
    if (Yo(e)) throw Ba(), Error(w(418));
    for (; t; ) Va(e, t), t = St(t.nextSibling);
  }
  if (Wu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(w(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              _e = St(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      _e = null;
    }
  } else _e = je ? St(e.stateNode.nextSibling) : null;
  return !0;
}
function Ba() {
  for (var e = _e; e; ) e = St(e.nextSibling);
}
function Sn() {
  _e = je = null, K = !1;
}
function Mi(e) {
  Be === null ? Be = [e] : Be.push(e);
}
var tp = st.ReactCurrentBatchConfig;
function Rn(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(w(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(w(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var u = l.refs;
        i === null ? delete u[o] : u[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(w(284));
    if (!n._owner) throw Error(w(290, e));
  }
  return e;
}
function Fr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(w(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Qu(e) {
  var t = e._init;
  return t(e._payload);
}
function Ha(e) {
  function t(d, a) {
    if (e) {
      var f = d.deletions;
      f === null ? (d.deletions = [a], d.flags |= 16) : f.push(a);
    }
  }
  function n(d, a) {
    if (!e) return null;
    for (; a !== null; ) t(d, a), a = a.sibling;
    return null;
  }
  function r(d, a) {
    for (d = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? d.set(a.key, a) : d.set(a.index, a), a = a.sibling;
    return d;
  }
  function l(d, a) {
    return d = Ct(d, a), d.index = 0, d.sibling = null, d;
  }
  function o(d, a, f) {
    return d.index = f, e ? (f = d.alternate, f !== null ? (f = f.index, f < a ? (d.flags |= 2, a) : f) : (d.flags |= 2, a)) : (d.flags |= 1048576, a);
  }
  function i(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function u(d, a, f, g) {
    return a === null || a.tag !== 6 ? (a = vo(f, d.mode, g), a.return = d, a) : (a = l(a, f), a.return = d, a);
  }
  function s(d, a, f, g) {
    var k = f.type;
    return k === bt ? m(d, a, f.props.children, g, f.key) : a !== null && (a.elementType === k || typeof k == "object" && k !== null && k.$$typeof === ct && Qu(k) === a.type) ? (g = l(a, f.props), g.ref = Rn(d, a, f), g.return = d, g) : (g = el(f.type, f.key, f.props, null, d.mode, g), g.ref = Rn(d, a, f), g.return = d, g);
  }
  function c(d, a, f, g) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== f.containerInfo || a.stateNode.implementation !== f.implementation ? (a = go(f, d.mode, g), a.return = d, a) : (a = l(a, f.children || []), a.return = d, a);
  }
  function m(d, a, f, g, k) {
    return a === null || a.tag !== 7 ? (a = Ut(f, d.mode, g, k), a.return = d, a) : (a = l(a, f), a.return = d, a);
  }
  function h(d, a, f) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = vo("" + a, d.mode, f), a.return = d, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case Cr:
          return f = el(a.type, a.key, a.props, null, d.mode, f), f.ref = Rn(d, null, a), f.return = d, f;
        case qt:
          return a = go(a, d.mode, f), a.return = d, a;
        case ct:
          var g = a._init;
          return h(d, g(a._payload), f);
      }
      if (An(a) || jn(a)) return a = Ut(a, d.mode, f, null), a.return = d, a;
      Fr(d, a);
    }
    return null;
  }
  function p(d, a, f, g) {
    var k = a !== null ? a.key : null;
    if (typeof f == "string" && f !== "" || typeof f == "number") return k !== null ? null : u(d, a, "" + f, g);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Cr:
          return f.key === k ? s(d, a, f, g) : null;
        case qt:
          return f.key === k ? c(d, a, f, g) : null;
        case ct:
          return k = f._init, p(
            d,
            a,
            k(f._payload),
            g
          );
      }
      if (An(f) || jn(f)) return k !== null ? null : m(d, a, f, g, null);
      Fr(d, f);
    }
    return null;
  }
  function v(d, a, f, g, k) {
    if (typeof g == "string" && g !== "" || typeof g == "number") return d = d.get(f) || null, u(a, d, "" + g, k);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Cr:
          return d = d.get(g.key === null ? f : g.key) || null, s(a, d, g, k);
        case qt:
          return d = d.get(g.key === null ? f : g.key) || null, c(a, d, g, k);
        case ct:
          var E = g._init;
          return v(d, a, f, E(g._payload), k);
      }
      if (An(g) || jn(g)) return d = d.get(f) || null, m(a, d, g, k, null);
      Fr(a, g);
    }
    return null;
  }
  function S(d, a, f, g) {
    for (var k = null, E = null, C = a, j = a = 0, z = null; C !== null && j < f.length; j++) {
      C.index > j ? (z = C, C = null) : z = C.sibling;
      var y = p(d, C, f[j], g);
      if (y === null) {
        C === null && (C = z);
        break;
      }
      e && C && y.alternate === null && t(d, C), a = o(y, a, j), E === null ? k = y : E.sibling = y, E = y, C = z;
    }
    if (j === f.length) return n(d, C), K && It(d, j), k;
    if (C === null) {
      for (; j < f.length; j++) C = h(d, f[j], g), C !== null && (a = o(C, a, j), E === null ? k = C : E.sibling = C, E = C);
      return K && It(d, j), k;
    }
    for (C = r(d, C); j < f.length; j++) z = v(C, d, j, f[j], g), z !== null && (e && z.alternate !== null && C.delete(z.key === null ? j : z.key), a = o(z, a, j), E === null ? k = z : E.sibling = z, E = z);
    return e && C.forEach(function(Z) {
      return t(d, Z);
    }), K && It(d, j), k;
  }
  function x(d, a, f, g) {
    var k = jn(f);
    if (typeof k != "function") throw Error(w(150));
    if (f = k.call(f), f == null) throw Error(w(151));
    for (var E = k = null, C = a, j = a = 0, z = null, y = f.next(); C !== null && !y.done; j++, y = f.next()) {
      C.index > j ? (z = C, C = null) : z = C.sibling;
      var Z = p(d, C, y.value, g);
      if (Z === null) {
        C === null && (C = z);
        break;
      }
      e && C && Z.alternate === null && t(d, C), a = o(Z, a, j), E === null ? k = Z : E.sibling = Z, E = Z, C = z;
    }
    if (y.done) return n(
      d,
      C
    ), K && It(d, j), k;
    if (C === null) {
      for (; !y.done; j++, y = f.next()) y = h(d, y.value, g), y !== null && (a = o(y, a, j), E === null ? k = y : E.sibling = y, E = y);
      return K && It(d, j), k;
    }
    for (C = r(d, C); !y.done; j++, y = f.next()) y = v(C, d, j, y.value, g), y !== null && (e && y.alternate !== null && C.delete(y.key === null ? j : y.key), a = o(y, a, j), E === null ? k = y : E.sibling = y, E = y);
    return e && C.forEach(function(Q) {
      return t(d, Q);
    }), K && It(d, j), k;
  }
  function A(d, a, f, g) {
    if (typeof f == "object" && f !== null && f.type === bt && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Cr:
          e: {
            for (var k = f.key, E = a; E !== null; ) {
              if (E.key === k) {
                if (k = f.type, k === bt) {
                  if (E.tag === 7) {
                    n(d, E.sibling), a = l(E, f.props.children), a.return = d, d = a;
                    break e;
                  }
                } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === ct && Qu(k) === E.type) {
                  n(d, E.sibling), a = l(E, f.props), a.ref = Rn(d, E, f), a.return = d, d = a;
                  break e;
                }
                n(d, E);
                break;
              } else t(d, E);
              E = E.sibling;
            }
            f.type === bt ? (a = Ut(f.props.children, d.mode, g, f.key), a.return = d, d = a) : (g = el(f.type, f.key, f.props, null, d.mode, g), g.ref = Rn(d, a, f), g.return = d, d = g);
          }
          return i(d);
        case qt:
          e: {
            for (E = f.key; a !== null; ) {
              if (a.key === E) if (a.tag === 4 && a.stateNode.containerInfo === f.containerInfo && a.stateNode.implementation === f.implementation) {
                n(d, a.sibling), a = l(a, f.children || []), a.return = d, d = a;
                break e;
              } else {
                n(d, a);
                break;
              }
              else t(d, a);
              a = a.sibling;
            }
            a = go(f, d.mode, g), a.return = d, d = a;
          }
          return i(d);
        case ct:
          return E = f._init, A(d, a, E(f._payload), g);
      }
      if (An(f)) return S(d, a, f, g);
      if (jn(f)) return x(d, a, f, g);
      Fr(d, f);
    }
    return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, a !== null && a.tag === 6 ? (n(d, a.sibling), a = l(a, f), a.return = d, d = a) : (n(d, a), a = vo(f, d.mode, g), a.return = d, d = a), i(d)) : n(d, a);
  }
  return A;
}
var kn = Ha(!0), Wa = Ha(!1), ml = Tt(null), hl = null, sn = null, Di = null;
function Ai() {
  Di = sn = hl = null;
}
function $i(e) {
  var t = ml.current;
  W(ml), e._currentValue = t;
}
function Zo(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function vn(e, t) {
  hl = e, Di = sn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Se = !0), e.firstContext = null);
}
function De(e) {
  var t = e._currentValue;
  if (Di !== e) if (e = { context: e, memoizedValue: t, next: null }, sn === null) {
    if (hl === null) throw Error(w(308));
    sn = e, hl.dependencies = { lanes: 0, firstContext: e };
  } else sn = sn.next = e;
  return t;
}
var Dt = null;
function Ui(e) {
  Dt === null ? Dt = [e] : Dt.push(e);
}
function Qa(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Ui(t)) : (n.next = l.next, l.next = n), t.interleaved = n, it(e, r);
}
function it(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var ft = !1;
function Vi(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Ka(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function rt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function kt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, D & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, it(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Ui(r)) : (t.next = l.next, l.next = t), r.interleaved = t, it(e, n);
}
function Yr(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ni(e, n);
  }
}
function Ku(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? l = o = i : o = o.next = i, n = n.next;
      } while (n !== null);
      o === null ? l = o = t : o = o.next = t;
    } else l = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function vl(e, t, n, r) {
  var l = e.updateQueue;
  ft = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
  if (u !== null) {
    l.shared.pending = null;
    var s = u, c = s.next;
    s.next = null, i === null ? o = c : i.next = c, i = s;
    var m = e.alternate;
    m !== null && (m = m.updateQueue, u = m.lastBaseUpdate, u !== i && (u === null ? m.firstBaseUpdate = c : u.next = c, m.lastBaseUpdate = s));
  }
  if (o !== null) {
    var h = l.baseState;
    i = 0, m = c = s = null, u = o;
    do {
      var p = u.lane, v = u.eventTime;
      if ((r & p) === p) {
        m !== null && (m = m.next = {
          eventTime: v,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var S = e, x = u;
          switch (p = t, v = n, x.tag) {
            case 1:
              if (S = x.payload, typeof S == "function") {
                h = S.call(v, h, p);
                break e;
              }
              h = S;
              break e;
            case 3:
              S.flags = S.flags & -65537 | 128;
            case 0:
              if (S = x.payload, p = typeof S == "function" ? S.call(v, h, p) : S, p == null) break e;
              h = G({}, h, p);
              break e;
            case 2:
              ft = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [u] : p.push(u));
      } else v = { eventTime: v, lane: p, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, m === null ? (c = m = v, s = h) : m = m.next = v, i |= p;
      if (u = u.next, u === null) {
        if (u = l.shared.pending, u === null) break;
        p = u, u = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (m === null && (s = h), l.baseState = s, l.firstBaseUpdate = c, l.lastBaseUpdate = m, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Wt |= i, e.lanes = i, e.memoizedState = h;
  }
}
function Xu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(w(191, l));
      l.call(r);
    }
  }
}
var Sr = {}, qe = Tt(Sr), ar = Tt(Sr), cr = Tt(Sr);
function At(e) {
  if (e === Sr) throw Error(w(174));
  return e;
}
function Bi(e, t) {
  switch (V(cr, t), V(ar, e), V(qe, Sr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Oo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Oo(t, e);
  }
  W(qe), V(qe, t);
}
function xn() {
  W(qe), W(ar), W(cr);
}
function Xa(e) {
  At(cr.current);
  var t = At(qe.current), n = Oo(t, e.type);
  t !== n && (V(ar, e), V(qe, n));
}
function Hi(e) {
  ar.current === e && (W(qe), W(ar));
}
var X = Tt(0);
function gl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var ao = [];
function Wi() {
  for (var e = 0; e < ao.length; e++) ao[e]._workInProgressVersionPrimary = null;
  ao.length = 0;
}
var Gr = st.ReactCurrentDispatcher, co = st.ReactCurrentBatchConfig, Ht = 0, Y = null, te = null, le = null, yl = !1, Xn = !1, fr = 0, np = 0;
function ce() {
  throw Error(w(321));
}
function Qi(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Qe(e[n], t[n])) return !1;
  return !0;
}
function Ki(e, t, n, r, l, o) {
  if (Ht = o, Y = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Gr.current = e === null || e.memoizedState === null ? ip : up, e = n(r, l), Xn) {
    o = 0;
    do {
      if (Xn = !1, fr = 0, 25 <= o) throw Error(w(301));
      o += 1, le = te = null, t.updateQueue = null, Gr.current = sp, e = n(r, l);
    } while (Xn);
  }
  if (Gr.current = wl, t = te !== null && te.next !== null, Ht = 0, le = te = Y = null, yl = !1, t) throw Error(w(300));
  return e;
}
function Xi() {
  var e = fr !== 0;
  return fr = 0, e;
}
function Ye() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return le === null ? Y.memoizedState = le = e : le = le.next = e, le;
}
function Ae() {
  if (te === null) {
    var e = Y.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = te.next;
  var t = le === null ? Y.memoizedState : le.next;
  if (t !== null) le = t, te = e;
  else {
    if (e === null) throw Error(w(310));
    te = e, e = { memoizedState: te.memoizedState, baseState: te.baseState, baseQueue: te.baseQueue, queue: te.queue, next: null }, le === null ? Y.memoizedState = le = e : le = le.next = e;
  }
  return le;
}
function dr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function fo(e) {
  var t = Ae(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = te, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var u = i = null, s = null, c = o;
    do {
      var m = c.lane;
      if ((Ht & m) === m) s !== null && (s = s.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var h = {
          lane: m,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        s === null ? (u = s = h, i = r) : s = s.next = h, Y.lanes |= m, Wt |= m;
      }
      c = c.next;
    } while (c !== null && c !== o);
    s === null ? i = r : s.next = u, Qe(r, t.memoizedState) || (Se = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Y.lanes |= o, Wt |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function po(e) {
  var t = Ae(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    Qe(o, t.memoizedState) || (Se = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Ya() {
}
function Ga(e, t) {
  var n = Y, r = Ae(), l = t(), o = !Qe(r.memoizedState, l);
  if (o && (r.memoizedState = l, Se = !0), r = r.queue, Yi(qa.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || le !== null && le.memoizedState.tag & 1) {
    if (n.flags |= 2048, pr(9, Ja.bind(null, n, r, l, t), void 0, null), oe === null) throw Error(w(349));
    Ht & 30 || Za(n, t, l);
  }
  return l;
}
function Za(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Y.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Y.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Ja(e, t, n, r) {
  t.value = n, t.getSnapshot = r, ba(t) && ec(e);
}
function qa(e, t, n) {
  return n(function() {
    ba(t) && ec(e);
  });
}
function ba(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Qe(e, n);
  } catch {
    return !0;
  }
}
function ec(e) {
  var t = it(e, 1);
  t !== null && We(t, e, 1, -1);
}
function Yu(e) {
  var t = Ye();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: dr, lastRenderedState: e }, t.queue = e, e = e.dispatch = op.bind(null, Y, e), [t.memoizedState, e];
}
function pr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Y.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Y.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function tc() {
  return Ae().memoizedState;
}
function Zr(e, t, n, r) {
  var l = Ye();
  Y.flags |= e, l.memoizedState = pr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Fl(e, t, n, r) {
  var l = Ae();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (te !== null) {
    var i = te.memoizedState;
    if (o = i.destroy, r !== null && Qi(r, i.deps)) {
      l.memoizedState = pr(t, n, o, r);
      return;
    }
  }
  Y.flags |= e, l.memoizedState = pr(1 | t, n, o, r);
}
function Gu(e, t) {
  return Zr(8390656, 8, e, t);
}
function Yi(e, t) {
  return Fl(2048, 8, e, t);
}
function nc(e, t) {
  return Fl(4, 2, e, t);
}
function rc(e, t) {
  return Fl(4, 4, e, t);
}
function lc(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function oc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Fl(4, 4, lc.bind(null, t, e), n);
}
function Gi() {
}
function ic(e, t) {
  var n = Ae();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Qi(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function uc(e, t) {
  var n = Ae();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Qi(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function sc(e, t, n) {
  return Ht & 21 ? (Qe(n, t) || (n = pa(), Y.lanes |= n, Wt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Se = !0), e.memoizedState = n);
}
function rp(e, t) {
  var n = $;
  $ = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = co.transition;
  co.transition = {};
  try {
    e(!1), t();
  } finally {
    $ = n, co.transition = r;
  }
}
function ac() {
  return Ae().memoizedState;
}
function lp(e, t, n) {
  var r = Et(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, cc(e)) fc(t, n);
  else if (n = Qa(e, t, n, r), n !== null) {
    var l = he();
    We(n, e, r, l), dc(n, t, r);
  }
}
function op(e, t, n) {
  var r = Et(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (cc(e)) fc(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, u = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = u, Qe(u, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Ui(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Qa(e, t, l, r), n !== null && (l = he(), We(n, e, r, l), dc(n, t, r));
  }
}
function cc(e) {
  var t = e.alternate;
  return e === Y || t !== null && t === Y;
}
function fc(e, t) {
  Xn = yl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function dc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ni(e, n);
  }
}
var wl = { readContext: De, useCallback: ce, useContext: ce, useEffect: ce, useImperativeHandle: ce, useInsertionEffect: ce, useLayoutEffect: ce, useMemo: ce, useReducer: ce, useRef: ce, useState: ce, useDebugValue: ce, useDeferredValue: ce, useTransition: ce, useMutableSource: ce, useSyncExternalStore: ce, useId: ce, unstable_isNewReconciler: !1 }, ip = { readContext: De, useCallback: function(e, t) {
  return Ye().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: De, useEffect: Gu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Zr(
    4194308,
    4,
    lc.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Zr(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Zr(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ye();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ye();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = lp.bind(null, Y, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ye();
  return e = { current: e }, t.memoizedState = e;
}, useState: Yu, useDebugValue: Gi, useDeferredValue: function(e) {
  return Ye().memoizedState = e;
}, useTransition: function() {
  var e = Yu(!1), t = e[0];
  return e = rp.bind(null, e[1]), Ye().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Y, l = Ye();
  if (K) {
    if (n === void 0) throw Error(w(407));
    n = n();
  } else {
    if (n = t(), oe === null) throw Error(w(349));
    Ht & 30 || Za(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Gu(qa.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, pr(9, Ja.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Ye(), t = oe.identifierPrefix;
  if (K) {
    var n = nt, r = tt;
    n = (r & ~(1 << 32 - He(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = fr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = np++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, up = {
  readContext: De,
  useCallback: ic,
  useContext: De,
  useEffect: Yi,
  useImperativeHandle: oc,
  useInsertionEffect: nc,
  useLayoutEffect: rc,
  useMemo: uc,
  useReducer: fo,
  useRef: tc,
  useState: function() {
    return fo(dr);
  },
  useDebugValue: Gi,
  useDeferredValue: function(e) {
    var t = Ae();
    return sc(t, te.memoizedState, e);
  },
  useTransition: function() {
    var e = fo(dr)[0], t = Ae().memoizedState;
    return [e, t];
  },
  useMutableSource: Ya,
  useSyncExternalStore: Ga,
  useId: ac,
  unstable_isNewReconciler: !1
}, sp = { readContext: De, useCallback: ic, useContext: De, useEffect: Yi, useImperativeHandle: oc, useInsertionEffect: nc, useLayoutEffect: rc, useMemo: uc, useReducer: po, useRef: tc, useState: function() {
  return po(dr);
}, useDebugValue: Gi, useDeferredValue: function(e) {
  var t = Ae();
  return te === null ? t.memoizedState = e : sc(t, te.memoizedState, e);
}, useTransition: function() {
  var e = po(dr)[0], t = Ae().memoizedState;
  return [e, t];
}, useMutableSource: Ya, useSyncExternalStore: Ga, useId: ac, unstable_isNewReconciler: !1 };
function Ue(e, t) {
  if (e && e.defaultProps) {
    t = G({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Jo(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ml = { isMounted: function(e) {
  return (e = e._reactInternals) ? Xt(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = he(), l = Et(e), o = rt(r, l);
  o.payload = t, n != null && (o.callback = n), t = kt(e, o, l), t !== null && (We(t, e, l, r), Yr(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = he(), l = Et(e), o = rt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = kt(e, o, l), t !== null && (We(t, e, l, r), Yr(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = he(), r = Et(e), l = rt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = kt(e, l, r), t !== null && (We(t, e, r, n), Yr(t, e, r));
} };
function Zu(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !or(n, r) || !or(l, o) : !0;
}
function pc(e, t, n) {
  var r = !1, l = _t, o = t.contextType;
  return typeof o == "object" && o !== null ? o = De(o) : (l = xe(t) ? Vt : pe.current, r = t.contextTypes, o = (r = r != null) ? wn(e, l) : _t), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ml, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Ju(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ml.enqueueReplaceState(t, t.state, null);
}
function qo(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Vi(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = De(o) : (o = xe(t) ? Vt : pe.current, l.context = wn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Jo(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ml.enqueueReplaceState(l, l.state, null), vl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function En(e, t) {
  try {
    var n = "", r = t;
    do
      n += Mf(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function mo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function bo(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var ap = typeof WeakMap == "function" ? WeakMap : Map;
function mc(e, t, n) {
  n = rt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    kl || (kl = !0, ai = r), bo(e, t);
  }, n;
}
function hc(e, t, n) {
  n = rt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      bo(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    bo(e, t), typeof r != "function" && (xt === null ? xt = /* @__PURE__ */ new Set([this]) : xt.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function qu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new ap();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Ep.bind(null, e, t, n), t.then(e, e));
}
function bu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function es(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = rt(-1, 1), t.tag = 2, kt(n, t, 1))), n.lanes |= 1), e);
}
var cp = st.ReactCurrentOwner, Se = !1;
function me(e, t, n, r) {
  t.child = e === null ? Wa(t, null, n, r) : kn(t, e.child, n, r);
}
function ts(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return vn(t, l), r = Ki(e, t, n, r, o, l), n = Xi(), e !== null && !Se ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, ut(e, t, l)) : (K && n && Ii(t), t.flags |= 1, me(e, t, r, l), t.child);
}
function ns(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ru(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, vc(e, t, o, r, l)) : (e = el(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : or, n(i, r) && e.ref === t.ref) return ut(e, t, l);
  }
  return t.flags |= 1, e = Ct(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function vc(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (or(o, r) && e.ref === t.ref) if (Se = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Se = !0);
    else return t.lanes = e.lanes, ut(e, t, l);
  }
  return ei(e, t, n, r, l);
}
function gc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, V(cn, Pe), Pe |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, V(cn, Pe), Pe |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, V(cn, Pe), Pe |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, V(cn, Pe), Pe |= r;
  return me(e, t, l, n), t.child;
}
function yc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function ei(e, t, n, r, l) {
  var o = xe(n) ? Vt : pe.current;
  return o = wn(t, o), vn(t, l), n = Ki(e, t, n, r, o, l), r = Xi(), e !== null && !Se ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, ut(e, t, l)) : (K && r && Ii(t), t.flags |= 1, me(e, t, n, l), t.child);
}
function rs(e, t, n, r, l) {
  if (xe(n)) {
    var o = !0;
    fl(t);
  } else o = !1;
  if (vn(t, l), t.stateNode === null) Jr(e, t), pc(t, n, r), qo(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, u = t.memoizedProps;
    i.props = u;
    var s = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = De(c) : (c = xe(n) ? Vt : pe.current, c = wn(t, c));
    var m = n.getDerivedStateFromProps, h = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    h || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== c) && Ju(t, i, r, c), ft = !1;
    var p = t.memoizedState;
    i.state = p, vl(t, r, i, l), s = t.memoizedState, u !== r || p !== s || ke.current || ft ? (typeof m == "function" && (Jo(t, n, m, r), s = t.memoizedState), (u = ft || Zu(t, n, u, r, p, s, c)) ? (h || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = c, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Ka(e, t), u = t.memoizedProps, c = t.type === t.elementType ? u : Ue(t.type, u), i.props = c, h = t.pendingProps, p = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = De(s) : (s = xe(n) ? Vt : pe.current, s = wn(t, s));
    var v = n.getDerivedStateFromProps;
    (m = typeof v == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== h || p !== s) && Ju(t, i, r, s), ft = !1, p = t.memoizedState, i.state = p, vl(t, r, i, l);
    var S = t.memoizedState;
    u !== h || p !== S || ke.current || ft ? (typeof v == "function" && (Jo(t, n, v, r), S = t.memoizedState), (c = ft || Zu(t, n, c, r, p, S, s) || !1) ? (m || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, S, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, S, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = S), i.props = r, i.state = S, i.context = s, r = c) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return ti(e, t, n, r, o, l);
}
function ti(e, t, n, r, l, o) {
  yc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Bu(t, n, !1), ut(e, t, o);
  r = t.stateNode, cp.current = t;
  var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = kn(t, e.child, null, o), t.child = kn(t, null, u, o)) : me(e, t, u, o), t.memoizedState = r.state, l && Bu(t, n, !0), t.child;
}
function wc(e) {
  var t = e.stateNode;
  t.pendingContext ? Vu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Vu(e, t.context, !1), Bi(e, t.containerInfo);
}
function ls(e, t, n, r, l) {
  return Sn(), Mi(l), t.flags |= 256, me(e, t, n, r), t.child;
}
var ni = { dehydrated: null, treeContext: null, retryLane: 0 };
function ri(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Sc(e, t, n) {
  var r = t.pendingProps, l = X.current, o = !1, i = (t.flags & 128) !== 0, u;
  if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), V(X, l & 1), e === null)
    return Go(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = $l(i, r, 0, null), e = Ut(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ri(n), t.memoizedState = ni, e) : Zi(t, i));
  if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return fp(e, t, i, r, u, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Ct(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = Ct(u, o) : (o = Ut(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ri(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ni, r;
  }
  return o = e.child, e = o.sibling, r = Ct(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Zi(e, t) {
  return t = $l({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Mr(e, t, n, r) {
  return r !== null && Mi(r), kn(t, e.child, null, n), e = Zi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function fp(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = mo(Error(w(422))), Mr(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = $l({ mode: "visible", children: r.children }, l, 0, null), o = Ut(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && kn(t, e.child, null, i), t.child.memoizedState = ri(i), t.memoizedState = ni, o);
  if (!(t.mode & 1)) return Mr(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
    return r = u, o = Error(w(419)), r = mo(o, r, void 0), Mr(e, t, i, r);
  }
  if (u = (i & e.childLanes) !== 0, Se || u) {
    if (r = oe, r !== null) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, it(e, l), We(r, e, l, -1));
    }
    return nu(), r = mo(Error(w(421))), Mr(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Cp.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, _e = St(l.nextSibling), je = t, K = !0, Be = null, e !== null && (Re[Ie++] = tt, Re[Ie++] = nt, Re[Ie++] = Bt, tt = e.id, nt = e.overflow, Bt = t), t = Zi(t, r.children), t.flags |= 4096, t);
}
function os(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Zo(e.return, t, n);
}
function ho(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function kc(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (me(e, t, r.children, n), r = X.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && os(e, n, t);
      else if (e.tag === 19) os(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (V(X, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && gl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ho(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && gl(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      ho(t, !0, n, null, o);
      break;
    case "together":
      ho(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Jr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function ut(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Wt |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(w(153));
  if (t.child !== null) {
    for (e = t.child, n = Ct(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Ct(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function dp(e, t, n) {
  switch (t.tag) {
    case 3:
      wc(t), Sn();
      break;
    case 5:
      Xa(t);
      break;
    case 1:
      xe(t.type) && fl(t);
      break;
    case 4:
      Bi(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      V(ml, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (V(X, X.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Sc(e, t, n) : (V(X, X.current & 1), e = ut(e, t, n), e !== null ? e.sibling : null);
      V(X, X.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return kc(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), V(X, X.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, gc(e, t, n);
  }
  return ut(e, t, n);
}
var xc, li, Ec, Cc;
xc = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
li = function() {
};
Ec = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, At(qe.current);
    var o = null;
    switch (n) {
      case "input":
        l = No(e, l), r = No(e, r), o = [];
        break;
      case "select":
        l = G({}, l, { value: void 0 }), r = G({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = To(e, l), r = To(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = al);
    }
    zo(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var u = l[c];
      for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (qn.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (u = l != null ? l[c] : void 0, r.hasOwnProperty(c) && s !== u && (s != null || u != null)) if (c === "style") if (u) {
        for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = s;
      else c === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(c, s)) : c === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(c, "" + s) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (qn.hasOwnProperty(c) ? (s != null && c === "onScroll" && H("scroll", e), o || u === s || (o = [])) : (o = o || []).push(c, s));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Cc = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function In(e, t) {
  if (!K) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function fe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function pp(e, t, n) {
  var r = t.pendingProps;
  switch (Fi(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return fe(t), null;
    case 1:
      return xe(t.type) && cl(), fe(t), null;
    case 3:
      return r = t.stateNode, xn(), W(ke), W(pe), Wi(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ir(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Be !== null && (di(Be), Be = null))), li(e, t), fe(t), null;
    case 5:
      Hi(t);
      var l = At(cr.current);
      if (n = t.type, e !== null && t.stateNode != null) Ec(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(w(166));
          return fe(t), null;
        }
        if (e = At(qe.current), Ir(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[Ze] = t, r[sr] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              H("cancel", r), H("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              H("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Un.length; l++) H(Un[l], r);
              break;
            case "source":
              H("error", r);
              break;
            case "img":
            case "image":
            case "link":
              H(
                "error",
                r
              ), H("load", r);
              break;
            case "details":
              H("toggle", r);
              break;
            case "input":
              mu(r, o), H("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, H("invalid", r);
              break;
            case "textarea":
              vu(r, o), H("invalid", r);
          }
          zo(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var u = o[i];
            i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && Rr(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && Rr(
              r.textContent,
              u,
              e
            ), l = ["children", "" + u]) : qn.hasOwnProperty(i) && u != null && i === "onScroll" && H("scroll", r);
          }
          switch (n) {
            case "input":
              Pr(r), hu(r, o, !0);
              break;
            case "textarea":
              Pr(r), gu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = al);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = qs(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Ze] = t, e[sr] = r, xc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Lo(n, r), n) {
              case "dialog":
                H("cancel", e), H("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                H("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Un.length; l++) H(Un[l], e);
                l = r;
                break;
              case "source":
                H("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                H(
                  "error",
                  e
                ), H("load", e), l = r;
                break;
              case "details":
                H("toggle", e), l = r;
                break;
              case "input":
                mu(e, r), l = No(e, r), H("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = G({}, r, { value: void 0 }), H("invalid", e);
                break;
              case "textarea":
                vu(e, r), l = To(e, r), H("invalid", e);
                break;
              default:
                l = r;
            }
            zo(n, l), u = l;
            for (o in u) if (u.hasOwnProperty(o)) {
              var s = u[o];
              o === "style" ? ta(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && bs(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && bn(e, s) : typeof s == "number" && bn(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (qn.hasOwnProperty(o) ? s != null && o === "onScroll" && H("scroll", e) : s != null && Si(e, o, s, i));
            }
            switch (n) {
              case "input":
                Pr(e), hu(e, r, !1);
                break;
              case "textarea":
                Pr(e), gu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Nt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? dn(e, !!r.multiple, o, !1) : r.defaultValue != null && dn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = al);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return fe(t), null;
    case 6:
      if (e && t.stateNode != null) Cc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(w(166));
        if (n = At(cr.current), At(qe.current), Ir(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Ze] = t, (o = r.nodeValue !== n) && (e = je, e !== null)) switch (e.tag) {
            case 3:
              Rr(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Rr(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ze] = t, t.stateNode = r;
      }
      return fe(t), null;
    case 13:
      if (W(X), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (K && _e !== null && t.mode & 1 && !(t.flags & 128)) Ba(), Sn(), t.flags |= 98560, o = !1;
        else if (o = Ir(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(w(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(w(317));
            o[Ze] = t;
          } else Sn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          fe(t), o = !1;
        } else Be !== null && (di(Be), Be = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || X.current & 1 ? ne === 0 && (ne = 3) : nu())), t.updateQueue !== null && (t.flags |= 4), fe(t), null);
    case 4:
      return xn(), li(e, t), e === null && ir(t.stateNode.containerInfo), fe(t), null;
    case 10:
      return $i(t.type._context), fe(t), null;
    case 17:
      return xe(t.type) && cl(), fe(t), null;
    case 19:
      if (W(X), o = t.memoizedState, o === null) return fe(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) In(o, !1);
      else {
        if (ne !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = gl(e), i !== null) {
            for (t.flags |= 128, In(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return V(X, X.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && q() > Cn && (t.flags |= 128, r = !0, In(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = gl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), In(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !K) return fe(t), null;
        } else 2 * q() - o.renderingStartTime > Cn && n !== 1073741824 && (t.flags |= 128, r = !0, In(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = q(), t.sibling = null, n = X.current, V(X, r ? n & 1 | 2 : n & 1), t) : (fe(t), null);
    case 22:
    case 23:
      return tu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Pe & 1073741824 && (fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : fe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(w(156, t.tag));
}
function mp(e, t) {
  switch (Fi(t), t.tag) {
    case 1:
      return xe(t.type) && cl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return xn(), W(ke), W(pe), Wi(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Hi(t), null;
    case 13:
      if (W(X), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(w(340));
        Sn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return W(X), null;
    case 4:
      return xn(), null;
    case 10:
      return $i(t.type._context), null;
    case 22:
    case 23:
      return tu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Dr = !1, de = !1, hp = typeof WeakSet == "function" ? WeakSet : Set, _ = null;
function an(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    J(e, t, r);
  }
  else n.current = null;
}
function oi(e, t, n) {
  try {
    n();
  } catch (r) {
    J(e, t, r);
  }
}
var is = !1;
function vp(e, t) {
  if (Bo = il, e = Ta(), Ri(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, o = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, o.nodeType;
        } catch {
          n = null;
          break e;
        }
        var i = 0, u = -1, s = -1, c = 0, m = 0, h = e, p = null;
        t: for (; ; ) {
          for (var v; h !== n || l !== 0 && h.nodeType !== 3 || (u = i + l), h !== o || r !== 0 && h.nodeType !== 3 || (s = i + r), h.nodeType === 3 && (i += h.nodeValue.length), (v = h.firstChild) !== null; )
            p = h, h = v;
          for (; ; ) {
            if (h === e) break t;
            if (p === n && ++c === l && (u = i), p === o && ++m === r && (s = i), (v = h.nextSibling) !== null) break;
            h = p, p = h.parentNode;
          }
          h = v;
        }
        n = u === -1 || s === -1 ? null : { start: u, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ho = { focusedElem: e, selectionRange: n }, il = !1, _ = t; _ !== null; ) if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e;
  else for (; _ !== null; ) {
    t = _;
    try {
      var S = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (S !== null) {
            var x = S.memoizedProps, A = S.memoizedState, d = t.stateNode, a = d.getSnapshotBeforeUpdate(t.elementType === t.type ? x : Ue(t.type, x), A);
            d.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var f = t.stateNode.containerInfo;
          f.nodeType === 1 ? f.textContent = "" : f.nodeType === 9 && f.documentElement && f.removeChild(f.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(w(163));
      }
    } catch (g) {
      J(t, t.return, g);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, _ = e;
      break;
    }
    _ = t.return;
  }
  return S = is, is = !1, S;
}
function Yn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && oi(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Dl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function ii(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Pc(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Pc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ze], delete t[sr], delete t[Ko], delete t[qd], delete t[bd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Nc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function us(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Nc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ui(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = al));
  else if (r !== 4 && (e = e.child, e !== null)) for (ui(e, t, n), e = e.sibling; e !== null; ) ui(e, t, n), e = e.sibling;
}
function si(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (si(e, t, n), e = e.sibling; e !== null; ) si(e, t, n), e = e.sibling;
}
var ie = null, Ve = !1;
function at(e, t, n) {
  for (n = n.child; n !== null; ) _c(e, t, n), n = n.sibling;
}
function _c(e, t, n) {
  if (Je && typeof Je.onCommitFiberUnmount == "function") try {
    Je.onCommitFiberUnmount(Tl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      de || an(n, t);
    case 6:
      var r = ie, l = Ve;
      ie = null, at(e, t, n), ie = r, Ve = l, ie !== null && (Ve ? (e = ie, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ie.removeChild(n.stateNode));
      break;
    case 18:
      ie !== null && (Ve ? (e = ie, n = n.stateNode, e.nodeType === 8 ? uo(e.parentNode, n) : e.nodeType === 1 && uo(e, n), rr(e)) : uo(ie, n.stateNode));
      break;
    case 4:
      r = ie, l = Ve, ie = n.stateNode.containerInfo, Ve = !0, at(e, t, n), ie = r, Ve = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!de && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && oi(n, t, i), l = l.next;
        } while (l !== r);
      }
      at(e, t, n);
      break;
    case 1:
      if (!de && (an(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (u) {
        J(n, t, u);
      }
      at(e, t, n);
      break;
    case 21:
      at(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (de = (r = de) || n.memoizedState !== null, at(e, t, n), de = r) : at(e, t, n);
      break;
    default:
      at(e, t, n);
  }
}
function ss(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new hp()), t.forEach(function(r) {
      var l = Pp.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function $e(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, u = i;
      e: for (; u !== null; ) {
        switch (u.tag) {
          case 5:
            ie = u.stateNode, Ve = !1;
            break e;
          case 3:
            ie = u.stateNode.containerInfo, Ve = !0;
            break e;
          case 4:
            ie = u.stateNode.containerInfo, Ve = !0;
            break e;
        }
        u = u.return;
      }
      if (ie === null) throw Error(w(160));
      _c(o, i, l), ie = null, Ve = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (c) {
      J(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) jc(t, e), t = t.sibling;
}
function jc(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ($e(t, e), Xe(e), r & 4) {
        try {
          Yn(3, e, e.return), Dl(3, e);
        } catch (x) {
          J(e, e.return, x);
        }
        try {
          Yn(5, e, e.return);
        } catch (x) {
          J(e, e.return, x);
        }
      }
      break;
    case 1:
      $e(t, e), Xe(e), r & 512 && n !== null && an(n, n.return);
      break;
    case 5:
      if ($e(t, e), Xe(e), r & 512 && n !== null && an(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          bn(l, "");
        } catch (x) {
          J(e, e.return, x);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          u === "input" && o.type === "radio" && o.name != null && Zs(l, o), Lo(u, i);
          var c = Lo(u, o);
          for (i = 0; i < s.length; i += 2) {
            var m = s[i], h = s[i + 1];
            m === "style" ? ta(l, h) : m === "dangerouslySetInnerHTML" ? bs(l, h) : m === "children" ? bn(l, h) : Si(l, m, h, c);
          }
          switch (u) {
            case "input":
              _o(l, o);
              break;
            case "textarea":
              Js(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var v = o.value;
              v != null ? dn(l, !!o.multiple, v, !1) : p !== !!o.multiple && (o.defaultValue != null ? dn(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : dn(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[sr] = o;
        } catch (x) {
          J(e, e.return, x);
        }
      }
      break;
    case 6:
      if ($e(t, e), Xe(e), r & 4) {
        if (e.stateNode === null) throw Error(w(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (x) {
          J(e, e.return, x);
        }
      }
      break;
    case 3:
      if ($e(t, e), Xe(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        rr(t.containerInfo);
      } catch (x) {
        J(e, e.return, x);
      }
      break;
    case 4:
      $e(t, e), Xe(e);
      break;
    case 13:
      $e(t, e), Xe(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (bi = q())), r & 4 && ss(e);
      break;
    case 22:
      if (m = n !== null && n.memoizedState !== null, e.mode & 1 ? (de = (c = de) || m, $e(t, e), de = c) : $e(t, e), Xe(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !m && e.mode & 1) for (_ = e, m = e.child; m !== null; ) {
          for (h = _ = m; _ !== null; ) {
            switch (p = _, v = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Yn(4, p, p.return);
                break;
              case 1:
                an(p, p.return);
                var S = p.stateNode;
                if (typeof S.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, S.props = t.memoizedProps, S.state = t.memoizedState, S.componentWillUnmount();
                  } catch (x) {
                    J(r, n, x);
                  }
                }
                break;
              case 5:
                an(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  cs(h);
                  continue;
                }
            }
            v !== null ? (v.return = p, _ = v) : cs(h);
          }
          m = m.sibling;
        }
        e: for (m = null, h = e; ; ) {
          if (h.tag === 5) {
            if (m === null) {
              m = h;
              try {
                l = h.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = h.stateNode, s = h.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = ea("display", i));
              } catch (x) {
                J(e, e.return, x);
              }
            }
          } else if (h.tag === 6) {
            if (m === null) try {
              h.stateNode.nodeValue = c ? "" : h.memoizedProps;
            } catch (x) {
              J(e, e.return, x);
            }
          } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
            h.child.return = h, h = h.child;
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            m === h && (m = null), h = h.return;
          }
          m === h && (m = null), h.sibling.return = h.return, h = h.sibling;
        }
      }
      break;
    case 19:
      $e(t, e), Xe(e), r & 4 && ss(e);
      break;
    case 21:
      break;
    default:
      $e(
        t,
        e
      ), Xe(e);
  }
}
function Xe(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Nc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(w(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (bn(l, ""), r.flags &= -33);
          var o = us(e);
          si(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, u = us(e);
          ui(e, u, i);
          break;
        default:
          throw Error(w(161));
      }
    } catch (s) {
      J(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function gp(e, t, n) {
  _ = e, Tc(e);
}
function Tc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; _ !== null; ) {
    var l = _, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || Dr;
      if (!i) {
        var u = l.alternate, s = u !== null && u.memoizedState !== null || de;
        u = Dr;
        var c = de;
        if (Dr = i, (de = s) && !c) for (_ = l; _ !== null; ) i = _, s = i.child, i.tag === 22 && i.memoizedState !== null ? fs(l) : s !== null ? (s.return = i, _ = s) : fs(l);
        for (; o !== null; ) _ = o, Tc(o), o = o.sibling;
        _ = l, Dr = u, de = c;
      }
      as(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, _ = o) : as(e);
  }
}
function as(e) {
  for (; _ !== null; ) {
    var t = _;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            de || Dl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !de) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Ue(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Xu(t, o, r);
            break;
          case 3:
            var i = t.updateQueue;
            if (i !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              Xu(t, i, n);
            }
            break;
          case 5:
            var u = t.stateNode;
            if (n === null && t.flags & 4) {
              n = u;
              var s = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s.autoFocus && n.focus();
                  break;
                case "img":
                  s.src && (n.src = s.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var c = t.alternate;
              if (c !== null) {
                var m = c.memoizedState;
                if (m !== null) {
                  var h = m.dehydrated;
                  h !== null && rr(h);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(w(163));
        }
        de || t.flags & 512 && ii(t);
      } catch (p) {
        J(t, t.return, p);
      }
    }
    if (t === e) {
      _ = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, _ = n;
      break;
    }
    _ = t.return;
  }
}
function cs(e) {
  for (; _ !== null; ) {
    var t = _;
    if (t === e) {
      _ = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, _ = n;
      break;
    }
    _ = t.return;
  }
}
function fs(e) {
  for (; _ !== null; ) {
    var t = _;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Dl(4, t);
          } catch (s) {
            J(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              J(t, l, s);
            }
          }
          var o = t.return;
          try {
            ii(t);
          } catch (s) {
            J(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            ii(t);
          } catch (s) {
            J(t, i, s);
          }
      }
    } catch (s) {
      J(t, t.return, s);
    }
    if (t === e) {
      _ = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, _ = u;
      break;
    }
    _ = t.return;
  }
}
var yp = Math.ceil, Sl = st.ReactCurrentDispatcher, Ji = st.ReactCurrentOwner, Me = st.ReactCurrentBatchConfig, D = 0, oe = null, b = null, se = 0, Pe = 0, cn = Tt(0), ne = 0, mr = null, Wt = 0, Al = 0, qi = 0, Gn = null, we = null, bi = 0, Cn = 1 / 0, be = null, kl = !1, ai = null, xt = null, Ar = !1, ht = null, xl = 0, Zn = 0, ci = null, qr = -1, br = 0;
function he() {
  return D & 6 ? q() : qr !== -1 ? qr : qr = q();
}
function Et(e) {
  return e.mode & 1 ? D & 2 && se !== 0 ? se & -se : tp.transition !== null ? (br === 0 && (br = pa()), br) : (e = $, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Sa(e.type)), e) : 1;
}
function We(e, t, n, r) {
  if (50 < Zn) throw Zn = 0, ci = null, Error(w(185));
  gr(e, n, r), (!(D & 2) || e !== oe) && (e === oe && (!(D & 2) && (Al |= n), ne === 4 && pt(e, se)), Ee(e, r), n === 1 && D === 0 && !(t.mode & 1) && (Cn = q() + 500, Il && Ot()));
}
function Ee(e, t) {
  var n = e.callbackNode;
  td(e, t);
  var r = ol(e, e === oe ? se : 0);
  if (r === 0) n !== null && Su(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Su(n), t === 1) e.tag === 0 ? ep(ds.bind(null, e)) : $a(ds.bind(null, e)), Zd(function() {
      !(D & 6) && Ot();
    }), n = null;
    else {
      switch (ma(r)) {
        case 1:
          n = Pi;
          break;
        case 4:
          n = fa;
          break;
        case 16:
          n = ll;
          break;
        case 536870912:
          n = da;
          break;
        default:
          n = ll;
      }
      n = Dc(n, Oc.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Oc(e, t) {
  if (qr = -1, br = 0, D & 6) throw Error(w(327));
  var n = e.callbackNode;
  if (gn() && e.callbackNode !== n) return null;
  var r = ol(e, e === oe ? se : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = El(e, r);
  else {
    t = r;
    var l = D;
    D |= 2;
    var o = Lc();
    (oe !== e || se !== t) && (be = null, Cn = q() + 500, $t(e, t));
    do
      try {
        kp();
        break;
      } catch (u) {
        zc(e, u);
      }
    while (!0);
    Ai(), Sl.current = o, D = l, b !== null ? t = 0 : (oe = null, se = 0, t = ne);
  }
  if (t !== 0) {
    if (t === 2 && (l = Do(e), l !== 0 && (r = l, t = fi(e, l))), t === 1) throw n = mr, $t(e, 0), pt(e, r), Ee(e, q()), n;
    if (t === 6) pt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !wp(l) && (t = El(e, r), t === 2 && (o = Do(e), o !== 0 && (r = o, t = fi(e, o))), t === 1)) throw n = mr, $t(e, 0), pt(e, r), Ee(e, q()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(w(345));
        case 2:
          Ft(e, we, be);
          break;
        case 3:
          if (pt(e, r), (r & 130023424) === r && (t = bi + 500 - q(), 10 < t)) {
            if (ol(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              he(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Qo(Ft.bind(null, e, we, be), t);
            break;
          }
          Ft(e, we, be);
          break;
        case 4:
          if (pt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - He(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = q() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * yp(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Qo(Ft.bind(null, e, we, be), r);
            break;
          }
          Ft(e, we, be);
          break;
        case 5:
          Ft(e, we, be);
          break;
        default:
          throw Error(w(329));
      }
    }
  }
  return Ee(e, q()), e.callbackNode === n ? Oc.bind(null, e) : null;
}
function fi(e, t) {
  var n = Gn;
  return e.current.memoizedState.isDehydrated && ($t(e, t).flags |= 256), e = El(e, t), e !== 2 && (t = we, we = n, t !== null && di(t)), e;
}
function di(e) {
  we === null ? we = e : we.push.apply(we, e);
}
function wp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!Qe(o(), l)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function pt(e, t) {
  for (t &= ~qi, t &= ~Al, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - He(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function ds(e) {
  if (D & 6) throw Error(w(327));
  gn();
  var t = ol(e, 0);
  if (!(t & 1)) return Ee(e, q()), null;
  var n = El(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Do(e);
    r !== 0 && (t = r, n = fi(e, r));
  }
  if (n === 1) throw n = mr, $t(e, 0), pt(e, t), Ee(e, q()), n;
  if (n === 6) throw Error(w(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ft(e, we, be), Ee(e, q()), null;
}
function eu(e, t) {
  var n = D;
  D |= 1;
  try {
    return e(t);
  } finally {
    D = n, D === 0 && (Cn = q() + 500, Il && Ot());
  }
}
function Qt(e) {
  ht !== null && ht.tag === 0 && !(D & 6) && gn();
  var t = D;
  D |= 1;
  var n = Me.transition, r = $;
  try {
    if (Me.transition = null, $ = 1, e) return e();
  } finally {
    $ = r, Me.transition = n, D = t, !(D & 6) && Ot();
  }
}
function tu() {
  Pe = cn.current, W(cn);
}
function $t(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Gd(n)), b !== null) for (n = b.return; n !== null; ) {
    var r = n;
    switch (Fi(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && cl();
        break;
      case 3:
        xn(), W(ke), W(pe), Wi();
        break;
      case 5:
        Hi(r);
        break;
      case 4:
        xn();
        break;
      case 13:
        W(X);
        break;
      case 19:
        W(X);
        break;
      case 10:
        $i(r.type._context);
        break;
      case 22:
      case 23:
        tu();
    }
    n = n.return;
  }
  if (oe = e, b = e = Ct(e.current, null), se = Pe = t, ne = 0, mr = null, qi = Al = Wt = 0, we = Gn = null, Dt !== null) {
    for (t = 0; t < Dt.length; t++) if (n = Dt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Dt = null;
  }
  return e;
}
function zc(e, t) {
  do {
    var n = b;
    try {
      if (Ai(), Gr.current = wl, yl) {
        for (var r = Y.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        yl = !1;
      }
      if (Ht = 0, le = te = Y = null, Xn = !1, fr = 0, Ji.current = null, n === null || n.return === null) {
        ne = 1, mr = t, b = null;
        break;
      }
      e: {
        var o = e, i = n.return, u = n, s = t;
        if (t = se, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var c = s, m = u, h = m.tag;
          if (!(m.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var p = m.alternate;
            p ? (m.updateQueue = p.updateQueue, m.memoizedState = p.memoizedState, m.lanes = p.lanes) : (m.updateQueue = null, m.memoizedState = null);
          }
          var v = bu(i);
          if (v !== null) {
            v.flags &= -257, es(v, i, u, o, t), v.mode & 1 && qu(o, c, t), t = v, s = c;
            var S = t.updateQueue;
            if (S === null) {
              var x = /* @__PURE__ */ new Set();
              x.add(s), t.updateQueue = x;
            } else S.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              qu(o, c, t), nu();
              break e;
            }
            s = Error(w(426));
          }
        } else if (K && u.mode & 1) {
          var A = bu(i);
          if (A !== null) {
            !(A.flags & 65536) && (A.flags |= 256), es(A, i, u, o, t), Mi(En(s, u));
            break e;
          }
        }
        o = s = En(s, u), ne !== 4 && (ne = 2), Gn === null ? Gn = [o] : Gn.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = mc(o, s, t);
              Ku(o, d);
              break e;
            case 1:
              u = s;
              var a = o.type, f = o.stateNode;
              if (!(o.flags & 128) && (typeof a.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (xt === null || !xt.has(f)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var g = hc(o, u, t);
                Ku(o, g);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Ic(n);
    } catch (k) {
      t = k, b === n && n !== null && (b = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Lc() {
  var e = Sl.current;
  return Sl.current = wl, e === null ? wl : e;
}
function nu() {
  (ne === 0 || ne === 3 || ne === 2) && (ne = 4), oe === null || !(Wt & 268435455) && !(Al & 268435455) || pt(oe, se);
}
function El(e, t) {
  var n = D;
  D |= 2;
  var r = Lc();
  (oe !== e || se !== t) && (be = null, $t(e, t));
  do
    try {
      Sp();
      break;
    } catch (l) {
      zc(e, l);
    }
  while (!0);
  if (Ai(), D = n, Sl.current = r, b !== null) throw Error(w(261));
  return oe = null, se = 0, ne;
}
function Sp() {
  for (; b !== null; ) Rc(b);
}
function kp() {
  for (; b !== null && !Kf(); ) Rc(b);
}
function Rc(e) {
  var t = Mc(e.alternate, e, Pe);
  e.memoizedProps = e.pendingProps, t === null ? Ic(e) : b = t, Ji.current = null;
}
function Ic(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = mp(n, t), n !== null) {
        n.flags &= 32767, b = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ne = 6, b = null;
        return;
      }
    } else if (n = pp(n, t, Pe), n !== null) {
      b = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      b = t;
      return;
    }
    b = t = e;
  } while (t !== null);
  ne === 0 && (ne = 5);
}
function Ft(e, t, n) {
  var r = $, l = Me.transition;
  try {
    Me.transition = null, $ = 1, xp(e, t, n, r);
  } finally {
    Me.transition = l, $ = r;
  }
  return null;
}
function xp(e, t, n, r) {
  do
    gn();
  while (ht !== null);
  if (D & 6) throw Error(w(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(w(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (nd(e, o), e === oe && (b = oe = null, se = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ar || (Ar = !0, Dc(ll, function() {
    return gn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Me.transition, Me.transition = null;
    var i = $;
    $ = 1;
    var u = D;
    D |= 4, Ji.current = null, vp(e, n), jc(n, e), Bd(Ho), il = !!Bo, Ho = Bo = null, e.current = n, gp(n), Xf(), D = u, $ = i, Me.transition = o;
  } else e.current = n;
  if (Ar && (Ar = !1, ht = e, xl = l), o = e.pendingLanes, o === 0 && (xt = null), Zf(n.stateNode), Ee(e, q()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (kl) throw kl = !1, e = ai, ai = null, e;
  return xl & 1 && e.tag !== 0 && gn(), o = e.pendingLanes, o & 1 ? e === ci ? Zn++ : (Zn = 0, ci = e) : Zn = 0, Ot(), null;
}
function gn() {
  if (ht !== null) {
    var e = ma(xl), t = Me.transition, n = $;
    try {
      if (Me.transition = null, $ = 16 > e ? 16 : e, ht === null) var r = !1;
      else {
        if (e = ht, ht = null, xl = 0, D & 6) throw Error(w(331));
        var l = D;
        for (D |= 4, _ = e.current; _ !== null; ) {
          var o = _, i = o.child;
          if (_.flags & 16) {
            var u = o.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var c = u[s];
                for (_ = c; _ !== null; ) {
                  var m = _;
                  switch (m.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Yn(8, m, o);
                  }
                  var h = m.child;
                  if (h !== null) h.return = m, _ = h;
                  else for (; _ !== null; ) {
                    m = _;
                    var p = m.sibling, v = m.return;
                    if (Pc(m), m === c) {
                      _ = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = v, _ = p;
                      break;
                    }
                    _ = v;
                  }
                }
              }
              var S = o.alternate;
              if (S !== null) {
                var x = S.child;
                if (x !== null) {
                  S.child = null;
                  do {
                    var A = x.sibling;
                    x.sibling = null, x = A;
                  } while (x !== null);
                }
              }
              _ = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, _ = i;
          else e: for (; _ !== null; ) {
            if (o = _, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Yn(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, _ = d;
              break e;
            }
            _ = o.return;
          }
        }
        var a = e.current;
        for (_ = a; _ !== null; ) {
          i = _;
          var f = i.child;
          if (i.subtreeFlags & 2064 && f !== null) f.return = i, _ = f;
          else e: for (i = a; _ !== null; ) {
            if (u = _, u.flags & 2048) try {
              switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Dl(9, u);
              }
            } catch (k) {
              J(u, u.return, k);
            }
            if (u === i) {
              _ = null;
              break e;
            }
            var g = u.sibling;
            if (g !== null) {
              g.return = u.return, _ = g;
              break e;
            }
            _ = u.return;
          }
        }
        if (D = l, Ot(), Je && typeof Je.onPostCommitFiberRoot == "function") try {
          Je.onPostCommitFiberRoot(Tl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      $ = n, Me.transition = t;
    }
  }
  return !1;
}
function ps(e, t, n) {
  t = En(n, t), t = mc(e, t, 1), e = kt(e, t, 1), t = he(), e !== null && (gr(e, 1, t), Ee(e, t));
}
function J(e, t, n) {
  if (e.tag === 3) ps(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ps(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (xt === null || !xt.has(r))) {
        e = En(n, e), e = hc(t, e, 1), t = kt(t, e, 1), e = he(), t !== null && (gr(t, 1, e), Ee(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Ep(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = he(), e.pingedLanes |= e.suspendedLanes & n, oe === e && (se & n) === n && (ne === 4 || ne === 3 && (se & 130023424) === se && 500 > q() - bi ? $t(e, 0) : qi |= n), Ee(e, t);
}
function Fc(e, t) {
  t === 0 && (e.mode & 1 ? (t = jr, jr <<= 1, !(jr & 130023424) && (jr = 4194304)) : t = 1);
  var n = he();
  e = it(e, t), e !== null && (gr(e, t, n), Ee(e, n));
}
function Cp(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Fc(e, n);
}
function Pp(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(w(314));
  }
  r !== null && r.delete(t), Fc(e, n);
}
var Mc;
Mc = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || ke.current) Se = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Se = !1, dp(e, t, n);
    Se = !!(e.flags & 131072);
  }
  else Se = !1, K && t.flags & 1048576 && Ua(t, pl, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Jr(e, t), e = t.pendingProps;
      var l = wn(t, pe.current);
      vn(t, n), l = Ki(null, t, r, e, l, n);
      var o = Xi();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, xe(r) ? (o = !0, fl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Vi(t), l.updater = Ml, t.stateNode = l, l._reactInternals = t, qo(t, r, e, n), t = ti(null, t, r, !0, o, n)) : (t.tag = 0, K && o && Ii(t), me(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Jr(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = _p(r), e = Ue(r, e), l) {
          case 0:
            t = ei(null, t, r, e, n);
            break e;
          case 1:
            t = rs(null, t, r, e, n);
            break e;
          case 11:
            t = ts(null, t, r, e, n);
            break e;
          case 14:
            t = ns(null, t, r, Ue(r.type, e), n);
            break e;
        }
        throw Error(w(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), ei(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), rs(e, t, r, l, n);
    case 3:
      e: {
        if (wc(t), e === null) throw Error(w(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Ka(e, t), vl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = En(Error(w(423)), t), t = ls(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = En(Error(w(424)), t), t = ls(e, t, r, n, l);
          break e;
        } else for (_e = St(t.stateNode.containerInfo.firstChild), je = t, K = !0, Be = null, n = Wa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Sn(), r === l) {
            t = ut(e, t, n);
            break e;
          }
          me(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Xa(t), e === null && Go(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Wo(r, l) ? i = null : o !== null && Wo(r, o) && (t.flags |= 32), yc(e, t), me(e, t, i, n), t.child;
    case 6:
      return e === null && Go(t), null;
    case 13:
      return Sc(e, t, n);
    case 4:
      return Bi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = kn(t, null, r, n) : me(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), ts(e, t, r, l, n);
    case 7:
      return me(e, t, t.pendingProps, n), t.child;
    case 8:
      return me(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return me(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, V(ml, r._currentValue), r._currentValue = i, o !== null) if (Qe(o.value, i)) {
          if (o.children === l.children && !ke.current) {
            t = ut(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var u = o.dependencies;
          if (u !== null) {
            i = o.child;
            for (var s = u.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = rt(-1, n & -n), s.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var m = c.pending;
                    m === null ? s.next = s : (s.next = m.next, m.next = s), c.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Zo(
                  o.return,
                  n,
                  t
                ), u.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(w(341));
            i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), Zo(i, n, t), i = o.sibling;
          } else i = o.child;
          if (i !== null) i.return = o;
          else for (i = o; i !== null; ) {
            if (i === t) {
              i = null;
              break;
            }
            if (o = i.sibling, o !== null) {
              o.return = i.return, i = o;
              break;
            }
            i = i.return;
          }
          o = i;
        }
        me(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, vn(t, n), l = De(l), r = r(l), t.flags |= 1, me(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Ue(r, t.pendingProps), l = Ue(r.type, l), ns(e, t, r, l, n);
    case 15:
      return vc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), Jr(e, t), t.tag = 1, xe(r) ? (e = !0, fl(t)) : e = !1, vn(t, n), pc(t, r, l), qo(t, r, l, n), ti(null, t, r, !0, e, n);
    case 19:
      return kc(e, t, n);
    case 22:
      return gc(e, t, n);
  }
  throw Error(w(156, t.tag));
};
function Dc(e, t) {
  return ca(e, t);
}
function Np(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Fe(e, t, n, r) {
  return new Np(e, t, n, r);
}
function ru(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function _p(e) {
  if (typeof e == "function") return ru(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === xi) return 11;
    if (e === Ei) return 14;
  }
  return 2;
}
function Ct(e, t) {
  var n = e.alternate;
  return n === null ? (n = Fe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function el(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") ru(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case bt:
      return Ut(n.children, l, o, t);
    case ki:
      i = 8, l |= 8;
      break;
    case xo:
      return e = Fe(12, n, t, l | 2), e.elementType = xo, e.lanes = o, e;
    case Eo:
      return e = Fe(13, n, t, l), e.elementType = Eo, e.lanes = o, e;
    case Co:
      return e = Fe(19, n, t, l), e.elementType = Co, e.lanes = o, e;
    case Xs:
      return $l(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Qs:
          i = 10;
          break e;
        case Ks:
          i = 9;
          break e;
        case xi:
          i = 11;
          break e;
        case Ei:
          i = 14;
          break e;
        case ct:
          i = 16, r = null;
          break e;
      }
      throw Error(w(130, e == null ? e : typeof e, ""));
  }
  return t = Fe(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Ut(e, t, n, r) {
  return e = Fe(7, e, r, t), e.lanes = n, e;
}
function $l(e, t, n, r) {
  return e = Fe(22, e, r, t), e.elementType = Xs, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function vo(e, t, n) {
  return e = Fe(6, e, null, t), e.lanes = n, e;
}
function go(e, t, n) {
  return t = Fe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function jp(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Zl(0), this.expirationTimes = Zl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Zl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function lu(e, t, n, r, l, o, i, u, s) {
  return e = new jp(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Fe(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Vi(o), e;
}
function Tp(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: qt, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Ac(e) {
  if (!e) return _t;
  e = e._reactInternals;
  e: {
    if (Xt(e) !== e || e.tag !== 1) throw Error(w(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (xe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(w(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (xe(n)) return Aa(e, n, t);
  }
  return t;
}
function $c(e, t, n, r, l, o, i, u, s) {
  return e = lu(n, r, !0, e, l, o, i, u, s), e.context = Ac(null), n = e.current, r = he(), l = Et(n), o = rt(r, l), o.callback = t ?? null, kt(n, o, l), e.current.lanes = l, gr(e, l, r), Ee(e, r), e;
}
function Ul(e, t, n, r) {
  var l = t.current, o = he(), i = Et(l);
  return n = Ac(n), t.context === null ? t.context = n : t.pendingContext = n, t = rt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = kt(l, t, i), e !== null && (We(e, l, i, o), Yr(e, l, i)), i;
}
function Cl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function ms(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ou(e, t) {
  ms(e, t), (e = e.alternate) && ms(e, t);
}
function Op() {
  return null;
}
var Uc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function iu(e) {
  this._internalRoot = e;
}
Vl.prototype.render = iu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(w(409));
  Ul(e, t, null, null);
};
Vl.prototype.unmount = iu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Qt(function() {
      Ul(null, e, null, null);
    }), t[ot] = null;
  }
};
function Vl(e) {
  this._internalRoot = e;
}
Vl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = ga();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < dt.length && t !== 0 && t < dt[n].priority; n++) ;
    dt.splice(n, 0, e), n === 0 && wa(e);
  }
};
function uu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Bl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function hs() {
}
function zp(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Cl(i);
        o.call(c);
      };
    }
    var i = $c(t, r, e, 0, null, !1, !1, "", hs);
    return e._reactRootContainer = i, e[ot] = i.current, ir(e.nodeType === 8 ? e.parentNode : e), Qt(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var c = Cl(s);
      u.call(c);
    };
  }
  var s = lu(e, 0, !1, null, null, !1, !1, "", hs);
  return e._reactRootContainer = s, e[ot] = s.current, ir(e.nodeType === 8 ? e.parentNode : e), Qt(function() {
    Ul(t, s, n, r);
  }), s;
}
function Hl(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var u = l;
      l = function() {
        var s = Cl(i);
        u.call(s);
      };
    }
    Ul(t, i, e, l);
  } else i = zp(n, t, e, l, r);
  return Cl(i);
}
ha = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = $n(t.pendingLanes);
        n !== 0 && (Ni(t, n | 1), Ee(t, q()), !(D & 6) && (Cn = q() + 500, Ot()));
      }
      break;
    case 13:
      Qt(function() {
        var r = it(e, 1);
        if (r !== null) {
          var l = he();
          We(r, e, 1, l);
        }
      }), ou(e, 1);
  }
};
_i = function(e) {
  if (e.tag === 13) {
    var t = it(e, 134217728);
    if (t !== null) {
      var n = he();
      We(t, e, 134217728, n);
    }
    ou(e, 134217728);
  }
};
va = function(e) {
  if (e.tag === 13) {
    var t = Et(e), n = it(e, t);
    if (n !== null) {
      var r = he();
      We(n, e, t, r);
    }
    ou(e, t);
  }
};
ga = function() {
  return $;
};
ya = function(e, t) {
  var n = $;
  try {
    return $ = e, t();
  } finally {
    $ = n;
  }
};
Io = function(e, t, n) {
  switch (t) {
    case "input":
      if (_o(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Rl(r);
            if (!l) throw Error(w(90));
            Gs(r), _o(r, l);
          }
        }
      }
      break;
    case "textarea":
      Js(e, n);
      break;
    case "select":
      t = n.value, t != null && dn(e, !!n.multiple, t, !1);
  }
};
la = eu;
oa = Qt;
var Lp = { usingClientEntryPoint: !1, Events: [wr, rn, Rl, na, ra, eu] }, Fn = { findFiberByHostInstance: Mt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Rp = { bundleType: Fn.bundleType, version: Fn.version, rendererPackageName: Fn.rendererPackageName, rendererConfig: Fn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: st.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = sa(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Fn.findFiberByHostInstance || Op, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var $r = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!$r.isDisabled && $r.supportsFiber) try {
    Tl = $r.inject(Rp), Je = $r;
  } catch {
  }
}
Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lp;
Oe.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!uu(t)) throw Error(w(200));
  return Tp(e, t, null, n);
};
Oe.createRoot = function(e, t) {
  if (!uu(e)) throw Error(w(299));
  var n = !1, r = "", l = Uc;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = lu(e, 1, !1, null, null, n, !1, r, l), e[ot] = t.current, ir(e.nodeType === 8 ? e.parentNode : e), new iu(t);
};
Oe.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(w(188)) : (e = Object.keys(e).join(","), Error(w(268, e)));
  return e = sa(t), e = e === null ? null : e.stateNode, e;
};
Oe.flushSync = function(e) {
  return Qt(e);
};
Oe.hydrate = function(e, t, n) {
  if (!Bl(t)) throw Error(w(200));
  return Hl(null, e, t, !0, n);
};
Oe.hydrateRoot = function(e, t, n) {
  if (!uu(e)) throw Error(w(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = Uc;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = $c(t, null, e, 1, n ?? null, l, !1, o, i), e[ot] = t.current, ir(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new Vl(t);
};
Oe.render = function(e, t, n) {
  if (!Bl(t)) throw Error(w(200));
  return Hl(null, e, t, !1, n);
};
Oe.unmountComponentAtNode = function(e) {
  if (!Bl(e)) throw Error(w(40));
  return e._reactRootContainer ? (Qt(function() {
    Hl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[ot] = null;
    });
  }), !0) : !1;
};
Oe.unstable_batchedUpdates = eu;
Oe.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Bl(n)) throw Error(w(200));
  if (e == null || e._reactInternals === void 0) throw Error(w(38));
  return Hl(e, t, n, !1, r);
};
Oe.version = "18.3.1-next-f1338f8080-20240426";
function Vc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vc);
    } catch (e) {
      console.error(e);
    }
}
Vc(), Vs.exports = Oe;
var Ip = Vs.exports, Bc, vs = Ip;
Bc = vs.createRoot, vs.hydrateRoot;
const gs = (e) => {
  let t;
  const n = /* @__PURE__ */ new Set(), r = (c, m) => {
    const h = typeof c == "function" ? c(t) : c;
    if (!Object.is(h, t)) {
      const p = t;
      t = m ?? (typeof h != "object" || h === null) ? h : Object.assign({}, t, h), n.forEach((v) => v(t, p));
    }
  }, l = () => t, u = { setState: r, getState: l, getInitialState: () => s, subscribe: (c) => (n.add(c), () => n.delete(c)) }, s = t = e(r, l, u);
  return u;
}, Fp = (e) => e ? gs(e) : gs, Mp = (e) => e;
function Dp(e, t = Mp) {
  const n = ue.useSyncExternalStore(
    e.subscribe,
    ue.useCallback(() => t(e.getState()), [e, t]),
    ue.useCallback(() => t(e.getInitialState()), [e, t])
  );
  return ue.useDebugValue(n), n;
}
const ys = (e) => {
  const t = Fp(e), n = (r) => Dp(t, r);
  return Object.assign(n, t), n;
}, Ap = (e) => e ? ys(e) : ys;
var zt = class extends Error {
  constructor(t) {
    super(t.message);
    Yt(this, "status");
    Yt(this, "url");
    Yt(this, "requestId");
    Yt(this, "payload");
    Yt(this, "code");
    Object.setPrototypeOf(this, new.target.prototype), this.name = t.name ?? "PluginFetchError", this.url = t.url, this.requestId = t.requestId, this.status = t.status, this.payload = t.payload, this.code = t.code;
  }
}, $p = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginAuthError" });
  }
}, Up = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginForbiddenError" });
  }
}, Vp = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginNotFoundError" });
  }
}, Bp = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginValidationError" });
  }
}, Hp = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginRateLimitError" });
  }
}, Wp = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginServerError" });
  }
}, Ur = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginNetworkError" });
  }
}, Hc = class extends zt {
  constructor(e) {
    super({ ...e, name: "PluginResponseError" });
  }
}, Jt = class extends Error {
  constructor(e) {
    super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "PluginFetchInputError";
  }
}, Qp = "0.1.0";
function ws(e) {
  return new Promise((t) => setTimeout(t, e));
}
function Kp() {
  const e = globalThis.crypto;
  return e != null && e.randomUUID ? e.randomUUID() : `req_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
function Xp(e) {
  if (!e || typeof e != "string")
    throw new Jt(
      "plugin.fetch: path must be a non-empty string"
    );
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e) || e.startsWith("//"))
    throw new Jt(
      "plugin.fetch: absolute URLs are not allowed; use a relative path like '/tasks'"
    );
  if (!e.startsWith("/"))
    throw new Jt("plugin.fetch: path must start with '/'");
  if (e.includes("\\"))
    throw new Jt(
      "plugin.fetch: backslashes are not allowed in paths"
    );
  if (e.includes("/../") || e.endsWith("/..") || e.startsWith("/.."))
    throw new Jt(
      "plugin.fetch: path traversal ('..') is not allowed"
    );
}
function Yp(e, t) {
  return `${e.replace(/\/+$/, "")}${t}`;
}
function Wc(e) {
  return e ? e.toLowerCase().includes("application/json") : !1;
}
async function Gp(e) {
  try {
    return await e.json();
  } catch {
    return;
  }
}
function Zp(e) {
  if (!e || typeof e != "object") return {};
  const t = e, n = typeof t.message == "string" ? t.message : void 0, r = typeof t.code == "string" ? t.code : void 0;
  return { message: n, code: r };
}
function Jp(e) {
  const { status: t, url: n, requestId: r, payload: l } = e, { message: o, code: i } = Zp(l), u = o ?? `Request failed with status ${t}`;
  return t === 401 ? new $p({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 403 ? new Up({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 404 ? new Vp({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 429 ? new Hp({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 400 || t === 422 ? new Bp({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t >= 500 ? new Wp({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : new Hc({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  });
}
function Ss(e) {
  const { attempt: t, max: n, method: r, status: l, networkError: o, allowNonIdempotent: i } = e;
  if (t >= n) return !1;
  const u = r.toUpperCase();
  return !(u === "GET" || u === "HEAD" || u === "PUT" || u === "DELETE" || u === "OPTIONS") && !i ? !1 : !!(o || l === 502 || l === 503 || l === 504);
}
async function qp(e, t) {
  if (t === "none") return;
  if (e.status === 204) return null;
  if (t === "blob") return await e.blob();
  if (t === "text") return await e.text();
  const n = e.headers.get("content-type");
  if (Wc(n))
    return await e.json();
  throw new Error("NON_JSON");
}
function bp(e) {
  const t = e, n = t == null ? void 0 : t.logger, r = typeof (n == null ? void 0 : n.error) == "function" ? n.error.bind(n) : console.error.bind(console), l = typeof (n == null ? void 0 : n.warn) == "function" ? n.warn.bind(n) : console.warn.bind(console), o = typeof (n == null ? void 0 : n.info) == "function" ? n.info.bind(n) : console.info.bind(console), i = typeof (n == null ? void 0 : n.debug) == "function" ? n.debug.bind(n) : console.debug.bind(console);
  return { error: r, warn: l, info: o, debug: i };
}
function em(e) {
  const t = String((e == null ? void 0 : e.message) ?? e ?? "").toLowerCase();
  return t.includes("cors") ? {
    code: "CORS",
    hint: "Browser blocked the response due to CORS policy/preflight."
  } : t.includes("mixed content") ? {
    code: "DNS_OR_TLS",
    hint: "Mixed content (HTTPS page calling HTTP API) or blocked by browser."
  } : t.includes("ssl") || t.includes("tls") || t.includes("certificate") ? {
    code: "DNS_OR_TLS",
    hint: "TLS/SSL handshake or certificate issue."
  } : t.includes("dns") || t.includes("name not resolved") || t.includes("not known") ? {
    code: "DNS_OR_TLS",
    hint: "DNS resolution failure or invalid hostname."
  } : {
    code: "UNREACHABLE",
    hint: "Server unreachable (network down, CORS, DNS, firewall, or connection issue)."
  };
}
function tm(e) {
  const t = bp(e);
  return async function(r, l = {}) {
    var f, g, k;
    Xp(r);
    const o = Yp(e.apiBase, r), i = l.requestId ?? Kp();
    if (l.json !== void 0 && l.body !== void 0)
      throw new Jt(
        "plugin.fetch: provide either 'json' or 'body', not both"
      );
    const u = (l.method ?? "GET").toUpperCase(), s = l.expect ?? "json", c = l.timeoutMs ?? 3e4, m = ((f = l.retry) == null ? void 0 : f.count) ?? 0, h = ((g = l.retry) == null ? void 0 : g.backoffMs) ?? 250;
    if (typeof navigator < "u" && navigator && navigator.onLine === !1) {
      const E = { navigatorOnLine: !1 };
      throw t.error("[plugin.fetch] OFFLINE", { url: o, requestId: i, method: u, payload: E }), new Ur({
        message: "Client appears to be offline (navigator.onLine=false)",
        url: o,
        requestId: i,
        payload: E,
        code: "OFFLINE"
      });
    }
    const p = new Headers(l.headers ?? {});
    !p.has("Authorization") && e.token && p.set("Authorization", `Bearer ${e.token}`), p.set("X-Ensera-Plugin", e.featureSlug), p.set("X-Ensera-Instance", e.instanceId), p.set("X-Ensera-SDK", Qp), p.set("X-Request-Id", i);
    let v = l.body;
    l.json !== void 0 && (v = JSON.stringify(l.json), p.has("Content-Type") || p.set("Content-Type", "application/json")), p.has("Accept") || p.set("Accept", "application/json");
    const S = new AbortController();
    let x = !1;
    const A = setTimeout(() => {
      x = !0, S.abort();
    }, c), d = l.signal, a = () => S.abort();
    d && (d.aborted ? S.abort() : d.addEventListener("abort", a, { once: !0 }));
    try {
      let E, C = !1;
      for (let z = 0; z <= m; z++) {
        C = !1;
        try {
          const y = await fetch(o, {
            ...l,
            method: u,
            headers: p,
            body: v,
            signal: S.signal
          });
          if (E = y.status, !y.ok) {
            const Q = y.headers.get("content-type"), ee = Wc(Q) ? await Gp(y) : await y.text().catch(() => {
            });
            if (Ss({
              attempt: z,
              max: m,
              method: u,
              status: y.status,
              networkError: !1,
              allowNonIdempotent: !1
              // keep conservative; caller can override by using retry only on GET
            })) {
              t.warn("[plugin.fetch] retrying http error", {
                url: o,
                requestId: i,
                method: u,
                attempt: z,
                status: y.status
              }), await ws(h * (z + 1));
              continue;
            }
            const O = Jp({
              status: y.status,
              url: o,
              requestId: i,
              payload: ee
            });
            throw t.error("[plugin.fetch] http error", {
              url: o,
              requestId: i,
              method: u,
              status: y.status,
              payload: ee,
              errorName: O == null ? void 0 : O.name
            }), O;
          }
          let Z;
          try {
            Z = await qp(y, s);
          } catch (Q) {
            if ((Q == null ? void 0 : Q.message) === "NON_JSON") {
              const ee = await y.text().catch(() => {
              }), ye = new Hc({
                message: "Expected JSON response but received non-JSON content",
                url: o,
                requestId: i,
                status: y.status,
                payload: ee,
                code: "NON_JSON_RESPONSE"
              });
              throw t.error("[plugin.fetch] non-json response", {
                url: o,
                requestId: i,
                method: u,
                status: y.status,
                payload: ee
              }), ye;
            }
            throw Q;
          }
          return (k = t.debug) == null || k.call(t, "[plugin.fetch] success", {
            url: o,
            requestId: i,
            method: u,
            status: y.status
          }), {
            data: Z,
            status: y.status,
            headers: y.headers,
            url: o,
            requestId: i
          };
        } catch (y) {
          if (S.signal.aborted) {
            const ye = x ? "TIMEOUT" : "ABORTED", O = x ? "Request timed out" : "Request aborted";
            throw t.error("[plugin.fetch] aborted", {
              url: o,
              requestId: i,
              method: u,
              attempt: z,
              code: ye,
              timeoutMs: c,
              originalError: String((y == null ? void 0 : y.message) ?? y)
            }), new Ur({
              message: O,
              url: o,
              requestId: i,
              code: ye,
              payload: {
                timeoutMs: c,
                timedOut: x,
                originalError: String((y == null ? void 0 : y.message) ?? y)
              }
            });
          }
          if (C = !0, Ss({
            attempt: z,
            max: m,
            method: u,
            status: E,
            networkError: !0,
            allowNonIdempotent: !1
          })) {
            t.warn("[plugin.fetch] retrying network error", {
              url: o,
              requestId: i,
              method: u,
              attempt: z,
              lastStatus: E,
              originalError: String((y == null ? void 0 : y.message) ?? y)
            }), await ws(h * (z + 1));
            continue;
          }
          let Q = {
            code: "NETWORK_ERROR",
            hint: "Network error."
          };
          typeof navigator < "u" && navigator && navigator.onLine === !1 ? Q = {
            code: "OFFLINE",
            hint: "Client appears offline (navigator.onLine=false)."
          } : Q = em(y);
          const ee = {
            originalError: String((y == null ? void 0 : y.message) ?? y),
            detectedCode: Q.code,
            hint: Q.hint,
            lastStatus: E
          };
          throw t.error("[plugin.fetch] network error", {
            url: o,
            requestId: i,
            method: u,
            payload: ee
          }), new Ur({
            message: Q.hint,
            url: o,
            requestId: i,
            payload: ee,
            code: Q.code
          });
        }
      }
      const j = { status: E, networkError: C };
      throw t.error("[plugin.fetch] retry exhausted", {
        url: o,
        requestId: i,
        method: u,
        payload: j
      }), new Ur({
        message: "Request failed after retries",
        url: o,
        requestId: i,
        payload: j,
        code: "NETWORK_ERROR"
      });
    } finally {
      clearTimeout(A), d && d.removeEventListener("abort", a);
    }
  };
}
function Mn(e) {
  return e && typeof e == "object" && "data" in e ? e.data : e;
}
function nm(e) {
  const t = tm(e);
  return {
    async getTree() {
      const n = await t("/tree"), r = Mn(n);
      if (Array.isArray(r))
        return { tree: r };
      if (r && Array.isArray(r.tree))
        return r;
      throw new Error("Invalid tree response from backend");
    },
    async createNode(n, r, l) {
      const o = await t("/nodes", {
        method: "POST",
        json: { parentId: n, name: r, type: l }
      });
      return Mn(o);
    },
    async renameNode(n, r) {
      const l = await t(`/nodes/${n}`, {
        method: "PUT",
        json: { name: r }
      });
      return Mn(l);
    },
    async updateFileContent(n, r) {
      const l = await t(`/files/${n}/content`, {
        method: "PUT",
        json: { content: r }
      });
      return Mn(l);
    },
    async deleteNode(n) {
      const r = await t(`/nodes/${n}`, {
        method: "DELETE"
      });
      return Mn(r);
    }
  };
}
function vt(e, t) {
  for (const n of e) {
    if (n.id === t) return n;
    if (n.children) {
      const r = vt(n.children, t);
      if (r) return r;
    }
  }
  return null;
}
function Qc(e, t, n = "") {
  for (const r of e) {
    if (r.id === t) return n;
    if (r.children) {
      const l = Qc(r.children, t, r.id);
      if (l) return l;
    }
  }
  return "";
}
function pi(e, t, n) {
  return e.map((r) => r.id === t ? { ...r, ...n } : r.children ? { ...r, children: pi(r.children, t, n) } : r);
}
function Kc(e, t) {
  return e.filter((n) => n.id !== t).map(
    (n) => n.children ? { ...n, children: Kc(n.children, t) } : n
  );
}
function rm(e, t) {
  const n = t()._savedBadgeTimer;
  n && clearTimeout(n);
  const r = setTimeout(() => {
    e({ saveState: "idle", _savedBadgeTimer: null });
  }, 900);
  e({ saveState: "saved", _savedBadgeTimer: r });
}
const B = Ap((e, t) => ({
  api: null,
  tree: [],
  selectedFolderId: null,
  openTabs: [],
  activeFileId: null,
  theme: "vs-dark",
  fontSize: 14,
  saveState: "idle",
  _saveTimers: {},
  _savedBadgeTimer: null,
  initApi: (n) => {
    e({ api: nm(n) });
  },
  setSelectedFolder: (n) => {
    t().selectedFolderId !== n && e({ selectedFolderId: n });
  },
  handleFileClick: (n, r = !1) => {
    const l = vt(t().tree, n);
    if (!l || l.type !== "file") {
      e({ selectedFolderId: n });
      return;
    }
    e((o) => ({
      selectedFolderId: n,
      activeFileId: n,
      openTabs: o.openTabs.includes(n) ? o.openTabs : [...o.openTabs, n]
    }));
  },
  closeTab: (n) => {
    e((r) => {
      const l = r.openTabs.filter((u) => u !== n);
      if (r.activeFileId !== n) return { openTabs: l };
      const o = r.openTabs.indexOf(n), i = r.openTabs[o + 1] ?? r.openTabs[o - 1] ?? null;
      return {
        openTabs: l,
        activeFileId: i
      };
    });
  },
  setTheme: (n) => e({ theme: n }),
  setFontSize: (n) => e({ fontSize: Math.min(28, Math.max(10, n)) }),
  loadTree: async () => {
    const n = t().api;
    if (!n) throw new Error("API not initialized");
    const l = (await n.getTree()).tree;
    e((o) => {
      var c;
      const i = o.openTabs.filter((m) => {
        const h = vt(l, m);
        return !!(h && h.type === "file");
      });
      let u = o.activeFileId;
      (!u || !i.includes(u)) && (u = i[0] ?? null);
      let s = o.selectedFolderId;
      return (!s || !vt(l, s)) && (s = ((c = l[0]) == null ? void 0 : c.id) ?? null), {
        tree: l,
        openTabs: i,
        activeFileId: u,
        selectedFolderId: s
      };
    });
  },
  createFile: async (n, r, l) => {
    const o = t().api;
    if (!o) throw new Error("API not initialized");
    const i = r.trim();
    if (!i) throw new Error("Name is required");
    await o.createNode(n, i, l), await t().loadTree();
  },
  renameFile: async (n, r) => {
    const l = t().api;
    if (!l) throw new Error("API not initialized");
    const o = r.trim();
    if (!o) throw new Error("Name is required");
    await l.renameNode(n, o), e((i) => ({ tree: pi(i.tree, n, { name: o }) }));
  },
  // Autosave example: debounce 700ms per file id
  saveContent: (n, r) => {
    const l = t().api;
    if (!l) throw new Error("API not initialized");
    e((u) => ({
      tree: pi(u.tree, n, { content: r }),
      saveState: "saving"
    }));
    const o = t()._saveTimers;
    o[n] && clearTimeout(o[n]);
    const i = setTimeout(async () => {
      const u = vt(t().tree, n);
      if (!(!u || u.type !== "file"))
        try {
          await l.updateFileContent(n, u.content ?? ""), rm(e, t);
        } catch {
          e({ saveState: "error" });
        }
    }, 700);
    e((u) => ({ _saveTimers: { ...u._saveTimers, [n]: i } }));
  },
  deleteFile: async (n) => {
    const r = t().api;
    if (!r) throw new Error("API not initialized");
    await r.deleteNode(n), e((l) => ({ tree: Kc(l.tree, n) })), await t().loadTree();
  }
}));
function lm() {
  const e = B((o) => o.theme), t = B((o) => o.setTheme), n = B((o) => o.fontSize), r = B((o) => o.setFontSize), l = B((o) => o.saveState);
  return /* @__PURE__ */ N.jsxs("div", { className: "flex justify-between items-center px-3 py-2 border-b border-slate-800 bg-slate-950", children: [
    /* @__PURE__ */ N.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ N.jsxs(
        "button",
        {
          className: "bg-slate-800 px-3 py-1 rounded text-sm hover:bg-slate-700",
          onClick: () => t(e === "vs-dark" ? "vs-light" : "vs-dark"),
          children: [
            "Theme: ",
            e === "vs-dark" ? "Dark" : "Light"
          ]
        }
      ),
      /* @__PURE__ */ N.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        "Font",
        /* @__PURE__ */ N.jsx(
          "input",
          {
            type: "range",
            min: 12,
            max: 20,
            value: n,
            onChange: (o) => r(Number(o.target.value))
          }
        ),
        n
      ] })
    ] }),
    /* @__PURE__ */ N.jsx("div", { className: "text-sm text-slate-400", children: l === "saved" && "Saved" })
  ] });
}
function ks(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function om(e) {
  if (Array.isArray(e)) return e;
}
function im(e, t, n) {
  return (t = pm(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function um(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, l, o, i, u = [], s = !0, c = !1;
    try {
      if (o = (n = n.call(e)).next, t !== 0) for (; !(s = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); s = !0) ;
    } catch (m) {
      c = !0, l = m;
    } finally {
      try {
        if (!s && n.return != null && (i = n.return(), Object(i) !== i)) return;
      } finally {
        if (c) throw l;
      }
    }
    return u;
  }
}
function sm() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Es(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xs(Object(n), !0).forEach(function(r) {
      im(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xs(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function am(e, t) {
  if (e == null) return {};
  var n, r, l = cm(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (l[n] = e[n]);
  }
  return l;
}
function cm(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function fm(e, t) {
  return om(e) || um(e, t) || mm(e, t) || sm();
}
function dm(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function pm(e) {
  var t = dm(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function mm(e, t) {
  if (e) {
    if (typeof e == "string") return ks(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ks(e, t) : void 0;
  }
}
function hm(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function Cs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Ps(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Cs(Object(n), !0).forEach(function(r) {
      hm(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Cs(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function vm() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    return t.reduceRight(function(l, o) {
      return o(l);
    }, r);
  };
}
function Vn(e) {
  return function t() {
    for (var n = this, r = arguments.length, l = new Array(r), o = 0; o < r; o++)
      l[o] = arguments[o];
    return l.length >= e.length ? e.apply(this, l) : function() {
      for (var i = arguments.length, u = new Array(i), s = 0; s < i; s++)
        u[s] = arguments[s];
      return t.apply(n, [].concat(l, u));
    };
  };
}
function Pl(e) {
  return {}.toString.call(e).includes("Object");
}
function gm(e) {
  return !Object.keys(e).length;
}
function hr(e) {
  return typeof e == "function";
}
function ym(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function wm(e, t) {
  return Pl(t) || Pt("changeType"), Object.keys(t).some(function(n) {
    return !ym(e, n);
  }) && Pt("changeField"), t;
}
function Sm(e) {
  hr(e) || Pt("selectorType");
}
function km(e) {
  hr(e) || Pl(e) || Pt("handlerType"), Pl(e) && Object.values(e).some(function(t) {
    return !hr(t);
  }) && Pt("handlersType");
}
function xm(e) {
  e || Pt("initialIsRequired"), Pl(e) || Pt("initialType"), gm(e) && Pt("initialContent");
}
function Em(e, t) {
  throw new Error(e[t] || e.default);
}
var Cm = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Pt = Vn(Em)(Cm), Vr = {
  changes: wm,
  selector: Sm,
  handler: km,
  initial: xm
};
function Pm(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  Vr.initial(e), Vr.handler(t);
  var n = {
    current: e
  }, r = Vn(jm)(n, t), l = Vn(_m)(n), o = Vn(Vr.changes)(e), i = Vn(Nm)(n);
  function u() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(m) {
      return m;
    };
    return Vr.selector(c), c(n.current);
  }
  function s(c) {
    vm(r, l, o, i)(c);
  }
  return [u, s];
}
function Nm(e, t) {
  return hr(t) ? t(e.current) : t;
}
function _m(e, t) {
  return e.current = Ps(Ps({}, e.current), t), t;
}
function jm(e, t, n) {
  return hr(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var l;
    return (l = t[r]) === null || l === void 0 ? void 0 : l.call(t, e.current[r]);
  }), n;
}
var Tm = {
  create: Pm
}, Om = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function zm(e) {
  return function t() {
    for (var n = this, r = arguments.length, l = new Array(r), o = 0; o < r; o++)
      l[o] = arguments[o];
    return l.length >= e.length ? e.apply(this, l) : function() {
      for (var i = arguments.length, u = new Array(i), s = 0; s < i; s++)
        u[s] = arguments[s];
      return t.apply(n, [].concat(l, u));
    };
  };
}
function Lm(e) {
  return {}.toString.call(e).includes("Object");
}
function Rm(e) {
  return e || Ns("configIsRequired"), Lm(e) || Ns("configType"), e.urls ? (Im(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function Im() {
  console.warn(Xc.deprecation);
}
function Fm(e, t) {
  throw new Error(e[t] || e.default);
}
var Xc = {
  configIsRequired: "the configuration object is required",
  configType: "the configuration object should be an object",
  default: "an unknown error accured in `@monaco-editor/loader` package",
  deprecation: `Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `
}, Ns = zm(Fm)(Xc), Mm = {
  config: Rm
}, Dm = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(l) {
    return n.reduceRight(function(o, i) {
      return i(o);
    }, l);
  };
};
function Yc(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], Yc(e[n], t[n]));
  }), Es(Es({}, e), t);
}
var Am = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function yo(e) {
  var t = !1, n = new Promise(function(r, l) {
    e.then(function(o) {
      return t ? l(Am) : r(o);
    }), e.catch(l);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var $m = ["monaco"], Um = Tm.create({
  config: Om,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), Gc = fm(Um, 2), kr = Gc[0], Wl = Gc[1];
function Vm(e) {
  var t = Mm.config(e), n = t.monaco, r = am(t, $m);
  Wl(function(l) {
    return {
      config: Yc(l.config, r),
      monaco: n
    };
  });
}
function Bm() {
  var e = kr(function(t) {
    var n = t.monaco, r = t.isInitialized, l = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: l
    };
  });
  if (!e.isInitialized) {
    if (Wl({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), yo(wo);
    if (window.monaco && window.monaco.editor)
      return Zc(window.monaco), e.resolve(window.monaco), yo(wo);
    Dm(Hm, Qm)(Km);
  }
  return yo(wo);
}
function Hm(e) {
  return document.body.appendChild(e);
}
function Wm(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function Qm(e) {
  var t = kr(function(r) {
    var l = r.config, o = r.reject;
    return {
      config: l,
      reject: o
    };
  }), n = Wm("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Km() {
  var e = kr(function(n) {
    var r = n.config, l = n.resolve, o = n.reject;
    return {
      config: r,
      resolve: l,
      reject: o
    };
  }), t = window.require;
  t.config(e.config), t(["vs/editor/editor.main"], function(n) {
    var r = n.m || n;
    Zc(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function Zc(e) {
  kr().monaco || Wl({
    monaco: e
  });
}
function Xm() {
  return kr(function(e) {
    var t = e.monaco;
    return t;
  });
}
var wo = new Promise(function(e, t) {
  return Wl({
    resolve: e,
    reject: t
  });
}), Jc = {
  config: Vm,
  init: Bm,
  __getMonacoInstance: Xm
}, Ym = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, So = Ym, Gm = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, Zm = Gm;
function Jm({ children: e }) {
  return ue.createElement("div", { style: Zm.container }, e);
}
var qm = Jm, bm = qm;
function eh({ width: e, height: t, isEditorReady: n, loading: r, _ref: l, className: o, wrapperProps: i }) {
  return ue.createElement("section", { style: { ...So.wrapper, width: e, height: t }, ...i }, !n && ue.createElement(bm, null, r), ue.createElement("div", { ref: l, style: { ...So.fullWidth, ...!n && So.hide }, className: o }));
}
var th = eh, qc = R.memo(th);
function nh(e) {
  R.useEffect(e, []);
}
var bc = nh;
function rh(e, t, n = !0) {
  let r = R.useRef(!0);
  R.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Ne = rh;
function Jn() {
}
function fn(e, t, n, r) {
  return lh(e, r) || oh(e, t, n, r);
}
function lh(e, t) {
  return e.editor.getModel(ef(e, t));
}
function oh(e, t, n, r) {
  return e.editor.createModel(t, n, r ? ef(e, r) : void 0);
}
function ef(e, t) {
  return e.Uri.parse(t);
}
function ih({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: l, originalModelPath: o, modifiedModelPath: i, keepCurrentOriginalModel: u = !1, keepCurrentModifiedModel: s = !1, theme: c = "light", loading: m = "Loading...", options: h = {}, height: p = "100%", width: v = "100%", className: S, wrapperProps: x = {}, beforeMount: A = Jn, onMount: d = Jn }) {
  let [a, f] = R.useState(!1), [g, k] = R.useState(!0), E = R.useRef(null), C = R.useRef(null), j = R.useRef(null), z = R.useRef(d), y = R.useRef(A), Z = R.useRef(!1);
  bc(() => {
    let O = Jc.init();
    return O.then((U) => (C.current = U) && k(!1)).catch((U) => (U == null ? void 0 : U.type) !== "cancelation" && console.error("Monaco initialization: error:", U)), () => E.current ? ye() : O.cancel();
  }), Ne(() => {
    if (E.current && C.current) {
      let O = E.current.getOriginalEditor(), U = fn(C.current, e || "", r || n || "text", o || "");
      U !== O.getModel() && O.setModel(U);
    }
  }, [o], a), Ne(() => {
    if (E.current && C.current) {
      let O = E.current.getModifiedEditor(), U = fn(C.current, t || "", l || n || "text", i || "");
      U !== O.getModel() && O.setModel(U);
    }
  }, [i], a), Ne(() => {
    let O = E.current.getModifiedEditor();
    O.getOption(C.current.editor.EditorOption.readOnly) ? O.setValue(t || "") : t !== O.getValue() && (O.executeEdits("", [{ range: O.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), O.pushUndoStop());
  }, [t], a), Ne(() => {
    var O, U;
    (U = (O = E.current) == null ? void 0 : O.getModel()) == null || U.original.setValue(e || "");
  }, [e], a), Ne(() => {
    let { original: O, modified: U } = E.current.getModel();
    C.current.editor.setModelLanguage(O, r || n || "text"), C.current.editor.setModelLanguage(U, l || n || "text");
  }, [n, r, l], a), Ne(() => {
    var O;
    (O = C.current) == null || O.editor.setTheme(c);
  }, [c], a), Ne(() => {
    var O;
    (O = E.current) == null || O.updateOptions(h);
  }, [h], a);
  let Q = R.useCallback(() => {
    var Le;
    if (!C.current) return;
    y.current(C.current);
    let O = fn(C.current, e || "", r || n || "text", o || ""), U = fn(C.current, t || "", l || n || "text", i || "");
    (Le = E.current) == null || Le.setModel({ original: O, modified: U });
  }, [n, t, l, e, r, o, i]), ee = R.useCallback(() => {
    var O;
    !Z.current && j.current && (E.current = C.current.editor.createDiffEditor(j.current, { automaticLayout: !0, ...h }), Q(), (O = C.current) == null || O.editor.setTheme(c), f(!0), Z.current = !0);
  }, [h, c, Q]);
  R.useEffect(() => {
    a && z.current(E.current, C.current);
  }, [a]), R.useEffect(() => {
    !g && !a && ee();
  }, [g, a, ee]);
  function ye() {
    var U, Le, P, L;
    let O = (U = E.current) == null ? void 0 : U.getModel();
    u || ((Le = O == null ? void 0 : O.original) == null || Le.dispose()), s || ((P = O == null ? void 0 : O.modified) == null || P.dispose()), (L = E.current) == null || L.dispose();
  }
  return ue.createElement(qc, { width: v, height: p, isEditorReady: a, loading: m, _ref: j, className: S, wrapperProps: x });
}
var uh = ih;
R.memo(uh);
function sh(e) {
  let t = R.useRef();
  return R.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var ah = sh, Br = /* @__PURE__ */ new Map();
function ch({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: l, path: o, theme: i = "light", line: u, loading: s = "Loading...", options: c = {}, overrideServices: m = {}, saveViewState: h = !0, keepCurrentModel: p = !1, width: v = "100%", height: S = "100%", className: x, wrapperProps: A = {}, beforeMount: d = Jn, onMount: a = Jn, onChange: f, onValidate: g = Jn }) {
  let [k, E] = R.useState(!1), [C, j] = R.useState(!0), z = R.useRef(null), y = R.useRef(null), Z = R.useRef(null), Q = R.useRef(a), ee = R.useRef(d), ye = R.useRef(), O = R.useRef(r), U = ah(o), Le = R.useRef(!1), P = R.useRef(!1);
  bc(() => {
    let T = Jc.init();
    return T.then((I) => (z.current = I) && j(!1)).catch((I) => (I == null ? void 0 : I.type) !== "cancelation" && console.error("Monaco initialization: error:", I)), () => y.current ? F() : T.cancel();
  }), Ne(() => {
    var I, re, Ce, Ke;
    let T = fn(z.current, e || r || "", t || l || "", o || n || "");
    T !== ((I = y.current) == null ? void 0 : I.getModel()) && (h && Br.set(U, (re = y.current) == null ? void 0 : re.saveViewState()), (Ce = y.current) == null || Ce.setModel(T), h && ((Ke = y.current) == null || Ke.restoreViewState(Br.get(o))));
  }, [o], k), Ne(() => {
    var T;
    (T = y.current) == null || T.updateOptions(c);
  }, [c], k), Ne(() => {
    !y.current || r === void 0 || (y.current.getOption(z.current.editor.EditorOption.readOnly) ? y.current.setValue(r) : r !== y.current.getValue() && (P.current = !0, y.current.executeEdits("", [{ range: y.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), y.current.pushUndoStop(), P.current = !1));
  }, [r], k), Ne(() => {
    var I, re;
    let T = (I = y.current) == null ? void 0 : I.getModel();
    T && l && ((re = z.current) == null || re.editor.setModelLanguage(T, l));
  }, [l], k), Ne(() => {
    var T;
    u !== void 0 && ((T = y.current) == null || T.revealLine(u));
  }, [u], k), Ne(() => {
    var T;
    (T = z.current) == null || T.editor.setTheme(i);
  }, [i], k);
  let L = R.useCallback(() => {
    var T;
    if (!(!Z.current || !z.current) && !Le.current) {
      ee.current(z.current);
      let I = o || n, re = fn(z.current, r || e || "", t || l || "", I || "");
      y.current = (T = z.current) == null ? void 0 : T.editor.create(Z.current, { model: re, automaticLayout: !0, ...c }, m), h && y.current.restoreViewState(Br.get(I)), z.current.editor.setTheme(i), u !== void 0 && y.current.revealLine(u), E(!0), Le.current = !0;
    }
  }, [e, t, n, r, l, o, c, m, h, i, u]);
  R.useEffect(() => {
    k && Q.current(y.current, z.current);
  }, [k]), R.useEffect(() => {
    !C && !k && L();
  }, [C, k, L]), O.current = r, R.useEffect(() => {
    var T, I;
    k && f && ((T = ye.current) == null || T.dispose(), ye.current = (I = y.current) == null ? void 0 : I.onDidChangeModelContent((re) => {
      P.current || f(y.current.getValue(), re);
    }));
  }, [k, f]), R.useEffect(() => {
    if (k) {
      let T = z.current.editor.onDidChangeMarkers((I) => {
        var Ce;
        let re = (Ce = y.current.getModel()) == null ? void 0 : Ce.uri;
        if (re && I.find((Ke) => Ke.path === re.path)) {
          let Ke = z.current.editor.getModelMarkers({ resource: re });
          g == null || g(Ke);
        }
      });
      return () => {
        T == null || T.dispose();
      };
    }
    return () => {
    };
  }, [k, g]);
  function F() {
    var T, I;
    (T = ye.current) == null || T.dispose(), p ? h && Br.set(o, y.current.saveViewState()) : (I = y.current.getModel()) == null || I.dispose(), y.current.dispose();
  }
  return ue.createElement(qc, { width: v, height: S, isEditorReady: k, loading: s, _ref: Z, className: x, wrapperProps: A });
}
var fh = ch, dh = R.memo(fh), ph = dh;
const mh = {
  ts: "typescript",
  tsx: "typescript",
  js: "javascript",
  jsx: "javascript",
  json: "json",
  html: "html",
  css: "css",
  scss: "scss",
  less: "less",
  md: "markdown",
  py: "python",
  rb: "ruby",
  go: "go",
  rs: "rust",
  java: "java",
  c: "c",
  cpp: "cpp",
  xml: "xml",
  yaml: "yaml",
  yml: "yaml",
  sh: "shell",
  sql: "sql",
  txt: "plaintext"
};
function hh(e) {
  var n;
  const t = ((n = e.split(".").pop()) == null ? void 0 : n.toLowerCase()) || "";
  return mh[t] || "plaintext";
}
function _s() {
  return /* @__PURE__ */ N.jsx("div", { className: "flex items-center justify-center h-full bg-[#1e1e1e] text-[#969696] select-none", children: /* @__PURE__ */ N.jsxs("div", { className: "text-center space-y-5", children: [
    /* @__PURE__ */ N.jsx("div", { className: "text-7xl opacity-20 font-light", children: "⟨/⟩" }),
    /* @__PURE__ */ N.jsx("h1", { className: "text-2xl font-light text-[#cccccc] tracking-wide", children: "Mini VS Code" }),
    /* @__PURE__ */ N.jsxs("div", { className: "space-y-2 text-sm", children: [
      /* @__PURE__ */ N.jsx("p", { children: "Click on a file in the explorer to start editing" }),
      /* @__PURE__ */ N.jsxs("p", { className: "text-[#666666] flex items-center justify-center gap-1.5", children: [
        /* @__PURE__ */ N.jsx("kbd", { className: "px-1.5 py-0.5 bg-[#3c3c3c] rounded text-[#cccccc] text-[11px] font-mono border border-[#555]", children: "Ctrl" }),
        /* @__PURE__ */ N.jsx("span", { children: "+ Click also opens and focuses the file tab" })
      ] })
    ] })
  ] }) });
}
function vh() {
  const e = B((i) => i.activeFileId), t = B((i) => i.theme), n = B((i) => i.fontSize), r = B((i) => i.tree), l = B((i) => i.saveContent);
  if (!e) return /* @__PURE__ */ N.jsx(_s, {});
  const o = vt(r, e);
  return !o || o.type !== "file" ? /* @__PURE__ */ N.jsx(_s, {}) : /* @__PURE__ */ N.jsx(
    ph,
    {
      height: "100%",
      defaultValue: o.content || "",
      language: hh(o.name),
      theme: t,
      onChange: (i) => {
        l(e, i || "");
      },
      options: {
        fontSize: n,
        minimap: { enabled: !0 },
        wordWrap: "on",
        automaticLayout: !0,
        scrollBeyondLastLine: !1,
        padding: { top: 12 },
        smoothScrolling: !0,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        renderLineHighlight: "all",
        bracketPairColorization: { enabled: !0 }
      },
      loading: /* @__PURE__ */ N.jsx("div", { className: "flex items-center justify-center h-full bg-[#1e1e1e] text-[#969696]", children: /* @__PURE__ */ N.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ N.jsx("div", { className: "w-5 h-5 border-2 border-[#007acc] border-t-transparent rounded-full animate-spin" }),
        /* @__PURE__ */ N.jsx("span", { children: "Loading editor…" })
      ] }) })
    },
    e
  );
}
var tf = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
}, js = ue.createContext && /* @__PURE__ */ ue.createContext(tf), gh = ["attr", "size", "title"];
function yh(e, t) {
  if (e == null) return {};
  var n = wh(e, t), r, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (l = 0; l < o.length; l++)
      r = o[l], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function wh(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Nl() {
  return Nl = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, Nl.apply(this, arguments);
}
function Ts(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function _l(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ts(Object(n), !0).forEach(function(r) {
      Sh(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ts(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function Sh(e, t, n) {
  return t = kh(t), t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function kh(e) {
  var t = xh(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xh(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function nf(e) {
  return e && e.map((t, n) => /* @__PURE__ */ ue.createElement(t.tag, _l({
    key: n
  }, t.attr), nf(t.child)));
}
function Lt(e) {
  return (t) => /* @__PURE__ */ ue.createElement(Eh, Nl({
    attr: _l({}, e.attr)
  }, t), nf(e.child));
}
function Eh(e) {
  var t = (n) => {
    var {
      attr: r,
      size: l,
      title: o
    } = e, i = yh(e, gh), u = l || n.size || "1em", s;
    return n.className && (s = n.className), e.className && (s = (s ? s + " " : "") + e.className), /* @__PURE__ */ ue.createElement("svg", Nl({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, n.attr, r, i, {
      className: s,
      style: _l(_l({
        color: e.color || n.color
      }, n.style), e.style),
      height: u,
      width: u,
      xmlns: "http://www.w3.org/2000/svg"
    }), o && /* @__PURE__ */ ue.createElement("title", null, o), e.children);
  };
  return js !== void 0 ? /* @__PURE__ */ ue.createElement(js.Consumer, null, (n) => t(n)) : t(tf);
}
function rf(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polyline", attr: { points: "6 9 12 15 18 9" }, child: [] }] })(e);
}
function Ch(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polyline", attr: { points: "9 18 15 12 9 6" }, child: [] }] })(e);
}
function Ph(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }, child: [] }, { tag: "polyline", attr: { points: "14 2 14 8 20 8" }, child: [] }, { tag: "line", attr: { x1: "12", y1: "18", x2: "12", y2: "12" }, child: [] }, { tag: "line", attr: { x1: "9", y1: "15", x2: "15", y2: "15" }, child: [] }] })(e);
}
function Nh(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }, child: [] }, { tag: "polyline", attr: { points: "13 2 13 9 20 9" }, child: [] }] })(e);
}
function _h(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }, child: [] }, { tag: "line", attr: { x1: "12", y1: "11", x2: "12", y2: "17" }, child: [] }, { tag: "line", attr: { x1: "9", y1: "14", x2: "15", y2: "14" }, child: [] }] })(e);
}
function jh(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }, child: [] }] })(e);
}
function Th(e) {
  return Lt({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "line", attr: { x1: "18", y1: "6", x2: "6", y2: "18" }, child: [] }, { tag: "line", attr: { x1: "6", y1: "6", x2: "18", y2: "18" }, child: [] }] })(e);
}
function Oh(e) {
  return Lt({ attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M9 9H4v1h5V9z" }, child: [] }, { tag: "path", attr: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 3l1-1h7l1 1v7l-1 1h-2v2l-1 1H3l-1-1V6l1-1h2V3zm1 2h4l1 1v4h2V3H6v2zm4 1H3v7h7V6z" }, child: [] }] })(e);
}
function lf({
  node: e,
  depth: t,
  collapseSignal: n
}) {
  var a;
  const r = B((f) => f.selectedFolderId), l = B((f) => f.setSelectedFolder), o = B((f) => f.renameFile), i = B((f) => f.handleFileClick), u = B((f) => f.activeFileId), [s, c] = R.useState(!0), [m, h] = R.useState(!1), [p, v] = R.useState(e.name);
  R.useEffect(() => {
    n > 0 && c(!1);
  }, [n]);
  const S = e.type === "folder", x = e.type === "file" && u === e.id, A = r === e.id && !x, d = async () => {
    const f = p.trim();
    if (h(!1), !f || f === e.name) {
      v(e.name);
      return;
    }
    try {
      await o(e.id, f);
    } catch {
      v(e.name);
    }
  };
  return /* @__PURE__ */ N.jsxs("div", { children: [
    /* @__PURE__ */ N.jsxs(
      "div",
      {
        className: `flex items-center gap-1 py-[3px] pr-2 cursor-pointer select-none ${x ? "bg-[#094771] text-white" : A ? "bg-[#37373d] text-[#cccccc]" : "text-[#cccccc] hover:bg-[#2a2d2e]"}`,
        style: { paddingLeft: `${t * 16 + 8}px` },
        onClick: (f) => {
          if (!m) {
            if (S) {
              c((g) => !g), l(e.id);
              return;
            }
            l(e.id), i(e.id, f.ctrlKey || f.metaKey);
          }
        },
        onDoubleClick: () => h(!0),
        children: [
          /* @__PURE__ */ N.jsx("span", { className: "w-4 flex justify-center", children: S && (s ? /* @__PURE__ */ N.jsx(rf, { size: 14 }) : /* @__PURE__ */ N.jsx(Ch, { size: 14 })) }),
          /* @__PURE__ */ N.jsx("span", { className: "w-[18px] flex justify-center", children: S ? /* @__PURE__ */ N.jsx(jh, { size: 14 }) : /* @__PURE__ */ N.jsx(Nh, { size: 14 }) }),
          m ? /* @__PURE__ */ N.jsx(
            "input",
            {
              value: p,
              onChange: (f) => v(f.target.value),
              onBlur: d,
              onKeyDown: (f) => {
                f.key === "Enter" && d(), f.key === "Escape" && (h(!1), v(e.name));
              },
              autoFocus: !0,
              className: "bg-[#3c3c3c] text-white px-1 text-[13px] outline-none border border-[#007acc]"
            }
          ) : /* @__PURE__ */ N.jsx("span", { className: "truncate text-[13px]", children: e.name })
        ]
      }
    ),
    S && s && ((a = e.children) == null ? void 0 : a.map((f) => /* @__PURE__ */ N.jsx(
      lf,
      {
        node: f,
        depth: t + 1,
        collapseSignal: n
      },
      f.id
    )))
  ] });
}
function zh() {
  var p;
  const e = B((v) => v.tree), t = B((v) => v.selectedFolderId), n = B((v) => v.setSelectedFolder), r = B((v) => v.createFile), [l, o] = R.useState(0), [i, u] = R.useState(null), [s, c] = R.useState(""), m = e[0], h = (v) => {
    if (!m) return;
    let S = t || m.id;
    const x = vt(e, S);
    (x == null ? void 0 : x.type) === "file" && (S = Qc(e, S) || m.id), u({ parentId: S, type: v }), c(v === "file" ? "untitled.ts" : "new-folder");
  };
  return /* @__PURE__ */ N.jsxs("div", { className: "w-60 min-w-[200px] bg-[#252526] flex flex-col h-full border-r border-[#1e1e1e] select-none", children: [
    /* @__PURE__ */ N.jsxs("div", { className: "flex items-center justify-between px-4 py-2 text-[11px] uppercase tracking-wider text-[#bbbbbb] font-semibold", children: [
      /* @__PURE__ */ N.jsx("span", { children: "Explorer" }),
      /* @__PURE__ */ N.jsxs("div", { className: "flex gap-0.5", children: [
        /* @__PURE__ */ N.jsx(
          "button",
          {
            className: "p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]",
            title: "New File",
            onClick: () => h("file"),
            children: /* @__PURE__ */ N.jsx(Ph, { size: 15 })
          }
        ),
        /* @__PURE__ */ N.jsx(
          "button",
          {
            className: "p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]",
            title: "New Folder",
            onClick: () => h("folder"),
            children: /* @__PURE__ */ N.jsx(_h, { size: 15 })
          }
        ),
        /* @__PURE__ */ N.jsx(
          "button",
          {
            className: "p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]",
            title: "Collapse All",
            onClick: () => o((v) => v + 1),
            children: /* @__PURE__ */ N.jsx(Oh, { size: 15 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ N.jsxs(
      "div",
      {
        className: `flex items-center gap-1.5 py-[3px] text-[11px] font-bold uppercase tracking-wider cursor-pointer border-l-2 ${t === (m == null ? void 0 : m.id) ? "bg-[#37373d] text-[#cccccc] border-l-[#007acc] pl-[10px]" : "text-[#bbbbbb] hover:bg-[#2a2d2e] border-l-transparent pl-3"}`,
        onClick: () => m && n(m.id),
        children: [
          /* @__PURE__ */ N.jsx(rf, { size: 12 }),
          /* @__PURE__ */ N.jsx("span", { children: (m == null ? void 0 : m.name) ?? "Project" })
        ]
      }
    ),
    /* @__PURE__ */ N.jsxs("div", { className: "flex-1 overflow-y-auto py-1 custom-scrollbar", children: [
      !m && /* @__PURE__ */ N.jsx("div", { className: "px-3 py-2 text-[12px] text-[#969696]", children: "Loading files..." }),
      (p = m == null ? void 0 : m.children) == null ? void 0 : p.map((v) => /* @__PURE__ */ N.jsx(
        lf,
        {
          node: v,
          depth: 0,
          collapseSignal: l
        },
        v.id
      )),
      i && /* @__PURE__ */ N.jsx("div", { className: "px-4 py-1", children: /* @__PURE__ */ N.jsx(
        "input",
        {
          autoFocus: !0,
          value: s,
          onChange: (v) => c(v.target.value),
          onBlur: async () => {
            if (!s.trim()) {
              u(null);
              return;
            }
            await r(
              i.parentId,
              s.trim(),
              i.type
            ), u(null);
          },
          onKeyDown: async (v) => {
            v.key === "Enter" && (s.trim() && await r(
              i.parentId,
              s.trim(),
              i.type
            ), u(null)), v.key === "Escape" && u(null);
          },
          className: "w-full bg-[#3c3c3c] text-white px-1 py-[2px] text-[13px] outline-none border border-[#007acc]"
        }
      ) })
    ] })
  ] });
}
function Lh({ name: e }) {
  var r;
  const t = ((r = e.split(".").pop()) == null ? void 0 : r.toLowerCase()) || "", n = {
    ts: "#3178c6",
    tsx: "#3178c6",
    js: "#f0db4f",
    jsx: "#61dafb",
    json: "#cbcb41",
    html: "#e44d26",
    css: "#563d7c",
    scss: "#c6538c",
    md: "#519aba",
    py: "#3572A5"
  };
  return /* @__PURE__ */ N.jsx(
    "span",
    {
      className: "text-[10px] flex-shrink-0",
      style: { color: n[t] || "#969696" },
      children: "●"
    }
  );
}
function Rh() {
  const e = B((o) => o.openTabs), t = B((o) => o.activeFileId), n = B((o) => o.handleFileClick), r = B((o) => o.closeTab), l = B((o) => o.tree);
  return e.length === 0 ? null : /* @__PURE__ */ N.jsx("div", { className: "flex bg-[#252526] h-[36px] flex-shrink-0 overflow-x-auto overflow-y-hidden custom-scrollbar-x", children: e.map((o) => {
    const i = vt(l, o);
    if (!i) return null;
    const u = t === o;
    return /* @__PURE__ */ N.jsxs(
      "div",
      {
        className: `group relative flex items-center gap-2 pl-3 pr-2 h-full text-[13px] cursor-pointer flex-shrink-0 min-w-0 border-r border-[#252526] ${u ? "bg-[#1e1e1e] text-white" : "bg-[#2d2d2d] text-[#969696] hover:bg-[#2a2d2e]"}`,
        onClick: () => n(o, !1),
        children: [
          u && /* @__PURE__ */ N.jsx("div", { className: "absolute top-0 left-0 right-0 h-[2px] bg-[#007acc]" }),
          /* @__PURE__ */ N.jsx(Lh, { name: i.name }),
          /* @__PURE__ */ N.jsx("span", { className: "truncate max-w-[120px]", children: i.name }),
          /* @__PURE__ */ N.jsx(
            "button",
            {
              className: `p-0.5 rounded flex-shrink-0 transition-colors ${u ? "hover:bg-[#3c3c3c] opacity-80 hover:opacity-100" : "opacity-0 group-hover:opacity-70 hover:!opacity-100 hover:bg-[#3c3c3c]"}`,
              onClick: (s) => {
                s.stopPropagation(), r(o);
              },
              title: "Close",
              children: /* @__PURE__ */ N.jsx(Th, { size: 14 })
            }
          )
        ]
      },
      o
    );
  }) });
}
function Ih() {
  return /* @__PURE__ */ N.jsxs("div", { className: "flex h-screen w-screen bg-slate-900 text-white", children: [
    /* @__PURE__ */ N.jsx(zh, {}),
    /* @__PURE__ */ N.jsxs("div", { className: "flex flex-col flex-1", children: [
      /* @__PURE__ */ N.jsx(lm, {}),
      /* @__PURE__ */ N.jsx(Rh, {}),
      /* @__PURE__ */ N.jsx("div", { className: "flex-1", children: /* @__PURE__ */ N.jsx(vh, {}) })
    ] })
  ] });
}
function Fh({ ctx: e }) {
  const t = B((r) => r.initApi), n = B((r) => r.loadTree);
  return R.useEffect(() => {
    t(e), n().catch((r) => {
      console.error("Failed to load editor tree:", r);
    });
  }, [e, t, n]), /* @__PURE__ */ N.jsx("div", { style: { fontFamily: "ui-sans-serif" }, children: /* @__PURE__ */ N.jsx(Ih, {}) });
}
let Zt = null, Ge = null;
function Mh({ ctx: e }) {
  return /* @__PURE__ */ N.jsx(Fh, { ctx: e });
}
function Ah(e, t) {
  Ge == null || Ge(), Ge = null, e.innerHTML = "";
  const n = document.createElement("div");
  return e.appendChild(n), Zt = Bc(n), Zt.render(/* @__PURE__ */ N.jsx(Mh, { ctx: t })), Ge = () => {
    try {
      Zt == null || Zt.unmount();
    } finally {
      Zt = null, e.innerHTML = "";
    }
  }, Ge;
}
function $h() {
  Ge == null || Ge(), Ge = null;
}
export {
  Ah as mount,
  $h as unmount
};
