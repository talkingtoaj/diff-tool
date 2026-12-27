/**
* @vue/shared v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Kn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const K = {}, it = [], ke = () => {
}, Gs = () => !1, en = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ln = (e) => e.startsWith("onUpdate:"), te = Object.assign, Vn = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, nr = Object.prototype.hasOwnProperty, j = (e, t) => nr.call(e, t), O = Array.isArray, rt = (e) => At(e) === "[object Map]", tn = (e) => At(e) === "[object Set]", fs = (e) => At(e) === "[object Date]", R = (e) => typeof e == "function", z = (e) => typeof e == "string", Te = (e) => typeof e == "symbol", N = (e) => e !== null && typeof e == "object", Js = (e) => (N(e) || R(e)) && R(e.then) && R(e.catch), Ys = Object.prototype.toString, At = (e) => Ys.call(e), sr = (e) => At(e).slice(8, -1), zs = (e) => At(e) === "[object Object]", Un = (e) => z(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, mt = /* @__PURE__ */ Kn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, ir = /-\w/g, pe = nn(
  (e) => e.replace(ir, (t) => t.slice(1).toUpperCase())
), rr = /\B([A-Z])/g, We = nn(
  (e) => e.replace(rr, "-$1").toLowerCase()
), sn = nn((e) => e.charAt(0).toUpperCase() + e.slice(1)), pn = nn(
  (e) => e ? `on${sn(e)}` : ""
), Qe = (e, t) => !Object.is(e, t), Lt = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Zs = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, or = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let us;
const rn = () => us || (us = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wn(e) {
  if (O(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = z(s) ? ur(s) : Wn(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (z(e) || N(e))
    return e;
}
const lr = /;(?![^(]*\))/g, cr = /:([^]+)/, fr = /\/\*[^]*?\*\//g;
function ur(e) {
  const t = {};
  return e.replace(fr, "").split(lr).forEach((n) => {
    if (n) {
      const s = n.split(cr);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Xe(e) {
  let t = "";
  if (z(e))
    t = e;
  else if (O(e))
    for (let n = 0; n < e.length; n++) {
      const s = Xe(e[n]);
      s && (t += s + " ");
    }
  else if (N(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const ar = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", dr = /* @__PURE__ */ Kn(ar);
function Xs(e) {
  return !!e || e === "";
}
function hr(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = Pt(e[s], t[s]);
  return n;
}
function Pt(e, t) {
  if (e === t) return !0;
  let n = fs(e), s = fs(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = Te(e), s = Te(t), n || s)
    return e === t;
  if (n = O(e), s = O(t), n || s)
    return n && s ? hr(e, t) : !1;
  if (n = N(e), s = N(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, r = Object.keys(t).length;
    if (i !== r)
      return !1;
    for (const o in e) {
      const l = e.hasOwnProperty(o), c = t.hasOwnProperty(o);
      if (l && !c || !l && c || !Pt(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Qs(e, t) {
  return e.findIndex((n) => Pt(n, t));
}
const ei = (e) => !!(e && e.__v_isRef === !0), Ae = (e) => z(e) ? e : e == null ? "" : O(e) || N(e) && (e.toString === Ys || !R(e.toString)) ? ei(e) ? Ae(e.value) : JSON.stringify(e, ti, 2) : String(e), ti = (e, t) => ei(t) ? ti(e, t.value) : rt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[gn(s, r) + " =>"] = i, n),
    {}
  )
} : tn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gn(n))
} : Te(t) ? gn(t) : N(t) && !O(t) && !zs(t) ? String(t) : t, gn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Te(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let fe;
class pr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = fe, !t && fe && (this.index = (fe.scopes || (fe.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = fe;
      try {
        return fe = this, t();
      } finally {
        fe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = fe, fe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (fe = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function gr() {
  return fe;
}
let U;
const _n = /* @__PURE__ */ new WeakSet();
class ni {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, fe && fe.active && fe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _n.has(this) && (_n.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ii(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, as(this), ri(this);
    const t = U, n = ge;
    U = this, ge = !0;
    try {
      return this.fn();
    } finally {
      oi(this), U = t, ge = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Gn(t);
      this.deps = this.depsTail = void 0, as(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _n.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    En(this) && this.run();
  }
  get dirty() {
    return En(this);
  }
}
let si = 0, bt, yt;
function ii(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = yt, yt = e;
    return;
  }
  e.next = bt, bt = e;
}
function $n() {
  si++;
}
function qn() {
  if (--si > 0)
    return;
  if (yt) {
    let t = yt;
    for (yt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; bt; ) {
    let t = bt;
    for (bt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function ri(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function oi(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), Gn(s), _r(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function En(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (li(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function li(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ct) || (e.globalVersion = Ct, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !En(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = U, s = ge;
  U = e, ge = !0;
  try {
    ri(e);
    const i = e.fn(e._value);
    (t.version === 0 || Qe(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    U = n, ge = s, oi(e), e.flags &= -3;
  }
}
function Gn(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Gn(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function _r(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let ge = !0;
const ci = [];
function Fe() {
  ci.push(ge), ge = !1;
}
function je() {
  const e = ci.pop();
  ge = e === void 0 ? !0 : e;
}
function as(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = U;
    U = void 0;
    try {
      t();
    } finally {
      U = n;
    }
  }
}
let Ct = 0;
class mr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class fi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!U || !ge || U === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== U)
      n = this.activeLink = new mr(U, this), U.deps ? (n.prevDep = U.depsTail, U.depsTail.nextDep = n, U.depsTail = n) : U.deps = U.depsTail = n, ui(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = U.depsTail, n.nextDep = void 0, U.depsTail.nextDep = n, U.depsTail = n, U.deps === n && (U.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ct++, this.notify(t);
  }
  notify(t) {
    $n();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      qn();
    }
  }
}
function ui(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ui(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const On = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ Symbol(
  ""
), An = /* @__PURE__ */ Symbol(
  ""
), kt = /* @__PURE__ */ Symbol(
  ""
);
function Q(e, t, n) {
  if (ge && U) {
    let s = On.get(e);
    s || On.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new fi()), i.map = s, i.key = n), i.track();
  }
}
function Re(e, t, n, s, i, r) {
  const o = On.get(e);
  if (!o) {
    Ct++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if ($n(), t === "clear")
    o.forEach(l);
  else {
    const c = O(e), d = c && Un(n);
    if (c && n === "length") {
      const a = Number(s);
      o.forEach((h, y) => {
        (y === "length" || y === kt || !Te(y) && y >= a) && l(h);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), d && l(o.get(kt)), t) {
        case "add":
          c ? d && l(o.get("length")) : (l(o.get(et)), rt(e) && l(o.get(An)));
          break;
        case "delete":
          c || (l(o.get(et)), rt(e) && l(o.get(An)));
          break;
        case "set":
          rt(e) && l(o.get(et));
          break;
      }
  }
  qn();
}
function nt(e) {
  const t = /* @__PURE__ */ H(e);
  return t === e ? t : (Q(t, "iterate", kt), /* @__PURE__ */ _e(e) ? t : t.map(De));
}
function on(e) {
  return Q(e = /* @__PURE__ */ H(e), "iterate", kt), e;
}
function Ke(e, t) {
  return /* @__PURE__ */ Ve(e) ? ct(/* @__PURE__ */ tt(e) ? De(t) : t) : De(t);
}
const br = {
  __proto__: null,
  [Symbol.iterator]() {
    return mn(this, Symbol.iterator, (e) => Ke(this, e));
  },
  concat(...e) {
    return nt(this).concat(
      ...e.map((t) => O(t) ? nt(t) : t)
    );
  },
  entries() {
    return mn(this, "entries", (e) => (e[1] = Ke(this, e[1]), e));
  },
  every(e, t) {
    return Oe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Oe(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => Ke(this, s)),
      arguments
    );
  },
  find(e, t) {
    return Oe(
      this,
      "find",
      e,
      t,
      (n) => Ke(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Oe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Oe(
      this,
      "findLast",
      e,
      t,
      (n) => Ke(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Oe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Oe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return bn(this, "includes", e);
  },
  indexOf(...e) {
    return bn(this, "indexOf", e);
  },
  join(e) {
    return nt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return bn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Oe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return pt(this, "pop");
  },
  push(...e) {
    return pt(this, "push", e);
  },
  reduce(e, ...t) {
    return ds(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ds(this, "reduceRight", e, t);
  },
  shift() {
    return pt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Oe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return pt(this, "splice", e);
  },
  toReversed() {
    return nt(this).toReversed();
  },
  toSorted(e) {
    return nt(this).toSorted(e);
  },
  toSpliced(...e) {
    return nt(this).toSpliced(...e);
  },
  unshift(...e) {
    return pt(this, "unshift", e);
  },
  values() {
    return mn(this, "values", (e) => Ke(this, e));
  }
};
function mn(e, t, n) {
  const s = on(e), i = s[t]();
  return s !== e && !/* @__PURE__ */ _e(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = n(r.value)), r;
  }), i;
}
const yr = Array.prototype;
function Oe(e, t, n, s, i, r) {
  const o = on(e), l = o !== e && !/* @__PURE__ */ _e(e), c = o[t];
  if (c !== yr[t]) {
    const h = c.apply(e, r);
    return l ? De(h) : h;
  }
  let d = n;
  o !== e && (l ? d = function(h, y) {
    return n.call(this, Ke(e, h), y, e);
  } : n.length > 2 && (d = function(h, y) {
    return n.call(this, h, y, e);
  }));
  const a = c.call(o, d, s);
  return l && i ? i(a) : a;
}
function ds(e, t, n, s) {
  const i = on(e);
  let r = n;
  return i !== e && (/* @__PURE__ */ _e(e) ? n.length > 3 && (r = function(o, l, c) {
    return n.call(this, o, l, c, e);
  }) : r = function(o, l, c) {
    return n.call(this, o, Ke(e, l), c, e);
  }), i[t](r, ...s);
}
function bn(e, t, n) {
  const s = /* @__PURE__ */ H(e);
  Q(s, "iterate", kt);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Zn(n[0]) ? (n[0] = /* @__PURE__ */ H(n[0]), s[t](...n)) : i;
}
function pt(e, t, n = []) {
  Fe(), $n();
  const s = (/* @__PURE__ */ H(e))[t].apply(e, n);
  return qn(), je(), s;
}
const wr = /* @__PURE__ */ Kn("__proto__,__v_isRef,__isVue"), ai = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Te)
);
function xr(e) {
  Te(e) || (e = String(e));
  const t = /* @__PURE__ */ H(this);
  return Q(t, "has", e), t.hasOwnProperty(e);
}
class di {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? Mr : _i : r ? gi : pi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = O(t);
    if (!i) {
      let c;
      if (o && (c = br[n]))
        return c;
      if (n === "hasOwnProperty")
        return xr;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ re(t) ? t : s
    );
    if ((Te(n) ? ai.has(n) : wr(n)) || (i || Q(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ re(l)) {
      const c = o && Un(n) ? l : l.value;
      return i && N(c) ? /* @__PURE__ */ Mn(c) : c;
    }
    return N(l) ? i ? /* @__PURE__ */ Mn(l) : /* @__PURE__ */ Yn(l) : l;
  }
}
class hi extends di {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = O(t) && Un(n);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ Ve(r);
      if (!/* @__PURE__ */ _e(s) && !/* @__PURE__ */ Ve(s) && (r = /* @__PURE__ */ H(r), s = /* @__PURE__ */ H(s)), !o && /* @__PURE__ */ re(r) && !/* @__PURE__ */ re(s))
        return d || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : j(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ re(t) ? t : i
    );
    return t === /* @__PURE__ */ H(i) && (l ? Qe(s, r) && Re(t, "set", n, s) : Re(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = j(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && Re(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Te(n) || !ai.has(n)) && Q(t, "has", n), s;
  }
  ownKeys(t) {
    return Q(
      t,
      "iterate",
      O(t) ? "length" : et
    ), Reflect.ownKeys(t);
  }
}
class vr extends di {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Sr = /* @__PURE__ */ new hi(), Cr = /* @__PURE__ */ new vr(), kr = /* @__PURE__ */ new hi(!0);
const Pn = (e) => e, Bt = (e) => Reflect.getPrototypeOf(e);
function Tr(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ H(i), o = rt(r), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, d = i[e](...s), a = n ? Pn : t ? ct : De;
    return !t && Q(
      r,
      "iterate",
      c ? An : et
    ), te(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: h, done: y } = d.next();
          return y ? { value: h, done: y } : {
            value: l ? [a(h[0]), a(h[1])] : a(h),
            done: y
          };
        }
      }
    );
  };
}
function Ht(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Er(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ H(r), l = /* @__PURE__ */ H(i);
      e || (Qe(i, l) && Q(o, "get", i), Q(o, "get", l));
      const { has: c } = Bt(o), d = t ? Pn : e ? ct : De;
      if (c.call(o, i))
        return d(r.get(i));
      if (c.call(o, l))
        return d(r.get(l));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Q(/* @__PURE__ */ H(i), "iterate", et), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ H(r), l = /* @__PURE__ */ H(i);
      return e || (Qe(i, l) && Q(o, "has", i), Q(o, "has", l)), i === l ? r.has(i) : r.has(i) || r.has(l);
    },
    forEach(i, r) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ H(l), d = t ? Pn : e ? ct : De;
      return !e && Q(c, "iterate", et), l.forEach((a, h) => i.call(r, d(a), d(h), o));
    }
  };
  return te(
    n,
    e ? {
      add: Ht("add"),
      set: Ht("set"),
      delete: Ht("delete"),
      clear: Ht("clear")
    } : {
      add(i) {
        !t && !/* @__PURE__ */ _e(i) && !/* @__PURE__ */ Ve(i) && (i = /* @__PURE__ */ H(i));
        const r = /* @__PURE__ */ H(this);
        return Bt(r).has.call(r, i) || (r.add(i), Re(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ _e(r) && !/* @__PURE__ */ Ve(r) && (r = /* @__PURE__ */ H(r));
        const o = /* @__PURE__ */ H(this), { has: l, get: c } = Bt(o);
        let d = l.call(o, i);
        d || (i = /* @__PURE__ */ H(i), d = l.call(o, i));
        const a = c.call(o, i);
        return o.set(i, r), d ? Qe(r, a) && Re(o, "set", i, r) : Re(o, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ H(this), { has: o, get: l } = Bt(r);
        let c = o.call(r, i);
        c || (i = /* @__PURE__ */ H(i), c = o.call(r, i)), l && l.call(r, i);
        const d = r.delete(i);
        return c && Re(r, "delete", i, void 0), d;
      },
      clear() {
        const i = /* @__PURE__ */ H(this), r = i.size !== 0, o = i.clear();
        return r && Re(
          i,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Tr(i, e, t);
  }), n;
}
function Jn(e, t) {
  const n = Er(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    j(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Or = {
  get: /* @__PURE__ */ Jn(!1, !1)
}, Ar = {
  get: /* @__PURE__ */ Jn(!1, !0)
}, Pr = {
  get: /* @__PURE__ */ Jn(!0, !1)
};
const pi = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakMap();
function Rr(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Ir(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Rr(sr(e));
}
// @__NO_SIDE_EFFECTS__
function Yn(e) {
  return /* @__PURE__ */ Ve(e) ? e : zn(
    e,
    !1,
    Sr,
    Or,
    pi
  );
}
// @__NO_SIDE_EFFECTS__
function Fr(e) {
  return zn(
    e,
    !1,
    kr,
    Ar,
    gi
  );
}
// @__NO_SIDE_EFFECTS__
function Mn(e) {
  return zn(
    e,
    !0,
    Cr,
    Pr,
    _i
  );
}
function zn(e, t, n, s, i) {
  if (!N(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Ir(e);
  if (r === 0)
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const l = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function tt(e) {
  return /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ tt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function _e(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function H(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ H(t) : e;
}
function mi(e) {
  return !j(e, "__v_skip") && Object.isExtensible(e) && Zs(e, "__v_skip", !0), e;
}
const De = (e) => N(e) ? /* @__PURE__ */ Yn(e) : e, ct = (e) => N(e) ? /* @__PURE__ */ Mn(e) : e;
// @__NO_SIDE_EFFECTS__
function re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function jr(e) {
  return /* @__PURE__ */ re(e) ? e.value : e;
}
const Dr = {
  get: (e, t, n) => t === "__v_raw" ? e : jr(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ re(i) && !/* @__PURE__ */ re(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function bi(e) {
  return /* @__PURE__ */ tt(e) ? e : new Proxy(e, Dr);
}
class Nr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new fi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ct - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    U !== this)
      return ii(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return li(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Br(e, t, n = !1) {
  let s, i;
  return R(e) ? s = e : (s = e.get, i = e.set), new Nr(s, i, n);
}
const Kt = {}, qt = /* @__PURE__ */ new WeakMap();
let Ze;
function Hr(e, t = !1, n = Ze) {
  if (n) {
    let s = qt.get(n);
    s || qt.set(n, s = []), s.push(e);
  }
}
function Kr(e, t, n = K) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: c } = n, d = (P) => i ? P : /* @__PURE__ */ _e(P) || i === !1 || i === 0 ? Ie(P, 1) : Ie(P);
  let a, h, y, v, A = !1, k = !1;
  if (/* @__PURE__ */ re(e) ? (h = () => e.value, A = /* @__PURE__ */ _e(e)) : /* @__PURE__ */ tt(e) ? (h = () => d(e), A = !0) : O(e) ? (k = !0, A = e.some((P) => /* @__PURE__ */ tt(P) || /* @__PURE__ */ _e(P)), h = () => e.map((P) => {
    if (/* @__PURE__ */ re(P))
      return P.value;
    if (/* @__PURE__ */ tt(P))
      return d(P);
    if (R(P))
      return c ? c(P, 2) : P();
  })) : R(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (y) {
      Fe();
      try {
        y();
      } finally {
        je();
      }
    }
    const P = Ze;
    Ze = a;
    try {
      return c ? c(e, 3, [v]) : e(v);
    } finally {
      Ze = P;
    }
  } : h = ke, t && i) {
    const P = h, Z = i === !0 ? 1 / 0 : i;
    h = () => Ie(P(), Z);
  }
  const B = gr(), $ = () => {
    a.stop(), B && B.active && Vn(B.effects, a);
  };
  if (r && t) {
    const P = t;
    t = (...Z) => {
      P(...Z), $();
    };
  }
  let F = k ? new Array(e.length).fill(Kt) : Kt;
  const W = (P) => {
    if (!(!(a.flags & 1) || !a.dirty && !P))
      if (t) {
        const Z = a.run();
        if (i || A || (k ? Z.some((Be, me) => Qe(Be, F[me])) : Qe(Z, F))) {
          y && y();
          const Be = Ze;
          Ze = a;
          try {
            const me = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              F === Kt ? void 0 : k && F[0] === Kt ? [] : F,
              v
            ];
            F = Z, c ? c(t, 3, me) : (
              // @ts-expect-error
              t(...me)
            );
          } finally {
            Ze = Be;
          }
        }
      } else
        a.run();
  };
  return l && l(W), a = new ni(h), a.scheduler = o ? () => o(W, !1) : W, v = (P) => Hr(P, !1, a), y = a.onStop = () => {
    const P = qt.get(a);
    if (P) {
      if (c)
        c(P, 4);
      else
        for (const Z of P) Z();
      qt.delete(a);
    }
  }, t ? s ? W(!0) : F = a.run() : o ? o(W.bind(null, !0), !0) : a.run(), $.pause = a.pause.bind(a), $.resume = a.resume.bind(a), $.stop = $, $;
}
function Ie(e, t = 1 / 0, n) {
  if (t <= 0 || !N(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ re(e))
    Ie(e.value, t, n);
  else if (O(e))
    for (let s = 0; s < e.length; s++)
      Ie(e[s], t, n);
  else if (tn(e) || rt(e))
    e.forEach((s) => {
      Ie(s, t, n);
    });
  else if (zs(e)) {
    for (const s in e)
      Ie(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && Ie(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Mt(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ln(i, t, n);
  }
}
function Ee(e, t, n, s) {
  if (R(e)) {
    const i = Mt(e, t, n, s);
    return i && Js(i) && i.catch((r) => {
      ln(r, t, n);
    }), i;
  }
  if (O(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Ee(e[r], t, n, s));
    return i;
  }
}
function ln(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || K;
  if (t) {
    let l = t.parent;
    const c = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const a = l.ec;
      if (a) {
        for (let h = 0; h < a.length; h++)
          if (a[h](e, c, d) === !1)
            return;
      }
      l = l.parent;
    }
    if (r) {
      Fe(), Mt(r, null, 10, [
        e,
        c,
        d
      ]), je();
      return;
    }
  }
  Lr(e, n, i, s, o);
}
function Lr(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const ie = [];
let Se = -1;
const ot = [];
let Le = null, st = 0;
const yi = /* @__PURE__ */ Promise.resolve();
let Gt = null;
function Vr(e) {
  const t = Gt || yi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ur(e) {
  let t = Se + 1, n = ie.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = ie[s], r = Tt(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Xn(e) {
  if (!(e.flags & 1)) {
    const t = Tt(e), n = ie[ie.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Tt(n) ? ie.push(e) : ie.splice(Ur(t), 0, e), e.flags |= 1, wi();
  }
}
function wi() {
  Gt || (Gt = yi.then(vi));
}
function Wr(e) {
  O(e) ? ot.push(...e) : Le && e.id === -1 ? Le.splice(st + 1, 0, e) : e.flags & 1 || (ot.push(e), e.flags |= 1), wi();
}
function hs(e, t, n = Se + 1) {
  for (; n < ie.length; n++) {
    const s = ie[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      ie.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function xi(e) {
  if (ot.length) {
    const t = [...new Set(ot)].sort(
      (n, s) => Tt(n) - Tt(s)
    );
    if (ot.length = 0, Le) {
      Le.push(...t);
      return;
    }
    for (Le = t, st = 0; st < Le.length; st++) {
      const n = Le[st];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Le = null, st = 0;
  }
}
const Tt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function vi(e) {
  try {
    for (Se = 0; Se < ie.length; Se++) {
      const t = ie[Se];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Mt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Se < ie.length; Se++) {
      const t = ie[Se];
      t && (t.flags &= -2);
    }
    Se = -1, ie.length = 0, xi(), Gt = null, (ie.length || ot.length) && vi();
  }
}
let ae = null, Si = null;
function Jt(e) {
  const t = ae;
  return ae = e, Si = e && e.type.__scopeId || null, t;
}
function $r(e, t = ae, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Zt(-1);
    const r = Jt(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Jt(r), s._d && Zt(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function qr(e, t) {
  if (ae === null)
    return e;
  const n = an(ae), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, l, c = K] = t[i];
    r && (R(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Ie(o), s.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return e;
}
function Je(e, t, n, s) {
  const i = e.dirs, r = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const l = i[o];
    r && (l.oldValue = r[o].value);
    let c = l.dir[s];
    c && (Fe(), Ee(c, n, 8, [
      e.el,
      l,
      e,
      t
    ]), je());
  }
}
function Gr(e, t) {
  if (ee) {
    let n = ee.provides;
    const s = ee.parent && ee.parent.provides;
    s === n && (n = ee.provides = Object.create(s)), n[e] = t;
  }
}
function Vt(e, t, n = !1) {
  const s = zo();
  if (s || lt) {
    let i = lt ? lt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && R(t) ? t.call(s && s.proxy) : t;
  }
}
const Jr = /* @__PURE__ */ Symbol.for("v-scx"), Yr = () => Vt(Jr);
function yn(e, t, n) {
  return Ci(e, t, n);
}
function Ci(e, t, n = K) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = te({}, n), c = t && s || !t && r !== "post";
  let d;
  if (Ot) {
    if (r === "sync") {
      const v = Yr();
      d = v.__watcherHandles || (v.__watcherHandles = []);
    } else if (!c) {
      const v = () => {
      };
      return v.stop = ke, v.resume = ke, v.pause = ke, v;
    }
  }
  const a = ee;
  l.call = (v, A, k) => Ee(v, a, A, k);
  let h = !1;
  r === "post" ? l.scheduler = (v) => {
    ce(v, a && a.suspense);
  } : r !== "sync" && (h = !0, l.scheduler = (v, A) => {
    A ? v() : Xn(v);
  }), l.augmentJob = (v) => {
    t && (v.flags |= 4), h && (v.flags |= 2, a && (v.id = a.uid, v.i = a));
  };
  const y = Kr(e, t, l);
  return Ot && (d ? d.push(y) : c && y()), y;
}
function zr(e, t, n) {
  const s = this.proxy, i = z(e) ? e.includes(".") ? ki(s, e) : () => s[e] : e.bind(s, s);
  let r;
  R(t) ? r = t : (r = t.handler, n = t);
  const o = Rt(this), l = Ci(i, r.bind(s), n);
  return o(), l;
}
function ki(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const Zr = /* @__PURE__ */ Symbol("_vte"), Xr = (e) => e.__isTeleport, Qr = /* @__PURE__ */ Symbol("_leaveCb");
function Qn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Qn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Ti(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function ps(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Yt = /* @__PURE__ */ new WeakMap();
function wt(e, t, n, s, i = !1) {
  if (O(e)) {
    e.forEach(
      (k, B) => wt(
        k,
        t && (O(t) ? t[B] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (xt(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && wt(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? an(s.component) : s.el, o = i ? null : r, { i: l, r: c } = e, d = t && t.r, a = l.refs === K ? l.refs = {} : l.refs, h = l.setupState, y = /* @__PURE__ */ H(h), v = h === K ? Gs : (k) => ps(a, k) ? !1 : j(y, k), A = (k, B) => !(B && ps(a, B));
  if (d != null && d !== c) {
    if (gs(t), z(d))
      a[d] = null, v(d) && (h[d] = null);
    else if (/* @__PURE__ */ re(d)) {
      const k = t;
      A(d, k.k) && (d.value = null), k.k && (a[k.k] = null);
    }
  }
  if (R(c))
    Mt(c, l, 12, [o, a]);
  else {
    const k = z(c), B = /* @__PURE__ */ re(c);
    if (k || B) {
      const $ = () => {
        if (e.f) {
          const F = k ? v(c) ? h[c] : a[c] : A() || !e.k ? c.value : a[e.k];
          if (i)
            O(F) && Vn(F, r);
          else if (O(F))
            F.includes(r) || F.push(r);
          else if (k)
            a[c] = [r], v(c) && (h[c] = a[c]);
          else {
            const W = [r];
            A(c, e.k) && (c.value = W), e.k && (a[e.k] = W);
          }
        } else k ? (a[c] = o, v(c) && (h[c] = o)) : B && (A(c, e.k) && (c.value = o), e.k && (a[e.k] = o));
      };
      if (o) {
        const F = () => {
          $(), Yt.delete(e);
        };
        F.id = -1, Yt.set(e, F), ce(F, n);
      } else
        gs(e), $();
    }
  }
}
function gs(e) {
  const t = Yt.get(e);
  t && (t.flags |= 8, Yt.delete(e));
}
rn().requestIdleCallback;
rn().cancelIdleCallback;
const xt = (e) => !!e.type.__asyncLoader, Ei = (e) => e.type.__isKeepAlive;
function eo(e, t) {
  Oi(e, "a", t);
}
function to(e, t) {
  Oi(e, "da", t);
}
function Oi(e, t, n = ee) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (cn(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Ei(i.parent.vnode) && no(s, t, n, i), i = i.parent;
  }
}
function no(e, t, n, s) {
  const i = cn(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  Ai(() => {
    Vn(s[t], i);
  }, n);
}
function cn(e, t, n = ee, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      Fe();
      const l = Rt(n), c = Ee(t, n, e, o);
      return l(), je(), c;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Ne = (e) => (t, n = ee) => {
  (!Ot || e === "sp") && cn(e, (...s) => t(...s), n);
}, so = Ne("bm"), io = Ne("m"), ro = Ne(
  "bu"
), oo = Ne("u"), lo = Ne(
  "bum"
), Ai = Ne("um"), co = Ne(
  "sp"
), fo = Ne("rtg"), uo = Ne("rtc");
function ao(e, t = ee) {
  cn("ec", e, t);
}
const ho = "components";
function po(e, t) {
  return _o(ho, e, !0, t) || e;
}
const go = /* @__PURE__ */ Symbol.for("v-ndc");
function _o(e, t, n = !0, s = !1) {
  const i = ae || ee;
  if (i) {
    const r = i.type;
    {
      const l = tl(
        r,
        !1
      );
      if (l && (l === t || l === pe(t) || l === sn(pe(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      _s(i[e] || r[e], t) || // global registration
      _s(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function _s(e, t) {
  return e && (e[t] || e[pe(t)] || e[sn(pe(t))]);
}
function Ye(e, t, n, s) {
  let i;
  const r = n, o = O(e);
  if (o || z(e)) {
    const l = o && /* @__PURE__ */ tt(e);
    let c = !1, d = !1;
    l && (c = !/* @__PURE__ */ _e(e), d = /* @__PURE__ */ Ve(e), e = on(e)), i = new Array(e.length);
    for (let a = 0, h = e.length; a < h; a++)
      i[a] = t(
        c ? d ? ct(De(e[a])) : De(e[a]) : e[a],
        a,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let l = 0; l < e; l++)
      i[l] = t(l + 1, l, void 0, r);
  } else if (N(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, c) => t(l, c, void 0, r)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let c = 0, d = l.length; c < d; c++) {
        const a = l[c];
        i[c] = t(e[a], a, c, r);
      }
    }
  else
    i = [];
  return i;
}
const Rn = (e) => e ? Yi(e) ? an(e) : Rn(e.parent) : null, vt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ te(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Rn(e.parent),
    $root: (e) => Rn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Mi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Xn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Vr.bind(e.proxy)),
    $watch: (e) => zr.bind(e)
  })
), wn = (e, t) => e !== K && !e.__isScriptSetup && j(e, t), mo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: c } = e;
    if (t[0] !== "$") {
      const y = o[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (wn(s, t))
          return o[t] = 1, s[t];
        if (i !== K && j(i, t))
          return o[t] = 2, i[t];
        if (j(r, t))
          return o[t] = 3, r[t];
        if (n !== K && j(n, t))
          return o[t] = 4, n[t];
        In && (o[t] = 0);
      }
    }
    const d = vt[t];
    let a, h;
    if (d)
      return t === "$attrs" && Q(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (a = l.__cssModules) && (a = a[t])
    )
      return a;
    if (n !== K && j(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      h = c.config.globalProperties, j(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return wn(i, t) ? (i[t] = n, !0) : s !== K && j(s, t) ? (s[t] = n, !0) : j(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== K && l[0] !== "$" && j(e, l) || wn(t, l) || j(r, l) || j(s, l) || j(vt, l) || j(i.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : j(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function ms(e) {
  return O(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let In = !0;
function bo(e) {
  const t = Mi(e), n = e.proxy, s = e.ctx;
  In = !1, t.beforeCreate && bs(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: o,
    watch: l,
    provide: c,
    inject: d,
    // lifecycle
    created: a,
    beforeMount: h,
    mounted: y,
    beforeUpdate: v,
    updated: A,
    activated: k,
    deactivated: B,
    beforeDestroy: $,
    beforeUnmount: F,
    destroyed: W,
    unmounted: P,
    render: Z,
    renderTracked: Be,
    renderTriggered: me,
    errorCaptured: He,
    serverPrefetch: It,
    // public API
    expose: $e,
    inheritAttrs: ut,
    // assets
    components: Ft,
    directives: jt,
    filters: dn
  } = t;
  if (d && yo(d, s, null), o)
    for (const G in o) {
      const L = o[G];
      R(L) && (s[G] = L.bind(n));
    }
  if (i) {
    const G = i.call(n, n);
    N(G) && (e.data = /* @__PURE__ */ Yn(G));
  }
  if (In = !0, r)
    for (const G in r) {
      const L = r[G], qe = R(L) ? L.bind(n, n) : R(L.get) ? L.get.bind(n, n) : ke, Dt = !R(L) && R(L.set) ? L.set.bind(n) : ke, Ge = sl({
        get: qe,
        set: Dt
      });
      Object.defineProperty(s, G, {
        enumerable: !0,
        configurable: !0,
        get: () => Ge.value,
        set: (be) => Ge.value = be
      });
    }
  if (l)
    for (const G in l)
      Pi(l[G], s, n, G);
  if (c) {
    const G = R(c) ? c.call(n) : c;
    Reflect.ownKeys(G).forEach((L) => {
      Gr(L, G[L]);
    });
  }
  a && bs(a, e, "c");
  function ne(G, L) {
    O(L) ? L.forEach((qe) => G(qe.bind(n))) : L && G(L.bind(n));
  }
  if (ne(so, h), ne(io, y), ne(ro, v), ne(oo, A), ne(eo, k), ne(to, B), ne(ao, He), ne(uo, Be), ne(fo, me), ne(lo, F), ne(Ai, P), ne(co, It), O($e))
    if ($e.length) {
      const G = e.exposed || (e.exposed = {});
      $e.forEach((L) => {
        Object.defineProperty(G, L, {
          get: () => n[L],
          set: (qe) => n[L] = qe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Z && e.render === ke && (e.render = Z), ut != null && (e.inheritAttrs = ut), Ft && (e.components = Ft), jt && (e.directives = jt), It && Ti(e);
}
function yo(e, t, n = ke) {
  O(e) && (e = Fn(e));
  for (const s in e) {
    const i = e[s];
    let r;
    N(i) ? "default" in i ? r = Vt(
      i.from || s,
      i.default,
      !0
    ) : r = Vt(i.from || s) : r = Vt(i), /* @__PURE__ */ re(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function bs(e, t, n) {
  Ee(
    O(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Pi(e, t, n, s) {
  let i = s.includes(".") ? ki(n, s) : () => n[s];
  if (z(e)) {
    const r = t[e];
    R(r) && yn(i, r);
  } else if (R(e))
    yn(i, e.bind(n));
  else if (N(e))
    if (O(e))
      e.forEach((r) => Pi(r, t, n, s));
    else {
      const r = R(e.handler) ? e.handler.bind(n) : t[e.handler];
      R(r) && yn(i, r, e);
    }
}
function Mi(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !i.length && !n && !s ? c = t : (c = {}, i.length && i.forEach(
    (d) => zt(c, d, o, !0)
  ), zt(c, t, o)), N(t) && r.set(t, c), c;
}
function zt(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && zt(e, r, n, !0), i && i.forEach(
    (o) => zt(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = wo[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const wo = {
  data: ys,
  props: ws,
  emits: ws,
  // objects
  methods: _t,
  computed: _t,
  // lifecycle
  beforeCreate: se,
  created: se,
  beforeMount: se,
  mounted: se,
  beforeUpdate: se,
  updated: se,
  beforeDestroy: se,
  beforeUnmount: se,
  destroyed: se,
  unmounted: se,
  activated: se,
  deactivated: se,
  errorCaptured: se,
  serverPrefetch: se,
  // assets
  components: _t,
  directives: _t,
  // watch
  watch: vo,
  // provide / inject
  provide: ys,
  inject: xo
};
function ys(e, t) {
  return t ? e ? function() {
    return te(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function xo(e, t) {
  return _t(Fn(e), Fn(t));
}
function Fn(e) {
  if (O(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function se(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function _t(e, t) {
  return e ? te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ws(e, t) {
  return e ? O(e) && O(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : te(
    /* @__PURE__ */ Object.create(null),
    ms(e),
    ms(t ?? {})
  ) : t;
}
function vo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = te(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = se(e[s], t[s]);
  return n;
}
function Ri() {
  return {
    app: null,
    config: {
      isNativeTag: Gs,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let So = 0;
function Co(e, t) {
  return function(s, i = null) {
    R(s) || (s = te({}, s)), i != null && !N(i) && (i = null);
    const r = Ri(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const d = r.app = {
      _uid: So++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: il,
      get config() {
        return r.config;
      },
      set config(a) {
      },
      use(a, ...h) {
        return o.has(a) || (a && R(a.install) ? (o.add(a), a.install(d, ...h)) : R(a) && (o.add(a), a(d, ...h))), d;
      },
      mixin(a) {
        return r.mixins.includes(a) || r.mixins.push(a), d;
      },
      component(a, h) {
        return h ? (r.components[a] = h, d) : r.components[a];
      },
      directive(a, h) {
        return h ? (r.directives[a] = h, d) : r.directives[a];
      },
      mount(a, h, y) {
        if (!c) {
          const v = d._ceVNode || he(s, i);
          return v.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(v, a, y), c = !0, d._container = a, a.__vue_app__ = d, an(v.component);
        }
      },
      onUnmount(a) {
        l.push(a);
      },
      unmount() {
        c && (Ee(
          l,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(a, h) {
        return r.provides[a] = h, d;
      },
      runWithContext(a) {
        const h = lt;
        lt = d;
        try {
          return a();
        } finally {
          lt = h;
        }
      }
    };
    return d;
  };
}
let lt = null;
const ko = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${pe(t)}Modifiers`] || e[`${We(t)}Modifiers`];
function To(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || K;
  let i = n;
  const r = t.startsWith("update:"), o = r && ko(s, t.slice(7));
  o && (o.trim && (i = n.map((a) => z(a) ? a.trim() : a)), o.number && (i = n.map(or)));
  let l, c = s[l = pn(t)] || // also try camelCase event handler (#2249)
  s[l = pn(pe(t))];
  !c && r && (c = s[l = pn(We(t))]), c && Ee(
    c,
    e,
    6,
    i
  );
  const d = s[l + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Ee(
      d,
      e,
      6,
      i
    );
  }
}
const Eo = /* @__PURE__ */ new WeakMap();
function Ii(e, t, n = !1) {
  const s = n ? Eo : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, l = !1;
  if (!R(e)) {
    const c = (d) => {
      const a = Ii(d, t, !0);
      a && (l = !0, te(o, a));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (N(e) && s.set(e, null), null) : (O(r) ? r.forEach((c) => o[c] = null) : te(o, r), N(e) && s.set(e, o), o);
}
function fn(e, t) {
  return !e || !en(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), j(e, t[0].toLowerCase() + t.slice(1)) || j(e, We(t)) || j(e, t));
}
function xs(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: c,
    render: d,
    renderCache: a,
    props: h,
    data: y,
    setupState: v,
    ctx: A,
    inheritAttrs: k
  } = e, B = Jt(e);
  let $, F;
  try {
    if (n.shapeFlag & 4) {
      const P = i || s, Z = P;
      $ = Ce(
        d.call(
          Z,
          P,
          a,
          h,
          v,
          y,
          A
        )
      ), F = l;
    } else {
      const P = t;
      $ = Ce(
        P.length > 1 ? P(
          h,
          { attrs: l, slots: o, emit: c }
        ) : P(
          h,
          null
        )
      ), F = t.props ? l : Oo(l);
    }
  } catch (P) {
    St.length = 0, ln(P, e, 1), $ = he(Ue);
  }
  let W = $;
  if (F && k !== !1) {
    const P = Object.keys(F), { shapeFlag: Z } = W;
    P.length && Z & 7 && (r && P.some(Ln) && (F = Ao(
      F,
      r
    )), W = ft(W, F, !1, !0));
  }
  return n.dirs && (W = ft(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(n.dirs) : n.dirs), n.transition && Qn(W, n.transition), $ = W, Jt(B), $;
}
const Oo = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || en(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ao = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ln(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Po(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: l, patchFlag: c } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return s ? vs(s, o, d) : !!o;
    if (c & 8) {
      const a = t.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        const y = a[h];
        if (Fi(o, s, y) && !fn(d, y))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? vs(s, o, d) : !0 : !!o;
  return !1;
}
function vs(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (Fi(t, e, r) && !fn(n, r))
      return !0;
  }
  return !1;
}
function Fi(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && N(s) && N(i) ? !Pt(s, i) : s !== i;
}
function Mo({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const ji = {}, Di = () => Object.create(ji), Ni = (e) => Object.getPrototypeOf(e) === ji;
function Ro(e, t, n, s = !1) {
  const i = {}, r = Di();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Bi(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Fr(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Io(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ H(i), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const a = e.vnode.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        let y = a[h];
        if (fn(e.emitsOptions, y))
          continue;
        const v = t[y];
        if (c)
          if (j(r, y))
            v !== r[y] && (r[y] = v, d = !0);
          else {
            const A = pe(y);
            i[A] = jn(
              c,
              l,
              A,
              v,
              e,
              !1
            );
          }
        else
          v !== r[y] && (r[y] = v, d = !0);
      }
    }
  } else {
    Bi(e, t, i, r) && (d = !0);
    let a;
    for (const h in l)
      (!t || // for camelCase
      !j(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = We(h)) === h || !j(t, a))) && (c ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[a] !== void 0) && (i[h] = jn(
        c,
        l,
        h,
        void 0,
        e,
        !0
      )) : delete i[h]);
    if (r !== l)
      for (const h in r)
        (!t || !j(t, h)) && (delete r[h], d = !0);
  }
  d && Re(e.attrs, "set", "");
}
function Bi(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (mt(c))
        continue;
      const d = t[c];
      let a;
      i && j(i, a = pe(c)) ? !r || !r.includes(a) ? n[a] = d : (l || (l = {}))[a] = d : fn(e.emitsOptions, c) || (!(c in s) || d !== s[c]) && (s[c] = d, o = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ H(n), d = l || K;
    for (let a = 0; a < r.length; a++) {
      const h = r[a];
      n[h] = jn(
        i,
        c,
        h,
        d[h],
        e,
        !j(d, h)
      );
    }
  }
  return o;
}
function jn(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = j(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && R(c)) {
        const { propsDefaults: d } = i;
        if (n in d)
          s = d[n];
        else {
          const a = Rt(i);
          s = d[n] = c.call(
            null,
            t
          ), a();
        }
      } else
        s = c;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === We(n)) && (s = !0));
  }
  return s;
}
const Fo = /* @__PURE__ */ new WeakMap();
function Hi(e, t, n = !1) {
  const s = n ? Fo : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  let c = !1;
  if (!R(e)) {
    const a = (h) => {
      c = !0;
      const [y, v] = Hi(h, t, !0);
      te(o, y), v && l.push(...v);
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!r && !c)
    return N(e) && s.set(e, it), it;
  if (O(r))
    for (let a = 0; a < r.length; a++) {
      const h = pe(r[a]);
      Ss(h) && (o[h] = K);
    }
  else if (r)
    for (const a in r) {
      const h = pe(a);
      if (Ss(h)) {
        const y = r[a], v = o[h] = O(y) || R(y) ? { type: y } : te({}, y), A = v.type;
        let k = !1, B = !0;
        if (O(A))
          for (let $ = 0; $ < A.length; ++$) {
            const F = A[$], W = R(F) && F.name;
            if (W === "Boolean") {
              k = !0;
              break;
            } else W === "String" && (B = !1);
          }
        else
          k = R(A) && A.name === "Boolean";
        v[
          0
          /* shouldCast */
        ] = k, v[
          1
          /* shouldCastTrue */
        ] = B, (k || j(v, "default")) && l.push(h);
      }
    }
  const d = [o, l];
  return N(e) && s.set(e, d), d;
}
function Ss(e) {
  return e[0] !== "$" && !mt(e);
}
const es = (e) => e === "_" || e === "_ctx" || e === "$stable", ts = (e) => O(e) ? e.map(Ce) : [Ce(e)], jo = (e, t, n) => {
  if (t._n)
    return t;
  const s = $r((...i) => ts(t(...i)), n);
  return s._c = !1, s;
}, Ki = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (es(i)) continue;
    const r = e[i];
    if (R(r))
      t[i] = jo(i, r, s);
    else if (r != null) {
      const o = ts(r);
      t[i] = () => o;
    }
  }
}, Li = (e, t) => {
  const n = ts(t);
  e.slots.default = () => n;
}, Vi = (e, t, n) => {
  for (const s in t)
    (n || !es(s)) && (e[s] = t[s]);
}, Do = (e, t, n) => {
  const s = e.slots = Di();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Vi(s, t, n), n && Zs(s, "_", i, !0)) : Ki(t, s);
  } else t && Li(e, t);
}, No = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = K;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : Vi(i, t, n) : (r = !t.$stable, Ki(t, i)), o = t;
  } else t && (Li(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !es(l) && o[l] == null && delete i[l];
}, ce = Vo;
function Bo(e) {
  return Ho(e);
}
function Ho(e, t) {
  const n = rn();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: c,
    setText: d,
    setElementText: a,
    parentNode: h,
    nextSibling: y,
    setScopeId: v = ke,
    insertStaticContent: A
  } = e, k = (f, u, p, b = null, g = null, _ = null, S = void 0, x = null, w = !!u.dynamicChildren) => {
    if (f === u)
      return;
    f && !gt(f, u) && (b = Nt(f), be(f, g, _, !0), f = null), u.patchFlag === -2 && (w = !1, u.dynamicChildren = null);
    const { type: m, ref: E, shapeFlag: C } = u;
    switch (m) {
      case un:
        B(f, u, p, b);
        break;
      case Ue:
        $(f, u, p, b);
        break;
      case vn:
        f == null && F(u, p, b, S);
        break;
      case X:
        Ft(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          x,
          w
        );
        break;
      default:
        C & 1 ? Z(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          x,
          w
        ) : C & 6 ? jt(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          x,
          w
        ) : (C & 64 || C & 128) && m.process(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          x,
          w,
          dt
        );
    }
    E != null && g ? wt(E, f && f.ref, _, u || f, !u) : E == null && f && f.ref != null && wt(f.ref, null, _, f, !0);
  }, B = (f, u, p, b) => {
    if (f == null)
      s(
        u.el = l(u.children),
        p,
        b
      );
    else {
      const g = u.el = f.el;
      u.children !== f.children && d(g, u.children);
    }
  }, $ = (f, u, p, b) => {
    f == null ? s(
      u.el = c(u.children || ""),
      p,
      b
    ) : u.el = f.el;
  }, F = (f, u, p, b) => {
    [f.el, f.anchor] = A(
      f.children,
      u,
      p,
      b,
      f.el,
      f.anchor
    );
  }, W = ({ el: f, anchor: u }, p, b) => {
    let g;
    for (; f && f !== u; )
      g = y(f), s(f, p, b), f = g;
    s(u, p, b);
  }, P = ({ el: f, anchor: u }) => {
    let p;
    for (; f && f !== u; )
      p = y(f), i(f), f = p;
    i(u);
  }, Z = (f, u, p, b, g, _, S, x, w) => {
    if (u.type === "svg" ? S = "svg" : u.type === "math" && (S = "mathml"), f == null)
      Be(
        u,
        p,
        b,
        g,
        _,
        S,
        x,
        w
      );
    else {
      const m = f.el && f.el._isVueCE ? f.el : null;
      try {
        m && m._beginPatch(), It(
          f,
          u,
          g,
          _,
          S,
          x,
          w
        );
      } finally {
        m && m._endPatch();
      }
    }
  }, Be = (f, u, p, b, g, _, S, x) => {
    let w, m;
    const { props: E, shapeFlag: C, transition: T, dirs: M } = f;
    if (w = f.el = o(
      f.type,
      _,
      E && E.is,
      E
    ), C & 8 ? a(w, f.children) : C & 16 && He(
      f.children,
      w,
      null,
      b,
      g,
      xn(f, _),
      S,
      x
    ), M && Je(f, null, b, "created"), me(w, f, f.scopeId, S, b), E) {
      for (const V in E)
        V !== "value" && !mt(V) && r(w, V, null, E[V], _, b);
      "value" in E && r(w, "value", null, E.value, _), (m = E.onVnodeBeforeMount) && ve(m, b, f);
    }
    M && Je(f, null, b, "beforeMount");
    const I = Ko(g, T);
    I && T.beforeEnter(w), s(w, u, p), ((m = E && E.onVnodeMounted) || I || M) && ce(() => {
      m && ve(m, b, f), I && T.enter(w), M && Je(f, null, b, "mounted");
    }, g);
  }, me = (f, u, p, b, g) => {
    if (p && v(f, p), b)
      for (let _ = 0; _ < b.length; _++)
        v(f, b[_]);
    if (g) {
      let _ = g.subTree;
      if (u === _ || qi(_.type) && (_.ssContent === u || _.ssFallback === u)) {
        const S = g.vnode;
        me(
          f,
          S,
          S.scopeId,
          S.slotScopeIds,
          g.parent
        );
      }
    }
  }, He = (f, u, p, b, g, _, S, x, w = 0) => {
    for (let m = w; m < f.length; m++) {
      const E = f[m] = x ? Me(f[m]) : Ce(f[m]);
      k(
        null,
        E,
        u,
        p,
        b,
        g,
        _,
        S,
        x
      );
    }
  }, It = (f, u, p, b, g, _, S) => {
    const x = u.el = f.el;
    let { patchFlag: w, dynamicChildren: m, dirs: E } = u;
    w |= f.patchFlag & 16;
    const C = f.props || K, T = u.props || K;
    let M;
    if (p && ze(p, !1), (M = T.onVnodeBeforeUpdate) && ve(M, p, u, f), E && Je(u, f, p, "beforeUpdate"), p && ze(p, !0), (C.innerHTML && T.innerHTML == null || C.textContent && T.textContent == null) && a(x, ""), m ? $e(
      f.dynamicChildren,
      m,
      x,
      p,
      b,
      xn(u, g),
      _
    ) : S || L(
      f,
      u,
      x,
      null,
      p,
      b,
      xn(u, g),
      _,
      !1
    ), w > 0) {
      if (w & 16)
        ut(x, C, T, p, g);
      else if (w & 2 && C.class !== T.class && r(x, "class", null, T.class, g), w & 4 && r(x, "style", C.style, T.style, g), w & 8) {
        const I = u.dynamicProps;
        for (let V = 0; V < I.length; V++) {
          const D = I[V], oe = C[D], le = T[D];
          (le !== oe || D === "value") && r(x, D, oe, le, g, p);
        }
      }
      w & 1 && f.children !== u.children && a(x, u.children);
    } else !S && m == null && ut(x, C, T, p, g);
    ((M = T.onVnodeUpdated) || E) && ce(() => {
      M && ve(M, p, u, f), E && Je(u, f, p, "updated");
    }, b);
  }, $e = (f, u, p, b, g, _, S) => {
    for (let x = 0; x < u.length; x++) {
      const w = f[x], m = u[x], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        w.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (w.type === X || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !gt(w, m) || // - In the case of a component, it could contain anything.
        w.shapeFlag & 198) ? h(w.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      k(
        w,
        m,
        E,
        null,
        b,
        g,
        _,
        S,
        !0
      );
    }
  }, ut = (f, u, p, b, g) => {
    if (u !== p) {
      if (u !== K)
        for (const _ in u)
          !mt(_) && !(_ in p) && r(
            f,
            _,
            u[_],
            null,
            g,
            b
          );
      for (const _ in p) {
        if (mt(_)) continue;
        const S = p[_], x = u[_];
        S !== x && _ !== "value" && r(f, _, x, S, g, b);
      }
      "value" in p && r(f, "value", u.value, p.value, g);
    }
  }, Ft = (f, u, p, b, g, _, S, x, w) => {
    const m = u.el = f ? f.el : l(""), E = u.anchor = f ? f.anchor : l("");
    let { patchFlag: C, dynamicChildren: T, slotScopeIds: M } = u;
    M && (x = x ? x.concat(M) : M), f == null ? (s(m, p, b), s(E, p, b), He(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      E,
      g,
      _,
      S,
      x,
      w
    )) : C > 0 && C & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === T.length ? ($e(
      f.dynamicChildren,
      T,
      p,
      g,
      _,
      S,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && Ui(
      f,
      u,
      !0
      /* shallow */
    )) : L(
      f,
      u,
      p,
      E,
      g,
      _,
      S,
      x,
      w
    );
  }, jt = (f, u, p, b, g, _, S, x, w) => {
    u.slotScopeIds = x, f == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      p,
      b,
      S,
      w
    ) : dn(
      u,
      p,
      b,
      g,
      _,
      S,
      w
    ) : ss(f, u, w);
  }, dn = (f, u, p, b, g, _, S) => {
    const x = f.component = Yo(
      f,
      b,
      g
    );
    if (Ei(f) && (x.ctx.renderer = dt), Zo(x, !1, S), x.asyncDep) {
      if (g && g.registerDep(x, ne, S), !f.el) {
        const w = x.subTree = he(Ue);
        $(null, w, u, p), f.placeholder = w.el;
      }
    } else
      ne(
        x,
        f,
        u,
        p,
        g,
        _,
        S
      );
  }, ss = (f, u, p) => {
    const b = u.component = f.component;
    if (Po(f, u, p))
      if (b.asyncDep && !b.asyncResolved) {
        G(b, u, p);
        return;
      } else
        b.next = u, b.update();
    else
      u.el = f.el, b.vnode = u;
  }, ne = (f, u, p, b, g, _, S) => {
    const x = () => {
      if (f.isMounted) {
        let { next: C, bu: T, u: M, parent: I, vnode: V } = f;
        {
          const we = Wi(f);
          if (we) {
            C && (C.el = V.el, G(f, C, S)), we.asyncDep.then(() => {
              ce(() => {
                f.isUnmounted || m();
              }, g);
            });
            return;
          }
        }
        let D = C, oe;
        ze(f, !1), C ? (C.el = V.el, G(f, C, S)) : C = V, T && Lt(T), (oe = C.props && C.props.onVnodeBeforeUpdate) && ve(oe, I, C, V), ze(f, !0);
        const le = xs(f), ye = f.subTree;
        f.subTree = le, k(
          ye,
          le,
          // parent may have changed if it's in a teleport
          h(ye.el),
          // anchor may have changed if it's in a fragment
          Nt(ye),
          f,
          g,
          _
        ), C.el = le.el, D === null && Mo(f, le.el), M && ce(M, g), (oe = C.props && C.props.onVnodeUpdated) && ce(
          () => ve(oe, I, C, V),
          g
        );
      } else {
        let C;
        const { el: T, props: M } = u, { bm: I, m: V, parent: D, root: oe, type: le } = f, ye = xt(u);
        ze(f, !1), I && Lt(I), !ye && (C = M && M.onVnodeBeforeMount) && ve(C, D, u), ze(f, !0);
        {
          oe.ce && oe.ce._hasShadowRoot() && oe.ce._injectChildStyle(le);
          const we = f.subTree = xs(f);
          k(
            null,
            we,
            p,
            b,
            f,
            g,
            _
          ), u.el = we.el;
        }
        if (V && ce(V, g), !ye && (C = M && M.onVnodeMounted)) {
          const we = u;
          ce(
            () => ve(C, D, we),
            g
          );
        }
        (u.shapeFlag & 256 || D && xt(D.vnode) && D.vnode.shapeFlag & 256) && f.a && ce(f.a, g), f.isMounted = !0, u = p = b = null;
      }
    };
    f.scope.on();
    const w = f.effect = new ni(x);
    f.scope.off();
    const m = f.update = w.run.bind(w), E = f.job = w.runIfDirty.bind(w);
    E.i = f, E.id = f.uid, w.scheduler = () => Xn(E), ze(f, !0), m();
  }, G = (f, u, p) => {
    u.component = f;
    const b = f.vnode.props;
    f.vnode = u, f.next = null, Io(f, u.props, b, p), No(f, u.children, p), Fe(), hs(f), je();
  }, L = (f, u, p, b, g, _, S, x, w = !1) => {
    const m = f && f.children, E = f ? f.shapeFlag : 0, C = u.children, { patchFlag: T, shapeFlag: M } = u;
    if (T > 0) {
      if (T & 128) {
        Dt(
          m,
          C,
          p,
          b,
          g,
          _,
          S,
          x,
          w
        );
        return;
      } else if (T & 256) {
        qe(
          m,
          C,
          p,
          b,
          g,
          _,
          S,
          x,
          w
        );
        return;
      }
    }
    M & 8 ? (E & 16 && at(m, g, _), C !== m && a(p, C)) : E & 16 ? M & 16 ? Dt(
      m,
      C,
      p,
      b,
      g,
      _,
      S,
      x,
      w
    ) : at(m, g, _, !0) : (E & 8 && a(p, ""), M & 16 && He(
      C,
      p,
      b,
      g,
      _,
      S,
      x,
      w
    ));
  }, qe = (f, u, p, b, g, _, S, x, w) => {
    f = f || it, u = u || it;
    const m = f.length, E = u.length, C = Math.min(m, E);
    let T;
    for (T = 0; T < C; T++) {
      const M = u[T] = w ? Me(u[T]) : Ce(u[T]);
      k(
        f[T],
        M,
        p,
        null,
        g,
        _,
        S,
        x,
        w
      );
    }
    m > E ? at(
      f,
      g,
      _,
      !0,
      !1,
      C
    ) : He(
      u,
      p,
      b,
      g,
      _,
      S,
      x,
      w,
      C
    );
  }, Dt = (f, u, p, b, g, _, S, x, w) => {
    let m = 0;
    const E = u.length;
    let C = f.length - 1, T = E - 1;
    for (; m <= C && m <= T; ) {
      const M = f[m], I = u[m] = w ? Me(u[m]) : Ce(u[m]);
      if (gt(M, I))
        k(
          M,
          I,
          p,
          null,
          g,
          _,
          S,
          x,
          w
        );
      else
        break;
      m++;
    }
    for (; m <= C && m <= T; ) {
      const M = f[C], I = u[T] = w ? Me(u[T]) : Ce(u[T]);
      if (gt(M, I))
        k(
          M,
          I,
          p,
          null,
          g,
          _,
          S,
          x,
          w
        );
      else
        break;
      C--, T--;
    }
    if (m > C) {
      if (m <= T) {
        const M = T + 1, I = M < E ? u[M].el : b;
        for (; m <= T; )
          k(
            null,
            u[m] = w ? Me(u[m]) : Ce(u[m]),
            p,
            I,
            g,
            _,
            S,
            x,
            w
          ), m++;
      }
    } else if (m > T)
      for (; m <= C; )
        be(f[m], g, _, !0), m++;
    else {
      const M = m, I = m, V = /* @__PURE__ */ new Map();
      for (m = I; m <= T; m++) {
        const ue = u[m] = w ? Me(u[m]) : Ce(u[m]);
        ue.key != null && V.set(ue.key, m);
      }
      let D, oe = 0;
      const le = T - I + 1;
      let ye = !1, we = 0;
      const ht = new Array(le);
      for (m = 0; m < le; m++) ht[m] = 0;
      for (m = M; m <= C; m++) {
        const ue = f[m];
        if (oe >= le) {
          be(ue, g, _, !0);
          continue;
        }
        let xe;
        if (ue.key != null)
          xe = V.get(ue.key);
        else
          for (D = I; D <= T; D++)
            if (ht[D - I] === 0 && gt(ue, u[D])) {
              xe = D;
              break;
            }
        xe === void 0 ? be(ue, g, _, !0) : (ht[xe - I] = m + 1, xe >= we ? we = xe : ye = !0, k(
          ue,
          u[xe],
          p,
          null,
          g,
          _,
          S,
          x,
          w
        ), oe++);
      }
      const os = ye ? Lo(ht) : it;
      for (D = os.length - 1, m = le - 1; m >= 0; m--) {
        const ue = I + m, xe = u[ue], ls = u[ue + 1], cs = ue + 1 < E ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ls.el || $i(ls)
        ) : b;
        ht[m] === 0 ? k(
          null,
          xe,
          p,
          cs,
          g,
          _,
          S,
          x,
          w
        ) : ye && (D < 0 || m !== os[D] ? Ge(xe, p, cs, 2) : D--);
      }
    }
  }, Ge = (f, u, p, b, g = null) => {
    const { el: _, type: S, transition: x, children: w, shapeFlag: m } = f;
    if (m & 6) {
      Ge(f.component.subTree, u, p, b);
      return;
    }
    if (m & 128) {
      f.suspense.move(u, p, b);
      return;
    }
    if (m & 64) {
      S.move(f, u, p, dt);
      return;
    }
    if (S === X) {
      s(_, u, p);
      for (let C = 0; C < w.length; C++)
        Ge(w[C], u, p, b);
      s(f.anchor, u, p);
      return;
    }
    if (S === vn) {
      W(f, u, p);
      return;
    }
    if (b !== 2 && m & 1 && x)
      if (b === 0)
        x.beforeEnter(_), s(_, u, p), ce(() => x.enter(_), g);
      else {
        const { leave: C, delayLeave: T, afterLeave: M } = x, I = () => {
          f.ctx.isUnmounted ? i(_) : s(_, u, p);
        }, V = () => {
          _._isLeaving && _[Qr](
            !0
            /* cancelled */
          ), C(_, () => {
            I(), M && M();
          });
        };
        T ? T(_, I, V) : V();
      }
    else
      s(_, u, p);
  }, be = (f, u, p, b = !1, g = !1) => {
    const {
      type: _,
      props: S,
      ref: x,
      children: w,
      dynamicChildren: m,
      shapeFlag: E,
      patchFlag: C,
      dirs: T,
      cacheIndex: M
    } = f;
    if (C === -2 && (g = !1), x != null && (Fe(), wt(x, null, p, f, !0), je()), M != null && (u.renderCache[M] = void 0), E & 256) {
      u.ctx.deactivate(f);
      return;
    }
    const I = E & 1 && T, V = !xt(f);
    let D;
    if (V && (D = S && S.onVnodeBeforeUnmount) && ve(D, u, f), E & 6)
      tr(f.component, p, b);
    else {
      if (E & 128) {
        f.suspense.unmount(p, b);
        return;
      }
      I && Je(f, null, u, "beforeUnmount"), E & 64 ? f.type.remove(
        f,
        u,
        p,
        dt,
        b
      ) : m && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !m.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== X || C > 0 && C & 64) ? at(
        m,
        u,
        p,
        !1,
        !0
      ) : (_ === X && C & 384 || !g && E & 16) && at(w, u, p), b && is(f);
    }
    (V && (D = S && S.onVnodeUnmounted) || I) && ce(() => {
      D && ve(D, u, f), I && Je(f, null, u, "unmounted");
    }, p);
  }, is = (f) => {
    const { type: u, el: p, anchor: b, transition: g } = f;
    if (u === X) {
      er(p, b);
      return;
    }
    if (u === vn) {
      P(f);
      return;
    }
    const _ = () => {
      i(p), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (f.shapeFlag & 1 && g && !g.persisted) {
      const { leave: S, delayLeave: x } = g, w = () => S(p, _);
      x ? x(f.el, _, w) : w();
    } else
      _();
  }, er = (f, u) => {
    let p;
    for (; f !== u; )
      p = y(f), i(f), f = p;
    i(u);
  }, tr = (f, u, p) => {
    const { bum: b, scope: g, job: _, subTree: S, um: x, m: w, a: m } = f;
    Cs(w), Cs(m), b && Lt(b), g.stop(), _ && (_.flags |= 8, be(S, f, u, p)), x && ce(x, u), ce(() => {
      f.isUnmounted = !0;
    }, u);
  }, at = (f, u, p, b = !1, g = !1, _ = 0) => {
    for (let S = _; S < f.length; S++)
      be(f[S], u, p, b, g);
  }, Nt = (f) => {
    if (f.shapeFlag & 6)
      return Nt(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const u = y(f.anchor || f.el), p = u && u[Zr];
    return p ? y(p) : u;
  };
  let hn = !1;
  const rs = (f, u, p) => {
    let b;
    f == null ? u._vnode && (be(u._vnode, null, null, !0), b = u._vnode.component) : k(
      u._vnode || null,
      f,
      u,
      null,
      null,
      null,
      p
    ), u._vnode = f, hn || (hn = !0, hs(b), xi(), hn = !1);
  }, dt = {
    p: k,
    um: be,
    m: Ge,
    r: is,
    mt: dn,
    mc: He,
    pc: L,
    pbc: $e,
    n: Nt,
    o: e
  };
  return {
    render: rs,
    hydrate: void 0,
    createApp: Co(rs)
  };
}
function xn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ze({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ko(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ui(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (O(s) && O(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = Me(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && Ui(o, l)), l.type === un && (l.patchFlag === -1 && (l = i[r] = Me(l)), l.el = o.el), l.type === Ue && !l.el && (l.el = o.el);
    }
}
function Lo(e) {
  const t = e.slice(), n = [0];
  let s, i, r, o, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const d = e[s];
    if (d !== 0) {
      if (i = n[n.length - 1], e[i] < d) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, e[n[l]] < d ? r = l + 1 : o = l;
      d < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function Wi(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Wi(t);
}
function Cs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function $i(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? $i(t.subTree) : null;
}
const qi = (e) => e.__isSuspense;
function Vo(e, t) {
  t && t.pendingBranch ? O(e) ? t.effects.push(...e) : t.effects.push(e) : Wr(e);
}
const X = /* @__PURE__ */ Symbol.for("v-fgt"), un = /* @__PURE__ */ Symbol.for("v-txt"), Ue = /* @__PURE__ */ Symbol.for("v-cmt"), vn = /* @__PURE__ */ Symbol.for("v-stc"), St = [];
let de = null;
function q(e = !1) {
  St.push(de = e ? null : []);
}
function Uo() {
  St.pop(), de = St[St.length - 1] || null;
}
let Et = 1;
function Zt(e, t = !1) {
  Et += e, e < 0 && de && t && (de.hasOnce = !0);
}
function Gi(e) {
  return e.dynamicChildren = Et > 0 ? de || it : null, Uo(), Et > 0 && de && de.push(e), e;
}
function Y(e, t, n, s, i, r) {
  return Gi(
    J(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function Ut(e, t, n, s, i) {
  return Gi(
    he(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Xt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ji = ({ key: e }) => e ?? null, Wt = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? z(e) || /* @__PURE__ */ re(e) || R(e) ? { i: ae, r: e, k: t, f: !!n } : e : null);
function J(e, t = null, n = null, s = 0, i = null, r = e === X ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ji(t),
    ref: t && Wt(t),
    scopeId: Si,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: ae
  };
  return l ? (ns(c, n), r & 128 && e.normalize(c)) : n && (c.shapeFlag |= z(n) ? 8 : 16), Et > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  de && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && de.push(c), c;
}
const he = Wo;
function Wo(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === go) && (e = Ue), Xt(e)) {
    const l = ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ns(l, n), Et > 0 && !r && de && (l.shapeFlag & 6 ? de[de.indexOf(e)] = l : de.push(l)), l.patchFlag = -2, l;
  }
  if (nl(e) && (e = e.__vccOpts), t) {
    t = $o(t);
    let { class: l, style: c } = t;
    l && !z(l) && (t.class = Xe(l)), N(c) && (/* @__PURE__ */ Zn(c) && !O(c) && (c = te({}, c)), t.style = Wn(c));
  }
  const o = z(e) ? 1 : qi(e) ? 128 : Xr(e) ? 64 : N(e) ? 4 : R(e) ? 2 : 0;
  return J(
    e,
    t,
    n,
    s,
    i,
    o,
    r,
    !0
  );
}
function $o(e) {
  return e ? /* @__PURE__ */ Zn(e) || Ni(e) ? te({}, e) : e : null;
}
function ft(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: c } = e, d = t ? qo(i || {}, t) : i, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ji(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? O(r) ? r.concat(Wt(t)) : [r, Wt(t)] : Wt(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== X ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ft(e.ssContent),
    ssFallback: e.ssFallback && ft(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && s && Qn(
    a,
    c.clone(a)
  ), a;
}
function Dn(e = " ", t = 0) {
  return he(un, null, e, t);
}
function ks(e = "", t = !1) {
  return t ? (q(), Ut(Ue, null, e)) : he(Ue, null, e);
}
function Ce(e) {
  return e == null || typeof e == "boolean" ? he(Ue) : O(e) ? he(
    X,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Xt(e) ? Me(e) : he(un, null, String(e));
}
function Me(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ft(e);
}
function ns(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (O(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), ns(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !Ni(t) ? t._ctx = ae : i === 3 && ae && (ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: ae }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [Dn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function qo(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Xe([t.class, s.class]));
      else if (i === "style")
        t.style = Wn([t.style, s.style]);
      else if (en(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(O(r) && r.includes(o)) && (t[i] = r ? [].concat(r, o) : o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function ve(e, t, n, s = null) {
  Ee(e, t, 7, [
    n,
    s
  ]);
}
const Go = Ri();
let Jo = 0;
function Yo(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Go, r = {
    uid: Jo++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new pr(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Hi(s, i),
    emitsOptions: Ii(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: K,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: K,
    data: K,
    props: K,
    attrs: K,
    slots: K,
    refs: K,
    setupState: K,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = To.bind(null, r), e.ce && e.ce(r), r;
}
let ee = null;
const zo = () => ee || ae;
let Qt, Nn;
{
  const e = rn(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Qt = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ee = n
  ), Nn = t(
    "__VUE_SSR_SETTERS__",
    (n) => Ot = n
  );
}
const Rt = (e) => {
  const t = ee;
  return Qt(e), e.scope.on(), () => {
    e.scope.off(), Qt(t);
  };
}, Ts = () => {
  ee && ee.scope.off(), Qt(null);
};
function Yi(e) {
  return e.vnode.shapeFlag & 4;
}
let Ot = !1;
function Zo(e, t = !1, n = !1) {
  t && Nn(t);
  const { props: s, children: i } = e.vnode, r = Yi(e);
  Ro(e, s, r, t), Do(e, i, n || t);
  const o = r ? Xo(e, t) : void 0;
  return t && Nn(!1), o;
}
function Xo(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, mo);
  const { setup: s } = n;
  if (s) {
    Fe();
    const i = e.setupContext = s.length > 1 ? el(e) : null, r = Rt(e), o = Mt(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = Js(o);
    if (je(), r(), (l || e.sp) && !xt(e) && Ti(e), l) {
      if (o.then(Ts, Ts), t)
        return o.then((c) => {
          Es(e, c);
        }).catch((c) => {
          ln(c, e, 0);
        });
      e.asyncDep = o;
    } else
      Es(e, o);
  } else
    zi(e);
}
function Es(e, t, n) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : N(t) && (e.setupState = bi(t)), zi(e);
}
function zi(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ke);
  {
    const i = Rt(e);
    Fe();
    try {
      bo(e);
    } finally {
      je(), i();
    }
  }
}
const Qo = {
  get(e, t) {
    return Q(e, "get", ""), e[t];
  }
};
function el(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Qo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function an(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(bi(mi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in vt)
        return vt[n](e);
    },
    has(t, n) {
      return n in t || n in vt;
    }
  })) : e.proxy;
}
function tl(e, t = !0) {
  return R(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function nl(e) {
  return R(e) && "__vccOpts" in e;
}
const sl = (e, t) => /* @__PURE__ */ Br(e, t, Ot);
function Os(e, t, n) {
  try {
    Zt(-1);
    const s = arguments.length;
    return s === 2 ? N(t) && !O(t) ? Xt(t) ? he(e, null, [t]) : he(e, t) : he(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Xt(n) && (n = [n]), he(e, t, n));
  } finally {
    Zt(1);
  }
}
const il = "3.5.29";
/**
* @vue/runtime-dom v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Bn;
const As = typeof window < "u" && window.trustedTypes;
if (As)
  try {
    Bn = /* @__PURE__ */ As.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Zi = Bn ? (e) => Bn.createHTML(e) : (e) => e, rl = "http://www.w3.org/2000/svg", ol = "http://www.w3.org/1998/Math/MathML", Pe = typeof document < "u" ? document : null, Ps = Pe && /* @__PURE__ */ Pe.createElement("template"), ll = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? Pe.createElementNS(rl, e) : t === "mathml" ? Pe.createElementNS(ol, e) : n ? Pe.createElement(e, { is: n }) : Pe.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => Pe.createTextNode(e),
  createComment: (e) => Pe.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Pe.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Ps.innerHTML = Zi(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Ps.content;
      if (s === "svg" || s === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, cl = /* @__PURE__ */ Symbol("_vtc");
function fl(e, t, n) {
  const s = e[cl];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ms = /* @__PURE__ */ Symbol("_vod"), ul = /* @__PURE__ */ Symbol("_vsh"), al = /* @__PURE__ */ Symbol(""), dl = /(?:^|;)\s*display\s*:/;
function hl(e, t, n) {
  const s = e.style, i = z(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (z(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && $t(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && $t(s, o, "");
    for (const o in n)
      o === "display" && (r = !0), $t(s, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = s[al];
      o && (n += ";" + o), s.cssText = n, r = dl.test(n);
    }
  } else t && e.removeAttribute("style");
  Ms in e && (e[Ms] = r ? s.display : "", e[ul] && (s.display = "none"));
}
const Rs = /\s*!important$/;
function $t(e, t, n) {
  if (O(n))
    n.forEach((s) => $t(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = pl(e, t);
    Rs.test(n) ? e.setProperty(
      We(s),
      n.replace(Rs, ""),
      "important"
    ) : e[s] = n;
  }
}
const Is = ["Webkit", "Moz", "ms"], Sn = {};
function pl(e, t) {
  const n = Sn[t];
  if (n)
    return n;
  let s = pe(t);
  if (s !== "filter" && s in e)
    return Sn[t] = s;
  s = sn(s);
  for (let i = 0; i < Is.length; i++) {
    const r = Is[i] + s;
    if (r in e)
      return Sn[t] = r;
  }
  return t;
}
const Fs = "http://www.w3.org/1999/xlink";
function js(e, t, n, s, i, r = dr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Fs, t.slice(6, t.length)) : e.setAttributeNS(Fs, t, n) : n == null || r && !Xs(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Te(n) ? String(n) : n
  );
}
function Ds(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Zi(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Xs(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function Xi(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function gl(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ns = /* @__PURE__ */ Symbol("_vei");
function _l(e, t, n, s, i = null) {
  const r = e[Ns] || (e[Ns] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, c] = ml(t);
    if (s) {
      const d = r[t] = wl(
        s,
        i
      );
      Xi(e, l, d, c);
    } else o && (gl(e, l, o, c), r[t] = void 0);
  }
}
const Bs = /(?:Once|Passive|Capture)$/;
function ml(e) {
  let t;
  if (Bs.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Bs); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : We(e.slice(2)), t];
}
let Cn = 0;
const bl = /* @__PURE__ */ Promise.resolve(), yl = () => Cn || (bl.then(() => Cn = 0), Cn = Date.now());
function wl(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    Ee(
      xl(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = yl(), n;
}
function xl(e, t) {
  if (O(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (i) => !i._stopped && s && s(i)
    );
  } else
    return t;
}
const Hs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vl = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? fl(e, s, o) : t === "style" ? hl(e, n, s) : en(t) ? Ln(t) || _l(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Sl(e, t, s, o)) ? (Ds(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && js(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !z(s)) ? Ds(e, pe(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), js(e, t, s, o));
};
function Sl(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Hs(t) && R(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Hs(t) && z(n) ? !1 : t in e;
}
const Ks = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return O(t) ? (n) => Lt(t, n) : t;
}, kn = /* @__PURE__ */ Symbol("_assign"), Cl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[kn] = Ks(n), Xi(e, "change", () => {
      const s = e._modelValue, i = kl(e), r = e.checked, o = e[kn];
      if (O(s)) {
        const l = Qs(s, i), c = l !== -1;
        if (r && !c)
          o(s.concat(i));
        else if (!r && c) {
          const d = [...s];
          d.splice(l, 1), o(d);
        }
      } else if (tn(s)) {
        const l = new Set(s);
        r ? l.add(i) : l.delete(i), o(l);
      } else
        o(Qi(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ls,
  beforeUpdate(e, t, n) {
    e[kn] = Ks(n), Ls(e, t, n);
  }
};
function Ls(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (O(t))
    i = Qs(t, s.props.value) > -1;
  else if (tn(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = Pt(t, Qi(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
function kl(e) {
  return "_value" in e ? e._value : e.value;
}
function Qi(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Tl = ["ctrl", "shift", "alt", "meta"], El = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Tl.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vs = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = El[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  });
}, Ol = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Us = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (i) => {
    if (!("key" in i))
      return;
    const r = We(i.key);
    if (t.some(
      (o) => o === r || Ol[o] === r
    ))
      return e(i);
  });
}, Al = /* @__PURE__ */ te({ patchProp: vl }, ll);
let Ws;
function Pl() {
  return Ws || (Ws = Bo(Al));
}
const Ml = (...e) => {
  const t = Pl().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Il(s);
    if (!i) return;
    const r = t._component;
    !R(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Rl(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function Rl(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Il(e) {
  return z(e) ? document.querySelector(e) : e;
}
const Fl = /<\/?mark\b[^>]*>|\s+|[\p{L}\p{N}_'’]+|./gsu, Hn = (e) => e.match(Fl) || [];
function jl(e, t) {
  const n = Hn(e), s = Hn(t), i = n.map(() => !0), r = s.map(() => !0);
  let o = 0;
  for (; o < n.length && o < s.length && n[o] === s[o]; )
    i[o] = r[o] = !1, o++;
  let l = n.length, c = s.length;
  for (; l > o && c > o && n[l - 1] === s[c - 1]; )
    i[--l] = r[--c] = !1;
  const d = l - o, a = c - o;
  if (d && a && d * a <= 4e6) {
    const h = a + 1, y = new Uint32Array((d + 1) * h);
    for (let k = d - 1; k >= 0; k--)
      for (let B = a - 1; B >= 0; B--)
        y[k * h + B] = n[o + k] === s[o + B] ? y[(k + 1) * h + B + 1] + 1 : Math.max(y[(k + 1) * h + B], y[k * h + B + 1]);
    let v = 0, A = 0;
    for (; v < d && A < a; )
      n[o + v] === s[o + A] ? i[o + v++] = r[o + A++] = !1 : y[(v + 1) * h + A] >= y[v * h + A + 1] ? v++ : A++;
  }
  for (const [h, y] of [[n, i], [s, r]])
    for (let v = 1; v < h.length - 1; v++)
      !y[v] && /^\s+$/.test(h[v]) && y[v - 1] && y[v + 1] && (y[v] = !0);
  return { old: n.map((h, y) => ({ text: h, changed: i[y] })), new: s.map((h, y) => ({ text: h, changed: r[y] })) };
}
const $s = (e, t) => {
  const n = e.match(new RegExp(`${t}="([^"]*)"`));
  return n ? n[1].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : "";
};
function qs(e, t = null) {
  const n = [];
  for (const { text: s, changed: i } of e) {
    if (/^<mark\b/.test(s)) {
      t = { kind: $s(s, "class"), comment: $s(s, "data-comment"), changed: i }, t.comment && n.push({ note: !0, text: t.comment, changed: i, mark: t });
      continue;
    }
    if (s === "</mark>") {
      t = null;
      continue;
    }
    const r = n[n.length - 1];
    r && !r.note && r.changed === i && r.mark === t ? r.text += s : n.push({ text: s, changed: i, mark: t });
  }
  return { runs: n, open: t };
}
const Dl = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Nl = mi({
  props: { run: Object, marks: Object },
  render() {
    var n;
    const { run: e } = this, t = e.mark && (this.marks[e.mark.kind] || {});
    return e.note ? Os("span", { class: ["diff-tool-viewer__note", { "is-word": e.changed }], style: { "--mark": t.color } }, `${t.label || e.mark.kind}: ${e.text}`) : Os("span", {
      class: { "is-word": e.changed || ((n = e.mark) == null ? void 0 : n.changed), "diff-tool-viewer__mark": e.mark },
      style: t ? { "--mark": t.color } : null,
      title: e.mark ? [t.label || e.mark.kind, e.mark.comment].filter(Boolean).join(": ") : null
    }, e.text);
  }
});
let Bl = 0;
const Tn = (e) => e.trim() ? [e.trim()] : [], Hl = {
  name: "ViewerApp",
  components: { DiffRun: Nl },
  props: {
    initialBlocks: { type: Array, default: () => [] },
    labels: { type: Object, required: !0 },
    highlightLevel: { type: String, default: "word" },
    theme: { type: String, default: "light" },
    marks: { type: Object, default: () => ({}) },
    context: { type: Number, default: 1 },
    onSave: { type: Function, required: !0 },
    onCancel: { type: Function, required: !0 },
    getStateRef: { type: Object, default: null }
  },
  data() {
    const e = this.initialBlocks.map((t, n) => ({
      ...t,
      row: t.row ?? n,
      old: t.original_text ?? (t.original_sentences || []).join(`

`) + `

`,
      new: t.modified_text ?? (t.modified_sentences || []).join(`

`) + `

`
    }));
    return {
      blocks: e,
      now: e.map((t) => t.new),
      undoStack: [],
      redoStack: [],
      words: this.highlightLevel !== "off",
      opened: /* @__PURE__ */ new Set(),
      here: null,
      editing: null,
      editText: "",
      uid: `diff-tool-${++Bl}-`
    };
  },
  computed: {
    changes() {
      return this.blocks.flatMap((e, t) => e.old !== e.new || this.now[t] !== e.old ? [t] : []);
    },
    allPutBack() {
      return this.now.every((e, t) => e === this.blocks[t].old);
    },
    countText() {
      const e = this.changes.filter((n) => this.now[n] === this.blocks[n].old).length, t = this.changes.length;
      return `${t} ${t === 1 ? "change" : "changes"}${e ? `, ${e} put back` : ""}`;
    },
    rows() {
      const e = /* @__PURE__ */ new Map();
      this.blocks.forEach((i, r) => {
        e.has(i.row) || e.set(i.row, []), e.get(i.row).push(r);
      });
      let t = null, n = null;
      const s = (i) => Hn(i).map((r) => ({ text: r, changed: !1 }));
      return [...e].map(([i, r]) => {
        const o = { id: i, ats: r, old: [], new: [], changed: !1, putBack: !0 };
        return r.forEach((l) => {
          const c = this.blocks[l], d = this.now[l], a = c.old !== c.new || d !== c.old, h = a && d === c.old, y = this.words && a && !h ? jl(c.old, d) : { old: s(c.old), new: s(d) }, v = qs(y.old, t), A = qs(y.new, n);
          t = v.open, n = A.open, o.old.push({ at: l, changed: a, runs: v.runs }), o.new.push({ at: l, changed: a, putBack: h, runs: A.runs }), a && (o.changed = !0, o.putBack = o.putBack && h);
        }), o;
      });
    },
    parts() {
      const e = this.rows.map((n, s) => this.rows.slice(Math.max(0, s - this.context), s + this.context + 1).some((i) => i.changed)), t = [];
      return this.rows.forEach((n, s) => {
        const i = t[t.length - 1];
        i && i.near === e[s] ? i.rows.push(n) : t.push({ key: n.id, near: e[s], rows: [n] });
      }), t.map((n) => ({ ...n, fold: !n.near && n.rows.length > 1 && !this.opened.has(n.key) }));
    }
  },
  created() {
    this.firstClick = null;
  },
  mounted() {
    this.getStateRef && (this.getStateRef.getBlocks = () => this.result().blocks, this.getStateRef.getText = () => this.result().text), document.addEventListener("keydown", this.onKeydown);
  },
  beforeUnmount() {
    this.getStateRef && (this.getStateRef.getBlocks = void 0, this.getStateRef.getText = void 0), document.removeEventListener("keydown", this.onKeydown);
  },
  methods: {
    onKeydown(e) {
      var n, s;
      if (this.editing !== null || !this.$refs.root.contains(e.target) && ((s = (n = e.target).closest) != null && s.call(n, "input, textarea, [contenteditable]"))) return;
      const t = e.key.toLowerCase();
      (e.ctrlKey || e.metaKey) && (t === "z" || t === "y") ? (e.preventDefault(), t === "y" || e.shiftKey ? this.stepForward() : this.stepBack()) : e.altKey && (t === "arrowdown" || t === "arrowup") && (e.preventDefault(), this.go(t === "arrowdown" ? 1 : -1));
    },
    snapshot() {
      return { blocks: this.blocks, now: this.now };
    },
    restore({ blocks: e, now: t }) {
      this.blocks = e, this.now = t;
    },
    change(e, t = this.blocks) {
      this.undoStack.push(this.snapshot()), this.redoStack = [], this.restore({ blocks: t, now: e });
    },
    stepBack() {
      this.undoStack.length && (this.redoStack.push(this.snapshot()), this.restore(this.undoStack.pop()));
    },
    stepForward() {
      this.redoStack.length && (this.undoStack.push(this.snapshot()), this.restore(this.redoStack.pop()));
    },
    set(e, t) {
      const n = [...this.now];
      e.forEach((s) => {
        n[s] = t ? this.blocks[s].old : this.blocks[s].new;
      }), this.change(n);
    },
    toggle(e) {
      this.here = e[0], this.set(e, this.now[e[0]] !== this.blocks[e[0]].old);
    },
    onPieceClick(e, t) {
      var s, i;
      if (e.detail > 1 || (i = (s = window.getSelection) == null ? void 0 : s.call(window)) != null && i.toString()) return;
      const n = this.redoStack;
      this.toggle([t]), this.firstClick = { redo: n, depth: this.undoStack.length }, setTimeout(() => {
        this.firstClick = null;
      }, 1e3);
    },
    toggleRow(e) {
      this.set(e.ats.filter((t) => this.changes.includes(t)), !e.putBack);
    },
    setAll() {
      this.set([...this.now.keys()], !this.allPutBack);
    },
    go(e) {
      const t = this.changes.indexOf(this.here), n = t < 0 ? e > 0 ? 0 : this.changes.length - 1 : (t + e + this.changes.length) % this.changes.length;
      this.here = this.changes[n], this.$nextTick(() => {
        var s;
        return (s = document.getElementById(this.uid + this.here)) == null ? void 0 : s.scrollIntoView({ block: "center" });
      });
    },
    startEdit(e) {
      var i, r, o;
      ((i = this.firstClick) == null ? void 0 : i.depth) === this.undoStack.length && (this.restore(this.undoStack.pop()), this.redoStack = this.firstClick.redo), this.firstClick = null, (o = (r = window.getSelection) == null ? void 0 : r.call(window)) == null || o.removeAllRanges();
      const [, t, n, s] = e.ats.map((l) => this.now[l]).join("").match(/^(\s*)([^]*?)(\s*)$/);
      this.editText = n, this.around = [t, s], this.editing = e.id, this.$nextTick(() => {
        var l;
        this.fit(), (l = this.editorBox()) == null || l.focus();
      });
    },
    editorBox() {
      return [this.$refs.editor].flat()[0];
    },
    fit() {
      const e = this.editorBox();
      e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
    },
    finishEdit(e) {
      if (this.editing !== e.id) return;
      this.editing = null;
      const t = e.ats.map((A) => this.now[A]), n = t.join(""), s = n.includes(`\r
`);
      let i = this.editText.trim() ? this.around[0] + this.editText + this.around[1] : "";
      if (i = i.replace(/\r\n?/g, `
`), i === n.replace(/\r\n?/g, `
`)) return;
      s && (i = i.replace(/\n/g, `\r
`));
      let r = 0, o = t.length - 1;
      for (; r < o && i.startsWith(t[r]); ) i = i.slice(t[r++].length);
      for (; o > r && i.endsWith(t[o]); ) i = i.slice(0, i.length - t[o--].length);
      const l = e.ats[r], c = o - r + 1, d = this.blocks.slice(l, l + c), a = (A) => d.flatMap((k) => k[A] || []), h = c === 1 ? d[0] : {
        ...d[0],
        type: "changed",
        old: d.map((A) => A.old).join(""),
        new: d.map((A) => A.new).join(""),
        original_sentences: a("original_sentences"),
        modified_sentences: a("modified_sentences"),
        word_diffs: []
      }, y = [...this.now], v = [...this.blocks];
      y.splice(l, c, i), v.splice(l, c, h), this.here = null, this.change(y, v);
    },
    result() {
      return { blocks: this.blocks.map((t, n) => ({
        type: t.type === "unchanged" && this.now[n] !== t.old ? "changed" : t.type,
        row: t.row,
        original_text: t.old,
        modified_text: this.now[n],
        original_sentences: t.original_sentences || Tn(t.old),
        modified_sentences: this.now[n] === t.new ? t.modified_sentences || Tn(t.new) : Tn(this.now[n]),
        original_start: t.original_start ?? n,
        modified_start: t.modified_start ?? n
      })), text: this.now.join("") };
    },
    save() {
      this.onSave(this.result());
    },
    cancel() {
      this.undoStack.length && !confirm("Leave without saving what you did here?") || this.onCancel();
    }
  }
}, Kl = { class: "diff-tool-viewer__toolbar" }, Ll = { class: "diff-tool-viewer__count" }, Vl = ["disabled"], Ul = ["disabled"], Wl = { class: "diff-tool-viewer__check" }, $l = ["disabled"], ql = ["disabled"], Gl = ["disabled"], Jl = { class: "diff-tool-viewer__heads" }, Yl = { class: "diff-tool-viewer__rows" }, zl = ["onClick"], Zl = { class: "diff-tool-viewer__side diff-tool-viewer__side--old" }, Xl = { class: "diff-tool-viewer__middle" }, Ql = ["title", "aria-label", "onClick"], ec = ["value", "onBlur"], tc = ["onDblclick"], nc = ["id", "title", "onClick", "onKeydown"], sc = { key: 1 }, ic = {
  key: 0,
  class: "diff-tool-viewer__none"
};
function rc(e, t, n, s, i, r) {
  const o = po("DiffRun");
  return q(), Y("div", {
    ref: "root",
    class: Xe(["diff-tool-viewer", "diff-tool-viewer--" + n.theme]),
    tabindex: "-1"
  }, [
    J("div", Kl, [
      J("span", Ll, Ae(r.countText), 1),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length,
        title: "Alt+Up",
        onClick: t[0] || (t[0] = (l) => r.go(-1))
      }, "Previous", 8, Vl),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length,
        title: "Alt+Down",
        onClick: t[1] || (t[1] = (l) => r.go(1))
      }, "Next", 8, Ul),
      t[11] || (t[11] = J("span", { class: "diff-tool-viewer__space" }, null, -1)),
      J("label", Wl, [
        qr(J("input", {
          "onUpdate:modelValue": t[2] || (t[2] = (l) => i.words = l),
          type: "checkbox"
        }, null, 512), [
          [Cl, i.words]
        ]),
        t[10] || (t[10] = Dn(" Show changed words", -1))
      ]),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !i.undoStack.length,
        title: "Ctrl+Z",
        onClick: t[3] || (t[3] = (...l) => r.stepBack && r.stepBack(...l))
      }, "Undo", 8, $l),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !i.redoStack.length,
        title: "Ctrl+Y",
        onClick: t[4] || (t[4] = (...l) => r.stepForward && r.stepForward(...l))
      }, "Redo", 8, ql),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length && r.allPutBack,
        onClick: t[5] || (t[5] = (...l) => r.setAll && r.setAll(...l))
      }, Ae(r.allPutBack ? "Use all changes" : "Put everything back"), 9, Gl),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        onClick: t[6] || (t[6] = (...l) => r.cancel && r.cancel(...l))
      }, Ae(n.labels.cancel), 1),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn diff-tool-viewer__btn--primary",
        onClick: t[7] || (t[7] = (...l) => r.save && r.save(...l))
      }, Ae(n.labels.save), 1)
    ]),
    J("div", Jl, [
      J("div", null, Ae(n.labels.left), 1),
      t[12] || (t[12] = J("div", null, null, -1)),
      J("div", null, Ae(n.labels.right), 1)
    ]),
    J("div", Yl, [
      (q(!0), Y(X, null, Ye(r.parts, (l) => (q(), Y(X, {
        key: l.key
      }, [
        l.fold ? (q(), Y("button", {
          key: 0,
          type: "button",
          class: "diff-tool-viewer__fold",
          onClick: (c) => i.opened.add(l.key)
        }, " Show " + Ae(l.rows.length) + " unchanged paragraphs ", 9, zl)) : (q(!0), Y(X, { key: 1 }, Ye(l.fold ? [] : l.rows, (c) => (q(), Y("div", {
          key: c.id,
          class: Xe(["diff-tool-viewer__row", { "is-changed": c.changed }])
        }, [
          J("div", Zl, [
            (q(!0), Y(X, null, Ye(c.old, (d) => (q(), Y("span", {
              key: d.at,
              class: Xe({ "is-change": d.changed })
            }, [
              (q(!0), Y(X, null, Ye(d.runs, (a, h) => (q(), Ut(o, {
                key: h,
                run: a,
                marks: n.marks
              }, null, 8, ["run", "marks"]))), 128))
            ], 2))), 128))
          ]),
          J("div", Xl, [
            c.changed ? (q(), Y("button", {
              key: 0,
              type: "button",
              class: "diff-tool-viewer__arrow",
              title: c.putBack ? "Use the change" : "Put the old text back",
              "aria-label": c.putBack ? "Use the change" : "Put the old text back",
              onClick: (d) => r.toggleRow(c)
            }, Ae(c.putBack ? "←" : "→"), 9, Ql)) : ks("", !0)
          ]),
          i.editing === c.id ? (q(), Y("textarea", {
            key: 0,
            ref_for: !0,
            ref: "editor",
            class: "diff-tool-viewer__editor",
            value: i.editText,
            onInput: t[8] || (t[8] = (d) => {
              i.editText = d.target.value, r.fit();
            }),
            onBlur: (d) => r.finishEdit(c),
            onKeydown: t[9] || (t[9] = Us(Vs((d) => i.editing = null, ["stop", "prevent"]), ["esc"]))
          }, null, 40, ec)) : (q(), Y("div", {
            key: 1,
            class: "diff-tool-viewer__side diff-tool-viewer__side--new",
            title: "Double-click to edit",
            onDblclick: (d) => r.startEdit(c)
          }, [
            (q(!0), Y(X, null, Ye(c.new, (d) => (q(), Y(X, {
              key: d.at
            }, [
              d.changed ? (q(), Y("span", {
                key: 0,
                id: i.uid + d.at,
                role: "button",
                tabindex: "0",
                class: Xe(["is-change is-toggle", { "is-back": d.putBack, "is-here": i.here === d.at, "is-gone": !d.runs.length }]),
                title: d.putBack ? "Old text kept. Click to use the change." : "Click to put the old text back",
                onClick: (a) => r.onPieceClick(a, d.at),
                onKeydown: Us(Vs((a) => r.toggle([d.at]), ["prevent"]), ["enter"])
              }, [
                d.runs.length ? (q(!0), Y(X, { key: 0 }, Ye(d.runs, (a, h) => (q(), Ut(o, {
                  key: h,
                  run: a,
                  marks: n.marks
                }, null, 8, ["run", "marks"]))), 128)) : (q(), Y(X, { key: 1 }, [
                  Dn("removed")
                ], 64))
              ], 42, nc)) : (q(), Y("span", sc, [
                (q(!0), Y(X, null, Ye(d.runs, (a, h) => (q(), Ut(o, {
                  key: h,
                  run: a,
                  marks: n.marks
                }, null, 8, ["run", "marks"]))), 128))
              ]))
            ], 64))), 128))
          ], 40, tc))
        ], 2))), 128))
      ], 64))), 128)),
      r.changes.length ? ks("", !0) : (q(), Y("p", ic, "The two texts are the same."))
    ])
  ], 2);
}
const oc = /* @__PURE__ */ Dl(Hl, [["render", rc]]);
function cc(e, t) {
  const n = Ml(oc, {
    initialBlocks: t.blocks || [],
    labels: { left: "Original", right: "Modified", save: "Save", cancel: "Cancel", ...t.labels },
    highlightLevel: t.highlightLevel ?? "word",
    theme: t.theme ?? "light",
    marks: t.marks ?? {},
    context: t.context ?? 1,
    onSave: t.onSave,
    onCancel: t.onCancel,
    getStateRef: t.getStateRef ?? null
  });
  return n.mount(e), {
    unmount() {
      n.unmount();
    }
  };
}
export {
  cc as mount
};
