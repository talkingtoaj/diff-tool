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
}, Js = () => !1, en = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ln = (e) => e.startsWith("onUpdate:"), te = Object.assign, Vn = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, sr = Object.prototype.hasOwnProperty, D = (e, t) => sr.call(e, t), O = Array.isArray, rt = (e) => At(e) === "[object Map]", tn = (e) => At(e) === "[object Set]", fs = (e) => At(e) === "[object Date]", R = (e) => typeof e == "function", z = (e) => typeof e == "string", Te = (e) => typeof e == "symbol", B = (e) => e !== null && typeof e == "object", Ys = (e) => (B(e) || R(e)) && R(e.then) && R(e.catch), zs = Object.prototype.toString, At = (e) => zs.call(e), ir = (e) => At(e).slice(8, -1), Zs = (e) => At(e) === "[object Object]", Un = (e) => z(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _t = /* @__PURE__ */ Kn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, rr = /-\w/g, pe = nn(
  (e) => e.replace(rr, (t) => t.slice(1).toUpperCase())
), or = /\B([A-Z])/g, We = nn(
  (e) => e.replace(or, "-$1").toLowerCase()
), sn = nn((e) => e.charAt(0).toUpperCase() + e.slice(1)), pn = nn(
  (e) => e ? `on${sn(e)}` : ""
), Qe = (e, t) => !Object.is(e, t), Lt = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Xs = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, lr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let us;
const rn = () => us || (us = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wn(e) {
  if (O(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = z(s) ? ar(s) : Wn(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (z(e) || B(e))
    return e;
}
const cr = /;(?![^(]*\))/g, fr = /:([^]+)/, ur = /\/\*[^]*?\*\//g;
function ar(e) {
  const t = {};
  return e.replace(ur, "").split(cr).forEach((n) => {
    if (n) {
      const s = n.split(fr);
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
  else if (B(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const dr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", hr = /* @__PURE__ */ Kn(dr);
function Qs(e) {
  return !!e || e === "";
}
function pr(e, t) {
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
    return n && s ? pr(e, t) : !1;
  if (n = B(e), s = B(t), n || s) {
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
function ei(e, t) {
  return e.findIndex((n) => Pt(n, t));
}
const ti = (e) => !!(e && e.__v_isRef === !0), Ae = (e) => z(e) ? e : e == null ? "" : O(e) || B(e) && (e.toString === zs || !R(e.toString)) ? ti(e) ? Ae(e.value) : JSON.stringify(e, ni, 2) : String(e), ni = (e, t) => ti(t) ? ni(e, t.value) : rt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[gn(s, r) + " =>"] = i, n),
    {}
  )
} : tn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => gn(n))
} : Te(t) ? gn(t) : B(t) && !O(t) && !Zs(t) ? String(t) : t, gn = (e, t = "") => {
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
class gr {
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
function mr() {
  return fe;
}
let U;
const mn = /* @__PURE__ */ new WeakSet();
class si {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, fe && fe.active && fe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, mn.has(this) && (mn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ri(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, as(this), oi(this);
    const t = U, n = ge;
    U = this, ge = !0;
    try {
      return this.fn();
    } finally {
      li(this), U = t, ge = n, this.flags &= -3;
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
    this.flags & 64 ? mn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let ii = 0, bt, yt;
function ri(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = yt, yt = e;
    return;
  }
  e.next = bt, bt = e;
}
function $n() {
  ii++;
}
function qn() {
  if (--ii > 0)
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
function oi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function li(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), Gn(s), _r(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function En(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ci(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ci(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ct) || (e.globalVersion = Ct, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !En(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = U, s = ge;
  U = e, ge = !0;
  try {
    oi(e);
    const i = e.fn(e._value);
    (t.version === 0 || Qe(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    U = n, ge = s, li(e), e.flags &= -3;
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
const fi = [];
function Fe() {
  fi.push(ge), ge = !1;
}
function je() {
  const e = fi.pop();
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
class br {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ui {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!U || !ge || U === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== U)
      n = this.activeLink = new br(U, this), U.deps ? (n.prevDep = U.depsTail, U.depsTail.nextDep = n, U.depsTail = n) : U.deps = U.depsTail = n, ai(n);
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
function ai(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ai(s);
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
    i || (s.set(n, i = new ui()), i.map = s, i.key = n), i.track();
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
  return t === e ? t : (Q(t, "iterate", kt), /* @__PURE__ */ me(e) ? t : t.map(De));
}
function on(e) {
  return Q(e = /* @__PURE__ */ H(e), "iterate", kt), e;
}
function Ke(e, t) {
  return /* @__PURE__ */ Ve(e) ? ct(/* @__PURE__ */ tt(e) ? De(t) : t) : De(t);
}
const yr = {
  __proto__: null,
  [Symbol.iterator]() {
    return _n(this, Symbol.iterator, (e) => Ke(this, e));
  },
  concat(...e) {
    return nt(this).concat(
      ...e.map((t) => O(t) ? nt(t) : t)
    );
  },
  entries() {
    return _n(this, "entries", (e) => (e[1] = Ke(this, e[1]), e));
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
    return _n(this, "values", (e) => Ke(this, e));
  }
};
function _n(e, t, n) {
  const s = on(e), i = s[t]();
  return s !== e && !/* @__PURE__ */ me(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = n(r.value)), r;
  }), i;
}
const wr = Array.prototype;
function Oe(e, t, n, s, i, r) {
  const o = on(e), l = o !== e && !/* @__PURE__ */ me(e), c = o[t];
  if (c !== wr[t]) {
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
  return i !== e && (/* @__PURE__ */ me(e) ? n.length > 3 && (r = function(o, l, c) {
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
const xr = /* @__PURE__ */ Kn("__proto__,__v_isRef,__isVue"), di = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Te)
);
function vr(e) {
  Te(e) || (e = String(e));
  const t = /* @__PURE__ */ H(this);
  return Q(t, "has", e), t.hasOwnProperty(e);
}
class hi {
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
      return s === (i ? r ? Rr : _i : r ? mi : gi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = O(t);
    if (!i) {
      let c;
      if (o && (c = yr[n]))
        return c;
      if (n === "hasOwnProperty")
        return vr;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ re(t) ? t : s
    );
    if ((Te(n) ? di.has(n) : xr(n)) || (i || Q(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ re(l)) {
      const c = o && Un(n) ? l : l.value;
      return i && B(c) ? /* @__PURE__ */ Mn(c) : c;
    }
    return B(l) ? i ? /* @__PURE__ */ Mn(l) : /* @__PURE__ */ Yn(l) : l;
  }
}
class pi extends hi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = O(t) && Un(n);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ Ve(r);
      if (!/* @__PURE__ */ me(s) && !/* @__PURE__ */ Ve(s) && (r = /* @__PURE__ */ H(r), s = /* @__PURE__ */ H(s)), !o && /* @__PURE__ */ re(r) && !/* @__PURE__ */ re(s))
        return d || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : D(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ re(t) ? t : i
    );
    return t === /* @__PURE__ */ H(i) && (l ? Qe(s, r) && Re(t, "set", n, s) : Re(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = D(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && Re(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Te(n) || !di.has(n)) && Q(t, "has", n), s;
  }
  ownKeys(t) {
    return Q(
      t,
      "iterate",
      O(t) ? "length" : et
    ), Reflect.ownKeys(t);
  }
}
class Sr extends hi {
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
const Cr = /* @__PURE__ */ new pi(), kr = /* @__PURE__ */ new Sr(), Tr = /* @__PURE__ */ new pi(!0);
const Pn = (e) => e, Bt = (e) => Reflect.getPrototypeOf(e);
function Er(e, t, n) {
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
function Or(e, t) {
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
        !t && !/* @__PURE__ */ me(i) && !/* @__PURE__ */ Ve(i) && (i = /* @__PURE__ */ H(i));
        const r = /* @__PURE__ */ H(this);
        return Bt(r).has.call(r, i) || (r.add(i), Re(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ me(r) && !/* @__PURE__ */ Ve(r) && (r = /* @__PURE__ */ H(r));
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
    n[i] = Er(i, e, t);
  }), n;
}
function Jn(e, t) {
  const n = Or(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    D(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Ar = {
  get: /* @__PURE__ */ Jn(!1, !1)
}, Pr = {
  get: /* @__PURE__ */ Jn(!1, !0)
}, Mr = {
  get: /* @__PURE__ */ Jn(!0, !1)
};
const gi = /* @__PURE__ */ new WeakMap(), mi = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), Rr = /* @__PURE__ */ new WeakMap();
function Ir(e) {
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
function Fr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ir(ir(e));
}
// @__NO_SIDE_EFFECTS__
function Yn(e) {
  return /* @__PURE__ */ Ve(e) ? e : zn(
    e,
    !1,
    Cr,
    Ar,
    gi
  );
}
// @__NO_SIDE_EFFECTS__
function jr(e) {
  return zn(
    e,
    !1,
    Tr,
    Pr,
    mi
  );
}
// @__NO_SIDE_EFFECTS__
function Mn(e) {
  return zn(
    e,
    !0,
    kr,
    Mr,
    _i
  );
}
function zn(e, t, n, s, i) {
  if (!B(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Fr(e);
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
function me(e) {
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
function bi(e) {
  return !D(e, "__v_skip") && Object.isExtensible(e) && Xs(e, "__v_skip", !0), e;
}
const De = (e) => B(e) ? /* @__PURE__ */ Yn(e) : e, ct = (e) => B(e) ? /* @__PURE__ */ Mn(e) : e;
// @__NO_SIDE_EFFECTS__
function re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Dr(e) {
  return /* @__PURE__ */ re(e) ? e.value : e;
}
const Nr = {
  get: (e, t, n) => t === "__v_raw" ? e : Dr(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ re(i) && !/* @__PURE__ */ re(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function yi(e) {
  return /* @__PURE__ */ tt(e) ? e : new Proxy(e, Nr);
}
class Br {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ui(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ct - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    U !== this)
      return ri(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ci(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Hr(e, t, n = !1) {
  let s, i;
  return R(e) ? s = e : (s = e.get, i = e.set), new Br(s, i, n);
}
const Kt = {}, qt = /* @__PURE__ */ new WeakMap();
let Ze;
function Kr(e, t = !1, n = Ze) {
  if (n) {
    let s = qt.get(n);
    s || qt.set(n, s = []), s.push(e);
  }
}
function Lr(e, t, n = K) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: c } = n, d = (P) => i ? P : /* @__PURE__ */ me(P) || i === !1 || i === 0 ? Ie(P, 1) : Ie(P);
  let a, h, y, v, A = !1, k = !1;
  if (/* @__PURE__ */ re(e) ? (h = () => e.value, A = /* @__PURE__ */ me(e)) : /* @__PURE__ */ tt(e) ? (h = () => d(e), A = !0) : O(e) ? (k = !0, A = e.some((P) => /* @__PURE__ */ tt(P) || /* @__PURE__ */ me(P)), h = () => e.map((P) => {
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
  const j = mr(), $ = () => {
    a.stop(), j && j.active && Vn(j.effects, a);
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
        if (i || A || (k ? Z.some((Be, _e) => Qe(Be, F[_e])) : Qe(Z, F))) {
          y && y();
          const Be = Ze;
          Ze = a;
          try {
            const _e = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              F === Kt ? void 0 : k && F[0] === Kt ? [] : F,
              v
            ];
            F = Z, c ? c(t, 3, _e) : (
              // @ts-expect-error
              t(..._e)
            );
          } finally {
            Ze = Be;
          }
        }
      } else
        a.run();
  };
  return l && l(W), a = new si(h), a.scheduler = o ? () => o(W, !1) : W, v = (P) => Kr(P, !1, a), y = a.onStop = () => {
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
  if (t <= 0 || !B(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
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
  else if (Zs(e)) {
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
    return i && Ys(i) && i.catch((r) => {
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
  Vr(e, n, i, s, o);
}
function Vr(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const ie = [];
let Se = -1;
const ot = [];
let Le = null, st = 0;
const wi = /* @__PURE__ */ Promise.resolve();
let Gt = null;
function Ur(e) {
  const t = Gt || wi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Wr(e) {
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
    !(e.flags & 2) && t >= Tt(n) ? ie.push(e) : ie.splice(Wr(t), 0, e), e.flags |= 1, xi();
  }
}
function xi() {
  Gt || (Gt = wi.then(Si));
}
function $r(e) {
  O(e) ? ot.push(...e) : Le && e.id === -1 ? Le.splice(st + 1, 0, e) : e.flags & 1 || (ot.push(e), e.flags |= 1), xi();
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
function vi(e) {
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
function Si(e) {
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
    Se = -1, ie.length = 0, vi(), Gt = null, (ie.length || ot.length) && Si();
  }
}
let ae = null, Ci = null;
function Jt(e) {
  const t = ae;
  return ae = e, Ci = e && e.type.__scopeId || null, t;
}
function qr(e, t = ae, n) {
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
function Gr(e, t) {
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
function Jr(e, t) {
  if (ee) {
    let n = ee.provides;
    const s = ee.parent && ee.parent.provides;
    s === n && (n = ee.provides = Object.create(s)), n[e] = t;
  }
}
function Vt(e, t, n = !1) {
  const s = Zo();
  if (s || lt) {
    let i = lt ? lt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && R(t) ? t.call(s && s.proxy) : t;
  }
}
const Yr = /* @__PURE__ */ Symbol.for("v-scx"), zr = () => Vt(Yr);
function yn(e, t, n) {
  return ki(e, t, n);
}
function ki(e, t, n = K) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = te({}, n), c = t && s || !t && r !== "post";
  let d;
  if (Ot) {
    if (r === "sync") {
      const v = zr();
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
  const y = Lr(e, t, l);
  return Ot && (d ? d.push(y) : c && y()), y;
}
function Zr(e, t, n) {
  const s = this.proxy, i = z(e) ? e.includes(".") ? Ti(s, e) : () => s[e] : e.bind(s, s);
  let r;
  R(t) ? r = t : (r = t.handler, n = t);
  const o = Rt(this), l = ki(i, r.bind(s), n);
  return o(), l;
}
function Ti(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const Xr = /* @__PURE__ */ Symbol("_vte"), Qr = (e) => e.__isTeleport, eo = /* @__PURE__ */ Symbol("_leaveCb");
function Qn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Qn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Ei(e) {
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
      (k, j) => wt(
        k,
        t && (O(t) ? t[j] : t),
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
  const r = s.shapeFlag & 4 ? an(s.component) : s.el, o = i ? null : r, { i: l, r: c } = e, d = t && t.r, a = l.refs === K ? l.refs = {} : l.refs, h = l.setupState, y = /* @__PURE__ */ H(h), v = h === K ? Js : (k) => ps(a, k) ? !1 : D(y, k), A = (k, j) => !(j && ps(a, j));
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
    const k = z(c), j = /* @__PURE__ */ re(c);
    if (k || j) {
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
        } else k ? (a[c] = o, v(c) && (h[c] = o)) : j && (A(c, e.k) && (c.value = o), e.k && (a[e.k] = o));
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
const xt = (e) => !!e.type.__asyncLoader, Oi = (e) => e.type.__isKeepAlive;
function to(e, t) {
  Ai(e, "a", t);
}
function no(e, t) {
  Ai(e, "da", t);
}
function Ai(e, t, n = ee) {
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
      Oi(i.parent.vnode) && so(s, t, n, i), i = i.parent;
  }
}
function so(e, t, n, s) {
  const i = cn(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  Pi(() => {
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
}, io = Ne("bm"), ro = Ne("m"), oo = Ne(
  "bu"
), lo = Ne("u"), co = Ne(
  "bum"
), Pi = Ne("um"), fo = Ne(
  "sp"
), uo = Ne("rtg"), ao = Ne("rtc");
function ho(e, t = ee) {
  cn("ec", e, t);
}
const po = "components";
function go(e, t) {
  return _o(po, e, !0, t) || e;
}
const mo = /* @__PURE__ */ Symbol.for("v-ndc");
function _o(e, t, n = !0, s = !1) {
  const i = ae || ee;
  if (i) {
    const r = i.type;
    {
      const l = nl(
        r,
        !1
      );
      if (l && (l === t || l === pe(t) || l === sn(pe(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      ms(i[e] || r[e], t) || // global registration
      ms(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function ms(e, t) {
  return e && (e[t] || e[pe(t)] || e[sn(pe(t))]);
}
function Ye(e, t, n, s) {
  let i;
  const r = n, o = O(e);
  if (o || z(e)) {
    const l = o && /* @__PURE__ */ tt(e);
    let c = !1, d = !1;
    l && (c = !/* @__PURE__ */ me(e), d = /* @__PURE__ */ Ve(e), e = on(e)), i = new Array(e.length);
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
  } else if (B(e))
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
const Rn = (e) => e ? zi(e) ? an(e) : Rn(e.parent) : null, vt = (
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
    $options: (e) => Ri(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Xn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ur.bind(e.proxy)),
    $watch: (e) => Zr.bind(e)
  })
), wn = (e, t) => e !== K && !e.__isScriptSetup && D(e, t), bo = {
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
        if (i !== K && D(i, t))
          return o[t] = 2, i[t];
        if (D(r, t))
          return o[t] = 3, r[t];
        if (n !== K && D(n, t))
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
    if (n !== K && D(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      h = c.config.globalProperties, D(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return wn(i, t) ? (i[t] = n, !0) : s !== K && D(s, t) ? (s[t] = n, !0) : D(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== K && l[0] !== "$" && D(e, l) || wn(t, l) || D(r, l) || D(s, l) || D(vt, l) || D(i.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : D(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function _s(e) {
  return O(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let In = !0;
function yo(e) {
  const t = Ri(e), n = e.proxy, s = e.ctx;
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
    deactivated: j,
    beforeDestroy: $,
    beforeUnmount: F,
    destroyed: W,
    unmounted: P,
    render: Z,
    renderTracked: Be,
    renderTriggered: _e,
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
  if (d && wo(d, s, null), o)
    for (const G in o) {
      const L = o[G];
      R(L) && (s[G] = L.bind(n));
    }
  if (i) {
    const G = i.call(n, n);
    B(G) && (e.data = /* @__PURE__ */ Yn(G));
  }
  if (In = !0, r)
    for (const G in r) {
      const L = r[G], qe = R(L) ? L.bind(n, n) : R(L.get) ? L.get.bind(n, n) : ke, Dt = !R(L) && R(L.set) ? L.set.bind(n) : ke, Ge = il({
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
      Mi(l[G], s, n, G);
  if (c) {
    const G = R(c) ? c.call(n) : c;
    Reflect.ownKeys(G).forEach((L) => {
      Jr(L, G[L]);
    });
  }
  a && bs(a, e, "c");
  function ne(G, L) {
    O(L) ? L.forEach((qe) => G(qe.bind(n))) : L && G(L.bind(n));
  }
  if (ne(io, h), ne(ro, y), ne(oo, v), ne(lo, A), ne(to, k), ne(no, j), ne(ho, He), ne(ao, Be), ne(uo, _e), ne(co, F), ne(Pi, P), ne(fo, It), O($e))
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
  Z && e.render === ke && (e.render = Z), ut != null && (e.inheritAttrs = ut), Ft && (e.components = Ft), jt && (e.directives = jt), It && Ei(e);
}
function wo(e, t, n = ke) {
  O(e) && (e = Fn(e));
  for (const s in e) {
    const i = e[s];
    let r;
    B(i) ? "default" in i ? r = Vt(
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
function Mi(e, t, n, s) {
  let i = s.includes(".") ? Ti(n, s) : () => n[s];
  if (z(e)) {
    const r = t[e];
    R(r) && yn(i, r);
  } else if (R(e))
    yn(i, e.bind(n));
  else if (B(e))
    if (O(e))
      e.forEach((r) => Mi(r, t, n, s));
    else {
      const r = R(e.handler) ? e.handler.bind(n) : t[e.handler];
      R(r) && yn(i, r, e);
    }
}
function Ri(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !i.length && !n && !s ? c = t : (c = {}, i.length && i.forEach(
    (d) => zt(c, d, o, !0)
  ), zt(c, t, o)), B(t) && r.set(t, c), c;
}
function zt(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && zt(e, r, n, !0), i && i.forEach(
    (o) => zt(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = xo[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const xo = {
  data: ys,
  props: ws,
  emits: ws,
  // objects
  methods: mt,
  computed: mt,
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
  components: mt,
  directives: mt,
  // watch
  watch: So,
  // provide / inject
  provide: ys,
  inject: vo
};
function ys(e, t) {
  return t ? e ? function() {
    return te(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function vo(e, t) {
  return mt(Fn(e), Fn(t));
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
function mt(e, t) {
  return e ? te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ws(e, t) {
  return e ? O(e) && O(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : te(
    /* @__PURE__ */ Object.create(null),
    _s(e),
    _s(t ?? {})
  ) : t;
}
function So(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = te(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = se(e[s], t[s]);
  return n;
}
function Ii() {
  return {
    app: null,
    config: {
      isNativeTag: Js,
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
let Co = 0;
function ko(e, t) {
  return function(s, i = null) {
    R(s) || (s = te({}, s)), i != null && !B(i) && (i = null);
    const r = Ii(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const d = r.app = {
      _uid: Co++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: rl,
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
const To = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${pe(t)}Modifiers`] || e[`${We(t)}Modifiers`];
function Eo(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || K;
  let i = n;
  const r = t.startsWith("update:"), o = r && To(s, t.slice(7));
  o && (o.trim && (i = n.map((a) => z(a) ? a.trim() : a)), o.number && (i = n.map(lr)));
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
const Oo = /* @__PURE__ */ new WeakMap();
function Fi(e, t, n = !1) {
  const s = n ? Oo : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, l = !1;
  if (!R(e)) {
    const c = (d) => {
      const a = Fi(d, t, !0);
      a && (l = !0, te(o, a));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (B(e) && s.set(e, null), null) : (O(r) ? r.forEach((c) => o[c] = null) : te(o, r), B(e) && s.set(e, o), o);
}
function fn(e, t) {
  return !e || !en(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), D(e, t[0].toLowerCase() + t.slice(1)) || D(e, We(t)) || D(e, t));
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
  } = e, j = Jt(e);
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
      ), F = t.props ? l : Ao(l);
    }
  } catch (P) {
    St.length = 0, ln(P, e, 1), $ = he(Ue);
  }
  let W = $;
  if (F && k !== !1) {
    const P = Object.keys(F), { shapeFlag: Z } = W;
    P.length && Z & 7 && (r && P.some(Ln) && (F = Po(
      F,
      r
    )), W = ft(W, F, !1, !0));
  }
  return n.dirs && (W = ft(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(n.dirs) : n.dirs), n.transition && Qn(W, n.transition), $ = W, Jt(j), $;
}
const Ao = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || en(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Po = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ln(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Mo(e, t, n) {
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
        if (ji(o, s, y) && !fn(d, y))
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
    if (ji(t, e, r) && !fn(n, r))
      return !0;
  }
  return !1;
}
function ji(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && B(s) && B(i) ? !Pt(s, i) : s !== i;
}
function Ro({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Di = {}, Ni = () => Object.create(Di), Bi = (e) => Object.getPrototypeOf(e) === Di;
function Io(e, t, n, s = !1) {
  const i = {}, r = Ni();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Hi(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ jr(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Fo(e, t, n, s) {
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
          if (D(r, y))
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
    Hi(e, t, i, r) && (d = !0);
    let a;
    for (const h in l)
      (!t || // for camelCase
      !D(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = We(h)) === h || !D(t, a))) && (c ? n && // for camelCase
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
        (!t || !D(t, h)) && (delete r[h], d = !0);
  }
  d && Re(e.attrs, "set", "");
}
function Hi(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (_t(c))
        continue;
      const d = t[c];
      let a;
      i && D(i, a = pe(c)) ? !r || !r.includes(a) ? n[a] = d : (l || (l = {}))[a] = d : fn(e.emitsOptions, c) || (!(c in s) || d !== s[c]) && (s[c] = d, o = !0);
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
        !D(d, h)
      );
    }
  }
  return o;
}
function jn(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = D(o, "default");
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
const jo = /* @__PURE__ */ new WeakMap();
function Ki(e, t, n = !1) {
  const s = n ? jo : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  let c = !1;
  if (!R(e)) {
    const a = (h) => {
      c = !0;
      const [y, v] = Ki(h, t, !0);
      te(o, y), v && l.push(...v);
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!r && !c)
    return B(e) && s.set(e, it), it;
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
        let k = !1, j = !0;
        if (O(A))
          for (let $ = 0; $ < A.length; ++$) {
            const F = A[$], W = R(F) && F.name;
            if (W === "Boolean") {
              k = !0;
              break;
            } else W === "String" && (j = !1);
          }
        else
          k = R(A) && A.name === "Boolean";
        v[
          0
          /* shouldCast */
        ] = k, v[
          1
          /* shouldCastTrue */
        ] = j, (k || D(v, "default")) && l.push(h);
      }
    }
  const d = [o, l];
  return B(e) && s.set(e, d), d;
}
function Ss(e) {
  return e[0] !== "$" && !_t(e);
}
const es = (e) => e === "_" || e === "_ctx" || e === "$stable", ts = (e) => O(e) ? e.map(Ce) : [Ce(e)], Do = (e, t, n) => {
  if (t._n)
    return t;
  const s = qr((...i) => ts(t(...i)), n);
  return s._c = !1, s;
}, Li = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (es(i)) continue;
    const r = e[i];
    if (R(r))
      t[i] = Do(i, r, s);
    else if (r != null) {
      const o = ts(r);
      t[i] = () => o;
    }
  }
}, Vi = (e, t) => {
  const n = ts(t);
  e.slots.default = () => n;
}, Ui = (e, t, n) => {
  for (const s in t)
    (n || !es(s)) && (e[s] = t[s]);
}, No = (e, t, n) => {
  const s = e.slots = Ni();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Ui(s, t, n), n && Xs(s, "_", i, !0)) : Li(t, s);
  } else t && Vi(e, t);
}, Bo = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = K;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : Ui(i, t, n) : (r = !t.$stable, Li(t, i)), o = t;
  } else t && (Vi(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !es(l) && o[l] == null && delete i[l];
}, ce = Uo;
function Ho(e) {
  return Ko(e);
}
function Ko(e, t) {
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
  } = e, k = (f, u, p, b = null, g = null, m = null, S = void 0, x = null, w = !!u.dynamicChildren) => {
    if (f === u)
      return;
    f && !gt(f, u) && (b = Nt(f), be(f, g, m, !0), f = null), u.patchFlag === -2 && (w = !1, u.dynamicChildren = null);
    const { type: _, ref: E, shapeFlag: C } = u;
    switch (_) {
      case un:
        j(f, u, p, b);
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
          m,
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
          m,
          S,
          x,
          w
        ) : C & 6 ? jt(
          f,
          u,
          p,
          b,
          g,
          m,
          S,
          x,
          w
        ) : (C & 64 || C & 128) && _.process(
          f,
          u,
          p,
          b,
          g,
          m,
          S,
          x,
          w,
          dt
        );
    }
    E != null && g ? wt(E, f && f.ref, m, u || f, !u) : E == null && f && f.ref != null && wt(f.ref, null, m, f, !0);
  }, j = (f, u, p, b) => {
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
  }, Z = (f, u, p, b, g, m, S, x, w) => {
    if (u.type === "svg" ? S = "svg" : u.type === "math" && (S = "mathml"), f == null)
      Be(
        u,
        p,
        b,
        g,
        m,
        S,
        x,
        w
      );
    else {
      const _ = f.el && f.el._isVueCE ? f.el : null;
      try {
        _ && _._beginPatch(), It(
          f,
          u,
          g,
          m,
          S,
          x,
          w
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, Be = (f, u, p, b, g, m, S, x) => {
    let w, _;
    const { props: E, shapeFlag: C, transition: T, dirs: M } = f;
    if (w = f.el = o(
      f.type,
      m,
      E && E.is,
      E
    ), C & 8 ? a(w, f.children) : C & 16 && He(
      f.children,
      w,
      null,
      b,
      g,
      xn(f, m),
      S,
      x
    ), M && Je(f, null, b, "created"), _e(w, f, f.scopeId, S, b), E) {
      for (const V in E)
        V !== "value" && !_t(V) && r(w, V, null, E[V], m, b);
      "value" in E && r(w, "value", null, E.value, m), (_ = E.onVnodeBeforeMount) && ve(_, b, f);
    }
    M && Je(f, null, b, "beforeMount");
    const I = Lo(g, T);
    I && T.beforeEnter(w), s(w, u, p), ((_ = E && E.onVnodeMounted) || I || M) && ce(() => {
      _ && ve(_, b, f), I && T.enter(w), M && Je(f, null, b, "mounted");
    }, g);
  }, _e = (f, u, p, b, g) => {
    if (p && v(f, p), b)
      for (let m = 0; m < b.length; m++)
        v(f, b[m]);
    if (g) {
      let m = g.subTree;
      if (u === m || Gi(m.type) && (m.ssContent === u || m.ssFallback === u)) {
        const S = g.vnode;
        _e(
          f,
          S,
          S.scopeId,
          S.slotScopeIds,
          g.parent
        );
      }
    }
  }, He = (f, u, p, b, g, m, S, x, w = 0) => {
    for (let _ = w; _ < f.length; _++) {
      const E = f[_] = x ? Me(f[_]) : Ce(f[_]);
      k(
        null,
        E,
        u,
        p,
        b,
        g,
        m,
        S,
        x
      );
    }
  }, It = (f, u, p, b, g, m, S) => {
    const x = u.el = f.el;
    let { patchFlag: w, dynamicChildren: _, dirs: E } = u;
    w |= f.patchFlag & 16;
    const C = f.props || K, T = u.props || K;
    let M;
    if (p && ze(p, !1), (M = T.onVnodeBeforeUpdate) && ve(M, p, u, f), E && Je(u, f, p, "beforeUpdate"), p && ze(p, !0), (C.innerHTML && T.innerHTML == null || C.textContent && T.textContent == null) && a(x, ""), _ ? $e(
      f.dynamicChildren,
      _,
      x,
      p,
      b,
      xn(u, g),
      m
    ) : S || L(
      f,
      u,
      x,
      null,
      p,
      b,
      xn(u, g),
      m,
      !1
    ), w > 0) {
      if (w & 16)
        ut(x, C, T, p, g);
      else if (w & 2 && C.class !== T.class && r(x, "class", null, T.class, g), w & 4 && r(x, "style", C.style, T.style, g), w & 8) {
        const I = u.dynamicProps;
        for (let V = 0; V < I.length; V++) {
          const N = I[V], oe = C[N], le = T[N];
          (le !== oe || N === "value") && r(x, N, oe, le, g, p);
        }
      }
      w & 1 && f.children !== u.children && a(x, u.children);
    } else !S && _ == null && ut(x, C, T, p, g);
    ((M = T.onVnodeUpdated) || E) && ce(() => {
      M && ve(M, p, u, f), E && Je(u, f, p, "updated");
    }, b);
  }, $e = (f, u, p, b, g, m, S) => {
    for (let x = 0; x < u.length; x++) {
      const w = f[x], _ = u[x], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        w.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (w.type === X || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !gt(w, _) || // - In the case of a component, it could contain anything.
        w.shapeFlag & 198) ? h(w.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      k(
        w,
        _,
        E,
        null,
        b,
        g,
        m,
        S,
        !0
      );
    }
  }, ut = (f, u, p, b, g) => {
    if (u !== p) {
      if (u !== K)
        for (const m in u)
          !_t(m) && !(m in p) && r(
            f,
            m,
            u[m],
            null,
            g,
            b
          );
      for (const m in p) {
        if (_t(m)) continue;
        const S = p[m], x = u[m];
        S !== x && m !== "value" && r(f, m, x, S, g, b);
      }
      "value" in p && r(f, "value", u.value, p.value, g);
    }
  }, Ft = (f, u, p, b, g, m, S, x, w) => {
    const _ = u.el = f ? f.el : l(""), E = u.anchor = f ? f.anchor : l("");
    let { patchFlag: C, dynamicChildren: T, slotScopeIds: M } = u;
    M && (x = x ? x.concat(M) : M), f == null ? (s(_, p, b), s(E, p, b), He(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      E,
      g,
      m,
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
      m,
      S,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && Wi(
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
      m,
      S,
      x,
      w
    );
  }, jt = (f, u, p, b, g, m, S, x, w) => {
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
      m,
      S,
      w
    ) : ss(f, u, w);
  }, dn = (f, u, p, b, g, m, S) => {
    const x = f.component = zo(
      f,
      b,
      g
    );
    if (Oi(f) && (x.ctx.renderer = dt), Xo(x, !1, S), x.asyncDep) {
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
        m,
        S
      );
  }, ss = (f, u, p) => {
    const b = u.component = f.component;
    if (Mo(f, u, p))
      if (b.asyncDep && !b.asyncResolved) {
        G(b, u, p);
        return;
      } else
        b.next = u, b.update();
    else
      u.el = f.el, b.vnode = u;
  }, ne = (f, u, p, b, g, m, S) => {
    const x = () => {
      if (f.isMounted) {
        let { next: C, bu: T, u: M, parent: I, vnode: V } = f;
        {
          const we = $i(f);
          if (we) {
            C && (C.el = V.el, G(f, C, S)), we.asyncDep.then(() => {
              ce(() => {
                f.isUnmounted || _();
              }, g);
            });
            return;
          }
        }
        let N = C, oe;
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
          m
        ), C.el = le.el, N === null && Ro(f, le.el), M && ce(M, g), (oe = C.props && C.props.onVnodeUpdated) && ce(
          () => ve(oe, I, C, V),
          g
        );
      } else {
        let C;
        const { el: T, props: M } = u, { bm: I, m: V, parent: N, root: oe, type: le } = f, ye = xt(u);
        ze(f, !1), I && Lt(I), !ye && (C = M && M.onVnodeBeforeMount) && ve(C, N, u), ze(f, !0);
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
            m
          ), u.el = we.el;
        }
        if (V && ce(V, g), !ye && (C = M && M.onVnodeMounted)) {
          const we = u;
          ce(
            () => ve(C, N, we),
            g
          );
        }
        (u.shapeFlag & 256 || N && xt(N.vnode) && N.vnode.shapeFlag & 256) && f.a && ce(f.a, g), f.isMounted = !0, u = p = b = null;
      }
    };
    f.scope.on();
    const w = f.effect = new si(x);
    f.scope.off();
    const _ = f.update = w.run.bind(w), E = f.job = w.runIfDirty.bind(w);
    E.i = f, E.id = f.uid, w.scheduler = () => Xn(E), ze(f, !0), _();
  }, G = (f, u, p) => {
    u.component = f;
    const b = f.vnode.props;
    f.vnode = u, f.next = null, Fo(f, u.props, b, p), Bo(f, u.children, p), Fe(), hs(f), je();
  }, L = (f, u, p, b, g, m, S, x, w = !1) => {
    const _ = f && f.children, E = f ? f.shapeFlag : 0, C = u.children, { patchFlag: T, shapeFlag: M } = u;
    if (T > 0) {
      if (T & 128) {
        Dt(
          _,
          C,
          p,
          b,
          g,
          m,
          S,
          x,
          w
        );
        return;
      } else if (T & 256) {
        qe(
          _,
          C,
          p,
          b,
          g,
          m,
          S,
          x,
          w
        );
        return;
      }
    }
    M & 8 ? (E & 16 && at(_, g, m), C !== _ && a(p, C)) : E & 16 ? M & 16 ? Dt(
      _,
      C,
      p,
      b,
      g,
      m,
      S,
      x,
      w
    ) : at(_, g, m, !0) : (E & 8 && a(p, ""), M & 16 && He(
      C,
      p,
      b,
      g,
      m,
      S,
      x,
      w
    ));
  }, qe = (f, u, p, b, g, m, S, x, w) => {
    f = f || it, u = u || it;
    const _ = f.length, E = u.length, C = Math.min(_, E);
    let T;
    for (T = 0; T < C; T++) {
      const M = u[T] = w ? Me(u[T]) : Ce(u[T]);
      k(
        f[T],
        M,
        p,
        null,
        g,
        m,
        S,
        x,
        w
      );
    }
    _ > E ? at(
      f,
      g,
      m,
      !0,
      !1,
      C
    ) : He(
      u,
      p,
      b,
      g,
      m,
      S,
      x,
      w,
      C
    );
  }, Dt = (f, u, p, b, g, m, S, x, w) => {
    let _ = 0;
    const E = u.length;
    let C = f.length - 1, T = E - 1;
    for (; _ <= C && _ <= T; ) {
      const M = f[_], I = u[_] = w ? Me(u[_]) : Ce(u[_]);
      if (gt(M, I))
        k(
          M,
          I,
          p,
          null,
          g,
          m,
          S,
          x,
          w
        );
      else
        break;
      _++;
    }
    for (; _ <= C && _ <= T; ) {
      const M = f[C], I = u[T] = w ? Me(u[T]) : Ce(u[T]);
      if (gt(M, I))
        k(
          M,
          I,
          p,
          null,
          g,
          m,
          S,
          x,
          w
        );
      else
        break;
      C--, T--;
    }
    if (_ > C) {
      if (_ <= T) {
        const M = T + 1, I = M < E ? u[M].el : b;
        for (; _ <= T; )
          k(
            null,
            u[_] = w ? Me(u[_]) : Ce(u[_]),
            p,
            I,
            g,
            m,
            S,
            x,
            w
          ), _++;
      }
    } else if (_ > T)
      for (; _ <= C; )
        be(f[_], g, m, !0), _++;
    else {
      const M = _, I = _, V = /* @__PURE__ */ new Map();
      for (_ = I; _ <= T; _++) {
        const ue = u[_] = w ? Me(u[_]) : Ce(u[_]);
        ue.key != null && V.set(ue.key, _);
      }
      let N, oe = 0;
      const le = T - I + 1;
      let ye = !1, we = 0;
      const ht = new Array(le);
      for (_ = 0; _ < le; _++) ht[_] = 0;
      for (_ = M; _ <= C; _++) {
        const ue = f[_];
        if (oe >= le) {
          be(ue, g, m, !0);
          continue;
        }
        let xe;
        if (ue.key != null)
          xe = V.get(ue.key);
        else
          for (N = I; N <= T; N++)
            if (ht[N - I] === 0 && gt(ue, u[N])) {
              xe = N;
              break;
            }
        xe === void 0 ? be(ue, g, m, !0) : (ht[xe - I] = _ + 1, xe >= we ? we = xe : ye = !0, k(
          ue,
          u[xe],
          p,
          null,
          g,
          m,
          S,
          x,
          w
        ), oe++);
      }
      const os = ye ? Vo(ht) : it;
      for (N = os.length - 1, _ = le - 1; _ >= 0; _--) {
        const ue = I + _, xe = u[ue], ls = u[ue + 1], cs = ue + 1 < E ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ls.el || qi(ls)
        ) : b;
        ht[_] === 0 ? k(
          null,
          xe,
          p,
          cs,
          g,
          m,
          S,
          x,
          w
        ) : ye && (N < 0 || _ !== os[N] ? Ge(xe, p, cs, 2) : N--);
      }
    }
  }, Ge = (f, u, p, b, g = null) => {
    const { el: m, type: S, transition: x, children: w, shapeFlag: _ } = f;
    if (_ & 6) {
      Ge(f.component.subTree, u, p, b);
      return;
    }
    if (_ & 128) {
      f.suspense.move(u, p, b);
      return;
    }
    if (_ & 64) {
      S.move(f, u, p, dt);
      return;
    }
    if (S === X) {
      s(m, u, p);
      for (let C = 0; C < w.length; C++)
        Ge(w[C], u, p, b);
      s(f.anchor, u, p);
      return;
    }
    if (S === vn) {
      W(f, u, p);
      return;
    }
    if (b !== 2 && _ & 1 && x)
      if (b === 0)
        x.beforeEnter(m), s(m, u, p), ce(() => x.enter(m), g);
      else {
        const { leave: C, delayLeave: T, afterLeave: M } = x, I = () => {
          f.ctx.isUnmounted ? i(m) : s(m, u, p);
        }, V = () => {
          m._isLeaving && m[eo](
            !0
            /* cancelled */
          ), C(m, () => {
            I(), M && M();
          });
        };
        T ? T(m, I, V) : V();
      }
    else
      s(m, u, p);
  }, be = (f, u, p, b = !1, g = !1) => {
    const {
      type: m,
      props: S,
      ref: x,
      children: w,
      dynamicChildren: _,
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
    let N;
    if (V && (N = S && S.onVnodeBeforeUnmount) && ve(N, u, f), E & 6)
      nr(f.component, p, b);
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
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== X || C > 0 && C & 64) ? at(
        _,
        u,
        p,
        !1,
        !0
      ) : (m === X && C & 384 || !g && E & 16) && at(w, u, p), b && is(f);
    }
    (V && (N = S && S.onVnodeUnmounted) || I) && ce(() => {
      N && ve(N, u, f), I && Je(f, null, u, "unmounted");
    }, p);
  }, is = (f) => {
    const { type: u, el: p, anchor: b, transition: g } = f;
    if (u === X) {
      tr(p, b);
      return;
    }
    if (u === vn) {
      P(f);
      return;
    }
    const m = () => {
      i(p), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (f.shapeFlag & 1 && g && !g.persisted) {
      const { leave: S, delayLeave: x } = g, w = () => S(p, m);
      x ? x(f.el, m, w) : w();
    } else
      m();
  }, tr = (f, u) => {
    let p;
    for (; f !== u; )
      p = y(f), i(f), f = p;
    i(u);
  }, nr = (f, u, p) => {
    const { bum: b, scope: g, job: m, subTree: S, um: x, m: w, a: _ } = f;
    Cs(w), Cs(_), b && Lt(b), g.stop(), m && (m.flags |= 8, be(S, f, u, p)), x && ce(x, u), ce(() => {
      f.isUnmounted = !0;
    }, u);
  }, at = (f, u, p, b = !1, g = !1, m = 0) => {
    for (let S = m; S < f.length; S++)
      be(f[S], u, p, b, g);
  }, Nt = (f) => {
    if (f.shapeFlag & 6)
      return Nt(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const u = y(f.anchor || f.el), p = u && u[Xr];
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
    ), u._vnode = f, hn || (hn = !0, hs(b), vi(), hn = !1);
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
    createApp: ko(rs)
  };
}
function xn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ze({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Lo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Wi(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (O(s) && O(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = Me(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && Wi(o, l)), l.type === un && (l.patchFlag === -1 && (l = i[r] = Me(l)), l.el = o.el), l.type === Ue && !l.el && (l.el = o.el);
    }
}
function Vo(e) {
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
function $i(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : $i(t);
}
function Cs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function qi(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? qi(t.subTree) : null;
}
const Gi = (e) => e.__isSuspense;
function Uo(e, t) {
  t && t.pendingBranch ? O(e) ? t.effects.push(...e) : t.effects.push(e) : $r(e);
}
const X = /* @__PURE__ */ Symbol.for("v-fgt"), un = /* @__PURE__ */ Symbol.for("v-txt"), Ue = /* @__PURE__ */ Symbol.for("v-cmt"), vn = /* @__PURE__ */ Symbol.for("v-stc"), St = [];
let de = null;
function q(e = !1) {
  St.push(de = e ? null : []);
}
function Wo() {
  St.pop(), de = St[St.length - 1] || null;
}
let Et = 1;
function Zt(e, t = !1) {
  Et += e, e < 0 && de && t && (de.hasOnce = !0);
}
function Ji(e) {
  return e.dynamicChildren = Et > 0 ? de || it : null, Wo(), Et > 0 && de && de.push(e), e;
}
function Y(e, t, n, s, i, r) {
  return Ji(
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
  return Ji(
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
const Yi = ({ key: e }) => e ?? null, Wt = ({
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
    key: t && Yi(t),
    ref: t && Wt(t),
    scopeId: Ci,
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
const he = $o;
function $o(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === mo) && (e = Ue), Xt(e)) {
    const l = ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ns(l, n), Et > 0 && !r && de && (l.shapeFlag & 6 ? de[de.indexOf(e)] = l : de.push(l)), l.patchFlag = -2, l;
  }
  if (sl(e) && (e = e.__vccOpts), t) {
    t = qo(t);
    let { class: l, style: c } = t;
    l && !z(l) && (t.class = Xe(l)), B(c) && (/* @__PURE__ */ Zn(c) && !O(c) && (c = te({}, c)), t.style = Wn(c));
  }
  const o = z(e) ? 1 : Gi(e) ? 128 : Qr(e) ? 64 : B(e) ? 4 : R(e) ? 2 : 0;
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
function qo(e) {
  return e ? /* @__PURE__ */ Zn(e) || Bi(e) ? te({}, e) : e : null;
}
function ft(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: c } = e, d = t ? Go(i || {}, t) : i, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Yi(d),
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
      !i && !Bi(t) ? t._ctx = ae : i === 3 && ae && (ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: ae }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [Dn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Go(...e) {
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
const Jo = Ii();
let Yo = 0;
function zo(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Jo, r = {
    uid: Yo++,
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
    scope: new gr(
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
    propsOptions: Ki(s, i),
    emitsOptions: Fi(s, i),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Eo.bind(null, r), e.ce && e.ce(r), r;
}
let ee = null;
const Zo = () => ee || ae;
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
function zi(e) {
  return e.vnode.shapeFlag & 4;
}
let Ot = !1;
function Xo(e, t = !1, n = !1) {
  t && Nn(t);
  const { props: s, children: i } = e.vnode, r = zi(e);
  Io(e, s, r, t), No(e, i, n || t);
  const o = r ? Qo(e, t) : void 0;
  return t && Nn(!1), o;
}
function Qo(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, bo);
  const { setup: s } = n;
  if (s) {
    Fe();
    const i = e.setupContext = s.length > 1 ? tl(e) : null, r = Rt(e), o = Mt(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = Ys(o);
    if (je(), r(), (l || e.sp) && !xt(e) && Ei(e), l) {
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
    Zi(e);
}
function Es(e, t, n) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : B(t) && (e.setupState = yi(t)), Zi(e);
}
function Zi(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ke);
  {
    const i = Rt(e);
    Fe();
    try {
      yo(e);
    } finally {
      je(), i();
    }
  }
}
const el = {
  get(e, t) {
    return Q(e, "get", ""), e[t];
  }
};
function tl(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, el),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function an(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(yi(bi(e.exposed)), {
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
function nl(e, t = !0) {
  return R(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function sl(e) {
  return R(e) && "__vccOpts" in e;
}
const il = (e, t) => /* @__PURE__ */ Hr(e, t, Ot);
function Os(e, t, n) {
  try {
    Zt(-1);
    const s = arguments.length;
    return s === 2 ? B(t) && !O(t) ? Xt(t) ? he(e, null, [t]) : he(e, t) : he(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Xt(n) && (n = [n]), he(e, t, n));
  } finally {
    Zt(1);
  }
}
const rl = "3.5.29";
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
const Xi = Bn ? (e) => Bn.createHTML(e) : (e) => e, ol = "http://www.w3.org/2000/svg", ll = "http://www.w3.org/1998/Math/MathML", Pe = typeof document < "u" ? document : null, Ps = Pe && /* @__PURE__ */ Pe.createElement("template"), cl = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? Pe.createElementNS(ol, e) : t === "mathml" ? Pe.createElementNS(ll, e) : n ? Pe.createElement(e, { is: n }) : Pe.createElement(e);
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
      Ps.innerHTML = Xi(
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
}, fl = /* @__PURE__ */ Symbol("_vtc");
function ul(e, t, n) {
  const s = e[fl];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ms = /* @__PURE__ */ Symbol("_vod"), al = /* @__PURE__ */ Symbol("_vsh"), dl = /* @__PURE__ */ Symbol(""), hl = /(?:^|;)\s*display\s*:/;
function pl(e, t, n) {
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
      const o = s[dl];
      o && (n += ";" + o), s.cssText = n, r = hl.test(n);
    }
  } else t && e.removeAttribute("style");
  Ms in e && (e[Ms] = r ? s.display : "", e[al] && (s.display = "none"));
}
const Rs = /\s*!important$/;
function $t(e, t, n) {
  if (O(n))
    n.forEach((s) => $t(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = gl(e, t);
    Rs.test(n) ? e.setProperty(
      We(s),
      n.replace(Rs, ""),
      "important"
    ) : e[s] = n;
  }
}
const Is = ["Webkit", "Moz", "ms"], Sn = {};
function gl(e, t) {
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
function js(e, t, n, s, i, r = hr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Fs, t.slice(6, t.length)) : e.setAttributeNS(Fs, t, n) : n == null || r && !Qs(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Te(n) ? String(n) : n
  );
}
function Ds(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Xi(n) : n);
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
    l === "boolean" ? n = Qs(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function Qi(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function ml(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ns = /* @__PURE__ */ Symbol("_vei");
function _l(e, t, n, s, i = null) {
  const r = e[Ns] || (e[Ns] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, c] = bl(t);
    if (s) {
      const d = r[t] = xl(
        s,
        i
      );
      Qi(e, l, d, c);
    } else o && (ml(e, l, o, c), r[t] = void 0);
  }
}
const Bs = /(?:Once|Passive|Capture)$/;
function bl(e) {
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
const yl = /* @__PURE__ */ Promise.resolve(), wl = () => Cn || (yl.then(() => Cn = 0), Cn = Date.now());
function xl(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    Ee(
      vl(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = wl(), n;
}
function vl(e, t) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Sl = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? ul(e, s, o) : t === "style" ? pl(e, n, s) : en(t) ? Ln(t) || _l(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Cl(e, t, s, o)) ? (Ds(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && js(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !z(s)) ? Ds(e, pe(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), js(e, t, s, o));
};
function Cl(e, t, n, s) {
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
}, kn = /* @__PURE__ */ Symbol("_assign"), kl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[kn] = Ks(n), Qi(e, "change", () => {
      const s = e._modelValue, i = Tl(e), r = e.checked, o = e[kn];
      if (O(s)) {
        const l = ei(s, i), c = l !== -1;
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
        o(er(e, r));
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
    i = ei(t, s.props.value) > -1;
  else if (tn(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = Pt(t, er(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
function Tl(e) {
  return "_value" in e ? e._value : e.value;
}
function er(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const El = ["ctrl", "shift", "alt", "meta"], Ol = {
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
  exact: (e, t) => El.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vs = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = Ol[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  });
}, Al = {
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
      (o) => o === r || Al[o] === r
    ))
      return e(i);
  });
}, Pl = /* @__PURE__ */ te({ patchProp: Sl }, cl);
let Ws;
function Ml() {
  return Ws || (Ws = Ho(Pl));
}
const Rl = (...e) => {
  const t = Ml().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Fl(s);
    if (!i) return;
    const r = t._component;
    !R(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Il(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function Il(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Fl(e) {
  return z(e) ? document.querySelector(e) : e;
}
const jl = /<\/?mark\b[^>]*>|\s+|[\p{L}\p{N}_'’]+|./gsu, Hn = (e) => e.match(jl) || [];
function Dl(e, t) {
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
      for (let j = a - 1; j >= 0; j--)
        y[k * h + j] = n[o + k] === s[o + j] ? y[(k + 1) * h + j + 1] + 1 : Math.max(y[(k + 1) * h + j], y[k * h + j + 1]);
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
function Gs(e) {
  for (const t of e.flatMap((n) => n.runs).reverse())
    if (t.note || (t.text = t.text.trimEnd(), t.text)) return;
}
const Nl = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Bl = bi({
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
let Hl = 0;
const Tn = (e) => e.trim() ? [e.trim()] : [], Kl = {
  name: "ViewerApp",
  components: { DiffRun: Bl },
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
      uid: `diff-tool-${++Hl}-`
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
        r.forEach((d) => {
          const a = this.blocks[d], h = this.now[d], y = a.old !== a.new || h !== a.old, v = y && h === a.old, A = this.words && y && !v ? Dl(a.old, h) : { old: s(a.old), new: s(h) }, k = qs(A.old, t), j = qs(A.new, n);
          t = k.open, n = j.open, o.old.push({ at: d, changed: y, runs: k.runs }), o.new.push({ at: d, changed: y, putBack: v, runs: j.runs }), y && (o.changed = !0, o.putBack = o.putBack && v);
        });
        const l = r.map((d) => this.blocks[d].old).join(""), c = r.map((d) => this.now[d] === this.blocks[d].old ? this.blocks[d].new : this.now[d]).join("");
        return (l === c || l.trimEnd() !== c.trimEnd()) && (Gs(o.old), Gs(o.new)), o;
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
}, Ll = { class: "diff-tool-viewer__toolbar" }, Vl = { class: "diff-tool-viewer__count" }, Ul = ["disabled"], Wl = ["disabled"], $l = { class: "diff-tool-viewer__check" }, ql = ["disabled"], Gl = ["disabled"], Jl = ["disabled"], Yl = { class: "diff-tool-viewer__heads" }, zl = { class: "diff-tool-viewer__rows" }, Zl = ["onClick"], Xl = { class: "diff-tool-viewer__side diff-tool-viewer__side--old" }, Ql = { class: "diff-tool-viewer__middle" }, ec = ["title", "aria-label", "onClick"], tc = ["value", "onBlur"], nc = ["onDblclick"], sc = ["id", "title", "onClick", "onKeydown"], ic = { key: 1 }, rc = {
  key: 0,
  class: "diff-tool-viewer__none"
};
function oc(e, t, n, s, i, r) {
  const o = go("DiffRun");
  return q(), Y("div", {
    ref: "root",
    class: Xe(["diff-tool-viewer", "diff-tool-viewer--" + n.theme]),
    tabindex: "-1"
  }, [
    J("div", Ll, [
      J("span", Vl, Ae(r.countText), 1),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length,
        title: "Alt+Up",
        onClick: t[0] || (t[0] = (l) => r.go(-1))
      }, "Previous", 8, Ul),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length,
        title: "Alt+Down",
        onClick: t[1] || (t[1] = (l) => r.go(1))
      }, "Next", 8, Wl),
      t[11] || (t[11] = J("span", { class: "diff-tool-viewer__space" }, null, -1)),
      J("label", $l, [
        Gr(J("input", {
          "onUpdate:modelValue": t[2] || (t[2] = (l) => i.words = l),
          type: "checkbox"
        }, null, 512), [
          [kl, i.words]
        ]),
        t[10] || (t[10] = Dn(" Show changed words", -1))
      ]),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !i.undoStack.length,
        title: "Ctrl+Z",
        onClick: t[3] || (t[3] = (...l) => r.stepBack && r.stepBack(...l))
      }, "Undo", 8, ql),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !i.redoStack.length,
        title: "Ctrl+Y",
        onClick: t[4] || (t[4] = (...l) => r.stepForward && r.stepForward(...l))
      }, "Redo", 8, Gl),
      J("button", {
        type: "button",
        class: "diff-tool-viewer__btn",
        disabled: !r.changes.length && r.allPutBack,
        onClick: t[5] || (t[5] = (...l) => r.setAll && r.setAll(...l))
      }, Ae(r.allPutBack ? "Use all changes" : "Put everything back"), 9, Jl),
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
    J("div", Yl, [
      J("div", null, Ae(n.labels.left), 1),
      t[12] || (t[12] = J("div", null, null, -1)),
      J("div", null, Ae(n.labels.right), 1)
    ]),
    J("div", zl, [
      (q(!0), Y(X, null, Ye(r.parts, (l) => (q(), Y(X, {
        key: l.key
      }, [
        l.fold ? (q(), Y("button", {
          key: 0,
          type: "button",
          class: "diff-tool-viewer__fold",
          onClick: (c) => i.opened.add(l.key)
        }, " Show " + Ae(l.rows.length) + " unchanged paragraphs ", 9, Zl)) : (q(!0), Y(X, { key: 1 }, Ye(l.fold ? [] : l.rows, (c) => (q(), Y("div", {
          key: c.id,
          class: Xe(["diff-tool-viewer__row", { "is-changed": c.changed }])
        }, [
          J("div", Xl, [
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
          J("div", Ql, [
            c.changed ? (q(), Y("button", {
              key: 0,
              type: "button",
              class: "diff-tool-viewer__arrow",
              title: c.putBack ? "Use the change" : "Put the old text back",
              "aria-label": c.putBack ? "Use the change" : "Put the old text back",
              onClick: (d) => r.toggleRow(c)
            }, Ae(c.putBack ? "←" : "→"), 9, ec)) : ks("", !0)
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
          }, null, 40, tc)) : (q(), Y("div", {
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
              ], 42, sc)) : (q(), Y("span", ic, [
                (q(!0), Y(X, null, Ye(d.runs, (a, h) => (q(), Ut(o, {
                  key: h,
                  run: a,
                  marks: n.marks
                }, null, 8, ["run", "marks"]))), 128))
              ]))
            ], 64))), 128))
          ], 40, nc))
        ], 2))), 128))
      ], 64))), 128)),
      r.changes.length ? ks("", !0) : (q(), Y("p", rc, "The two texts are the same."))
    ])
  ], 2);
}
const lc = /* @__PURE__ */ Nl(Kl, [["render", oc]]);
function fc(e, t) {
  const n = Rl(lc, {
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
  fc as mount
};
