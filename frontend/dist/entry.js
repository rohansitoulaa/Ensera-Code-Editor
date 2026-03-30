var Lf = Object.defineProperty;
var Rf = (e, t, n) => t in e ? Lf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Jt = (e, t, n) => Rf(e, typeof t != "symbol" ? t + "" : t, n);
function If(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Gs = { exports: {} }, Bl = {}, Zs = { exports: {} }, A = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kr = Symbol.for("react.element"), Mf = Symbol.for("react.portal"), Df = Symbol.for("react.fragment"), Af = Symbol.for("react.strict_mode"), $f = Symbol.for("react.profiler"), Bf = Symbol.for("react.provider"), Uf = Symbol.for("react.context"), Hf = Symbol.for("react.forward_ref"), Vf = Symbol.for("react.suspense"), Wf = Symbol.for("react.memo"), Qf = Symbol.for("react.lazy"), Pu = Symbol.iterator;
function Kf(e) {
  return e === null || typeof e != "object" ? null : (e = Pu && e[Pu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Js = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, qs = Object.assign, bs = {};
function Tn(e, t, n) {
  this.props = e, this.context = t, this.refs = bs, this.updater = n || Js;
}
Tn.prototype.isReactComponent = {};
Tn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Tn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function ea() {
}
ea.prototype = Tn.prototype;
function zi(e, t, n) {
  this.props = e, this.context = t, this.refs = bs, this.updater = n || Js;
}
var Fi = zi.prototype = new ea();
Fi.constructor = zi;
qs(Fi, Tn.prototype);
Fi.isPureReactComponent = !0;
var Nu = Array.isArray, ta = Object.prototype.hasOwnProperty, Oi = { current: null }, na = { key: !0, ref: !0, __self: !0, __source: !0 };
function ra(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) ta.call(t, r) && !na.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1) l.children = n;
  else if (1 < u) {
    for (var s = Array(u), a = 0; a < u; a++) s[a] = arguments[a + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in u = e.defaultProps, u) l[r] === void 0 && (l[r] = u[r]);
  return { $$typeof: kr, type: e, key: o, ref: i, props: l, _owner: Oi.current };
}
function Xf(e, t) {
  return { $$typeof: kr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Li(e) {
  return typeof e == "object" && e !== null && e.$$typeof === kr;
}
function Yf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var ju = /\/+/g;
function ro(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Yf("" + e.key) : t.toString(36);
}
function Zr(e, t, n, r, l) {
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
        case kr:
        case Mf:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + ro(i, 0) : r, Nu(l) ? (n = "", e != null && (n = e.replace(ju, "$&/") + "/"), Zr(l, t, n, "", function(a) {
    return a;
  })) : l != null && (Li(l) && (l = Xf(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(ju, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Nu(e)) for (var u = 0; u < e.length; u++) {
    o = e[u];
    var s = r + ro(o, u);
    i += Zr(o, t, n, s, l);
  }
  else if (s = Kf(e), typeof s == "function") for (e = s.call(e), u = 0; !(o = e.next()).done; ) o = o.value, s = r + ro(o, u++), i += Zr(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function zr(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Zr(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function Gf(e) {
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
var ge = { current: null }, Jr = { transition: null }, Zf = { ReactCurrentDispatcher: ge, ReactCurrentBatchConfig: Jr, ReactCurrentOwner: Oi };
function la() {
  throw Error("act(...) is not supported in production builds of React.");
}
A.Children = { map: zr, forEach: function(e, t, n) {
  zr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return zr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return zr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Li(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
A.Component = Tn;
A.Fragment = Df;
A.Profiler = $f;
A.PureComponent = zi;
A.StrictMode = Af;
A.Suspense = Vf;
A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zf;
A.act = la;
A.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = qs({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Oi.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
    for (s in t) ta.call(t, s) && !na.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var a = 0; a < s; a++) u[a] = arguments[a + 2];
    r.children = u;
  }
  return { $$typeof: kr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
A.createContext = function(e) {
  return e = { $$typeof: Uf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Bf, _context: e }, e.Consumer = e;
};
A.createElement = ra;
A.createFactory = function(e) {
  var t = ra.bind(null, e);
  return t.type = e, t;
};
A.createRef = function() {
  return { current: null };
};
A.forwardRef = function(e) {
  return { $$typeof: Hf, render: e };
};
A.isValidElement = Li;
A.lazy = function(e) {
  return { $$typeof: Qf, _payload: { _status: -1, _result: e }, _init: Gf };
};
A.memo = function(e, t) {
  return { $$typeof: Wf, type: e, compare: t === void 0 ? null : t };
};
A.startTransition = function(e) {
  var t = Jr.transition;
  Jr.transition = {};
  try {
    e();
  } finally {
    Jr.transition = t;
  }
};
A.unstable_act = la;
A.useCallback = function(e, t) {
  return ge.current.useCallback(e, t);
};
A.useContext = function(e) {
  return ge.current.useContext(e);
};
A.useDebugValue = function() {
};
A.useDeferredValue = function(e) {
  return ge.current.useDeferredValue(e);
};
A.useEffect = function(e, t) {
  return ge.current.useEffect(e, t);
};
A.useId = function() {
  return ge.current.useId();
};
A.useImperativeHandle = function(e, t, n) {
  return ge.current.useImperativeHandle(e, t, n);
};
A.useInsertionEffect = function(e, t) {
  return ge.current.useInsertionEffect(e, t);
};
A.useLayoutEffect = function(e, t) {
  return ge.current.useLayoutEffect(e, t);
};
A.useMemo = function(e, t) {
  return ge.current.useMemo(e, t);
};
A.useReducer = function(e, t, n) {
  return ge.current.useReducer(e, t, n);
};
A.useRef = function(e) {
  return ge.current.useRef(e);
};
A.useState = function(e) {
  return ge.current.useState(e);
};
A.useSyncExternalStore = function(e, t, n) {
  return ge.current.useSyncExternalStore(e, t, n);
};
A.useTransition = function() {
  return ge.current.useTransition();
};
A.version = "18.3.1";
Zs.exports = A;
var L = Zs.exports;
const V = /* @__PURE__ */ If(L);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jf = L, qf = Symbol.for("react.element"), bf = Symbol.for("react.fragment"), ed = Object.prototype.hasOwnProperty, td = Jf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, nd = { key: !0, ref: !0, __self: !0, __source: !0 };
function oa(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) ed.call(t, r) && !nd.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: qf, type: e, key: o, ref: i, props: l, _owner: td.current };
}
Bl.Fragment = bf;
Bl.jsx = oa;
Bl.jsxs = oa;
Gs.exports = Bl;
var C = Gs.exports, ia = { exports: {} }, Fe = {}, ua = { exports: {} }, sa = {};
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
  function t(j, I) {
    var D = j.length;
    j.push(I);
    e: for (; 0 < D; ) {
      var F = D - 1 >>> 1, M = j[F];
      if (0 < l(M, I)) j[F] = I, j[D] = M, D = F;
      else break e;
    }
  }
  function n(j) {
    return j.length === 0 ? null : j[0];
  }
  function r(j) {
    if (j.length === 0) return null;
    var I = j[0], D = j.pop();
    if (D !== I) {
      j[0] = D;
      e: for (var F = 0, M = j.length, oe = M >>> 1; F < oe; ) {
        var Pe = 2 * (F + 1) - 1, Xe = j[Pe], Mt = Pe + 1, Tr = j[Mt];
        if (0 > l(Xe, D)) Mt < M && 0 > l(Tr, Xe) ? (j[F] = Tr, j[Mt] = D, F = Mt) : (j[F] = Xe, j[Pe] = D, F = Pe);
        else if (Mt < M && 0 > l(Tr, D)) j[F] = Tr, j[Mt] = D, F = Mt;
        else break e;
      }
    }
    return I;
  }
  function l(j, I) {
    var D = j.sortIndex - I.sortIndex;
    return D !== 0 ? D : j.id - I.id;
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
  var s = [], a = [], h = 1, m = null, p = 3, y = !1, w = !1, k = !1, N = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(j) {
    for (var I = n(a); I !== null; ) {
      if (I.callback === null) r(a);
      else if (I.startTime <= j) r(a), I.sortIndex = I.expirationTime, t(s, I);
      else break;
      I = n(a);
    }
  }
  function v(j) {
    if (k = !1, d(j), !w) if (n(s) !== null) w = !0, H(E);
    else {
      var I = n(a);
      I !== null && Le(v, I.startTime - j);
    }
  }
  function E(j, I) {
    w = !1, k && (k = !1, f(z), z = -1), y = !0;
    var D = p;
    try {
      for (d(I), m = n(s); m !== null && (!(m.expirationTime > I) || j && !q()); ) {
        var F = m.callback;
        if (typeof F == "function") {
          m.callback = null, p = m.priorityLevel;
          var M = F(m.expirationTime <= I);
          I = e.unstable_now(), typeof M == "function" ? m.callback = M : m === n(s) && r(s), d(I);
        } else r(s);
        m = n(s);
      }
      if (m !== null) var oe = !0;
      else {
        var Pe = n(a);
        Pe !== null && Le(v, Pe.startTime - I), oe = !1;
      }
      return oe;
    } finally {
      m = null, p = D, y = !1;
    }
  }
  var S = !1, g = null, z = -1, R = 5, x = -1;
  function q() {
    return !(e.unstable_now() - x < R);
  }
  function X() {
    if (g !== null) {
      var j = e.unstable_now();
      x = j;
      var I = !0;
      try {
        I = g(!0, j);
      } finally {
        I ? ne() : (S = !1, g = null);
      }
    } else S = !1;
  }
  var ne;
  if (typeof c == "function") ne = function() {
    c(X);
  };
  else if (typeof MessageChannel < "u") {
    var we = new MessageChannel(), O = we.port2;
    we.port1.onmessage = X, ne = function() {
      O.postMessage(null);
    };
  } else ne = function() {
    N(X, 0);
  };
  function H(j) {
    g = j, S || (S = !0, ne());
  }
  function Le(j, I) {
    z = N(function() {
      j(e.unstable_now());
    }, I);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(j) {
    j.callback = null;
  }, e.unstable_continueExecution = function() {
    w || y || (w = !0, H(E));
  }, e.unstable_forceFrameRate = function(j) {
    0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < j ? Math.floor(1e3 / j) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(j) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var I = 3;
        break;
      default:
        I = p;
    }
    var D = p;
    p = I;
    try {
      return j();
    } finally {
      p = D;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(j, I) {
    switch (j) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        j = 3;
    }
    var D = p;
    p = j;
    try {
      return I();
    } finally {
      p = D;
    }
  }, e.unstable_scheduleCallback = function(j, I, D) {
    var F = e.unstable_now();
    switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? F + D : F) : D = F, j) {
      case 1:
        var M = -1;
        break;
      case 2:
        M = 250;
        break;
      case 5:
        M = 1073741823;
        break;
      case 4:
        M = 1e4;
        break;
      default:
        M = 5e3;
    }
    return M = D + M, j = { id: h++, callback: I, priorityLevel: j, startTime: D, expirationTime: M, sortIndex: -1 }, D > F ? (j.sortIndex = D, t(a, j), n(s) === null && j === n(a) && (k ? (f(z), z = -1) : k = !0, Le(v, D - F))) : (j.sortIndex = M, t(s, j), w || y || (w = !0, H(E))), j;
  }, e.unstable_shouldYield = q, e.unstable_wrapCallback = function(j) {
    var I = p;
    return function() {
      var D = p;
      p = I;
      try {
        return j.apply(this, arguments);
      } finally {
        p = D;
      }
    };
  };
})(sa);
ua.exports = sa;
var rd = ua.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ld = L, ze = rd;
function P(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var aa = /* @__PURE__ */ new Set(), rr = {};
function Gt(e, t) {
  kn(e, t), kn(e + "Capture", t);
}
function kn(e, t) {
  for (rr[e] = t, e = 0; e < t.length; e++) aa.add(t[e]);
}
var ut = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Io = Object.prototype.hasOwnProperty, od = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _u = {}, Tu = {};
function id(e) {
  return Io.call(Tu, e) ? !0 : Io.call(_u, e) ? !1 : od.test(e) ? Tu[e] = !0 : (_u[e] = !0, !1);
}
function ud(e, t, n, r) {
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
function sd(e, t, n, r) {
  if (t === null || typeof t > "u" || ud(e, t, n, r)) return !0;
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
function ye(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var ce = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ce[e] = new ye(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ce[t] = new ye(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ce[e] = new ye(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ce[e] = new ye(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ce[e] = new ye(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ce[e] = new ye(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ce[e] = new ye(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ce[e] = new ye(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ce[e] = new ye(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ri = /[\-:]([a-z])/g;
function Ii(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Ri,
    Ii
  );
  ce[t] = new ye(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Ri, Ii);
  ce[t] = new ye(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Ri, Ii);
  ce[t] = new ye(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ce[e] = new ye(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ce.xlinkHref = new ye("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ce[e] = new ye(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Mi(e, t, n, r) {
  var l = ce.hasOwnProperty(t) ? ce[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (sd(t, n, l, r) && (n = null), r || l === null ? id(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var ft = ld.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Fr = Symbol.for("react.element"), tn = Symbol.for("react.portal"), nn = Symbol.for("react.fragment"), Di = Symbol.for("react.strict_mode"), Mo = Symbol.for("react.profiler"), ca = Symbol.for("react.provider"), fa = Symbol.for("react.context"), Ai = Symbol.for("react.forward_ref"), Do = Symbol.for("react.suspense"), Ao = Symbol.for("react.suspense_list"), $i = Symbol.for("react.memo"), mt = Symbol.for("react.lazy"), da = Symbol.for("react.offscreen"), zu = Symbol.iterator;
function On(e) {
  return e === null || typeof e != "object" ? null : (e = zu && e[zu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var J = Object.assign, lo;
function Un(e) {
  if (lo === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    lo = t && t[1] || "";
  }
  return `
` + lo + e;
}
var oo = !1;
function io(e, t) {
  if (!e || oo) return "";
  oo = !0;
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
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var l = a.stack.split(`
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
    oo = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Un(e) : "";
}
function ad(e) {
  switch (e.tag) {
    case 5:
      return Un(e.type);
    case 16:
      return Un("Lazy");
    case 13:
      return Un("Suspense");
    case 19:
      return Un("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = io(e.type, !1), e;
    case 11:
      return e = io(e.type.render, !1), e;
    case 1:
      return e = io(e.type, !0), e;
    default:
      return "";
  }
}
function $o(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case nn:
      return "Fragment";
    case tn:
      return "Portal";
    case Mo:
      return "Profiler";
    case Di:
      return "StrictMode";
    case Do:
      return "Suspense";
    case Ao:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case fa:
      return (e.displayName || "Context") + ".Consumer";
    case ca:
      return (e._context.displayName || "Context") + ".Provider";
    case Ai:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case $i:
      return t = e.displayName || null, t !== null ? t : $o(e.type) || "Memo";
    case mt:
      t = e._payload, e = e._init;
      try {
        return $o(e(t));
      } catch {
      }
  }
  return null;
}
function cd(e) {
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
      return $o(t);
    case 8:
      return t === Di ? "StrictMode" : "Mode";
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
function Tt(e) {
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
function pa(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function fd(e) {
  var t = pa(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Or(e) {
  e._valueTracker || (e._valueTracker = fd(e));
}
function ma(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = pa(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function sl(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Bo(e, t) {
  var n = t.checked;
  return J({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Fu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Tt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ha(e, t) {
  t = t.checked, t != null && Mi(e, "checked", t, !1);
}
function Uo(e, t) {
  ha(e, t);
  var n = Tt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Ho(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ho(e, t.type, Tt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Ou(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Ho(e, t, n) {
  (t !== "number" || sl(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Hn = Array.isArray;
function hn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Tt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Vo(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(P(91));
  return J({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Lu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(P(92));
      if (Hn(n)) {
        if (1 < n.length) throw Error(P(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Tt(n) };
}
function va(e, t) {
  var n = Tt(t.value), r = Tt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ru(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ga(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Wo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? ga(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Lr, ya = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Lr = Lr || document.createElement("div"), Lr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Lr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function lr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Xn = {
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
}, dd = ["Webkit", "ms", "Moz", "O"];
Object.keys(Xn).forEach(function(e) {
  dd.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Xn[t] = Xn[e];
  });
});
function wa(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Xn.hasOwnProperty(e) && Xn[e] ? ("" + t).trim() : t + "px";
}
function Sa(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = wa(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var pd = J({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Qo(e, t) {
  if (t) {
    if (pd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(P(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(P(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(P(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(P(62));
  }
}
function Ko(e, t) {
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
var Xo = null;
function Bi(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Yo = null, vn = null, gn = null;
function Iu(e) {
  if (e = Pr(e)) {
    if (typeof Yo != "function") throw Error(P(280));
    var t = e.stateNode;
    t && (t = Ql(t), Yo(e.stateNode, e.type, t));
  }
}
function xa(e) {
  vn ? gn ? gn.push(e) : gn = [e] : vn = e;
}
function ka() {
  if (vn) {
    var e = vn, t = gn;
    if (gn = vn = null, Iu(e), t) for (e = 0; e < t.length; e++) Iu(t[e]);
  }
}
function Ea(e, t) {
  return e(t);
}
function Ca() {
}
var uo = !1;
function Pa(e, t, n) {
  if (uo) return e(t, n);
  uo = !0;
  try {
    return Ea(e, t, n);
  } finally {
    uo = !1, (vn !== null || gn !== null) && (Ca(), ka());
  }
}
function or(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ql(n);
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
  if (n && typeof n != "function") throw Error(P(231, t, typeof n));
  return n;
}
var Go = !1;
if (ut) try {
  var Ln = {};
  Object.defineProperty(Ln, "passive", { get: function() {
    Go = !0;
  } }), window.addEventListener("test", Ln, Ln), window.removeEventListener("test", Ln, Ln);
} catch {
  Go = !1;
}
function md(e, t, n, r, l, o, i, u, s) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (h) {
    this.onError(h);
  }
}
var Yn = !1, al = null, cl = !1, Zo = null, hd = { onError: function(e) {
  Yn = !0, al = e;
} };
function vd(e, t, n, r, l, o, i, u, s) {
  Yn = !1, al = null, md.apply(hd, arguments);
}
function gd(e, t, n, r, l, o, i, u, s) {
  if (vd.apply(this, arguments), Yn) {
    if (Yn) {
      var a = al;
      Yn = !1, al = null;
    } else throw Error(P(198));
    cl || (cl = !0, Zo = a);
  }
}
function Zt(e) {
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
function Na(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Mu(e) {
  if (Zt(e) !== e) throw Error(P(188));
}
function yd(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Zt(e), t === null) throw Error(P(188));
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
        if (o === n) return Mu(l), e;
        if (o === r) return Mu(l), t;
        o = o.sibling;
      }
      throw Error(P(188));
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
        if (!i) throw Error(P(189));
      }
    }
    if (n.alternate !== r) throw Error(P(190));
  }
  if (n.tag !== 3) throw Error(P(188));
  return n.stateNode.current === n ? e : t;
}
function ja(e) {
  return e = yd(e), e !== null ? _a(e) : null;
}
function _a(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = _a(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ta = ze.unstable_scheduleCallback, Du = ze.unstable_cancelCallback, wd = ze.unstable_shouldYield, Sd = ze.unstable_requestPaint, ee = ze.unstable_now, xd = ze.unstable_getCurrentPriorityLevel, Ui = ze.unstable_ImmediatePriority, za = ze.unstable_UserBlockingPriority, fl = ze.unstable_NormalPriority, kd = ze.unstable_LowPriority, Fa = ze.unstable_IdlePriority, Ul = null, qe = null;
function Ed(e) {
  if (qe && typeof qe.onCommitFiberRoot == "function") try {
    qe.onCommitFiberRoot(Ul, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var We = Math.clz32 ? Math.clz32 : Nd, Cd = Math.log, Pd = Math.LN2;
function Nd(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Cd(e) / Pd | 0) | 0;
}
var Rr = 64, Ir = 4194304;
function Vn(e) {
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
function dl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var u = i & ~l;
    u !== 0 ? r = Vn(u) : (o &= i, o !== 0 && (r = Vn(o)));
  } else i = n & ~l, i !== 0 ? r = Vn(i) : o !== 0 && (r = Vn(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - We(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function jd(e, t) {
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
function _d(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - We(o), u = 1 << i, s = l[i];
    s === -1 ? (!(u & n) || u & r) && (l[i] = jd(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
  }
}
function Jo(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Oa() {
  var e = Rr;
  return Rr <<= 1, !(Rr & 4194240) && (Rr = 64), e;
}
function so(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Er(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - We(t), e[t] = n;
}
function Td(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - We(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Hi(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - We(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var U = 0;
function La(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ra, Vi, Ia, Ma, Da, qo = !1, Mr = [], St = null, xt = null, kt = null, ir = /* @__PURE__ */ new Map(), ur = /* @__PURE__ */ new Map(), vt = [], zd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Au(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      St = null;
      break;
    case "dragenter":
    case "dragleave":
      xt = null;
      break;
    case "mouseover":
    case "mouseout":
      kt = null;
      break;
    case "pointerover":
    case "pointerout":
      ir.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ur.delete(t.pointerId);
  }
}
function Rn(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Pr(t), t !== null && Vi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function Fd(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return St = Rn(St, e, t, n, r, l), !0;
    case "dragenter":
      return xt = Rn(xt, e, t, n, r, l), !0;
    case "mouseover":
      return kt = Rn(kt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return ir.set(o, Rn(ir.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, ur.set(o, Rn(ur.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Aa(e) {
  var t = $t(e.target);
  if (t !== null) {
    var n = Zt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Na(n), t !== null) {
          e.blockedOn = t, Da(e.priority, function() {
            Ia(n);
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
function qr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = bo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Xo = r, n.target.dispatchEvent(r), Xo = null;
    } else return t = Pr(n), t !== null && Vi(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function $u(e, t, n) {
  qr(e) && n.delete(t);
}
function Od() {
  qo = !1, St !== null && qr(St) && (St = null), xt !== null && qr(xt) && (xt = null), kt !== null && qr(kt) && (kt = null), ir.forEach($u), ur.forEach($u);
}
function In(e, t) {
  e.blockedOn === t && (e.blockedOn = null, qo || (qo = !0, ze.unstable_scheduleCallback(ze.unstable_NormalPriority, Od)));
}
function sr(e) {
  function t(l) {
    return In(l, e);
  }
  if (0 < Mr.length) {
    In(Mr[0], e);
    for (var n = 1; n < Mr.length; n++) {
      var r = Mr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (St !== null && In(St, e), xt !== null && In(xt, e), kt !== null && In(kt, e), ir.forEach(t), ur.forEach(t), n = 0; n < vt.length; n++) r = vt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < vt.length && (n = vt[0], n.blockedOn === null); ) Aa(n), n.blockedOn === null && vt.shift();
}
var yn = ft.ReactCurrentBatchConfig, pl = !0;
function Ld(e, t, n, r) {
  var l = U, o = yn.transition;
  yn.transition = null;
  try {
    U = 1, Wi(e, t, n, r);
  } finally {
    U = l, yn.transition = o;
  }
}
function Rd(e, t, n, r) {
  var l = U, o = yn.transition;
  yn.transition = null;
  try {
    U = 4, Wi(e, t, n, r);
  } finally {
    U = l, yn.transition = o;
  }
}
function Wi(e, t, n, r) {
  if (pl) {
    var l = bo(e, t, n, r);
    if (l === null) wo(e, t, r, ml, n), Au(e, r);
    else if (Fd(l, e, t, n, r)) r.stopPropagation();
    else if (Au(e, r), t & 4 && -1 < zd.indexOf(e)) {
      for (; l !== null; ) {
        var o = Pr(l);
        if (o !== null && Ra(o), o = bo(e, t, n, r), o === null && wo(e, t, r, ml, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else wo(e, t, r, null, n);
  }
}
var ml = null;
function bo(e, t, n, r) {
  if (ml = null, e = Bi(r), e = $t(e), e !== null) if (t = Zt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Na(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return ml = e, null;
}
function $a(e) {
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
      switch (xd()) {
        case Ui:
          return 1;
        case za:
          return 4;
        case fl:
        case kd:
          return 16;
        case Fa:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var yt = null, Qi = null, br = null;
function Ba() {
  if (br) return br;
  var e, t = Qi, n = t.length, r, l = "value" in yt ? yt.value : yt.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return br = l.slice(e, 1 < r ? 1 - r : void 0);
}
function el(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Dr() {
  return !0;
}
function Bu() {
  return !1;
}
function Oe(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Dr : Bu, this.isPropagationStopped = Bu, this;
  }
  return J(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Dr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Dr);
  }, persist: function() {
  }, isPersistent: Dr }), t;
}
var zn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Ki = Oe(zn), Cr = J({}, zn, { view: 0, detail: 0 }), Id = Oe(Cr), ao, co, Mn, Hl = J({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xi, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Mn && (Mn && e.type === "mousemove" ? (ao = e.screenX - Mn.screenX, co = e.screenY - Mn.screenY) : co = ao = 0, Mn = e), ao);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : co;
} }), Uu = Oe(Hl), Md = J({}, Hl, { dataTransfer: 0 }), Dd = Oe(Md), Ad = J({}, Cr, { relatedTarget: 0 }), fo = Oe(Ad), $d = J({}, zn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Bd = Oe($d), Ud = J({}, zn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Hd = Oe(Ud), Vd = J({}, zn, { data: 0 }), Hu = Oe(Vd), Wd = {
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
}, Qd = {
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
}, Kd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Xd(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Kd[e]) ? !!t[e] : !1;
}
function Xi() {
  return Xd;
}
var Yd = J({}, Cr, { key: function(e) {
  if (e.key) {
    var t = Wd[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = el(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xi, charCode: function(e) {
  return e.type === "keypress" ? el(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? el(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Gd = Oe(Yd), Zd = J({}, Hl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Vu = Oe(Zd), Jd = J({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xi }), qd = Oe(Jd), bd = J({}, zn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ep = Oe(bd), tp = J({}, Hl, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), np = Oe(tp), rp = [9, 13, 27, 32], Yi = ut && "CompositionEvent" in window, Gn = null;
ut && "documentMode" in document && (Gn = document.documentMode);
var lp = ut && "TextEvent" in window && !Gn, Ua = ut && (!Yi || Gn && 8 < Gn && 11 >= Gn), Wu = " ", Qu = !1;
function Ha(e, t) {
  switch (e) {
    case "keyup":
      return rp.indexOf(t.keyCode) !== -1;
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
function Va(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var rn = !1;
function op(e, t) {
  switch (e) {
    case "compositionend":
      return Va(t);
    case "keypress":
      return t.which !== 32 ? null : (Qu = !0, Wu);
    case "textInput":
      return e = t.data, e === Wu && Qu ? null : e;
    default:
      return null;
  }
}
function ip(e, t) {
  if (rn) return e === "compositionend" || !Yi && Ha(e, t) ? (e = Ba(), br = Qi = yt = null, rn = !1, e) : null;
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
      return Ua && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var up = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Ku(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!up[e.type] : t === "textarea";
}
function Wa(e, t, n, r) {
  xa(r), t = hl(t, "onChange"), 0 < t.length && (n = new Ki("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Zn = null, ar = null;
function sp(e) {
  tc(e, 0);
}
function Vl(e) {
  var t = un(e);
  if (ma(t)) return e;
}
function ap(e, t) {
  if (e === "change") return t;
}
var Qa = !1;
if (ut) {
  var po;
  if (ut) {
    var mo = "oninput" in document;
    if (!mo) {
      var Xu = document.createElement("div");
      Xu.setAttribute("oninput", "return;"), mo = typeof Xu.oninput == "function";
    }
    po = mo;
  } else po = !1;
  Qa = po && (!document.documentMode || 9 < document.documentMode);
}
function Yu() {
  Zn && (Zn.detachEvent("onpropertychange", Ka), ar = Zn = null);
}
function Ka(e) {
  if (e.propertyName === "value" && Vl(ar)) {
    var t = [];
    Wa(t, ar, e, Bi(e)), Pa(sp, t);
  }
}
function cp(e, t, n) {
  e === "focusin" ? (Yu(), Zn = t, ar = n, Zn.attachEvent("onpropertychange", Ka)) : e === "focusout" && Yu();
}
function fp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vl(ar);
}
function dp(e, t) {
  if (e === "click") return Vl(t);
}
function pp(e, t) {
  if (e === "input" || e === "change") return Vl(t);
}
function mp(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Ke = typeof Object.is == "function" ? Object.is : mp;
function cr(e, t) {
  if (Ke(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Io.call(t, l) || !Ke(e[l], t[l])) return !1;
  }
  return !0;
}
function Gu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Zu(e, t) {
  var n = Gu(e);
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
    n = Gu(n);
  }
}
function Xa(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Ya() {
  for (var e = window, t = sl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = sl(e.document);
  }
  return t;
}
function Gi(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function hp(e) {
  var t = Ya(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Xa(n.ownerDocument.documentElement, n)) {
    if (r !== null && Gi(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Zu(n, o);
        var i = Zu(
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
var vp = ut && "documentMode" in document && 11 >= document.documentMode, ln = null, ei = null, Jn = null, ti = !1;
function Ju(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  ti || ln == null || ln !== sl(r) || (r = ln, "selectionStart" in r && Gi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Jn && cr(Jn, r) || (Jn = r, r = hl(ei, "onSelect"), 0 < r.length && (t = new Ki("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = ln)));
}
function Ar(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var on = { animationend: Ar("Animation", "AnimationEnd"), animationiteration: Ar("Animation", "AnimationIteration"), animationstart: Ar("Animation", "AnimationStart"), transitionend: Ar("Transition", "TransitionEnd") }, ho = {}, Ga = {};
ut && (Ga = document.createElement("div").style, "AnimationEvent" in window || (delete on.animationend.animation, delete on.animationiteration.animation, delete on.animationstart.animation), "TransitionEvent" in window || delete on.transitionend.transition);
function Wl(e) {
  if (ho[e]) return ho[e];
  if (!on[e]) return e;
  var t = on[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ga) return ho[e] = t[n];
  return e;
}
var Za = Wl("animationend"), Ja = Wl("animationiteration"), qa = Wl("animationstart"), ba = Wl("transitionend"), ec = /* @__PURE__ */ new Map(), qu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Ft(e, t) {
  ec.set(e, t), Gt(t, [e]);
}
for (var vo = 0; vo < qu.length; vo++) {
  var go = qu[vo], gp = go.toLowerCase(), yp = go[0].toUpperCase() + go.slice(1);
  Ft(gp, "on" + yp);
}
Ft(Za, "onAnimationEnd");
Ft(Ja, "onAnimationIteration");
Ft(qa, "onAnimationStart");
Ft("dblclick", "onDoubleClick");
Ft("focusin", "onFocus");
Ft("focusout", "onBlur");
Ft(ba, "onTransitionEnd");
kn("onMouseEnter", ["mouseout", "mouseover"]);
kn("onMouseLeave", ["mouseout", "mouseover"]);
kn("onPointerEnter", ["pointerout", "pointerover"]);
kn("onPointerLeave", ["pointerout", "pointerover"]);
Gt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Gt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Gt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Gt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Gt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Gt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Wn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), wp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wn));
function bu(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, gd(r, t, void 0, e), e.currentTarget = null;
}
function tc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var u = r[i], s = u.instance, a = u.currentTarget;
        if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
        bu(l, u, a), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (u = r[i], s = u.instance, a = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
        bu(l, u, a), o = s;
      }
    }
  }
  if (cl) throw e = Zo, cl = !1, Zo = null, e;
}
function Q(e, t) {
  var n = t[ii];
  n === void 0 && (n = t[ii] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (nc(t, e, 2, !1), n.add(r));
}
function yo(e, t, n) {
  var r = 0;
  t && (r |= 4), nc(n, e, r, t);
}
var $r = "_reactListening" + Math.random().toString(36).slice(2);
function fr(e) {
  if (!e[$r]) {
    e[$r] = !0, aa.forEach(function(n) {
      n !== "selectionchange" && (wp.has(n) || yo(n, !1, e), yo(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[$r] || (t[$r] = !0, yo("selectionchange", !1, t));
  }
}
function nc(e, t, n, r) {
  switch ($a(t)) {
    case 1:
      var l = Ld;
      break;
    case 4:
      l = Rd;
      break;
    default:
      l = Wi;
  }
  n = l.bind(null, t, n, e), l = void 0, !Go || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function wo(e, t, n, r, l) {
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
        if (i = $t(u), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        u = u.parentNode;
      }
    }
    r = r.return;
  }
  Pa(function() {
    var a = o, h = Bi(n), m = [];
    e: {
      var p = ec.get(e);
      if (p !== void 0) {
        var y = Ki, w = e;
        switch (e) {
          case "keypress":
            if (el(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = Gd;
            break;
          case "focusin":
            w = "focus", y = fo;
            break;
          case "focusout":
            w = "blur", y = fo;
            break;
          case "beforeblur":
          case "afterblur":
            y = fo;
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
            y = Uu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = qd;
            break;
          case Za:
          case Ja:
          case qa:
            y = Bd;
            break;
          case ba:
            y = ep;
            break;
          case "scroll":
            y = Id;
            break;
          case "wheel":
            y = np;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = Hd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Vu;
        }
        var k = (t & 4) !== 0, N = !k && e === "scroll", f = k ? p !== null ? p + "Capture" : null : p;
        k = [];
        for (var c = a, d; c !== null; ) {
          d = c;
          var v = d.stateNode;
          if (d.tag === 5 && v !== null && (d = v, f !== null && (v = or(c, f), v != null && k.push(dr(c, v, d)))), N) break;
          c = c.return;
        }
        0 < k.length && (p = new y(p, w, null, n, h), m.push({ event: p, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", p && n !== Xo && (w = n.relatedTarget || n.fromElement) && ($t(w) || w[st])) break e;
        if ((y || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, y ? (w = n.relatedTarget || n.toElement, y = a, w = w ? $t(w) : null, w !== null && (N = Zt(w), w !== N || w.tag !== 5 && w.tag !== 6) && (w = null)) : (y = null, w = a), y !== w)) {
          if (k = Uu, v = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (k = Vu, v = "onPointerLeave", f = "onPointerEnter", c = "pointer"), N = y == null ? p : un(y), d = w == null ? p : un(w), p = new k(v, c + "leave", y, n, h), p.target = N, p.relatedTarget = d, v = null, $t(h) === a && (k = new k(f, c + "enter", w, n, h), k.target = d, k.relatedTarget = N, v = k), N = v, y && w) t: {
            for (k = y, f = w, c = 0, d = k; d; d = qt(d)) c++;
            for (d = 0, v = f; v; v = qt(v)) d++;
            for (; 0 < c - d; ) k = qt(k), c--;
            for (; 0 < d - c; ) f = qt(f), d--;
            for (; c--; ) {
              if (k === f || f !== null && k === f.alternate) break t;
              k = qt(k), f = qt(f);
            }
            k = null;
          }
          else k = null;
          y !== null && es(m, p, y, k, !1), w !== null && N !== null && es(m, N, w, k, !0);
        }
      }
      e: {
        if (p = a ? un(a) : window, y = p.nodeName && p.nodeName.toLowerCase(), y === "select" || y === "input" && p.type === "file") var E = ap;
        else if (Ku(p)) if (Qa) E = pp;
        else {
          E = fp;
          var S = cp;
        }
        else (y = p.nodeName) && y.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (E = dp);
        if (E && (E = E(e, a))) {
          Wa(m, E, n, h);
          break e;
        }
        S && S(e, p, a), e === "focusout" && (S = p._wrapperState) && S.controlled && p.type === "number" && Ho(p, "number", p.value);
      }
      switch (S = a ? un(a) : window, e) {
        case "focusin":
          (Ku(S) || S.contentEditable === "true") && (ln = S, ei = a, Jn = null);
          break;
        case "focusout":
          Jn = ei = ln = null;
          break;
        case "mousedown":
          ti = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ti = !1, Ju(m, n, h);
          break;
        case "selectionchange":
          if (vp) break;
        case "keydown":
        case "keyup":
          Ju(m, n, h);
      }
      var g;
      if (Yi) e: {
        switch (e) {
          case "compositionstart":
            var z = "onCompositionStart";
            break e;
          case "compositionend":
            z = "onCompositionEnd";
            break e;
          case "compositionupdate":
            z = "onCompositionUpdate";
            break e;
        }
        z = void 0;
      }
      else rn ? Ha(e, n) && (z = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (z = "onCompositionStart");
      z && (Ua && n.locale !== "ko" && (rn || z !== "onCompositionStart" ? z === "onCompositionEnd" && rn && (g = Ba()) : (yt = h, Qi = "value" in yt ? yt.value : yt.textContent, rn = !0)), S = hl(a, z), 0 < S.length && (z = new Hu(z, e, null, n, h), m.push({ event: z, listeners: S }), g ? z.data = g : (g = Va(n), g !== null && (z.data = g)))), (g = lp ? op(e, n) : ip(e, n)) && (a = hl(a, "onBeforeInput"), 0 < a.length && (h = new Hu("onBeforeInput", "beforeinput", null, n, h), m.push({ event: h, listeners: a }), h.data = g));
    }
    tc(m, t);
  });
}
function dr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function hl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = or(e, n), o != null && r.unshift(dr(e, o, l)), o = or(e, t), o != null && r.push(dr(e, o, l))), e = e.return;
  }
  return r;
}
function qt(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function es(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, a = u.stateNode;
    if (s !== null && s === r) break;
    u.tag === 5 && a !== null && (u = a, l ? (s = or(n, o), s != null && i.unshift(dr(n, s, u))) : l || (s = or(n, o), s != null && i.push(dr(n, s, u)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Sp = /\r\n?/g, xp = /\u0000|\uFFFD/g;
function ts(e) {
  return (typeof e == "string" ? e : "" + e).replace(Sp, `
`).replace(xp, "");
}
function Br(e, t, n) {
  if (t = ts(t), ts(e) !== t && n) throw Error(P(425));
}
function vl() {
}
var ni = null, ri = null;
function li(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var oi = typeof setTimeout == "function" ? setTimeout : void 0, kp = typeof clearTimeout == "function" ? clearTimeout : void 0, ns = typeof Promise == "function" ? Promise : void 0, Ep = typeof queueMicrotask == "function" ? queueMicrotask : typeof ns < "u" ? function(e) {
  return ns.resolve(null).then(e).catch(Cp);
} : oi;
function Cp(e) {
  setTimeout(function() {
    throw e;
  });
}
function So(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), sr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  sr(t);
}
function Et(e) {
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
function rs(e) {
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
var Fn = Math.random().toString(36).slice(2), Je = "__reactFiber$" + Fn, pr = "__reactProps$" + Fn, st = "__reactContainer$" + Fn, ii = "__reactEvents$" + Fn, Pp = "__reactListeners$" + Fn, Np = "__reactHandles$" + Fn;
function $t(e) {
  var t = e[Je];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[st] || n[Je]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = rs(e); e !== null; ) {
        if (n = e[Je]) return n;
        e = rs(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Pr(e) {
  return e = e[Je] || e[st], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function un(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(P(33));
}
function Ql(e) {
  return e[pr] || null;
}
var ui = [], sn = -1;
function Ot(e) {
  return { current: e };
}
function K(e) {
  0 > sn || (e.current = ui[sn], ui[sn] = null, sn--);
}
function W(e, t) {
  sn++, ui[sn] = e.current, e.current = t;
}
var zt = {}, me = Ot(zt), ke = Ot(!1), Wt = zt;
function En(e, t) {
  var n = e.type.contextTypes;
  if (!n) return zt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ee(e) {
  return e = e.childContextTypes, e != null;
}
function gl() {
  K(ke), K(me);
}
function ls(e, t, n) {
  if (me.current !== zt) throw Error(P(168));
  W(me, t), W(ke, n);
}
function rc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(P(108, cd(e) || "Unknown", l));
  return J({}, n, r);
}
function yl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || zt, Wt = me.current, W(me, e), W(ke, ke.current), !0;
}
function os(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(P(169));
  n ? (e = rc(e, t, Wt), r.__reactInternalMemoizedMergedChildContext = e, K(ke), K(me), W(me, e)) : K(ke), W(ke, n);
}
var nt = null, Kl = !1, xo = !1;
function lc(e) {
  nt === null ? nt = [e] : nt.push(e);
}
function jp(e) {
  Kl = !0, lc(e);
}
function Lt() {
  if (!xo && nt !== null) {
    xo = !0;
    var e = 0, t = U;
    try {
      var n = nt;
      for (U = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      nt = null, Kl = !1;
    } catch (l) {
      throw nt !== null && (nt = nt.slice(e + 1)), Ta(Ui, Lt), l;
    } finally {
      U = t, xo = !1;
    }
  }
  return null;
}
var an = [], cn = 0, wl = null, Sl = 0, Re = [], Ie = 0, Qt = null, rt = 1, lt = "";
function Dt(e, t) {
  an[cn++] = Sl, an[cn++] = wl, wl = e, Sl = t;
}
function oc(e, t, n) {
  Re[Ie++] = rt, Re[Ie++] = lt, Re[Ie++] = Qt, Qt = e;
  var r = rt;
  e = lt;
  var l = 32 - We(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - We(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, rt = 1 << 32 - We(t) + l | n << l | r, lt = o + e;
  } else rt = 1 << o | n << l | r, lt = e;
}
function Zi(e) {
  e.return !== null && (Dt(e, 1), oc(e, 1, 0));
}
function Ji(e) {
  for (; e === wl; ) wl = an[--cn], an[cn] = null, Sl = an[--cn], an[cn] = null;
  for (; e === Qt; ) Qt = Re[--Ie], Re[Ie] = null, lt = Re[--Ie], Re[Ie] = null, rt = Re[--Ie], Re[Ie] = null;
}
var Te = null, _e = null, Y = !1, Ve = null;
function ic(e, t) {
  var n = Me(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function is(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Te = e, _e = Et(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Te = e, _e = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Qt !== null ? { id: rt, overflow: lt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Me(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Te = e, _e = null, !0) : !1;
    default:
      return !1;
  }
}
function si(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ai(e) {
  if (Y) {
    var t = _e;
    if (t) {
      var n = t;
      if (!is(e, t)) {
        if (si(e)) throw Error(P(418));
        t = Et(n.nextSibling);
        var r = Te;
        t && is(e, t) ? ic(r, n) : (e.flags = e.flags & -4097 | 2, Y = !1, Te = e);
      }
    } else {
      if (si(e)) throw Error(P(418));
      e.flags = e.flags & -4097 | 2, Y = !1, Te = e;
    }
  }
}
function us(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Te = e;
}
function Ur(e) {
  if (e !== Te) return !1;
  if (!Y) return us(e), Y = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !li(e.type, e.memoizedProps)), t && (t = _e)) {
    if (si(e)) throw uc(), Error(P(418));
    for (; t; ) ic(e, t), t = Et(t.nextSibling);
  }
  if (us(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(P(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              _e = Et(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      _e = null;
    }
  } else _e = Te ? Et(e.stateNode.nextSibling) : null;
  return !0;
}
function uc() {
  for (var e = _e; e; ) e = Et(e.nextSibling);
}
function Cn() {
  _e = Te = null, Y = !1;
}
function qi(e) {
  Ve === null ? Ve = [e] : Ve.push(e);
}
var _p = ft.ReactCurrentBatchConfig;
function Dn(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(P(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(P(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var u = l.refs;
        i === null ? delete u[o] : u[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(P(284));
    if (!n._owner) throw Error(P(290, e));
  }
  return e;
}
function Hr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(P(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ss(e) {
  var t = e._init;
  return t(e._payload);
}
function sc(e) {
  function t(f, c) {
    if (e) {
      var d = f.deletions;
      d === null ? (f.deletions = [c], f.flags |= 16) : d.push(c);
    }
  }
  function n(f, c) {
    if (!e) return null;
    for (; c !== null; ) t(f, c), c = c.sibling;
    return null;
  }
  function r(f, c) {
    for (f = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? f.set(c.key, c) : f.set(c.index, c), c = c.sibling;
    return f;
  }
  function l(f, c) {
    return f = jt(f, c), f.index = 0, f.sibling = null, f;
  }
  function o(f, c, d) {
    return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < c ? (f.flags |= 2, c) : d) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function u(f, c, d, v) {
    return c === null || c.tag !== 6 ? (c = _o(d, f.mode, v), c.return = f, c) : (c = l(c, d), c.return = f, c);
  }
  function s(f, c, d, v) {
    var E = d.type;
    return E === nn ? h(f, c, d.props.children, v, d.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === mt && ss(E) === c.type) ? (v = l(c, d.props), v.ref = Dn(f, c, d), v.return = f, v) : (v = ul(d.type, d.key, d.props, null, f.mode, v), v.ref = Dn(f, c, d), v.return = f, v);
  }
  function a(f, c, d, v) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== d.containerInfo || c.stateNode.implementation !== d.implementation ? (c = To(d, f.mode, v), c.return = f, c) : (c = l(c, d.children || []), c.return = f, c);
  }
  function h(f, c, d, v, E) {
    return c === null || c.tag !== 7 ? (c = Vt(d, f.mode, v, E), c.return = f, c) : (c = l(c, d), c.return = f, c);
  }
  function m(f, c, d) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = _o("" + c, f.mode, d), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Fr:
          return d = ul(c.type, c.key, c.props, null, f.mode, d), d.ref = Dn(f, null, c), d.return = f, d;
        case tn:
          return c = To(c, f.mode, d), c.return = f, c;
        case mt:
          var v = c._init;
          return m(f, v(c._payload), d);
      }
      if (Hn(c) || On(c)) return c = Vt(c, f.mode, d, null), c.return = f, c;
      Hr(f, c);
    }
    return null;
  }
  function p(f, c, d, v) {
    var E = c !== null ? c.key : null;
    if (typeof d == "string" && d !== "" || typeof d == "number") return E !== null ? null : u(f, c, "" + d, v);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Fr:
          return d.key === E ? s(f, c, d, v) : null;
        case tn:
          return d.key === E ? a(f, c, d, v) : null;
        case mt:
          return E = d._init, p(
            f,
            c,
            E(d._payload),
            v
          );
      }
      if (Hn(d) || On(d)) return E !== null ? null : h(f, c, d, v, null);
      Hr(f, d);
    }
    return null;
  }
  function y(f, c, d, v, E) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return f = f.get(d) || null, u(c, f, "" + v, E);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Fr:
          return f = f.get(v.key === null ? d : v.key) || null, s(c, f, v, E);
        case tn:
          return f = f.get(v.key === null ? d : v.key) || null, a(c, f, v, E);
        case mt:
          var S = v._init;
          return y(f, c, d, S(v._payload), E);
      }
      if (Hn(v) || On(v)) return f = f.get(d) || null, h(c, f, v, E, null);
      Hr(c, v);
    }
    return null;
  }
  function w(f, c, d, v) {
    for (var E = null, S = null, g = c, z = c = 0, R = null; g !== null && z < d.length; z++) {
      g.index > z ? (R = g, g = null) : R = g.sibling;
      var x = p(f, g, d[z], v);
      if (x === null) {
        g === null && (g = R);
        break;
      }
      e && g && x.alternate === null && t(f, g), c = o(x, c, z), S === null ? E = x : S.sibling = x, S = x, g = R;
    }
    if (z === d.length) return n(f, g), Y && Dt(f, z), E;
    if (g === null) {
      for (; z < d.length; z++) g = m(f, d[z], v), g !== null && (c = o(g, c, z), S === null ? E = g : S.sibling = g, S = g);
      return Y && Dt(f, z), E;
    }
    for (g = r(f, g); z < d.length; z++) R = y(g, f, z, d[z], v), R !== null && (e && R.alternate !== null && g.delete(R.key === null ? z : R.key), c = o(R, c, z), S === null ? E = R : S.sibling = R, S = R);
    return e && g.forEach(function(q) {
      return t(f, q);
    }), Y && Dt(f, z), E;
  }
  function k(f, c, d, v) {
    var E = On(d);
    if (typeof E != "function") throw Error(P(150));
    if (d = E.call(d), d == null) throw Error(P(151));
    for (var S = E = null, g = c, z = c = 0, R = null, x = d.next(); g !== null && !x.done; z++, x = d.next()) {
      g.index > z ? (R = g, g = null) : R = g.sibling;
      var q = p(f, g, x.value, v);
      if (q === null) {
        g === null && (g = R);
        break;
      }
      e && g && q.alternate === null && t(f, g), c = o(q, c, z), S === null ? E = q : S.sibling = q, S = q, g = R;
    }
    if (x.done) return n(
      f,
      g
    ), Y && Dt(f, z), E;
    if (g === null) {
      for (; !x.done; z++, x = d.next()) x = m(f, x.value, v), x !== null && (c = o(x, c, z), S === null ? E = x : S.sibling = x, S = x);
      return Y && Dt(f, z), E;
    }
    for (g = r(f, g); !x.done; z++, x = d.next()) x = y(g, f, z, x.value, v), x !== null && (e && x.alternate !== null && g.delete(x.key === null ? z : x.key), c = o(x, c, z), S === null ? E = x : S.sibling = x, S = x);
    return e && g.forEach(function(X) {
      return t(f, X);
    }), Y && Dt(f, z), E;
  }
  function N(f, c, d, v) {
    if (typeof d == "object" && d !== null && d.type === nn && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Fr:
          e: {
            for (var E = d.key, S = c; S !== null; ) {
              if (S.key === E) {
                if (E = d.type, E === nn) {
                  if (S.tag === 7) {
                    n(f, S.sibling), c = l(S, d.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (S.elementType === E || typeof E == "object" && E !== null && E.$$typeof === mt && ss(E) === S.type) {
                  n(f, S.sibling), c = l(S, d.props), c.ref = Dn(f, S, d), c.return = f, f = c;
                  break e;
                }
                n(f, S);
                break;
              } else t(f, S);
              S = S.sibling;
            }
            d.type === nn ? (c = Vt(d.props.children, f.mode, v, d.key), c.return = f, f = c) : (v = ul(d.type, d.key, d.props, null, f.mode, v), v.ref = Dn(f, c, d), v.return = f, f = v);
          }
          return i(f);
        case tn:
          e: {
            for (S = d.key; c !== null; ) {
              if (c.key === S) if (c.tag === 4 && c.stateNode.containerInfo === d.containerInfo && c.stateNode.implementation === d.implementation) {
                n(f, c.sibling), c = l(c, d.children || []), c.return = f, f = c;
                break e;
              } else {
                n(f, c);
                break;
              }
              else t(f, c);
              c = c.sibling;
            }
            c = To(d, f.mode, v), c.return = f, f = c;
          }
          return i(f);
        case mt:
          return S = d._init, N(f, c, S(d._payload), v);
      }
      if (Hn(d)) return w(f, c, d, v);
      if (On(d)) return k(f, c, d, v);
      Hr(f, d);
    }
    return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, c !== null && c.tag === 6 ? (n(f, c.sibling), c = l(c, d), c.return = f, f = c) : (n(f, c), c = _o(d, f.mode, v), c.return = f, f = c), i(f)) : n(f, c);
  }
  return N;
}
var Pn = sc(!0), ac = sc(!1), xl = Ot(null), kl = null, fn = null, bi = null;
function eu() {
  bi = fn = kl = null;
}
function tu(e) {
  var t = xl.current;
  K(xl), e._currentValue = t;
}
function ci(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function wn(e, t) {
  kl = e, bi = fn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (xe = !0), e.firstContext = null);
}
function Ae(e) {
  var t = e._currentValue;
  if (bi !== e) if (e = { context: e, memoizedValue: t, next: null }, fn === null) {
    if (kl === null) throw Error(P(308));
    fn = e, kl.dependencies = { lanes: 0, firstContext: e };
  } else fn = fn.next = e;
  return t;
}
var Bt = null;
function nu(e) {
  Bt === null ? Bt = [e] : Bt.push(e);
}
function cc(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, nu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, at(e, r);
}
function at(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var ht = !1;
function ru(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function fc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function it(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Ct(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, $ & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, at(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, nu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, at(e, n);
}
function tl(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Hi(e, n);
  }
}
function as(e, t) {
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
function El(e, t, n, r) {
  var l = e.updateQueue;
  ht = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
  if (u !== null) {
    l.shared.pending = null;
    var s = u, a = s.next;
    s.next = null, i === null ? o = a : i.next = a, i = s;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, u = h.lastBaseUpdate, u !== i && (u === null ? h.firstBaseUpdate = a : u.next = a, h.lastBaseUpdate = s));
  }
  if (o !== null) {
    var m = l.baseState;
    i = 0, h = a = s = null, u = o;
    do {
      var p = u.lane, y = u.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = {
          eventTime: y,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var w = e, k = u;
          switch (p = t, y = n, k.tag) {
            case 1:
              if (w = k.payload, typeof w == "function") {
                m = w.call(y, m, p);
                break e;
              }
              m = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = k.payload, p = typeof w == "function" ? w.call(y, m, p) : w, p == null) break e;
              m = J({}, m, p);
              break e;
            case 2:
              ht = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [u] : p.push(u));
      } else y = { eventTime: y, lane: p, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, h === null ? (a = h = y, s = m) : h = h.next = y, i |= p;
      if (u = u.next, u === null) {
        if (u = l.shared.pending, u === null) break;
        p = u, u = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (h === null && (s = m), l.baseState = s, l.firstBaseUpdate = a, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Xt |= i, e.lanes = i, e.memoizedState = m;
  }
}
function cs(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(P(191, l));
      l.call(r);
    }
  }
}
var Nr = {}, be = Ot(Nr), mr = Ot(Nr), hr = Ot(Nr);
function Ut(e) {
  if (e === Nr) throw Error(P(174));
  return e;
}
function lu(e, t) {
  switch (W(hr, t), W(mr, e), W(be, Nr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Wo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Wo(t, e);
  }
  K(be), W(be, t);
}
function Nn() {
  K(be), K(mr), K(hr);
}
function dc(e) {
  Ut(hr.current);
  var t = Ut(be.current), n = Wo(t, e.type);
  t !== n && (W(mr, e), W(be, n));
}
function ou(e) {
  mr.current === e && (K(be), K(mr));
}
var G = Ot(0);
function Cl(e) {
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
var ko = [];
function iu() {
  for (var e = 0; e < ko.length; e++) ko[e]._workInProgressVersionPrimary = null;
  ko.length = 0;
}
var nl = ft.ReactCurrentDispatcher, Eo = ft.ReactCurrentBatchConfig, Kt = 0, Z = null, re = null, ie = null, Pl = !1, qn = !1, vr = 0, Tp = 0;
function fe() {
  throw Error(P(321));
}
function uu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Ke(e[n], t[n])) return !1;
  return !0;
}
function su(e, t, n, r, l, o) {
  if (Kt = o, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, nl.current = e === null || e.memoizedState === null ? Lp : Rp, e = n(r, l), qn) {
    o = 0;
    do {
      if (qn = !1, vr = 0, 25 <= o) throw Error(P(301));
      o += 1, ie = re = null, t.updateQueue = null, nl.current = Ip, e = n(r, l);
    } while (qn);
  }
  if (nl.current = Nl, t = re !== null && re.next !== null, Kt = 0, ie = re = Z = null, Pl = !1, t) throw Error(P(300));
  return e;
}
function au() {
  var e = vr !== 0;
  return vr = 0, e;
}
function Ge() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ie === null ? Z.memoizedState = ie = e : ie = ie.next = e, ie;
}
function $e() {
  if (re === null) {
    var e = Z.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = re.next;
  var t = ie === null ? Z.memoizedState : ie.next;
  if (t !== null) ie = t, re = e;
  else {
    if (e === null) throw Error(P(310));
    re = e, e = { memoizedState: re.memoizedState, baseState: re.baseState, baseQueue: re.baseQueue, queue: re.queue, next: null }, ie === null ? Z.memoizedState = ie = e : ie = ie.next = e;
  }
  return ie;
}
function gr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Co(e) {
  var t = $e(), n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = re, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var u = i = null, s = null, a = o;
    do {
      var h = a.lane;
      if ((Kt & h) === h) s !== null && (s = s.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var m = {
          lane: h,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        s === null ? (u = s = m, i = r) : s = s.next = m, Z.lanes |= h, Xt |= h;
      }
      a = a.next;
    } while (a !== null && a !== o);
    s === null ? i = r : s.next = u, Ke(r, t.memoizedState) || (xe = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Z.lanes |= o, Xt |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Po(e) {
  var t = $e(), n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    Ke(o, t.memoizedState) || (xe = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function pc() {
}
function mc(e, t) {
  var n = Z, r = $e(), l = t(), o = !Ke(r.memoizedState, l);
  if (o && (r.memoizedState = l, xe = !0), r = r.queue, cu(gc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ie !== null && ie.memoizedState.tag & 1) {
    if (n.flags |= 2048, yr(9, vc.bind(null, n, r, l, t), void 0, null), ue === null) throw Error(P(349));
    Kt & 30 || hc(n, t, l);
  }
  return l;
}
function hc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Z.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Z.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function vc(e, t, n, r) {
  t.value = n, t.getSnapshot = r, yc(t) && wc(e);
}
function gc(e, t, n) {
  return n(function() {
    yc(t) && wc(e);
  });
}
function yc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ke(e, n);
  } catch {
    return !0;
  }
}
function wc(e) {
  var t = at(e, 1);
  t !== null && Qe(t, e, 1, -1);
}
function fs(e) {
  var t = Ge();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: gr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Op.bind(null, Z, e), [t.memoizedState, e];
}
function yr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Z.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Z.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Sc() {
  return $e().memoizedState;
}
function rl(e, t, n, r) {
  var l = Ge();
  Z.flags |= e, l.memoizedState = yr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Xl(e, t, n, r) {
  var l = $e();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (re !== null) {
    var i = re.memoizedState;
    if (o = i.destroy, r !== null && uu(r, i.deps)) {
      l.memoizedState = yr(t, n, o, r);
      return;
    }
  }
  Z.flags |= e, l.memoizedState = yr(1 | t, n, o, r);
}
function ds(e, t) {
  return rl(8390656, 8, e, t);
}
function cu(e, t) {
  return Xl(2048, 8, e, t);
}
function xc(e, t) {
  return Xl(4, 2, e, t);
}
function kc(e, t) {
  return Xl(4, 4, e, t);
}
function Ec(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Cc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Xl(4, 4, Ec.bind(null, t, e), n);
}
function fu() {
}
function Pc(e, t) {
  var n = $e();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && uu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Nc(e, t) {
  var n = $e();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && uu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function jc(e, t, n) {
  return Kt & 21 ? (Ke(n, t) || (n = Oa(), Z.lanes |= n, Xt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, xe = !0), e.memoizedState = n);
}
function zp(e, t) {
  var n = U;
  U = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Eo.transition;
  Eo.transition = {};
  try {
    e(!1), t();
  } finally {
    U = n, Eo.transition = r;
  }
}
function _c() {
  return $e().memoizedState;
}
function Fp(e, t, n) {
  var r = Nt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Tc(e)) zc(t, n);
  else if (n = cc(e, t, n, r), n !== null) {
    var l = ve();
    Qe(n, e, r, l), Fc(n, t, r);
  }
}
function Op(e, t, n) {
  var r = Nt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Tc(e)) zc(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, u = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = u, Ke(u, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, nu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = cc(e, t, l, r), n !== null && (l = ve(), Qe(n, e, r, l), Fc(n, t, r));
  }
}
function Tc(e) {
  var t = e.alternate;
  return e === Z || t !== null && t === Z;
}
function zc(e, t) {
  qn = Pl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Fc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Hi(e, n);
  }
}
var Nl = { readContext: Ae, useCallback: fe, useContext: fe, useEffect: fe, useImperativeHandle: fe, useInsertionEffect: fe, useLayoutEffect: fe, useMemo: fe, useReducer: fe, useRef: fe, useState: fe, useDebugValue: fe, useDeferredValue: fe, useTransition: fe, useMutableSource: fe, useSyncExternalStore: fe, useId: fe, unstable_isNewReconciler: !1 }, Lp = { readContext: Ae, useCallback: function(e, t) {
  return Ge().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ae, useEffect: ds, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, rl(
    4194308,
    4,
    Ec.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return rl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return rl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ge();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ge();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Fp.bind(null, Z, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ge();
  return e = { current: e }, t.memoizedState = e;
}, useState: fs, useDebugValue: fu, useDeferredValue: function(e) {
  return Ge().memoizedState = e;
}, useTransition: function() {
  var e = fs(!1), t = e[0];
  return e = zp.bind(null, e[1]), Ge().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Z, l = Ge();
  if (Y) {
    if (n === void 0) throw Error(P(407));
    n = n();
  } else {
    if (n = t(), ue === null) throw Error(P(349));
    Kt & 30 || hc(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, ds(gc.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, yr(9, vc.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Ge(), t = ue.identifierPrefix;
  if (Y) {
    var n = lt, r = rt;
    n = (r & ~(1 << 32 - We(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Tp++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Rp = {
  readContext: Ae,
  useCallback: Pc,
  useContext: Ae,
  useEffect: cu,
  useImperativeHandle: Cc,
  useInsertionEffect: xc,
  useLayoutEffect: kc,
  useMemo: Nc,
  useReducer: Co,
  useRef: Sc,
  useState: function() {
    return Co(gr);
  },
  useDebugValue: fu,
  useDeferredValue: function(e) {
    var t = $e();
    return jc(t, re.memoizedState, e);
  },
  useTransition: function() {
    var e = Co(gr)[0], t = $e().memoizedState;
    return [e, t];
  },
  useMutableSource: pc,
  useSyncExternalStore: mc,
  useId: _c,
  unstable_isNewReconciler: !1
}, Ip = { readContext: Ae, useCallback: Pc, useContext: Ae, useEffect: cu, useImperativeHandle: Cc, useInsertionEffect: xc, useLayoutEffect: kc, useMemo: Nc, useReducer: Po, useRef: Sc, useState: function() {
  return Po(gr);
}, useDebugValue: fu, useDeferredValue: function(e) {
  var t = $e();
  return re === null ? t.memoizedState = e : jc(t, re.memoizedState, e);
}, useTransition: function() {
  var e = Po(gr)[0], t = $e().memoizedState;
  return [e, t];
}, useMutableSource: pc, useSyncExternalStore: mc, useId: _c, unstable_isNewReconciler: !1 };
function Ue(e, t) {
  if (e && e.defaultProps) {
    t = J({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function fi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Yl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Zt(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ve(), l = Nt(e), o = it(r, l);
  o.payload = t, n != null && (o.callback = n), t = Ct(e, o, l), t !== null && (Qe(t, e, l, r), tl(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ve(), l = Nt(e), o = it(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Ct(e, o, l), t !== null && (Qe(t, e, l, r), tl(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ve(), r = Nt(e), l = it(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Ct(e, l, r), t !== null && (Qe(t, e, r, n), tl(t, e, r));
} };
function ps(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !cr(n, r) || !cr(l, o) : !0;
}
function Oc(e, t, n) {
  var r = !1, l = zt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Ae(o) : (l = Ee(t) ? Wt : me.current, r = t.contextTypes, o = (r = r != null) ? En(e, l) : zt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Yl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function ms(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Yl.enqueueReplaceState(t, t.state, null);
}
function di(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, ru(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = Ae(o) : (o = Ee(t) ? Wt : me.current, l.context = En(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (fi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Yl.enqueueReplaceState(l, l.state, null), El(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function jn(e, t) {
  try {
    var n = "", r = t;
    do
      n += ad(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function No(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function pi(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Mp = typeof WeakMap == "function" ? WeakMap : Map;
function Lc(e, t, n) {
  n = it(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    _l || (_l = !0, Ei = r), pi(e, t);
  }, n;
}
function Rc(e, t, n) {
  n = it(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      pi(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    pi(e, t), typeof r != "function" && (Pt === null ? Pt = /* @__PURE__ */ new Set([this]) : Pt.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function hs(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Mp();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Zp.bind(null, e, t, n), t.then(e, e));
}
function vs(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function gs(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = it(-1, 1), t.tag = 2, Ct(n, t, 1))), n.lanes |= 1), e);
}
var Dp = ft.ReactCurrentOwner, xe = !1;
function he(e, t, n, r) {
  t.child = e === null ? ac(t, null, n, r) : Pn(t, e.child, n, r);
}
function ys(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return wn(t, l), r = su(e, t, n, r, o, l), n = au(), e !== null && !xe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, ct(e, t, l)) : (Y && n && Zi(t), t.flags |= 1, he(e, t, r, l), t.child);
}
function ws(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !wu(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Ic(e, t, o, r, l)) : (e = ul(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : cr, n(i, r) && e.ref === t.ref) return ct(e, t, l);
  }
  return t.flags |= 1, e = jt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Ic(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (cr(o, r) && e.ref === t.ref) if (xe = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (xe = !0);
    else return t.lanes = e.lanes, ct(e, t, l);
  }
  return mi(e, t, n, r, l);
}
function Mc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, W(pn, Ne), Ne |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, W(pn, Ne), Ne |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, W(pn, Ne), Ne |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, W(pn, Ne), Ne |= r;
  return he(e, t, l, n), t.child;
}
function Dc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function mi(e, t, n, r, l) {
  var o = Ee(n) ? Wt : me.current;
  return o = En(t, o), wn(t, l), n = su(e, t, n, r, o, l), r = au(), e !== null && !xe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, ct(e, t, l)) : (Y && r && Zi(t), t.flags |= 1, he(e, t, n, l), t.child);
}
function Ss(e, t, n, r, l) {
  if (Ee(n)) {
    var o = !0;
    yl(t);
  } else o = !1;
  if (wn(t, l), t.stateNode === null) ll(e, t), Oc(t, n, r), di(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, u = t.memoizedProps;
    i.props = u;
    var s = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = Ae(a) : (a = Ee(n) ? Wt : me.current, a = En(t, a));
    var h = n.getDerivedStateFromProps, m = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    m || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== a) && ms(t, i, r, a), ht = !1;
    var p = t.memoizedState;
    i.state = p, El(t, r, i, l), s = t.memoizedState, u !== r || p !== s || ke.current || ht ? (typeof h == "function" && (fi(t, n, h, r), s = t.memoizedState), (u = ht || ps(t, n, u, r, p, s, a)) ? (m || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = a, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, fc(e, t), u = t.memoizedProps, a = t.type === t.elementType ? u : Ue(t.type, u), i.props = a, m = t.pendingProps, p = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = Ae(s) : (s = Ee(n) ? Wt : me.current, s = En(t, s));
    var y = n.getDerivedStateFromProps;
    (h = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== m || p !== s) && ms(t, i, r, s), ht = !1, p = t.memoizedState, i.state = p, El(t, r, i, l);
    var w = t.memoizedState;
    u !== m || p !== w || ke.current || ht ? (typeof y == "function" && (fi(t, n, y, r), w = t.memoizedState), (a = ht || ps(t, n, a, r, p, w, s) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, w, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, w, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), i.props = r, i.state = w, i.context = s, r = a) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return hi(e, t, n, r, o, l);
}
function hi(e, t, n, r, l, o) {
  Dc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && os(t, n, !1), ct(e, t, o);
  r = t.stateNode, Dp.current = t;
  var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Pn(t, e.child, null, o), t.child = Pn(t, null, u, o)) : he(e, t, u, o), t.memoizedState = r.state, l && os(t, n, !0), t.child;
}
function Ac(e) {
  var t = e.stateNode;
  t.pendingContext ? ls(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ls(e, t.context, !1), lu(e, t.containerInfo);
}
function xs(e, t, n, r, l) {
  return Cn(), qi(l), t.flags |= 256, he(e, t, n, r), t.child;
}
var vi = { dehydrated: null, treeContext: null, retryLane: 0 };
function gi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function $c(e, t, n) {
  var r = t.pendingProps, l = G.current, o = !1, i = (t.flags & 128) !== 0, u;
  if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), W(G, l & 1), e === null)
    return ai(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Jl(i, r, 0, null), e = Vt(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = gi(n), t.memoizedState = vi, e) : du(t, i));
  if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Ap(e, t, i, r, u, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = jt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = jt(u, o) : (o = Vt(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? gi(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = vi, r;
  }
  return o = e.child, e = o.sibling, r = jt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function du(e, t) {
  return t = Jl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Vr(e, t, n, r) {
  return r !== null && qi(r), Pn(t, e.child, null, n), e = du(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Ap(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = No(Error(P(422))), Vr(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Jl({ mode: "visible", children: r.children }, l, 0, null), o = Vt(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Pn(t, e.child, null, i), t.child.memoizedState = gi(i), t.memoizedState = vi, o);
  if (!(t.mode & 1)) return Vr(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
    return r = u, o = Error(P(419)), r = No(o, r, void 0), Vr(e, t, i, r);
  }
  if (u = (i & e.childLanes) !== 0, xe || u) {
    if (r = ue, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, at(e, l), Qe(r, e, l, -1));
    }
    return yu(), r = No(Error(P(421))), Vr(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Jp.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, _e = Et(l.nextSibling), Te = t, Y = !0, Ve = null, e !== null && (Re[Ie++] = rt, Re[Ie++] = lt, Re[Ie++] = Qt, rt = e.id, lt = e.overflow, Qt = t), t = du(t, r.children), t.flags |= 4096, t);
}
function ks(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), ci(e.return, t, n);
}
function jo(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Bc(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (he(e, t, r.children, n), r = G.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && ks(e, n, t);
      else if (e.tag === 19) ks(e, n, t);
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
  if (W(G, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Cl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), jo(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Cl(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      jo(t, !0, n, null, o);
      break;
    case "together":
      jo(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function ll(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function ct(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Xt |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(P(153));
  if (t.child !== null) {
    for (e = t.child, n = jt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = jt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function $p(e, t, n) {
  switch (t.tag) {
    case 3:
      Ac(t), Cn();
      break;
    case 5:
      dc(t);
      break;
    case 1:
      Ee(t.type) && yl(t);
      break;
    case 4:
      lu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      W(xl, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (W(G, G.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? $c(e, t, n) : (W(G, G.current & 1), e = ct(e, t, n), e !== null ? e.sibling : null);
      W(G, G.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Bc(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), W(G, G.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Mc(e, t, n);
  }
  return ct(e, t, n);
}
var Uc, yi, Hc, Vc;
Uc = function(e, t) {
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
yi = function() {
};
Hc = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Ut(be.current);
    var o = null;
    switch (n) {
      case "input":
        l = Bo(e, l), r = Bo(e, r), o = [];
        break;
      case "select":
        l = J({}, l, { value: void 0 }), r = J({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Vo(e, l), r = Vo(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = vl);
    }
    Qo(n, r);
    var i;
    n = null;
    for (a in l) if (!r.hasOwnProperty(a) && l.hasOwnProperty(a) && l[a] != null) if (a === "style") {
      var u = l[a];
      for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (rr.hasOwnProperty(a) ? o || (o = []) : (o = o || []).push(a, null));
    for (a in r) {
      var s = r[a];
      if (u = l != null ? l[a] : void 0, r.hasOwnProperty(a) && s !== u && (s != null || u != null)) if (a === "style") if (u) {
        for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        a,
        n
      )), n = s;
      else a === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(a, s)) : a === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(a, "" + s) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (rr.hasOwnProperty(a) ? (s != null && a === "onScroll" && Q("scroll", e), o || u === s || (o = [])) : (o = o || []).push(a, s));
    }
    n && (o = o || []).push("style", n);
    var a = o;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Vc = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function An(e, t) {
  if (!Y) switch (e.tailMode) {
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
function de(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Bp(e, t, n) {
  var r = t.pendingProps;
  switch (Ji(t), t.tag) {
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
      return de(t), null;
    case 1:
      return Ee(t.type) && gl(), de(t), null;
    case 3:
      return r = t.stateNode, Nn(), K(ke), K(me), iu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ur(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ve !== null && (Ni(Ve), Ve = null))), yi(e, t), de(t), null;
    case 5:
      ou(t);
      var l = Ut(hr.current);
      if (n = t.type, e !== null && t.stateNode != null) Hc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(P(166));
          return de(t), null;
        }
        if (e = Ut(be.current), Ur(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[Je] = t, r[pr] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              Q("cancel", r), Q("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              Q("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Wn.length; l++) Q(Wn[l], r);
              break;
            case "source":
              Q("error", r);
              break;
            case "img":
            case "image":
            case "link":
              Q(
                "error",
                r
              ), Q("load", r);
              break;
            case "details":
              Q("toggle", r);
              break;
            case "input":
              Fu(r, o), Q("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Q("invalid", r);
              break;
            case "textarea":
              Lu(r, o), Q("invalid", r);
          }
          Qo(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var u = o[i];
            i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && Br(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && Br(
              r.textContent,
              u,
              e
            ), l = ["children", "" + u]) : rr.hasOwnProperty(i) && u != null && i === "onScroll" && Q("scroll", r);
          }
          switch (n) {
            case "input":
              Or(r), Ou(r, o, !0);
              break;
            case "textarea":
              Or(r), Ru(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = vl);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ga(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Je] = t, e[pr] = r, Uc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Ko(n, r), n) {
              case "dialog":
                Q("cancel", e), Q("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                Q("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Wn.length; l++) Q(Wn[l], e);
                l = r;
                break;
              case "source":
                Q("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                Q(
                  "error",
                  e
                ), Q("load", e), l = r;
                break;
              case "details":
                Q("toggle", e), l = r;
                break;
              case "input":
                Fu(e, r), l = Bo(e, r), Q("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = J({}, r, { value: void 0 }), Q("invalid", e);
                break;
              case "textarea":
                Lu(e, r), l = Vo(e, r), Q("invalid", e);
                break;
              default:
                l = r;
            }
            Qo(n, l), u = l;
            for (o in u) if (u.hasOwnProperty(o)) {
              var s = u[o];
              o === "style" ? Sa(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && ya(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && lr(e, s) : typeof s == "number" && lr(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (rr.hasOwnProperty(o) ? s != null && o === "onScroll" && Q("scroll", e) : s != null && Mi(e, o, s, i));
            }
            switch (n) {
              case "input":
                Or(e), Ou(e, r, !1);
                break;
              case "textarea":
                Or(e), Ru(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Tt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? hn(e, !!r.multiple, o, !1) : r.defaultValue != null && hn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = vl);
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
      return de(t), null;
    case 6:
      if (e && t.stateNode != null) Vc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(P(166));
        if (n = Ut(hr.current), Ut(be.current), Ur(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Je] = t, (o = r.nodeValue !== n) && (e = Te, e !== null)) switch (e.tag) {
            case 3:
              Br(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Br(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Je] = t, t.stateNode = r;
      }
      return de(t), null;
    case 13:
      if (K(G), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (Y && _e !== null && t.mode & 1 && !(t.flags & 128)) uc(), Cn(), t.flags |= 98560, o = !1;
        else if (o = Ur(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(P(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(P(317));
            o[Je] = t;
          } else Cn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          de(t), o = !1;
        } else Ve !== null && (Ni(Ve), Ve = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || G.current & 1 ? le === 0 && (le = 3) : yu())), t.updateQueue !== null && (t.flags |= 4), de(t), null);
    case 4:
      return Nn(), yi(e, t), e === null && fr(t.stateNode.containerInfo), de(t), null;
    case 10:
      return tu(t.type._context), de(t), null;
    case 17:
      return Ee(t.type) && gl(), de(t), null;
    case 19:
      if (K(G), o = t.memoizedState, o === null) return de(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) An(o, !1);
      else {
        if (le !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Cl(e), i !== null) {
            for (t.flags |= 128, An(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return W(G, G.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && ee() > _n && (t.flags |= 128, r = !0, An(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Cl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), An(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !Y) return de(t), null;
        } else 2 * ee() - o.renderingStartTime > _n && n !== 1073741824 && (t.flags |= 128, r = !0, An(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ee(), t.sibling = null, n = G.current, W(G, r ? n & 1 | 2 : n & 1), t) : (de(t), null);
    case 22:
    case 23:
      return gu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ne & 1073741824 && (de(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : de(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(P(156, t.tag));
}
function Up(e, t) {
  switch (Ji(t), t.tag) {
    case 1:
      return Ee(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Nn(), K(ke), K(me), iu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ou(t), null;
    case 13:
      if (K(G), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(P(340));
        Cn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return K(G), null;
    case 4:
      return Nn(), null;
    case 10:
      return tu(t.type._context), null;
    case 22:
    case 23:
      return gu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Wr = !1, pe = !1, Hp = typeof WeakSet == "function" ? WeakSet : Set, T = null;
function dn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    b(e, t, r);
  }
  else n.current = null;
}
function wi(e, t, n) {
  try {
    n();
  } catch (r) {
    b(e, t, r);
  }
}
var Es = !1;
function Vp(e, t) {
  if (ni = pl, e = Ya(), Gi(e)) {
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
        var i = 0, u = -1, s = -1, a = 0, h = 0, m = e, p = null;
        t: for (; ; ) {
          for (var y; m !== n || l !== 0 && m.nodeType !== 3 || (u = i + l), m !== o || r !== 0 && m.nodeType !== 3 || (s = i + r), m.nodeType === 3 && (i += m.nodeValue.length), (y = m.firstChild) !== null; )
            p = m, m = y;
          for (; ; ) {
            if (m === e) break t;
            if (p === n && ++a === l && (u = i), p === o && ++h === r && (s = i), (y = m.nextSibling) !== null) break;
            m = p, p = m.parentNode;
          }
          m = y;
        }
        n = u === -1 || s === -1 ? null : { start: u, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ri = { focusedElem: e, selectionRange: n }, pl = !1, T = t; T !== null; ) if (t = T, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, T = e;
  else for (; T !== null; ) {
    t = T;
    try {
      var w = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (w !== null) {
            var k = w.memoizedProps, N = w.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? k : Ue(t.type, k), N);
            f.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var d = t.stateNode.containerInfo;
          d.nodeType === 1 ? d.textContent = "" : d.nodeType === 9 && d.documentElement && d.removeChild(d.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(P(163));
      }
    } catch (v) {
      b(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, T = e;
      break;
    }
    T = t.return;
  }
  return w = Es, Es = !1, w;
}
function bn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && wi(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Gl(e, t) {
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
function Si(e) {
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
function Wc(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Wc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Je], delete t[pr], delete t[ii], delete t[Pp], delete t[Np])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Qc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Cs(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Qc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function xi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vl));
  else if (r !== 4 && (e = e.child, e !== null)) for (xi(e, t, n), e = e.sibling; e !== null; ) xi(e, t, n), e = e.sibling;
}
function ki(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ki(e, t, n), e = e.sibling; e !== null; ) ki(e, t, n), e = e.sibling;
}
var se = null, He = !1;
function pt(e, t, n) {
  for (n = n.child; n !== null; ) Kc(e, t, n), n = n.sibling;
}
function Kc(e, t, n) {
  if (qe && typeof qe.onCommitFiberUnmount == "function") try {
    qe.onCommitFiberUnmount(Ul, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      pe || dn(n, t);
    case 6:
      var r = se, l = He;
      se = null, pt(e, t, n), se = r, He = l, se !== null && (He ? (e = se, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : se.removeChild(n.stateNode));
      break;
    case 18:
      se !== null && (He ? (e = se, n = n.stateNode, e.nodeType === 8 ? So(e.parentNode, n) : e.nodeType === 1 && So(e, n), sr(e)) : So(se, n.stateNode));
      break;
    case 4:
      r = se, l = He, se = n.stateNode.containerInfo, He = !0, pt(e, t, n), se = r, He = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!pe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && wi(n, t, i), l = l.next;
        } while (l !== r);
      }
      pt(e, t, n);
      break;
    case 1:
      if (!pe && (dn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (u) {
        b(n, t, u);
      }
      pt(e, t, n);
      break;
    case 21:
      pt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (pe = (r = pe) || n.memoizedState !== null, pt(e, t, n), pe = r) : pt(e, t, n);
      break;
    default:
      pt(e, t, n);
  }
}
function Ps(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Hp()), t.forEach(function(r) {
      var l = qp.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function Be(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, u = i;
      e: for (; u !== null; ) {
        switch (u.tag) {
          case 5:
            se = u.stateNode, He = !1;
            break e;
          case 3:
            se = u.stateNode.containerInfo, He = !0;
            break e;
          case 4:
            se = u.stateNode.containerInfo, He = !0;
            break e;
        }
        u = u.return;
      }
      if (se === null) throw Error(P(160));
      Kc(o, i, l), se = null, He = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (a) {
      b(l, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Xc(t, e), t = t.sibling;
}
function Xc(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Be(t, e), Ye(e), r & 4) {
        try {
          bn(3, e, e.return), Gl(3, e);
        } catch (k) {
          b(e, e.return, k);
        }
        try {
          bn(5, e, e.return);
        } catch (k) {
          b(e, e.return, k);
        }
      }
      break;
    case 1:
      Be(t, e), Ye(e), r & 512 && n !== null && dn(n, n.return);
      break;
    case 5:
      if (Be(t, e), Ye(e), r & 512 && n !== null && dn(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          lr(l, "");
        } catch (k) {
          b(e, e.return, k);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          u === "input" && o.type === "radio" && o.name != null && ha(l, o), Ko(u, i);
          var a = Ko(u, o);
          for (i = 0; i < s.length; i += 2) {
            var h = s[i], m = s[i + 1];
            h === "style" ? Sa(l, m) : h === "dangerouslySetInnerHTML" ? ya(l, m) : h === "children" ? lr(l, m) : Mi(l, h, m, a);
          }
          switch (u) {
            case "input":
              Uo(l, o);
              break;
            case "textarea":
              va(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var y = o.value;
              y != null ? hn(l, !!o.multiple, y, !1) : p !== !!o.multiple && (o.defaultValue != null ? hn(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : hn(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[pr] = o;
        } catch (k) {
          b(e, e.return, k);
        }
      }
      break;
    case 6:
      if (Be(t, e), Ye(e), r & 4) {
        if (e.stateNode === null) throw Error(P(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (k) {
          b(e, e.return, k);
        }
      }
      break;
    case 3:
      if (Be(t, e), Ye(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        sr(t.containerInfo);
      } catch (k) {
        b(e, e.return, k);
      }
      break;
    case 4:
      Be(t, e), Ye(e);
      break;
    case 13:
      Be(t, e), Ye(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (hu = ee())), r & 4 && Ps(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (pe = (a = pe) || h, Be(t, e), pe = a) : Be(t, e), Ye(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !h && e.mode & 1) for (T = e, h = e.child; h !== null; ) {
          for (m = T = h; T !== null; ) {
            switch (p = T, y = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                bn(4, p, p.return);
                break;
              case 1:
                dn(p, p.return);
                var w = p.stateNode;
                if (typeof w.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                  } catch (k) {
                    b(r, n, k);
                  }
                }
                break;
              case 5:
                dn(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  js(m);
                  continue;
                }
            }
            y !== null ? (y.return = p, T = y) : js(m);
          }
          h = h.sibling;
        }
        e: for (h = null, m = e; ; ) {
          if (m.tag === 5) {
            if (h === null) {
              h = m;
              try {
                l = m.stateNode, a ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = m.stateNode, s = m.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = wa("display", i));
              } catch (k) {
                b(e, e.return, k);
              }
            }
          } else if (m.tag === 6) {
            if (h === null) try {
              m.stateNode.nodeValue = a ? "" : m.memoizedProps;
            } catch (k) {
              b(e, e.return, k);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            h === m && (h = null), m = m.return;
          }
          h === m && (h = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      Be(t, e), Ye(e), r & 4 && Ps(e);
      break;
    case 21:
      break;
    default:
      Be(
        t,
        e
      ), Ye(e);
  }
}
function Ye(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Qc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(P(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (lr(l, ""), r.flags &= -33);
          var o = Cs(e);
          ki(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, u = Cs(e);
          xi(e, u, i);
          break;
        default:
          throw Error(P(161));
      }
    } catch (s) {
      b(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Wp(e, t, n) {
  T = e, Yc(e);
}
function Yc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; T !== null; ) {
    var l = T, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || Wr;
      if (!i) {
        var u = l.alternate, s = u !== null && u.memoizedState !== null || pe;
        u = Wr;
        var a = pe;
        if (Wr = i, (pe = s) && !a) for (T = l; T !== null; ) i = T, s = i.child, i.tag === 22 && i.memoizedState !== null ? _s(l) : s !== null ? (s.return = i, T = s) : _s(l);
        for (; o !== null; ) T = o, Yc(o), o = o.sibling;
        T = l, Wr = u, pe = a;
      }
      Ns(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, T = o) : Ns(e);
  }
}
function Ns(e) {
  for (; T !== null; ) {
    var t = T;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            pe || Gl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !pe) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Ue(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && cs(t, o, r);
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
              cs(t, i, n);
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
              var a = t.alternate;
              if (a !== null) {
                var h = a.memoizedState;
                if (h !== null) {
                  var m = h.dehydrated;
                  m !== null && sr(m);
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
            throw Error(P(163));
        }
        pe || t.flags & 512 && Si(t);
      } catch (p) {
        b(t, t.return, p);
      }
    }
    if (t === e) {
      T = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function js(e) {
  for (; T !== null; ) {
    var t = T;
    if (t === e) {
      T = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function _s(e) {
  for (; T !== null; ) {
    var t = T;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Gl(4, t);
          } catch (s) {
            b(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              b(t, l, s);
            }
          }
          var o = t.return;
          try {
            Si(t);
          } catch (s) {
            b(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Si(t);
          } catch (s) {
            b(t, i, s);
          }
      }
    } catch (s) {
      b(t, t.return, s);
    }
    if (t === e) {
      T = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, T = u;
      break;
    }
    T = t.return;
  }
}
var Qp = Math.ceil, jl = ft.ReactCurrentDispatcher, pu = ft.ReactCurrentOwner, De = ft.ReactCurrentBatchConfig, $ = 0, ue = null, te = null, ae = 0, Ne = 0, pn = Ot(0), le = 0, wr = null, Xt = 0, Zl = 0, mu = 0, er = null, Se = null, hu = 0, _n = 1 / 0, tt = null, _l = !1, Ei = null, Pt = null, Qr = !1, wt = null, Tl = 0, tr = 0, Ci = null, ol = -1, il = 0;
function ve() {
  return $ & 6 ? ee() : ol !== -1 ? ol : ol = ee();
}
function Nt(e) {
  return e.mode & 1 ? $ & 2 && ae !== 0 ? ae & -ae : _p.transition !== null ? (il === 0 && (il = Oa()), il) : (e = U, e !== 0 || (e = window.event, e = e === void 0 ? 16 : $a(e.type)), e) : 1;
}
function Qe(e, t, n, r) {
  if (50 < tr) throw tr = 0, Ci = null, Error(P(185));
  Er(e, n, r), (!($ & 2) || e !== ue) && (e === ue && (!($ & 2) && (Zl |= n), le === 4 && gt(e, ae)), Ce(e, r), n === 1 && $ === 0 && !(t.mode & 1) && (_n = ee() + 500, Kl && Lt()));
}
function Ce(e, t) {
  var n = e.callbackNode;
  _d(e, t);
  var r = dl(e, e === ue ? ae : 0);
  if (r === 0) n !== null && Du(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Du(n), t === 1) e.tag === 0 ? jp(Ts.bind(null, e)) : lc(Ts.bind(null, e)), Ep(function() {
      !($ & 6) && Lt();
    }), n = null;
    else {
      switch (La(r)) {
        case 1:
          n = Ui;
          break;
        case 4:
          n = za;
          break;
        case 16:
          n = fl;
          break;
        case 536870912:
          n = Fa;
          break;
        default:
          n = fl;
      }
      n = nf(n, Gc.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Gc(e, t) {
  if (ol = -1, il = 0, $ & 6) throw Error(P(327));
  var n = e.callbackNode;
  if (Sn() && e.callbackNode !== n) return null;
  var r = dl(e, e === ue ? ae : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = zl(e, r);
  else {
    t = r;
    var l = $;
    $ |= 2;
    var o = Jc();
    (ue !== e || ae !== t) && (tt = null, _n = ee() + 500, Ht(e, t));
    do
      try {
        Yp();
        break;
      } catch (u) {
        Zc(e, u);
      }
    while (!0);
    eu(), jl.current = o, $ = l, te !== null ? t = 0 : (ue = null, ae = 0, t = le);
  }
  if (t !== 0) {
    if (t === 2 && (l = Jo(e), l !== 0 && (r = l, t = Pi(e, l))), t === 1) throw n = wr, Ht(e, 0), gt(e, r), Ce(e, ee()), n;
    if (t === 6) gt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Kp(l) && (t = zl(e, r), t === 2 && (o = Jo(e), o !== 0 && (r = o, t = Pi(e, o))), t === 1)) throw n = wr, Ht(e, 0), gt(e, r), Ce(e, ee()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(P(345));
        case 2:
          At(e, Se, tt);
          break;
        case 3:
          if (gt(e, r), (r & 130023424) === r && (t = hu + 500 - ee(), 10 < t)) {
            if (dl(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              ve(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = oi(At.bind(null, e, Se, tt), t);
            break;
          }
          At(e, Se, tt);
          break;
        case 4:
          if (gt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - We(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = ee() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Qp(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = oi(At.bind(null, e, Se, tt), r);
            break;
          }
          At(e, Se, tt);
          break;
        case 5:
          At(e, Se, tt);
          break;
        default:
          throw Error(P(329));
      }
    }
  }
  return Ce(e, ee()), e.callbackNode === n ? Gc.bind(null, e) : null;
}
function Pi(e, t) {
  var n = er;
  return e.current.memoizedState.isDehydrated && (Ht(e, t).flags |= 256), e = zl(e, t), e !== 2 && (t = Se, Se = n, t !== null && Ni(t)), e;
}
function Ni(e) {
  Se === null ? Se = e : Se.push.apply(Se, e);
}
function Kp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!Ke(o(), l)) return !1;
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
function gt(e, t) {
  for (t &= ~mu, t &= ~Zl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - We(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Ts(e) {
  if ($ & 6) throw Error(P(327));
  Sn();
  var t = dl(e, 0);
  if (!(t & 1)) return Ce(e, ee()), null;
  var n = zl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Jo(e);
    r !== 0 && (t = r, n = Pi(e, r));
  }
  if (n === 1) throw n = wr, Ht(e, 0), gt(e, t), Ce(e, ee()), n;
  if (n === 6) throw Error(P(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, At(e, Se, tt), Ce(e, ee()), null;
}
function vu(e, t) {
  var n = $;
  $ |= 1;
  try {
    return e(t);
  } finally {
    $ = n, $ === 0 && (_n = ee() + 500, Kl && Lt());
  }
}
function Yt(e) {
  wt !== null && wt.tag === 0 && !($ & 6) && Sn();
  var t = $;
  $ |= 1;
  var n = De.transition, r = U;
  try {
    if (De.transition = null, U = 1, e) return e();
  } finally {
    U = r, De.transition = n, $ = t, !($ & 6) && Lt();
  }
}
function gu() {
  Ne = pn.current, K(pn);
}
function Ht(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, kp(n)), te !== null) for (n = te.return; n !== null; ) {
    var r = n;
    switch (Ji(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && gl();
        break;
      case 3:
        Nn(), K(ke), K(me), iu();
        break;
      case 5:
        ou(r);
        break;
      case 4:
        Nn();
        break;
      case 13:
        K(G);
        break;
      case 19:
        K(G);
        break;
      case 10:
        tu(r.type._context);
        break;
      case 22:
      case 23:
        gu();
    }
    n = n.return;
  }
  if (ue = e, te = e = jt(e.current, null), ae = Ne = t, le = 0, wr = null, mu = Zl = Xt = 0, Se = er = null, Bt !== null) {
    for (t = 0; t < Bt.length; t++) if (n = Bt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Bt = null;
  }
  return e;
}
function Zc(e, t) {
  do {
    var n = te;
    try {
      if (eu(), nl.current = Nl, Pl) {
        for (var r = Z.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Pl = !1;
      }
      if (Kt = 0, ie = re = Z = null, qn = !1, vr = 0, pu.current = null, n === null || n.return === null) {
        le = 1, wr = t, te = null;
        break;
      }
      e: {
        var o = e, i = n.return, u = n, s = t;
        if (t = ae, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var a = s, h = u, m = h.tag;
          if (!(h.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var y = vs(i);
          if (y !== null) {
            y.flags &= -257, gs(y, i, u, o, t), y.mode & 1 && hs(o, a, t), t = y, s = a;
            var w = t.updateQueue;
            if (w === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(s), t.updateQueue = k;
            } else w.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              hs(o, a, t), yu();
              break e;
            }
            s = Error(P(426));
          }
        } else if (Y && u.mode & 1) {
          var N = vs(i);
          if (N !== null) {
            !(N.flags & 65536) && (N.flags |= 256), gs(N, i, u, o, t), qi(jn(s, u));
            break e;
          }
        }
        o = s = jn(s, u), le !== 4 && (le = 2), er === null ? er = [o] : er.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var f = Lc(o, s, t);
              as(o, f);
              break e;
            case 1:
              u = s;
              var c = o.type, d = o.stateNode;
              if (!(o.flags & 128) && (typeof c.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Pt === null || !Pt.has(d)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var v = Rc(o, u, t);
                as(o, v);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      bc(n);
    } catch (E) {
      t = E, te === n && n !== null && (te = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Jc() {
  var e = jl.current;
  return jl.current = Nl, e === null ? Nl : e;
}
function yu() {
  (le === 0 || le === 3 || le === 2) && (le = 4), ue === null || !(Xt & 268435455) && !(Zl & 268435455) || gt(ue, ae);
}
function zl(e, t) {
  var n = $;
  $ |= 2;
  var r = Jc();
  (ue !== e || ae !== t) && (tt = null, Ht(e, t));
  do
    try {
      Xp();
      break;
    } catch (l) {
      Zc(e, l);
    }
  while (!0);
  if (eu(), $ = n, jl.current = r, te !== null) throw Error(P(261));
  return ue = null, ae = 0, le;
}
function Xp() {
  for (; te !== null; ) qc(te);
}
function Yp() {
  for (; te !== null && !wd(); ) qc(te);
}
function qc(e) {
  var t = tf(e.alternate, e, Ne);
  e.memoizedProps = e.pendingProps, t === null ? bc(e) : te = t, pu.current = null;
}
function bc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Up(n, t), n !== null) {
        n.flags &= 32767, te = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        le = 6, te = null;
        return;
      }
    } else if (n = Bp(n, t, Ne), n !== null) {
      te = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      te = t;
      return;
    }
    te = t = e;
  } while (t !== null);
  le === 0 && (le = 5);
}
function At(e, t, n) {
  var r = U, l = De.transition;
  try {
    De.transition = null, U = 1, Gp(e, t, n, r);
  } finally {
    De.transition = l, U = r;
  }
  return null;
}
function Gp(e, t, n, r) {
  do
    Sn();
  while (wt !== null);
  if ($ & 6) throw Error(P(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(P(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Td(e, o), e === ue && (te = ue = null, ae = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Qr || (Qr = !0, nf(fl, function() {
    return Sn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = De.transition, De.transition = null;
    var i = U;
    U = 1;
    var u = $;
    $ |= 4, pu.current = null, Vp(e, n), Xc(n, e), hp(ri), pl = !!ni, ri = ni = null, e.current = n, Wp(n), Sd(), $ = u, U = i, De.transition = o;
  } else e.current = n;
  if (Qr && (Qr = !1, wt = e, Tl = l), o = e.pendingLanes, o === 0 && (Pt = null), Ed(n.stateNode), Ce(e, ee()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (_l) throw _l = !1, e = Ei, Ei = null, e;
  return Tl & 1 && e.tag !== 0 && Sn(), o = e.pendingLanes, o & 1 ? e === Ci ? tr++ : (tr = 0, Ci = e) : tr = 0, Lt(), null;
}
function Sn() {
  if (wt !== null) {
    var e = La(Tl), t = De.transition, n = U;
    try {
      if (De.transition = null, U = 16 > e ? 16 : e, wt === null) var r = !1;
      else {
        if (e = wt, wt = null, Tl = 0, $ & 6) throw Error(P(331));
        var l = $;
        for ($ |= 4, T = e.current; T !== null; ) {
          var o = T, i = o.child;
          if (T.flags & 16) {
            var u = o.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var a = u[s];
                for (T = a; T !== null; ) {
                  var h = T;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      bn(8, h, o);
                  }
                  var m = h.child;
                  if (m !== null) m.return = h, T = m;
                  else for (; T !== null; ) {
                    h = T;
                    var p = h.sibling, y = h.return;
                    if (Wc(h), h === a) {
                      T = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = y, T = p;
                      break;
                    }
                    T = y;
                  }
                }
              }
              var w = o.alternate;
              if (w !== null) {
                var k = w.child;
                if (k !== null) {
                  w.child = null;
                  do {
                    var N = k.sibling;
                    k.sibling = null, k = N;
                  } while (k !== null);
                }
              }
              T = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, T = i;
          else e: for (; T !== null; ) {
            if (o = T, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                bn(9, o, o.return);
            }
            var f = o.sibling;
            if (f !== null) {
              f.return = o.return, T = f;
              break e;
            }
            T = o.return;
          }
        }
        var c = e.current;
        for (T = c; T !== null; ) {
          i = T;
          var d = i.child;
          if (i.subtreeFlags & 2064 && d !== null) d.return = i, T = d;
          else e: for (i = c; T !== null; ) {
            if (u = T, u.flags & 2048) try {
              switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Gl(9, u);
              }
            } catch (E) {
              b(u, u.return, E);
            }
            if (u === i) {
              T = null;
              break e;
            }
            var v = u.sibling;
            if (v !== null) {
              v.return = u.return, T = v;
              break e;
            }
            T = u.return;
          }
        }
        if ($ = l, Lt(), qe && typeof qe.onPostCommitFiberRoot == "function") try {
          qe.onPostCommitFiberRoot(Ul, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      U = n, De.transition = t;
    }
  }
  return !1;
}
function zs(e, t, n) {
  t = jn(n, t), t = Lc(e, t, 1), e = Ct(e, t, 1), t = ve(), e !== null && (Er(e, 1, t), Ce(e, t));
}
function b(e, t, n) {
  if (e.tag === 3) zs(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      zs(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Pt === null || !Pt.has(r))) {
        e = jn(n, e), e = Rc(t, e, 1), t = Ct(t, e, 1), e = ve(), t !== null && (Er(t, 1, e), Ce(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Zp(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ve(), e.pingedLanes |= e.suspendedLanes & n, ue === e && (ae & n) === n && (le === 4 || le === 3 && (ae & 130023424) === ae && 500 > ee() - hu ? Ht(e, 0) : mu |= n), Ce(e, t);
}
function ef(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ir, Ir <<= 1, !(Ir & 130023424) && (Ir = 4194304)) : t = 1);
  var n = ve();
  e = at(e, t), e !== null && (Er(e, t, n), Ce(e, n));
}
function Jp(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), ef(e, n);
}
function qp(e, t) {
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
      throw Error(P(314));
  }
  r !== null && r.delete(t), ef(e, n);
}
var tf;
tf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || ke.current) xe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return xe = !1, $p(e, t, n);
    xe = !!(e.flags & 131072);
  }
  else xe = !1, Y && t.flags & 1048576 && oc(t, Sl, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      ll(e, t), e = t.pendingProps;
      var l = En(t, me.current);
      wn(t, n), l = su(null, t, r, e, l, n);
      var o = au();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ee(r) ? (o = !0, yl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ru(t), l.updater = Yl, t.stateNode = l, l._reactInternals = t, di(t, r, e, n), t = hi(null, t, r, !0, o, n)) : (t.tag = 0, Y && o && Zi(t), he(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (ll(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = em(r), e = Ue(r, e), l) {
          case 0:
            t = mi(null, t, r, e, n);
            break e;
          case 1:
            t = Ss(null, t, r, e, n);
            break e;
          case 11:
            t = ys(null, t, r, e, n);
            break e;
          case 14:
            t = ws(null, t, r, Ue(r.type, e), n);
            break e;
        }
        throw Error(P(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), mi(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), Ss(e, t, r, l, n);
    case 3:
      e: {
        if (Ac(t), e === null) throw Error(P(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, fc(e, t), El(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = jn(Error(P(423)), t), t = xs(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = jn(Error(P(424)), t), t = xs(e, t, r, n, l);
          break e;
        } else for (_e = Et(t.stateNode.containerInfo.firstChild), Te = t, Y = !0, Ve = null, n = ac(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Cn(), r === l) {
            t = ct(e, t, n);
            break e;
          }
          he(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return dc(t), e === null && ai(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, li(r, l) ? i = null : o !== null && li(r, o) && (t.flags |= 32), Dc(e, t), he(e, t, i, n), t.child;
    case 6:
      return e === null && ai(t), null;
    case 13:
      return $c(e, t, n);
    case 4:
      return lu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Pn(t, null, r, n) : he(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), ys(e, t, r, l, n);
    case 7:
      return he(e, t, t.pendingProps, n), t.child;
    case 8:
      return he(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return he(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, W(xl, r._currentValue), r._currentValue = i, o !== null) if (Ke(o.value, i)) {
          if (o.children === l.children && !ke.current) {
            t = ct(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var u = o.dependencies;
          if (u !== null) {
            i = o.child;
            for (var s = u.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = it(-1, n & -n), s.tag = 2;
                  var a = o.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var h = a.pending;
                    h === null ? s.next = s : (s.next = h.next, h.next = s), a.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), ci(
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
            if (i = o.return, i === null) throw Error(P(341));
            i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), ci(i, n, t), i = o.sibling;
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
        he(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, wn(t, n), l = Ae(l), r = r(l), t.flags |= 1, he(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Ue(r, t.pendingProps), l = Ue(r.type, l), ws(e, t, r, l, n);
    case 15:
      return Ic(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ue(r, l), ll(e, t), t.tag = 1, Ee(r) ? (e = !0, yl(t)) : e = !1, wn(t, n), Oc(t, r, l), di(t, r, l, n), hi(null, t, r, !0, e, n);
    case 19:
      return Bc(e, t, n);
    case 22:
      return Mc(e, t, n);
  }
  throw Error(P(156, t.tag));
};
function nf(e, t) {
  return Ta(e, t);
}
function bp(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Me(e, t, n, r) {
  return new bp(e, t, n, r);
}
function wu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function em(e) {
  if (typeof e == "function") return wu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Ai) return 11;
    if (e === $i) return 14;
  }
  return 2;
}
function jt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Me(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function ul(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") wu(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case nn:
      return Vt(n.children, l, o, t);
    case Di:
      i = 8, l |= 8;
      break;
    case Mo:
      return e = Me(12, n, t, l | 2), e.elementType = Mo, e.lanes = o, e;
    case Do:
      return e = Me(13, n, t, l), e.elementType = Do, e.lanes = o, e;
    case Ao:
      return e = Me(19, n, t, l), e.elementType = Ao, e.lanes = o, e;
    case da:
      return Jl(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ca:
          i = 10;
          break e;
        case fa:
          i = 9;
          break e;
        case Ai:
          i = 11;
          break e;
        case $i:
          i = 14;
          break e;
        case mt:
          i = 16, r = null;
          break e;
      }
      throw Error(P(130, e == null ? e : typeof e, ""));
  }
  return t = Me(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Vt(e, t, n, r) {
  return e = Me(7, e, r, t), e.lanes = n, e;
}
function Jl(e, t, n, r) {
  return e = Me(22, e, r, t), e.elementType = da, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function _o(e, t, n) {
  return e = Me(6, e, null, t), e.lanes = n, e;
}
function To(e, t, n) {
  return t = Me(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function tm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = so(0), this.expirationTimes = so(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = so(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Su(e, t, n, r, l, o, i, u, s) {
  return e = new tm(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Me(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ru(o), e;
}
function nm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: tn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function rf(e) {
  if (!e) return zt;
  e = e._reactInternals;
  e: {
    if (Zt(e) !== e || e.tag !== 1) throw Error(P(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ee(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(P(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ee(n)) return rc(e, n, t);
  }
  return t;
}
function lf(e, t, n, r, l, o, i, u, s) {
  return e = Su(n, r, !0, e, l, o, i, u, s), e.context = rf(null), n = e.current, r = ve(), l = Nt(n), o = it(r, l), o.callback = t ?? null, Ct(n, o, l), e.current.lanes = l, Er(e, l, r), Ce(e, r), e;
}
function ql(e, t, n, r) {
  var l = t.current, o = ve(), i = Nt(l);
  return n = rf(n), t.context === null ? t.context = n : t.pendingContext = n, t = it(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ct(l, t, i), e !== null && (Qe(e, l, i, o), tl(e, l, i)), i;
}
function Fl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Fs(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function xu(e, t) {
  Fs(e, t), (e = e.alternate) && Fs(e, t);
}
function rm() {
  return null;
}
var of = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ku(e) {
  this._internalRoot = e;
}
bl.prototype.render = ku.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(P(409));
  ql(e, t, null, null);
};
bl.prototype.unmount = ku.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Yt(function() {
      ql(null, e, null, null);
    }), t[st] = null;
  }
};
function bl(e) {
  this._internalRoot = e;
}
bl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Ma();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < vt.length && t !== 0 && t < vt[n].priority; n++) ;
    vt.splice(n, 0, e), n === 0 && Aa(e);
  }
};
function Eu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function eo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Os() {
}
function lm(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var a = Fl(i);
        o.call(a);
      };
    }
    var i = lf(t, r, e, 0, null, !1, !1, "", Os);
    return e._reactRootContainer = i, e[st] = i.current, fr(e.nodeType === 8 ? e.parentNode : e), Yt(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var a = Fl(s);
      u.call(a);
    };
  }
  var s = Su(e, 0, !1, null, null, !1, !1, "", Os);
  return e._reactRootContainer = s, e[st] = s.current, fr(e.nodeType === 8 ? e.parentNode : e), Yt(function() {
    ql(t, s, n, r);
  }), s;
}
function to(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var u = l;
      l = function() {
        var s = Fl(i);
        u.call(s);
      };
    }
    ql(t, i, e, l);
  } else i = lm(n, t, e, l, r);
  return Fl(i);
}
Ra = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Vn(t.pendingLanes);
        n !== 0 && (Hi(t, n | 1), Ce(t, ee()), !($ & 6) && (_n = ee() + 500, Lt()));
      }
      break;
    case 13:
      Yt(function() {
        var r = at(e, 1);
        if (r !== null) {
          var l = ve();
          Qe(r, e, 1, l);
        }
      }), xu(e, 1);
  }
};
Vi = function(e) {
  if (e.tag === 13) {
    var t = at(e, 134217728);
    if (t !== null) {
      var n = ve();
      Qe(t, e, 134217728, n);
    }
    xu(e, 134217728);
  }
};
Ia = function(e) {
  if (e.tag === 13) {
    var t = Nt(e), n = at(e, t);
    if (n !== null) {
      var r = ve();
      Qe(n, e, t, r);
    }
    xu(e, t);
  }
};
Ma = function() {
  return U;
};
Da = function(e, t) {
  var n = U;
  try {
    return U = e, t();
  } finally {
    U = n;
  }
};
Yo = function(e, t, n) {
  switch (t) {
    case "input":
      if (Uo(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Ql(r);
            if (!l) throw Error(P(90));
            ma(r), Uo(r, l);
          }
        }
      }
      break;
    case "textarea":
      va(e, n);
      break;
    case "select":
      t = n.value, t != null && hn(e, !!n.multiple, t, !1);
  }
};
Ea = vu;
Ca = Yt;
var om = { usingClientEntryPoint: !1, Events: [Pr, un, Ql, xa, ka, vu] }, $n = { findFiberByHostInstance: $t, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, im = { bundleType: $n.bundleType, version: $n.version, rendererPackageName: $n.rendererPackageName, rendererConfig: $n.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ft.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = ja(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: $n.findFiberByHostInstance || rm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Kr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Kr.isDisabled && Kr.supportsFiber) try {
    Ul = Kr.inject(im), qe = Kr;
  } catch {
  }
}
Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = om;
Fe.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Eu(t)) throw Error(P(200));
  return nm(e, t, null, n);
};
Fe.createRoot = function(e, t) {
  if (!Eu(e)) throw Error(P(299));
  var n = !1, r = "", l = of;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Su(e, 1, !1, null, null, n, !1, r, l), e[st] = t.current, fr(e.nodeType === 8 ? e.parentNode : e), new ku(t);
};
Fe.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(P(188)) : (e = Object.keys(e).join(","), Error(P(268, e)));
  return e = ja(t), e = e === null ? null : e.stateNode, e;
};
Fe.flushSync = function(e) {
  return Yt(e);
};
Fe.hydrate = function(e, t, n) {
  if (!eo(t)) throw Error(P(200));
  return to(null, e, t, !0, n);
};
Fe.hydrateRoot = function(e, t, n) {
  if (!Eu(e)) throw Error(P(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = of;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = lf(t, null, e, 1, n ?? null, l, !1, o, i), e[st] = t.current, fr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new bl(t);
};
Fe.render = function(e, t, n) {
  if (!eo(t)) throw Error(P(200));
  return to(null, e, t, !1, n);
};
Fe.unmountComponentAtNode = function(e) {
  if (!eo(e)) throw Error(P(40));
  return e._reactRootContainer ? (Yt(function() {
    to(null, null, e, !1, function() {
      e._reactRootContainer = null, e[st] = null;
    });
  }), !0) : !1;
};
Fe.unstable_batchedUpdates = vu;
Fe.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!eo(n)) throw Error(P(200));
  if (e == null || e._reactInternals === void 0) throw Error(P(38));
  return to(e, t, n, !1, r);
};
Fe.version = "18.3.1-next-f1338f8080-20240426";
function uf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uf);
    } catch (e) {
      console.error(e);
    }
}
uf(), ia.exports = Fe;
var um = ia.exports, sf, Ls = um;
sf = Ls.createRoot, Ls.hydrateRoot;
var Rt = class extends Error {
  constructor(t) {
    super(t.message);
    Jt(this, "status");
    Jt(this, "url");
    Jt(this, "requestId");
    Jt(this, "payload");
    Jt(this, "code");
    Object.setPrototypeOf(this, new.target.prototype), this.name = t.name ?? "PluginFetchError", this.url = t.url, this.requestId = t.requestId, this.status = t.status, this.payload = t.payload, this.code = t.code;
  }
}, sm = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginAuthError" });
  }
}, am = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginForbiddenError" });
  }
}, cm = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginNotFoundError" });
  }
}, fm = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginValidationError" });
  }
}, dm = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginRateLimitError" });
  }
}, pm = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginServerError" });
  }
}, Xr = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginNetworkError" });
  }
}, af = class extends Rt {
  constructor(e) {
    super({ ...e, name: "PluginResponseError" });
  }
}, en = class extends Error {
  constructor(e) {
    super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "PluginFetchInputError";
  }
}, mm = "0.1.0";
function Rs(e) {
  return new Promise((t) => setTimeout(t, e));
}
function hm() {
  const e = globalThis.crypto;
  return e != null && e.randomUUID ? e.randomUUID() : `req_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
function vm(e) {
  if (!e || typeof e != "string")
    throw new en(
      "plugin.fetch: path must be a non-empty string"
    );
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e) || e.startsWith("//"))
    throw new en(
      "plugin.fetch: absolute URLs are not allowed; use a relative path like '/tasks'"
    );
  if (!e.startsWith("/"))
    throw new en("plugin.fetch: path must start with '/'");
  if (e.includes("\\"))
    throw new en(
      "plugin.fetch: backslashes are not allowed in paths"
    );
  if (e.includes("/../") || e.endsWith("/..") || e.startsWith("/.."))
    throw new en(
      "plugin.fetch: path traversal ('..') is not allowed"
    );
}
function gm(e, t) {
  return `${e.replace(/\/+$/, "")}${t}`;
}
function cf(e) {
  return e ? e.toLowerCase().includes("application/json") : !1;
}
async function ym(e) {
  try {
    return await e.json();
  } catch {
    return;
  }
}
function wm(e) {
  if (!e || typeof e != "object") return {};
  const t = e, n = typeof t.message == "string" ? t.message : void 0, r = typeof t.code == "string" ? t.code : void 0;
  return { message: n, code: r };
}
function Sm(e) {
  const { status: t, url: n, requestId: r, payload: l } = e, { message: o, code: i } = wm(l), u = o ?? `Request failed with status ${t}`;
  return t === 401 ? new sm({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 403 ? new am({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 404 ? new cm({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 429 ? new dm({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t === 400 || t === 422 ? new fm({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : t >= 500 ? new pm({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  }) : new af({
    message: u,
    url: n,
    requestId: r,
    status: t,
    payload: l,
    code: i
  });
}
function Is(e) {
  const { attempt: t, max: n, method: r, status: l, networkError: o, allowNonIdempotent: i } = e;
  if (t >= n) return !1;
  const u = r.toUpperCase();
  return !(u === "GET" || u === "HEAD" || u === "PUT" || u === "DELETE" || u === "OPTIONS") && !i ? !1 : !!(o || l === 502 || l === 503 || l === 504);
}
async function xm(e, t) {
  if (t === "none") return;
  if (e.status === 204) return null;
  if (t === "blob") return await e.blob();
  if (t === "text") return await e.text();
  const n = e.headers.get("content-type");
  if (cf(n))
    return await e.json();
  throw new Error("NON_JSON");
}
function km(e) {
  const t = e, n = t == null ? void 0 : t.logger, r = typeof (n == null ? void 0 : n.error) == "function" ? n.error.bind(n) : console.error.bind(console), l = typeof (n == null ? void 0 : n.warn) == "function" ? n.warn.bind(n) : console.warn.bind(console), o = typeof (n == null ? void 0 : n.info) == "function" ? n.info.bind(n) : console.info.bind(console), i = typeof (n == null ? void 0 : n.debug) == "function" ? n.debug.bind(n) : console.debug.bind(console);
  return { error: r, warn: l, info: o, debug: i };
}
function Em(e) {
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
function Cm(e) {
  const t = km(e);
  return async function(r, l = {}) {
    var d, v, E;
    vm(r);
    const o = gm(e.apiBase, r), i = l.requestId ?? hm();
    if (l.json !== void 0 && l.body !== void 0)
      throw new en(
        "plugin.fetch: provide either 'json' or 'body', not both"
      );
    const u = (l.method ?? "GET").toUpperCase(), s = l.expect ?? "json", a = l.timeoutMs ?? 3e4, h = ((d = l.retry) == null ? void 0 : d.count) ?? 0, m = ((v = l.retry) == null ? void 0 : v.backoffMs) ?? 250;
    if (typeof navigator < "u" && navigator && navigator.onLine === !1) {
      const S = { navigatorOnLine: !1 };
      throw t.error("[plugin.fetch] OFFLINE", { url: o, requestId: i, method: u, payload: S }), new Xr({
        message: "Client appears to be offline (navigator.onLine=false)",
        url: o,
        requestId: i,
        payload: S,
        code: "OFFLINE"
      });
    }
    const p = new Headers(l.headers ?? {});
    !p.has("Authorization") && e.token && p.set("Authorization", `Bearer ${e.token}`), p.set("X-Ensera-Plugin", e.featureSlug), p.set("X-Ensera-Instance", e.instanceId), p.set("X-Ensera-SDK", mm), p.set("X-Request-Id", i);
    let y = l.body;
    l.json !== void 0 && (y = JSON.stringify(l.json), p.has("Content-Type") || p.set("Content-Type", "application/json")), p.has("Accept") || p.set("Accept", "application/json");
    const w = new AbortController();
    let k = !1;
    const N = setTimeout(() => {
      k = !0, w.abort();
    }, a), f = l.signal, c = () => w.abort();
    f && (f.aborted ? w.abort() : f.addEventListener("abort", c, { once: !0 }));
    try {
      let S, g = !1;
      for (let R = 0; R <= h; R++) {
        g = !1;
        try {
          const x = await fetch(o, {
            ...l,
            method: u,
            headers: p,
            body: y,
            signal: w.signal
          });
          if (S = x.status, !x.ok) {
            const X = x.headers.get("content-type"), ne = cf(X) ? await ym(x) : await x.text().catch(() => {
            });
            if (Is({
              attempt: R,
              max: h,
              method: u,
              status: x.status,
              networkError: !1,
              allowNonIdempotent: !1
              // keep conservative; caller can override by using retry only on GET
            })) {
              t.warn("[plugin.fetch] retrying http error", {
                url: o,
                requestId: i,
                method: u,
                attempt: R,
                status: x.status
              }), await Rs(m * (R + 1));
              continue;
            }
            const O = Sm({
              status: x.status,
              url: o,
              requestId: i,
              payload: ne
            });
            throw t.error("[plugin.fetch] http error", {
              url: o,
              requestId: i,
              method: u,
              status: x.status,
              payload: ne,
              errorName: O == null ? void 0 : O.name
            }), O;
          }
          let q;
          try {
            q = await xm(x, s);
          } catch (X) {
            if ((X == null ? void 0 : X.message) === "NON_JSON") {
              const ne = await x.text().catch(() => {
              }), we = new af({
                message: "Expected JSON response but received non-JSON content",
                url: o,
                requestId: i,
                status: x.status,
                payload: ne,
                code: "NON_JSON_RESPONSE"
              });
              throw t.error("[plugin.fetch] non-json response", {
                url: o,
                requestId: i,
                method: u,
                status: x.status,
                payload: ne
              }), we;
            }
            throw X;
          }
          return (E = t.debug) == null || E.call(t, "[plugin.fetch] success", {
            url: o,
            requestId: i,
            method: u,
            status: x.status
          }), {
            data: q,
            status: x.status,
            headers: x.headers,
            url: o,
            requestId: i
          };
        } catch (x) {
          if (w.signal.aborted) {
            const we = k ? "TIMEOUT" : "ABORTED", O = k ? "Request timed out" : "Request aborted";
            throw t.error("[plugin.fetch] aborted", {
              url: o,
              requestId: i,
              method: u,
              attempt: R,
              code: we,
              timeoutMs: a,
              originalError: String((x == null ? void 0 : x.message) ?? x)
            }), new Xr({
              message: O,
              url: o,
              requestId: i,
              code: we,
              payload: {
                timeoutMs: a,
                timedOut: k,
                originalError: String((x == null ? void 0 : x.message) ?? x)
              }
            });
          }
          if (g = !0, Is({
            attempt: R,
            max: h,
            method: u,
            status: S,
            networkError: !0,
            allowNonIdempotent: !1
          })) {
            t.warn("[plugin.fetch] retrying network error", {
              url: o,
              requestId: i,
              method: u,
              attempt: R,
              lastStatus: S,
              originalError: String((x == null ? void 0 : x.message) ?? x)
            }), await Rs(m * (R + 1));
            continue;
          }
          let X = {
            code: "NETWORK_ERROR",
            hint: "Network error."
          };
          typeof navigator < "u" && navigator && navigator.onLine === !1 ? X = {
            code: "OFFLINE",
            hint: "Client appears offline (navigator.onLine=false)."
          } : X = Em(x);
          const ne = {
            originalError: String((x == null ? void 0 : x.message) ?? x),
            detectedCode: X.code,
            hint: X.hint,
            lastStatus: S
          };
          throw t.error("[plugin.fetch] network error", {
            url: o,
            requestId: i,
            method: u,
            payload: ne
          }), new Xr({
            message: X.hint,
            url: o,
            requestId: i,
            payload: ne,
            code: X.code
          });
        }
      }
      const z = { status: S, networkError: g };
      throw t.error("[plugin.fetch] retry exhausted", {
        url: o,
        requestId: i,
        method: u,
        payload: z
      }), new Xr({
        message: "Request failed after retries",
        url: o,
        requestId: i,
        payload: z,
        code: "NETWORK_ERROR"
      });
    } finally {
      clearTimeout(N), f && f.removeEventListener("abort", c);
    }
  };
}
var Pm = "ENSERA_THEME_CHANGE", ff = "data-ensera-theme", Nm = "dark", Ol = "#FFFFFF", df = "#111827", Sr = hf(), Ms = !1, ji = /* @__PURE__ */ new Set();
function Ll(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function zo(e) {
  return parseInt(e, 16);
}
function pf(e) {
  return e === "dark" ? "dark" : "light";
}
function mf(e) {
  var n;
  const t = e && "payload" in e ? (n = e.payload) == null ? void 0 : n.theme : e ?? void 0;
  return {
    mode: pf(t == null ? void 0 : t.mode)
  };
}
function hf() {
  if (typeof document > "u")
    return { mode: "light" };
  const e = document.documentElement.getAttribute(ff);
  return { mode: pf(e) };
}
function Cu() {
  for (const e of ji)
    e();
}
function jm(e, t) {
  e.setAttribute(ff, t.mode), e.classList.toggle(Nm, t.mode === "dark"), e.style.colorScheme = t.mode;
}
function jr() {
  Ms || typeof window > "u" || (window.addEventListener(Pm, (e) => {
    const t = e.detail;
    Sr = mf(t), Cu();
  }), Ms = !0);
}
function _m(e, t) {
  const n = mf(e);
  return Sr = n, typeof document < "u" && jm(document.documentElement, n), Cu(), n;
}
function Tm(e) {
  return jr(), e ? _m(e) : (Sr = hf(), Cu(), Sr);
}
function Ds() {
  return jr(), Sr;
}
function zm(e) {
  return jr(), ji.add(e), () => ji.delete(e);
}
function et() {
  return jr(), L.useSyncExternalStore(
    zm,
    Ds,
    Ds
  );
}
function xn(e) {
  const t = String(e ?? "").trim().replace(/^#/, "");
  return t.length === 3 ? `#${t.split("").map((n) => `${n}${n}`).join("").toUpperCase()}` : t.length !== 6 || /[^0-9A-Fa-f]/.test(t) ? null : `#${t.toUpperCase()}`;
}
function Rl(e) {
  const t = xn(e);
  return t ? {
    r: zo(t.slice(1, 3)),
    g: zo(t.slice(3, 5)),
    b: zo(t.slice(5, 7))
  } : null;
}
function vf(e, t, n) {
  const r = (l) => Ll(Math.round(l), 0, 255).toString(16).padStart(2, "0");
  return `#${r(e)}${r(t)}${r(n)}`.toUpperCase();
}
function Fm(e, t, n) {
  const r = e / 255, l = t / 255, o = n / 255, i = Math.max(r, l, o), u = Math.min(r, l, o), s = i - u, a = (i + u) / 2;
  if (s === 0)
    return { h: 0, s: 0, l: a };
  const h = a > 0.5 ? s / (2 - i - u) : s / (i + u);
  let m = 0;
  switch (i) {
    case r:
      m = (l - o) / s + (l < o ? 6 : 0);
      break;
    case l:
      m = (o - r) / s + 2;
      break;
    default:
      m = (r - l) / s + 4;
      break;
  }
  return m /= 6, { h: m, s: h, l: a };
}
function Om(e, t, n) {
  if (t === 0) {
    const i = n * 255;
    return { r: i, g: i, b: i };
  }
  const r = (i, u, s) => {
    let a = s;
    return a < 0 && (a += 1), a > 1 && (a -= 1), a < 1 / 6 ? i + (u - i) * 6 * a : a < 1 / 2 ? u : a < 2 / 3 ? i + (u - i) * (2 / 3 - a) * 6 : i;
  }, l = n < 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - l;
  return {
    r: r(o, l, e + 1 / 3) * 255,
    g: r(o, l, e) * 255,
    b: r(o, l, e - 1 / 3) * 255
  };
}
function _i(e, t, n) {
  const r = Rl(e), l = Rl(t);
  if (!r || !l) return xn(e) ?? e;
  const o = Ll(n, 0, 1), i = 1 - o;
  return vf(
    r.r * i + l.r * o,
    r.g * i + l.g * o,
    r.b * i + l.b * o
  );
}
function Fo(e) {
  const t = e / 255;
  return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function Il(e) {
  const t = Rl(e);
  if (!t) return 0;
  const n = Fo(t.r), r = Fo(t.g), l = Fo(t.b);
  return 0.2126 * n + 0.7152 * r + 0.0722 * l;
}
function Ml(e, t) {
  const n = Il(e), r = Il(t), l = Math.max(n, r), o = Math.min(n, r);
  return (l + 0.05) / (o + 0.05);
}
function Lm(e, t, n) {
  const r = xn(e) ?? xn(t) ?? "#000000", l = xn(t) ?? df;
  if (Ml(r, l) >= n)
    return r;
  const i = Il(l) < Il(r) ? Ol : "#111111";
  let u = r;
  for (let s = 1; s <= 12; s += 1)
    if (u = _i(r, i, s * 0.06), Ml(u, l) >= n)
      return u;
  return u;
}
function Rm(e, t) {
  const n = xn(e);
  if (!n) return e;
  const r = Rl(n);
  if (!r) return n;
  const l = Fm(r.r, r.g, r.b);
  let o = l.l, i = l.s;
  t === "light" && l.l < 0.42 ? (o = 0.56, i = Ll(l.s * 0.96, 0, 1)) : t === "dark" && l.l > 0.72 && (o = 0.56, i = Ll(l.s * 0.94, 0, 1));
  const u = Om(l.h, i, o);
  return vf(u.r, u.g, u.b);
}
function Qn(e, t) {
  const n = t.role ?? "solid", r = Rm(e, t.mode), l = t.mode === "dark" ? df : Ol;
  switch (n) {
    case "surface":
      return _i(r, l, t.mode === "dark" ? 0.78 : 0.86);
    case "border":
      return _i(r, l, t.mode === "dark" ? 0.52 : 0.6);
    case "text":
      return Lm(
        r,
        l,
        t.mode === "dark" ? 4 : 4.5
      );
    case "solid":
    default:
      return r;
  }
}
function Im(e) {
  const t = Ml(Ol, e), n = Ml("#111111", e);
  return t >= n ? Ol : "#111111";
}
function Mm(e, t) {
  const n = Qn(e, { mode: t, role: "solid" }), r = Qn(e, { mode: t, role: "surface" }), l = Qn(e, { mode: t, role: "border" }), o = Qn(e, { mode: t, role: "text" });
  return {
    solid: n,
    surface: r,
    border: l,
    text: o,
    contrastText: Im(n)
  };
}
jr();
var _ = {
  // Spacing scale (in pixels)
  spacing: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20
  },
  // Row heights for context menu items
  rowHeight: {
    compact: 32,
    default: 44,
    comfortable: 56,
    large: 72
  },
  // Font sizes
  fontSize: {
    sm: 12,
    md: 14,
    lg: 16
  },
  // Font weights
  fontWeight: {
    medium: 500
  },
  // Border radius
  radius: {
    md: 6,
    lg: 8
  },
  // Colors (Light mode - context menu specific)
  colors: {
    // Backgrounds
    bg: {
      primary: "#FFFFFF",
      secondary: "#F9FAFB",
      hover: "#F3F4F6",
      disabled: "#F9FAFB"
    },
    // Borders
    border: {
      default: "#E5E7EB",
      hover: "#D1D5DB",
      focus: "#3B82F6"
    },
    // Text
    text: {
      primary: "#111827",
      secondary: "#6B7280",
      tertiary: "#9CA3AF",
      disabled: "#D1D5DB",
      inverse: "#FFFFFF"
    },
    // Status/Accent
    accent: {
      primary: "#3B82F6",
      primaryHover: "#2563EB",
      danger: "#EF4444"
    }
  },
  // Transitions
  transition: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)"
  }
}, Dm = (e) => {
  const t = {
    border: "1px solid",
    cursor: "pointer",
    fontWeight: _.fontWeight.medium,
    transition: `all ${_.transition.fast}`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: _.spacing.sm,
    fontFamily: "ui-sans-serif, system-ui",
    outline: "none"
  };
  switch (e) {
    case "primary":
      return {
        ...t,
        backgroundColor: _.colors.accent.primary,
        borderColor: _.colors.accent.primary,
        color: _.colors.text.inverse
      };
    case "secondary":
      return {
        ...t,
        backgroundColor: _.colors.bg.primary,
        borderColor: _.colors.border.default,
        color: _.colors.text.primary
      };
    case "ghost":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: _.colors.text.secondary
      };
    case "danger":
      return {
        ...t,
        backgroundColor: _.colors.accent.danger,
        borderColor: _.colors.accent.danger,
        color: _.colors.text.inverse
      };
    default:
      return t;
  }
}, Am = (e) => {
  switch (e) {
    case "primary":
      return {
        backgroundColor: _.colors.accent.primaryHover,
        borderColor: _.colors.accent.primaryHover
      };
    case "secondary":
      return {
        backgroundColor: _.colors.bg.hover,
        borderColor: _.colors.border.hover
      };
    case "ghost":
      return {
        backgroundColor: _.colors.bg.hover
      };
    case "danger":
      return {
        backgroundColor: "#DC2626"
      };
    default:
      return {};
  }
}, $m = (e) => {
  switch (e) {
    case "sm":
      return {
        height: 28,
        padding: `0 ${_.spacing.md}px`,
        fontSize: _.fontSize.sm,
        borderRadius: _.radius.md
      };
    case "md":
      return {
        height: 36,
        padding: `0 ${_.spacing.lg}px`,
        fontSize: _.fontSize.md,
        borderRadius: _.radius.lg
      };
    case "lg":
      return {
        height: 44,
        padding: `0 ${_.spacing.xl}px`,
        fontSize: _.fontSize.lg,
        borderRadius: _.radius.lg
      };
    default:
      return {};
  }
}, Bm = V.forwardRef(
  ({
    variant: e = "secondary",
    size: t = "md",
    fullWidth: n = !1,
    icon: r,
    iconPosition: l = "left",
    disabled: o,
    children: i,
    style: u,
    onMouseEnter: s,
    onMouseLeave: a,
    ...h
  }, m) => {
    const [p, y] = V.useState(!1), w = Dm(e), k = $m(t), N = p ? Am(e) : {}, d = {
      ...w,
      ...k,
      ...N,
      ...o ? {
        opacity: 0.5,
        cursor: "not-allowed",
        pointerEvents: "none"
      } : {},
      ...n ? { width: "100%" } : {},
      ...u
    };
    return /* @__PURE__ */ C.jsxs(
      "button",
      {
        ref: m,
        disabled: o,
        style: d,
        onMouseEnter: (v) => {
          y(!0), s == null || s(v);
        },
        onMouseLeave: (v) => {
          y(!1), a == null || a(v);
        },
        ...h,
        children: [
          r && l === "left" && /* @__PURE__ */ C.jsx("span", { children: r }),
          i,
          r && l === "right" && /* @__PURE__ */ C.jsx("span", { children: r })
        ]
      }
    );
  }
);
Bm.displayName = "Button";
var Um = (e) => {
  switch (e) {
    case "sm":
      return {
        height: 28,
        padding: `0 ${_.spacing.sm}px`,
        fontSize: _.fontSize.sm
      };
    case "md":
      return {
        height: 36,
        padding: `0 ${_.spacing.md}px`,
        fontSize: _.fontSize.md
      };
    case "lg":
      return {
        height: 44,
        padding: `0 ${_.spacing.lg}px`,
        fontSize: _.fontSize.lg
      };
    default:
      return {};
  }
}, Hm = V.forwardRef(
  ({
    size: e = "md",
    variant: t = "default",
    error: n = !1,
    fullWidth: r = !1,
    disabled: l = !1,
    leftIcon: o,
    rightIcon: i,
    style: u,
    className: s,
    ...a
  }, h) => {
    const [m, p] = V.useState(!1), y = Um(e), w = {
      border: "1px solid",
      borderRadius: _.radius.lg,
      fontFamily: "ui-sans-serif, system-ui",
      transition: `all ${_.transition.fast}`,
      outline: "none",
      ...y
    }, k = t === "filled" ? {
      backgroundColor: _.colors.bg.secondary,
      borderColor: "transparent"
    } : {
      backgroundColor: _.colors.bg.primary,
      borderColor: _.colors.border.default
    }, N = n ? {
      borderColor: _.colors.accent.danger
    } : m ? {
      borderColor: _.colors.border.focus,
      boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)"
    } : {}, f = l ? {
      backgroundColor: _.colors.bg.disabled,
      color: _.colors.text.disabled,
      cursor: "not-allowed"
    } : {}, c = r ? { width: "100%" } : {}, d = {};
    o && (d.paddingLeft = `${_.spacing.xl + 4}px`), i && (d.paddingRight = `${_.spacing.xl + 4}px`);
    const v = {
      ...w,
      ...k,
      ...N,
      ...f,
      ...c,
      ...d,
      ...u
    };
    return o || i ? /* @__PURE__ */ C.jsxs(
      "div",
      {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          width: r ? "100%" : "auto"
        },
        children: [
          o && /* @__PURE__ */ C.jsx(
            "div",
            {
              style: {
                position: "absolute",
                left: _.spacing.md,
                display: "flex",
                alignItems: "center",
                color: _.colors.text.tertiary,
                pointerEvents: "none"
              },
              children: o
            }
          ),
          /* @__PURE__ */ C.jsx(
            "input",
            {
              ref: h,
              disabled: l,
              style: v,
              className: s,
              onFocus: (E) => {
                var S;
                p(!0), (S = a.onFocus) == null || S.call(a, E);
              },
              onBlur: (E) => {
                var S;
                p(!1), (S = a.onBlur) == null || S.call(a, E);
              },
              ...a
            }
          ),
          i && /* @__PURE__ */ C.jsx(
            "div",
            {
              style: {
                position: "absolute",
                right: _.spacing.md,
                display: "flex",
                alignItems: "center",
                color: _.colors.text.tertiary,
                pointerEvents: "none"
              },
              children: i
            }
          )
        ]
      }
    ) : /* @__PURE__ */ C.jsx(
      "input",
      {
        ref: h,
        disabled: l,
        style: v,
        className: s,
        onFocus: (E) => {
          var S;
          p(!0), (S = a.onFocus) == null || S.call(a, E);
        },
        onBlur: (E) => {
          var S;
          p(!1), (S = a.onBlur) == null || S.call(a, E);
        },
        ...a
      }
    );
  }
);
Hm.displayName = "Input";
var Vm = (e) => {
  switch (e) {
    case "sm":
      return {
        width: 28,
        height: 28,
        fontSize: 14
      };
    case "md":
      return {
        width: 36,
        height: 36,
        fontSize: 18
      };
    case "lg":
      return {
        width: 44,
        height: 44,
        fontSize: 20
      };
    default:
      return {};
  }
}, Wm = (e) => {
  const t = {
    border: "1px solid",
    cursor: "pointer",
    transition: `all ${_.transition.fast}`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    outline: "none"
  };
  switch (e) {
    case "default":
      return {
        ...t,
        backgroundColor: _.colors.bg.primary,
        borderColor: _.colors.border.default,
        color: _.colors.text.primary
      };
    case "ghost":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: _.colors.text.secondary
      };
    case "primary":
      return {
        ...t,
        backgroundColor: _.colors.accent.primary,
        borderColor: _.colors.accent.primary,
        color: _.colors.text.inverse
      };
    case "danger":
      return {
        ...t,
        backgroundColor: "transparent",
        borderColor: "transparent",
        color: _.colors.accent.danger
      };
    default:
      return t;
  }
}, Qm = (e) => {
  switch (e) {
    case "default":
      return {
        backgroundColor: _.colors.bg.hover,
        borderColor: _.colors.border.hover
      };
    case "ghost":
      return {
        backgroundColor: _.colors.bg.hover
      };
    case "primary":
      return {
        backgroundColor: _.colors.accent.primaryHover,
        borderColor: _.colors.accent.primaryHover
      };
    case "danger":
      return {
        backgroundColor: "rgba(239, 68, 68, 0.1)"
      };
    default:
      return {};
  }
}, Km = V.forwardRef(
  ({
    size: e = "md",
    variant: t = "ghost",
    icon: n,
    disabled: r,
    style: l,
    onMouseEnter: o,
    onMouseLeave: i,
    ...u
  }, s) => {
    const [a, h] = V.useState(!1), m = Wm(t), p = Vm(e), y = a ? Qm(t) : {}, k = {
      ...m,
      ...p,
      ...y,
      ...r ? {
        opacity: 0.5,
        cursor: "not-allowed",
        pointerEvents: "none"
      } : {},
      borderRadius: _.radius.lg,
      ...l
    };
    return /* @__PURE__ */ C.jsx(
      "button",
      {
        ref: s,
        disabled: r,
        style: k,
        onMouseEnter: (N) => {
          h(!0), o == null || o(N);
        },
        onMouseLeave: (N) => {
          h(!1), i == null || i(N);
        },
        ...u,
        children: n
      }
    );
  }
);
Km.displayName = "IconButton";
var Xm = (e) => {
  switch (e) {
    case "start":
      return "flex-start";
    case "center":
      return "center";
    case "end":
      return "flex-end";
    case "stretch":
      return "stretch";
    default:
      return "center";
  }
}, Ym = (e) => {
  switch (e) {
    case "start":
      return "flex-start";
    case "center":
      return "center";
    case "end":
      return "flex-end";
    case "between":
      return "space-between";
    case "around":
      return "space-around";
    case "evenly":
      return "space-evenly";
    default:
      return "flex-start";
  }
}, gf = V.forwardRef(
  ({
    height: e = "default",
    customHeight: t,
    align: n = "center",
    justify: r = "start",
    gap: l = _.spacing.md,
    padding: o = _.spacing.md,
    fullWidth: i = !0,
    divider: u = !1,
    children: s,
    style: a,
    ...h
  }, m) => {
    const p = t ?? _.rowHeight[e], y = {
      display: "flex",
      alignItems: Xm(n),
      justifyContent: Ym(r),
      gap: l,
      padding: `0 ${o}px`,
      height: typeof p == "number" ? `${p}px` : p,
      width: i ? "100%" : "auto",
      boxSizing: "border-box",
      fontFamily: "ui-sans-serif, system-ui",
      overflow: "hidden",
      ...a
    };
    if (u && V.Children.count(s) > 1) {
      const w = V.Children.toArray(s), k = [];
      return w.forEach((N, f) => {
        k.push(
          /* @__PURE__ */ C.jsx(V.Fragment, { children: N }, `child-${f}`)
        ), f < w.length - 1 && k.push(
          /* @__PURE__ */ C.jsx(
            "div",
            {
              style: {
                width: 1,
                height: "60%",
                backgroundColor: _.colors.border.default,
                flexShrink: 0
              }
            },
            `divider-${f}`
          )
        );
      }), /* @__PURE__ */ C.jsx("div", { ref: m, style: y, ...h, children: k });
    }
    return /* @__PURE__ */ C.jsx("div", { ref: m, style: y, ...h, children: s });
  }
);
gf.displayName = "Row";
var Gm = V.forwardRef(
  ({
    expandable: e = !1,
    minHeight: t = _.rowHeight.default,
    maxHeight: n = 120,
    children: r,
    style: l,
    ...o
  }, i) => {
    const u = e ? {
      minHeight: `${t}px`,
      maxHeight: `${n}px`,
      height: "auto"
    } : {
      height: `${t}px`
    };
    return /* @__PURE__ */ C.jsx(
      gf,
      {
        ref: i,
        customHeight: "auto",
        style: {
          ...u,
          ...l
        },
        ...o,
        children: r
      }
    );
  }
);
Gm.displayName = "ContextRow";
function Zm(e) {
  if (typeof window > "u") return () => {
  };
  if (window === window.parent) return () => {
  };
  const t = (n) => {
    if (n.defaultPrevented) return;
    const r = n.target;
    r != null && r.closest("[data-no-context]") || (n.preventDefault(), window.parent.postMessage(
      {
        type: "OPEN_CONTEXT_MENU",
        x: n.clientX,
        y: n.clientY,
        fromIframe: !0,
        instanceId: e.instanceId
      },
      "*"
    ));
  };
  return document.addEventListener("contextmenu", t), () => document.removeEventListener("contextmenu", t);
}
const As = (e) => {
  let t;
  const n = /* @__PURE__ */ new Set(), r = (a, h) => {
    const m = typeof a == "function" ? a(t) : a;
    if (!Object.is(m, t)) {
      const p = t;
      t = h ?? (typeof m != "object" || m === null) ? m : Object.assign({}, t, m), n.forEach((y) => y(t, p));
    }
  }, l = () => t, u = { setState: r, getState: l, getInitialState: () => s, subscribe: (a) => (n.add(a), () => n.delete(a)) }, s = t = e(r, l, u);
  return u;
}, Jm = (e) => e ? As(e) : As, qm = (e) => e;
function bm(e, t = qm) {
  const n = V.useSyncExternalStore(
    e.subscribe,
    V.useCallback(() => t(e.getState()), [e, t]),
    V.useCallback(() => t(e.getInitialState()), [e, t])
  );
  return V.useDebugValue(n), n;
}
const $s = (e) => {
  const t = Jm(e), n = (r) => bm(t, r);
  return Object.assign(n, t), n;
}, eh = (e) => e ? $s(e) : $s;
function Bn(e) {
  return e && typeof e == "object" && "data" in e ? e.data : e;
}
function th(e) {
  const t = Cm(e);
  return {
    async getTree() {
      const n = await t("/tree"), r = Bn(n);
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
      return Bn(o);
    },
    async renameNode(n, r) {
      const l = await t(`/nodes/${n}`, {
        method: "PUT",
        json: { name: r }
      });
      return Bn(l);
    },
    async updateFileContent(n, r) {
      const l = await t(`/files/${n}/content`, {
        method: "PUT",
        json: { content: r }
      });
      return Bn(l);
    },
    async deleteNode(n) {
      const r = await t(`/nodes/${n}`, {
        method: "DELETE"
      });
      return Bn(r);
    }
  };
}
function ot(e, t) {
  for (const n of e) {
    if (n.id === t) return n;
    if (n.children) {
      const r = ot(n.children, t);
      if (r) return r;
    }
  }
  return null;
}
function yf(e, t, n = "") {
  for (const r of e) {
    if (r.id === t) return n;
    if (r.children) {
      const l = yf(r.children, t, r.id);
      if (l) return l;
    }
  }
  return "";
}
function Ti(e, t, n) {
  return e.map((r) => r.id === t ? { ...r, ...n } : r.children ? { ...r, children: Ti(r.children, t, n) } : r);
}
function wf(e, t) {
  return e.filter((n) => n.id !== t).map(
    (n) => n.children ? { ...n, children: wf(n.children, t) } : n
  );
}
function nh(e, t) {
  const n = t()._savedBadgeTimer;
  n && clearTimeout(n);
  const r = setTimeout(() => {
    e({ saveState: "idle", _savedBadgeTimer: null });
  }, 900);
  e({ saveState: "saved", _savedBadgeTimer: r });
}
const B = eh((e, t) => ({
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
    e({ api: th(n) });
  },
  setSelectedFolder: (n) => {
    t().selectedFolderId !== n && e({ selectedFolderId: n });
  },
  handleFileClick: (n, r = !1) => {
    const l = ot(t().tree, n);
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
      var a;
      const i = o.openTabs.filter((h) => {
        const m = ot(l, h);
        return !!(m && m.type === "file");
      });
      let u = o.activeFileId;
      (!u || !i.includes(u)) && (u = i[0] ?? null);
      let s = o.selectedFolderId;
      return (!s || !ot(l, s)) && (s = ((a = l[0]) == null ? void 0 : a.id) ?? null), {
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
    await l.renameNode(n, o), e((i) => ({ tree: Ti(i.tree, n, { name: o }) }));
  },
  // Autosave example: debounce 700ms per file id
  saveContent: (n, r) => {
    const l = t().api;
    if (!l) throw new Error("API not initialized");
    e((u) => ({
      tree: Ti(u.tree, n, { content: r }),
      saveState: "saving"
    }));
    const o = t()._saveTimers;
    o[n] && clearTimeout(o[n]);
    const i = setTimeout(async () => {
      const u = ot(t().tree, n);
      if (!(!u || u.type !== "file"))
        try {
          await l.updateFileContent(n, u.content ?? ""), nh(e, t);
        } catch {
          e({ saveState: "error" });
        }
    }, 700);
    e((u) => ({ _saveTimers: { ...u._saveTimers, [n]: i } }));
  },
  deleteFile: async (n) => {
    const r = t().api;
    if (!r) throw new Error("API not initialized");
    await r.deleteNode(n), e((l) => ({ tree: wf(l.tree, n) })), await t().loadTree();
  }
}));
function dt(e) {
  const t = e === "dark", n = Mm("#007ACC", e);
  return {
    mode: e,
    isDark: t,
    appBg: t ? "#0F1117" : "#F8FAFC",
    shellBg: t ? "#111827" : "#FFFFFF",
    panelBg: t ? "#1F2937" : "#E5E7EB",
    panelAltBg: t ? "#111827" : "#F1F5F9",
    panelHoverBg: t ? "#374151" : "#E2E8F0",
    border: t ? "#1F2937" : "#CBD5E1",
    borderStrong: t ? "#334155" : "#94A3B8",
    textPrimary: t ? "#E5E7EB" : "#0F172A",
    textSecondary: t ? "#94A3B8" : "#475569",
    textMuted: t ? "#64748B" : "#94A3B8",
    accentSolid: n.solid,
    accentSurface: n.surface,
    accentBorder: n.border,
    accentText: n.contrastText
  };
}
function rh(e, t) {
  return Qn(e, {
    mode: t,
    role: "solid"
  });
}
function lh() {
  const e = B((o) => o.fontSize), t = B((o) => o.setFontSize), n = B((o) => o.saveState), r = et(), l = dt(r.mode);
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: "flex justify-between items-center px-3 py-2 border-b",
      style: {
        borderColor: l.border,
        backgroundColor: l.shellBg,
        color: l.textPrimary
      },
      children: [
        /* @__PURE__ */ C.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ C.jsx(
            "span",
            {
              className: "text-xs font-semibold uppercase tracking-[0.15em]",
              style: { color: l.textSecondary },
              children: "Explorer"
            }
          ),
          /* @__PURE__ */ C.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ C.jsx("span", { style: { color: l.textSecondary }, children: "Font" }),
            /* @__PURE__ */ C.jsx(
              "input",
              {
                type: "range",
                min: 12,
                max: 20,
                value: e,
                onChange: (o) => t(Number(o.target.value))
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: e })
          ] })
        ] }),
        /* @__PURE__ */ C.jsxs("div", { className: "text-sm", style: { color: l.textSecondary }, children: [
          n === "saving" && "Saving...",
          n === "saved" && "Saved",
          n === "error" && "Error"
        ] })
      ]
    }
  );
}
function Bs(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function oh(e) {
  if (Array.isArray(e)) return e;
}
function ih(e, t, n) {
  return (t = ph(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function uh(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, l, o, i, u = [], s = !0, a = !1;
    try {
      if (o = (n = n.call(e)).next, t !== 0) for (; !(s = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); s = !0) ;
    } catch (h) {
      a = !0, l = h;
    } finally {
      try {
        if (!s && n.return != null && (i = n.return(), Object(i) !== i)) return;
      } finally {
        if (a) throw l;
      }
    }
    return u;
  }
}
function sh() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Us(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Hs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Us(Object(n), !0).forEach(function(r) {
      ih(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Us(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function ah(e, t) {
  if (e == null) return {};
  var n, r, l = ch(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (l[n] = e[n]);
  }
  return l;
}
function ch(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function fh(e, t) {
  return oh(e) || uh(e, t) || mh(e, t) || sh();
}
function dh(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ph(e) {
  var t = dh(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function mh(e, t) {
  if (e) {
    if (typeof e == "string") return Bs(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Bs(e, t) : void 0;
  }
}
function hh(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function Vs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Ws(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vs(Object(n), !0).forEach(function(r) {
      hh(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vs(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function vh() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    return t.reduceRight(function(l, o) {
      return o(l);
    }, r);
  };
}
function Kn(e) {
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
function Dl(e) {
  return {}.toString.call(e).includes("Object");
}
function gh(e) {
  return !Object.keys(e).length;
}
function xr(e) {
  return typeof e == "function";
}
function yh(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function wh(e, t) {
  return Dl(t) || _t("changeType"), Object.keys(t).some(function(n) {
    return !yh(e, n);
  }) && _t("changeField"), t;
}
function Sh(e) {
  xr(e) || _t("selectorType");
}
function xh(e) {
  xr(e) || Dl(e) || _t("handlerType"), Dl(e) && Object.values(e).some(function(t) {
    return !xr(t);
  }) && _t("handlersType");
}
function kh(e) {
  e || _t("initialIsRequired"), Dl(e) || _t("initialType"), gh(e) && _t("initialContent");
}
function Eh(e, t) {
  throw new Error(e[t] || e.default);
}
var Ch = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, _t = Kn(Eh)(Ch), Yr = {
  changes: wh,
  selector: Sh,
  handler: xh,
  initial: kh
};
function Ph(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  Yr.initial(e), Yr.handler(t);
  var n = {
    current: e
  }, r = Kn(_h)(n, t), l = Kn(jh)(n), o = Kn(Yr.changes)(e), i = Kn(Nh)(n);
  function u() {
    var a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(h) {
      return h;
    };
    return Yr.selector(a), a(n.current);
  }
  function s(a) {
    vh(r, l, o, i)(a);
  }
  return [u, s];
}
function Nh(e, t) {
  return xr(t) ? t(e.current) : t;
}
function jh(e, t) {
  return e.current = Ws(Ws({}, e.current), t), t;
}
function _h(e, t, n) {
  return xr(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var l;
    return (l = t[r]) === null || l === void 0 ? void 0 : l.call(t, e.current[r]);
  }), n;
}
var Th = {
  create: Ph
}, zh = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function Fh(e) {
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
function Oh(e) {
  return {}.toString.call(e).includes("Object");
}
function Lh(e) {
  return e || Qs("configIsRequired"), Oh(e) || Qs("configType"), e.urls ? (Rh(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function Rh() {
  console.warn(Sf.deprecation);
}
function Ih(e, t) {
  throw new Error(e[t] || e.default);
}
var Sf = {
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
}, Qs = Fh(Ih)(Sf), Mh = {
  config: Lh
}, Dh = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(l) {
    return n.reduceRight(function(o, i) {
      return i(o);
    }, l);
  };
};
function xf(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], xf(e[n], t[n]));
  }), Hs(Hs({}, e), t);
}
var Ah = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function Oo(e) {
  var t = !1, n = new Promise(function(r, l) {
    e.then(function(o) {
      return t ? l(Ah) : r(o);
    }), e.catch(l);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var $h = ["monaco"], Bh = Th.create({
  config: zh,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), kf = fh(Bh, 2), _r = kf[0], no = kf[1];
function Uh(e) {
  var t = Mh.config(e), n = t.monaco, r = ah(t, $h);
  no(function(l) {
    return {
      config: xf(l.config, r),
      monaco: n
    };
  });
}
function Hh() {
  var e = _r(function(t) {
    var n = t.monaco, r = t.isInitialized, l = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: l
    };
  });
  if (!e.isInitialized) {
    if (no({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), Oo(Lo);
    if (window.monaco && window.monaco.editor)
      return Ef(window.monaco), e.resolve(window.monaco), Oo(Lo);
    Dh(Vh, Qh)(Kh);
  }
  return Oo(Lo);
}
function Vh(e) {
  return document.body.appendChild(e);
}
function Wh(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function Qh(e) {
  var t = _r(function(r) {
    var l = r.config, o = r.reject;
    return {
      config: l,
      reject: o
    };
  }), n = Wh("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Kh() {
  var e = _r(function(n) {
    var r = n.config, l = n.resolve, o = n.reject;
    return {
      config: r,
      resolve: l,
      reject: o
    };
  }), t = window.require;
  t.config(e.config), t(["vs/editor/editor.main"], function(n) {
    var r = n.m || n;
    Ef(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function Ef(e) {
  _r().monaco || no({
    monaco: e
  });
}
function Xh() {
  return _r(function(e) {
    var t = e.monaco;
    return t;
  });
}
var Lo = new Promise(function(e, t) {
  return no({
    resolve: e,
    reject: t
  });
}), Cf = {
  config: Uh,
  init: Hh,
  __getMonacoInstance: Xh
}, Yh = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, Ro = Yh, Gh = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, Zh = Gh;
function Jh({ children: e }) {
  return V.createElement("div", { style: Zh.container }, e);
}
var qh = Jh, bh = qh;
function ev({ width: e, height: t, isEditorReady: n, loading: r, _ref: l, className: o, wrapperProps: i }) {
  return V.createElement("section", { style: { ...Ro.wrapper, width: e, height: t }, ...i }, !n && V.createElement(bh, null, r), V.createElement("div", { ref: l, style: { ...Ro.fullWidth, ...!n && Ro.hide }, className: o }));
}
var tv = ev, Pf = L.memo(tv);
function nv(e) {
  L.useEffect(e, []);
}
var Nf = nv;
function rv(e, t, n = !0) {
  let r = L.useRef(!0);
  L.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var je = rv;
function nr() {
}
function mn(e, t, n, r) {
  return lv(e, r) || ov(e, t, n, r);
}
function lv(e, t) {
  return e.editor.getModel(jf(e, t));
}
function ov(e, t, n, r) {
  return e.editor.createModel(t, n, r ? jf(e, r) : void 0);
}
function jf(e, t) {
  return e.Uri.parse(t);
}
function iv({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: l, originalModelPath: o, modifiedModelPath: i, keepCurrentOriginalModel: u = !1, keepCurrentModifiedModel: s = !1, theme: a = "light", loading: h = "Loading...", options: m = {}, height: p = "100%", width: y = "100%", className: w, wrapperProps: k = {}, beforeMount: N = nr, onMount: f = nr }) {
  let [c, d] = L.useState(!1), [v, E] = L.useState(!0), S = L.useRef(null), g = L.useRef(null), z = L.useRef(null), R = L.useRef(f), x = L.useRef(N), q = L.useRef(!1);
  Nf(() => {
    let O = Cf.init();
    return O.then((H) => (g.current = H) && E(!1)).catch((H) => (H == null ? void 0 : H.type) !== "cancelation" && console.error("Monaco initialization: error:", H)), () => S.current ? we() : O.cancel();
  }), je(() => {
    if (S.current && g.current) {
      let O = S.current.getOriginalEditor(), H = mn(g.current, e || "", r || n || "text", o || "");
      H !== O.getModel() && O.setModel(H);
    }
  }, [o], c), je(() => {
    if (S.current && g.current) {
      let O = S.current.getModifiedEditor(), H = mn(g.current, t || "", l || n || "text", i || "");
      H !== O.getModel() && O.setModel(H);
    }
  }, [i], c), je(() => {
    let O = S.current.getModifiedEditor();
    O.getOption(g.current.editor.EditorOption.readOnly) ? O.setValue(t || "") : t !== O.getValue() && (O.executeEdits("", [{ range: O.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), O.pushUndoStop());
  }, [t], c), je(() => {
    var O, H;
    (H = (O = S.current) == null ? void 0 : O.getModel()) == null || H.original.setValue(e || "");
  }, [e], c), je(() => {
    let { original: O, modified: H } = S.current.getModel();
    g.current.editor.setModelLanguage(O, r || n || "text"), g.current.editor.setModelLanguage(H, l || n || "text");
  }, [n, r, l], c), je(() => {
    var O;
    (O = g.current) == null || O.editor.setTheme(a);
  }, [a], c), je(() => {
    var O;
    (O = S.current) == null || O.updateOptions(m);
  }, [m], c);
  let X = L.useCallback(() => {
    var Le;
    if (!g.current) return;
    x.current(g.current);
    let O = mn(g.current, e || "", r || n || "text", o || ""), H = mn(g.current, t || "", l || n || "text", i || "");
    (Le = S.current) == null || Le.setModel({ original: O, modified: H });
  }, [n, t, l, e, r, o, i]), ne = L.useCallback(() => {
    var O;
    !q.current && z.current && (S.current = g.current.editor.createDiffEditor(z.current, { automaticLayout: !0, ...m }), X(), (O = g.current) == null || O.editor.setTheme(a), d(!0), q.current = !0);
  }, [m, a, X]);
  L.useEffect(() => {
    c && R.current(S.current, g.current);
  }, [c]), L.useEffect(() => {
    !v && !c && ne();
  }, [v, c, ne]);
  function we() {
    var H, Le, j, I;
    let O = (H = S.current) == null ? void 0 : H.getModel();
    u || ((Le = O == null ? void 0 : O.original) == null || Le.dispose()), s || ((j = O == null ? void 0 : O.modified) == null || j.dispose()), (I = S.current) == null || I.dispose();
  }
  return V.createElement(Pf, { width: y, height: p, isEditorReady: c, loading: h, _ref: z, className: w, wrapperProps: k });
}
var uv = iv;
L.memo(uv);
function sv(e) {
  let t = L.useRef();
  return L.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var av = sv, Gr = /* @__PURE__ */ new Map();
function cv({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: l, path: o, theme: i = "light", line: u, loading: s = "Loading...", options: a = {}, overrideServices: h = {}, saveViewState: m = !0, keepCurrentModel: p = !1, width: y = "100%", height: w = "100%", className: k, wrapperProps: N = {}, beforeMount: f = nr, onMount: c = nr, onChange: d, onValidate: v = nr }) {
  let [E, S] = L.useState(!1), [g, z] = L.useState(!0), R = L.useRef(null), x = L.useRef(null), q = L.useRef(null), X = L.useRef(c), ne = L.useRef(f), we = L.useRef(), O = L.useRef(r), H = av(o), Le = L.useRef(!1), j = L.useRef(!1);
  Nf(() => {
    let F = Cf.init();
    return F.then((M) => (R.current = M) && z(!1)).catch((M) => (M == null ? void 0 : M.type) !== "cancelation" && console.error("Monaco initialization: error:", M)), () => x.current ? D() : F.cancel();
  }), je(() => {
    var M, oe, Pe, Xe;
    let F = mn(R.current, e || r || "", t || l || "", o || n || "");
    F !== ((M = x.current) == null ? void 0 : M.getModel()) && (m && Gr.set(H, (oe = x.current) == null ? void 0 : oe.saveViewState()), (Pe = x.current) == null || Pe.setModel(F), m && ((Xe = x.current) == null || Xe.restoreViewState(Gr.get(o))));
  }, [o], E), je(() => {
    var F;
    (F = x.current) == null || F.updateOptions(a);
  }, [a], E), je(() => {
    !x.current || r === void 0 || (x.current.getOption(R.current.editor.EditorOption.readOnly) ? x.current.setValue(r) : r !== x.current.getValue() && (j.current = !0, x.current.executeEdits("", [{ range: x.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), x.current.pushUndoStop(), j.current = !1));
  }, [r], E), je(() => {
    var M, oe;
    let F = (M = x.current) == null ? void 0 : M.getModel();
    F && l && ((oe = R.current) == null || oe.editor.setModelLanguage(F, l));
  }, [l], E), je(() => {
    var F;
    u !== void 0 && ((F = x.current) == null || F.revealLine(u));
  }, [u], E), je(() => {
    var F;
    (F = R.current) == null || F.editor.setTheme(i);
  }, [i], E);
  let I = L.useCallback(() => {
    var F;
    if (!(!q.current || !R.current) && !Le.current) {
      ne.current(R.current);
      let M = o || n, oe = mn(R.current, r || e || "", t || l || "", M || "");
      x.current = (F = R.current) == null ? void 0 : F.editor.create(q.current, { model: oe, automaticLayout: !0, ...a }, h), m && x.current.restoreViewState(Gr.get(M)), R.current.editor.setTheme(i), u !== void 0 && x.current.revealLine(u), S(!0), Le.current = !0;
    }
  }, [e, t, n, r, l, o, a, h, m, i, u]);
  L.useEffect(() => {
    E && X.current(x.current, R.current);
  }, [E]), L.useEffect(() => {
    !g && !E && I();
  }, [g, E, I]), O.current = r, L.useEffect(() => {
    var F, M;
    E && d && ((F = we.current) == null || F.dispose(), we.current = (M = x.current) == null ? void 0 : M.onDidChangeModelContent((oe) => {
      j.current || d(x.current.getValue(), oe);
    }));
  }, [E, d]), L.useEffect(() => {
    if (E) {
      let F = R.current.editor.onDidChangeMarkers((M) => {
        var Pe;
        let oe = (Pe = x.current.getModel()) == null ? void 0 : Pe.uri;
        if (oe && M.find((Xe) => Xe.path === oe.path)) {
          let Xe = R.current.editor.getModelMarkers({ resource: oe });
          v == null || v(Xe);
        }
      });
      return () => {
        F == null || F.dispose();
      };
    }
    return () => {
    };
  }, [E, v]);
  function D() {
    var F, M;
    (F = we.current) == null || F.dispose(), p ? m && Gr.set(o, x.current.saveViewState()) : (M = x.current.getModel()) == null || M.dispose(), x.current.dispose();
  }
  return V.createElement(Pf, { width: y, height: w, isEditorReady: E, loading: s, _ref: q, className: k, wrapperProps: N });
}
var fv = cv, dv = L.memo(fv), pv = dv;
const mv = {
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
function _f(e) {
  var n;
  const t = ((n = e.split(".").pop()) == null ? void 0 : n.toLowerCase()) || "";
  return mv[t] || "plaintext";
}
function Ks() {
  const e = et(), t = dt(e.mode);
  return /* @__PURE__ */ C.jsx(
    "div",
    {
      className: "flex h-full select-none items-center justify-center",
      style: {
        backgroundColor: t.appBg,
        color: t.textSecondary
      },
      children: /* @__PURE__ */ C.jsxs("div", { className: "space-y-5 text-center", children: [
        /* @__PURE__ */ C.jsx(
          "div",
          {
            className: "text-7xl font-light opacity-20",
            style: { color: t.textMuted },
            children: "</>"
          }
        ),
        /* @__PURE__ */ C.jsx(
          "h1",
          {
            className: "text-2xl font-light tracking-wide",
            style: { color: t.textPrimary },
            children: "Mini VS Code"
          }
        ),
        /* @__PURE__ */ C.jsxs("div", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ C.jsx("p", { children: "Click on a file in the explorer to start editing" }),
          /* @__PURE__ */ C.jsxs("p", { className: "flex items-center justify-center gap-1.5", children: [
            /* @__PURE__ */ C.jsx(
              "kbd",
              {
                className: "rounded border px-1.5 py-0.5 text-[11px] font-mono",
                style: {
                  backgroundColor: t.panelBg,
                  borderColor: t.borderStrong,
                  color: t.textPrimary
                },
                children: "Ctrl"
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "+ Click also opens and focuses the file tab" })
          ] })
        ] })
      ] })
    }
  );
}
function hv() {
  const e = B((s) => s.activeFileId), t = B((s) => s.theme), n = B((s) => s.fontSize), r = B((s) => s.tree), l = B((s) => s.saveContent), o = et(), i = dt(o.mode);
  if (!e) return /* @__PURE__ */ C.jsx(Ks, {});
  const u = ot(r, e);
  return !u || u.type !== "file" ? /* @__PURE__ */ C.jsx(Ks, {}) : /* @__PURE__ */ C.jsx(
    pv,
    {
      height: "100%",
      defaultValue: u.content || "",
      language: _f(u.name),
      theme: t,
      onChange: (s) => {
        l(e, s || "");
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
      loading: /* @__PURE__ */ C.jsx(
        "div",
        {
          className: "flex h-full items-center justify-center",
          style: {
            backgroundColor: i.appBg,
            color: i.textSecondary
          },
          children: /* @__PURE__ */ C.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ C.jsx(
              "div",
              {
                className: "h-5 w-5 animate-spin rounded-full border-2 border-t-transparent",
                style: {
                  borderColor: i.accentSolid,
                  borderTopColor: "transparent"
                }
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "Loading editor..." })
          ] })
        }
      )
    },
    e
  );
}
var Tf = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
}, Xs = V.createContext && /* @__PURE__ */ V.createContext(Tf), vv = ["attr", "size", "title"];
function gv(e, t) {
  if (e == null) return {};
  var n = yv(e, t), r, l;
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (l = 0; l < o.length; l++)
      r = o[l], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function yv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Al() {
  return Al = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, Al.apply(this, arguments);
}
function Ys(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function $l(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ys(Object(n), !0).forEach(function(r) {
      wv(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ys(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function wv(e, t, n) {
  return t = Sv(t), t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Sv(e) {
  var t = xv(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xv(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function zf(e) {
  return e && e.map((t, n) => /* @__PURE__ */ V.createElement(t.tag, $l({
    key: n
  }, t.attr), zf(t.child)));
}
function It(e) {
  return (t) => /* @__PURE__ */ V.createElement(kv, Al({
    attr: $l({}, e.attr)
  }, t), zf(e.child));
}
function kv(e) {
  var t = (n) => {
    var {
      attr: r,
      size: l,
      title: o
    } = e, i = gv(e, vv), u = l || n.size || "1em", s;
    return n.className && (s = n.className), e.className && (s = (s ? s + " " : "") + e.className), /* @__PURE__ */ V.createElement("svg", Al({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, n.attr, r, i, {
      className: s,
      style: $l($l({
        color: e.color || n.color
      }, n.style), e.style),
      height: u,
      width: u,
      xmlns: "http://www.w3.org/2000/svg"
    }), o && /* @__PURE__ */ V.createElement("title", null, o), e.children);
  };
  return Xs !== void 0 ? /* @__PURE__ */ V.createElement(Xs.Consumer, null, (n) => t(n)) : t(Tf);
}
function Ff(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polyline", attr: { points: "6 9 12 15 18 9" }, child: [] }] })(e);
}
function Ev(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polyline", attr: { points: "9 18 15 12 9 6" }, child: [] }] })(e);
}
function Cv(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }, child: [] }, { tag: "polyline", attr: { points: "14 2 14 8 20 8" }, child: [] }, { tag: "line", attr: { x1: "12", y1: "18", x2: "12", y2: "12" }, child: [] }, { tag: "line", attr: { x1: "9", y1: "15", x2: "15", y2: "15" }, child: [] }] })(e);
}
function Pv(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }, child: [] }, { tag: "polyline", attr: { points: "13 2 13 9 20 9" }, child: [] }] })(e);
}
function Nv(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }, child: [] }, { tag: "line", attr: { x1: "12", y1: "11", x2: "12", y2: "17" }, child: [] }, { tag: "line", attr: { x1: "9", y1: "14", x2: "15", y2: "14" }, child: [] }] })(e);
}
function jv(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" }, child: [] }] })(e);
}
function _v(e) {
  return It({ attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "line", attr: { x1: "18", y1: "6", x2: "6", y2: "18" }, child: [] }, { tag: "line", attr: { x1: "6", y1: "6", x2: "18", y2: "18" }, child: [] }] })(e);
}
function Tv(e) {
  return It({ attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M9 9H4v1h5V9z" }, child: [] }, { tag: "path", attr: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 3l1-1h7l1 1v7l-1 1h-2v2l-1 1H3l-1-1V6l1-1h2V3zm1 2h4l1 1v4h2V3H6v2zm4 1H3v7h7V6z" }, child: [] }] })(e);
}
function Of({
  node: e,
  depth: t,
  collapseSignal: n
}) {
  var S;
  const r = B((g) => g.selectedFolderId), l = B((g) => g.setSelectedFolder), o = B((g) => g.renameFile), i = B((g) => g.handleFileClick), u = B((g) => g.activeFileId), s = et(), a = dt(s.mode), [h, m] = L.useState(!0), [p, y] = L.useState(!1), [w, k] = L.useState(e.name);
  L.useEffect(() => {
    n > 0 && m(!1);
  }, [n]);
  const N = e.type === "folder", f = e.type === "file" && u === e.id, c = r === e.id && !f, d = async () => {
    const g = w.trim();
    if (y(!1), !g || g === e.name) {
      k(e.name);
      return;
    }
    try {
      await o(e.id, g);
    } catch {
      k(e.name);
    }
  }, v = f ? a.accentSurface : c ? a.panelHoverBg : "transparent", E = f ? a.textPrimary : a.textSecondary;
  return /* @__PURE__ */ C.jsxs("div", { children: [
    /* @__PURE__ */ C.jsxs(
      "div",
      {
        className: "flex cursor-pointer items-center gap-1 py-[3px] pr-2 select-none",
        style: {
          paddingLeft: `${t * 16 + 8}px`,
          backgroundColor: v,
          color: E
        },
        onClick: (g) => {
          if (!p) {
            if (N) {
              m((z) => !z), l(e.id);
              return;
            }
            l(e.id), i(e.id, g.ctrlKey || g.metaKey);
          }
        },
        onDoubleClick: () => y(!0),
        children: [
          /* @__PURE__ */ C.jsx("span", { className: "flex w-4 justify-center", children: N && (h ? /* @__PURE__ */ C.jsx(Ff, { size: 14 }) : /* @__PURE__ */ C.jsx(Ev, { size: 14 })) }),
          /* @__PURE__ */ C.jsx("span", { className: "flex w-[18px] justify-center", children: N ? /* @__PURE__ */ C.jsx(jv, { size: 14 }) : /* @__PURE__ */ C.jsx(Pv, { size: 14 }) }),
          p ? /* @__PURE__ */ C.jsx(
            "input",
            {
              value: w,
              onChange: (g) => k(g.target.value),
              onBlur: d,
              onKeyDown: (g) => {
                g.key === "Enter" && d(), g.key === "Escape" && (y(!1), k(e.name));
              },
              autoFocus: !0,
              className: "px-1 text-[13px] outline-none",
              style: {
                backgroundColor: a.shellBg,
                color: a.textPrimary,
                border: `1px solid ${a.accentSolid}`
              }
            }
          ) : /* @__PURE__ */ C.jsx("span", { className: "truncate text-[13px]", children: e.name })
        ]
      }
    ),
    N && h && ((S = e.children) == null ? void 0 : S.map((g) => /* @__PURE__ */ C.jsx(
      Of,
      {
        node: g,
        depth: t + 1,
        collapseSignal: n
      },
      g.id
    )))
  ] });
}
function zv() {
  var k;
  const e = B((N) => N.tree), t = B((N) => N.selectedFolderId), n = B((N) => N.setSelectedFolder), r = B((N) => N.createFile), l = et(), o = dt(l.mode), [i, u] = L.useState(0), [s, a] = L.useState(null), [h, m] = L.useState(""), p = e[0], y = (N) => {
    if (!p) return;
    let f = t || p.id;
    const c = ot(e, f);
    (c == null ? void 0 : c.type) === "file" && (f = yf(e, f) || p.id), a({ parentId: f, type: N }), m(N === "file" ? "untitled.ts" : "new-folder");
  }, w = t === (p == null ? void 0 : p.id);
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: "flex h-full w-60 min-w-[200px] flex-col select-none",
      style: {
        backgroundColor: o.shellBg,
        borderRight: `1px solid ${o.border}`,
        color: o.textPrimary
      },
      children: [
        /* @__PURE__ */ C.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-4 py-2 text-[11px] font-semibold uppercase tracking-wider",
            style: { color: o.textSecondary },
            children: [
              /* @__PURE__ */ C.jsx("span", { children: "Explorer" }),
              /* @__PURE__ */ C.jsx("div", { className: "flex gap-0.5", children: [
                { title: "New File", icon: /* @__PURE__ */ C.jsx(Cv, { size: 15 }), onClick: () => y("file") },
                { title: "New Folder", icon: /* @__PURE__ */ C.jsx(Nv, { size: 15 }), onClick: () => y("folder") },
                { title: "Collapse All", icon: /* @__PURE__ */ C.jsx(Tv, { size: 15 }), onClick: () => u((N) => N + 1) }
              ].map((N) => /* @__PURE__ */ C.jsx(
                "button",
                {
                  className: "rounded p-1",
                  style: { color: o.textPrimary },
                  title: N.title,
                  onClick: N.onClick,
                  type: "button",
                  children: N.icon
                },
                N.title
              )) })
            ]
          }
        ),
        /* @__PURE__ */ C.jsxs(
          "div",
          {
            className: "flex cursor-pointer items-center gap-1.5 border-l-2 py-[3px] text-[11px] font-bold uppercase tracking-wider",
            style: {
              paddingLeft: w ? 10 : 12,
              backgroundColor: w ? o.panelHoverBg : "transparent",
              borderLeftColor: w ? o.accentSolid : "transparent",
              color: w ? o.textPrimary : o.textSecondary
            },
            onClick: () => p && n(p.id),
            children: [
              /* @__PURE__ */ C.jsx(Ff, { size: 12 }),
              /* @__PURE__ */ C.jsx("span", { children: (p == null ? void 0 : p.name) ?? "Project" })
            ]
          }
        ),
        /* @__PURE__ */ C.jsxs("div", { className: "custom-scrollbar flex-1 overflow-y-auto py-1", children: [
          !p && /* @__PURE__ */ C.jsx(
            "div",
            {
              className: "px-3 py-2 text-[12px]",
              style: { color: o.textMuted },
              children: "Loading files..."
            }
          ),
          (k = p == null ? void 0 : p.children) == null ? void 0 : k.map((N) => /* @__PURE__ */ C.jsx(
            Of,
            {
              node: N,
              depth: 0,
              collapseSignal: i
            },
            N.id
          )),
          s && /* @__PURE__ */ C.jsx("div", { className: "px-4 py-1", children: /* @__PURE__ */ C.jsx(
            "input",
            {
              autoFocus: !0,
              value: h,
              onChange: (N) => m(N.target.value),
              onBlur: async () => {
                if (!h.trim()) {
                  a(null);
                  return;
                }
                await r(
                  s.parentId,
                  h.trim(),
                  s.type
                ), a(null);
              },
              onKeyDown: async (N) => {
                N.key === "Enter" && (h.trim() && await r(
                  s.parentId,
                  h.trim(),
                  s.type
                ), a(null)), N.key === "Escape" && a(null);
              },
              className: "w-full px-1 py-[2px] text-[13px] outline-none",
              style: {
                backgroundColor: o.panelBg,
                color: o.textPrimary,
                border: `1px solid ${o.accentSolid}`
              }
            }
          ) })
        ] })
      ]
    }
  );
}
function Fv({ name: e }) {
  var l;
  const t = et(), n = ((l = e.split(".").pop()) == null ? void 0 : l.toLowerCase()) || "", r = {
    ts: "#3178c6",
    tsx: "#3178c6",
    js: "#f0db4f",
    jsx: "#61dafb",
    json: "#cbcb41",
    html: "#e44d26",
    css: "#563d7c",
    scss: "#c6538c",
    md: "#519aba",
    py: "#3572a5"
  };
  return /* @__PURE__ */ C.jsx(
    "span",
    {
      className: "text-[10px] flex-shrink-0",
      style: {
        color: rh(r[n] || "#969696", t.mode)
      },
      children: "●"
    }
  );
}
function Ov() {
  const e = B((u) => u.openTabs), t = B((u) => u.activeFileId), n = B((u) => u.handleFileClick), r = B((u) => u.closeTab), l = B((u) => u.tree), o = et(), i = dt(o.mode);
  return e.length === 0 ? null : /* @__PURE__ */ C.jsx(
    "div",
    {
      className: "flex h-[36px] flex-shrink-0 overflow-x-auto overflow-y-hidden custom-scrollbar-x",
      style: { backgroundColor: i.panelBg },
      children: e.map((u) => {
        const s = ot(l, u);
        if (!s) return null;
        const a = t === u;
        return /* @__PURE__ */ C.jsxs(
          "div",
          {
            className: "group relative flex items-center gap-2 pl-3 pr-2 h-full text-[13px] cursor-pointer flex-shrink-0 min-w-0 border-r",
            style: {
              borderRightColor: i.border,
              backgroundColor: a ? i.panelAltBg : i.panelBg,
              color: a ? i.textPrimary : i.textSecondary
            },
            onClick: () => n(u, !1),
            children: [
              a && /* @__PURE__ */ C.jsx(
                "div",
                {
                  className: "absolute top-0 left-0 right-0 h-[2px]",
                  style: { backgroundColor: i.accentSolid }
                }
              ),
              /* @__PURE__ */ C.jsx(Fv, { name: s.name }),
              /* @__PURE__ */ C.jsx("span", { className: "truncate max-w-[120px]", children: s.name }),
              /* @__PURE__ */ C.jsx(
                "button",
                {
                  className: `p-0.5 rounded flex-shrink-0 transition-opacity ${a ? "opacity-80 hover:opacity-100" : "opacity-0 group-hover:opacity-70"}`,
                  style: {
                    backgroundColor: "transparent",
                    color: "inherit"
                  },
                  onClick: (h) => {
                    h.stopPropagation(), r(u);
                  },
                  title: "Close",
                  type: "button",
                  children: /* @__PURE__ */ C.jsx(_v, { size: 14 })
                }
              )
            ]
          },
          u
        );
      })
    }
  );
}
function Lv() {
  const e = B((u) => u.activeFileId), t = B((u) => u.fontSize), n = B((u) => u.setFontSize), r = B((u) => u.tree), l = et(), o = dt(l.mode), i = e ? ot(r, e) : null;
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: "h-[24px] flex items-center justify-between px-3 text-[12px] flex-shrink-0 select-none",
      style: {
        backgroundColor: o.accentSolid,
        color: o.accentText
      },
      children: [
        /* @__PURE__ */ C.jsx("div", { className: "flex items-center gap-4", children: i ? /* @__PURE__ */ C.jsx("span", { className: "opacity-90", children: i.name }) : /* @__PURE__ */ C.jsx("span", { className: "opacity-70", children: "No file open" }) }),
        /* @__PURE__ */ C.jsxs("div", { className: "flex items-center gap-3", children: [
          i && /* @__PURE__ */ C.jsx("span", { className: "opacity-80 capitalize", children: _f(i.name) }),
          /* @__PURE__ */ C.jsxs("div", { className: "flex items-center gap-1.5 opacity-80", children: [
            /* @__PURE__ */ C.jsx(
              "button",
              {
                onClick: () => n(Math.max(10, t - 1)),
                className: "hover:opacity-100 px-0.5",
                title: "Decrease font size",
                type: "button",
                children: "A-"
              }
            ),
            /* @__PURE__ */ C.jsxs("span", { className: "text-[11px]", children: [
              t,
              "px"
            ] }),
            /* @__PURE__ */ C.jsx(
              "button",
              {
                onClick: () => n(Math.min(28, t + 1)),
                className: "hover:opacity-100 px-0.5",
                title: "Increase font size",
                type: "button",
                children: "A+"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Rv() {
  const e = et(), t = dt(e.mode);
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: "flex h-screen w-screen",
      style: {
        backgroundColor: t.appBg,
        color: t.textPrimary
      },
      children: [
        /* @__PURE__ */ C.jsx(zv, {}),
        /* @__PURE__ */ C.jsxs("div", { className: "flex flex-col flex-1 min-w-0", children: [
          /* @__PURE__ */ C.jsx(lh, {}),
          /* @__PURE__ */ C.jsx(Ov, {}),
          /* @__PURE__ */ C.jsx("div", { className: "flex-1 min-h-0", children: /* @__PURE__ */ C.jsx(hv, {}) }),
          /* @__PURE__ */ C.jsx(Lv, {})
        ] })
      ]
    }
  );
}
function Iv({ ctx: e }) {
  const t = B((i) => i.initApi), n = B((i) => i.loadTree), r = B((i) => i.setTheme), l = et(), o = dt(l.mode);
  return L.useEffect(() => {
    t(e), n().catch((i) => {
      console.error("Failed to load editor tree:", i);
    });
  }, [e, t, n]), L.useEffect(() => {
    r(l.mode === "dark" ? "vs-dark" : "vs-light");
  }, [r, l.mode]), /* @__PURE__ */ C.jsx(
    "div",
    {
      style: {
        fontFamily: "ui-sans-serif",
        backgroundColor: o.appBg,
        color: o.textPrimary
      },
      children: /* @__PURE__ */ C.jsx(Rv, {})
    }
  );
}
let bt = null, Ze = null;
function Mv({ ctx: e }) {
  return /* @__PURE__ */ C.jsx(Iv, { ctx: e });
}
function Av(e, t) {
  Ze == null || Ze(), Ze = null, Tm(t.theme), e.innerHTML = "";
  const n = document.createElement("div");
  e.appendChild(n), bt = sf(n), bt.render(/* @__PURE__ */ C.jsx(Mv, { ctx: t }));
  const r = Zm(t);
  return Ze = () => {
    try {
      r(), bt == null || bt.unmount();
    } finally {
      bt = null, e.innerHTML = "";
    }
  }, Ze;
}
function $v() {
  Ze == null || Ze(), Ze = null;
}
export {
  Av as mount,
  $v as unmount
};
