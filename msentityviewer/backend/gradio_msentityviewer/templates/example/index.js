const {
  SvelteComponent: Et,
  append_hydration: o,
  attr: d,
  children: E,
  claim_element: v,
  claim_space: at,
  claim_svg_element: st,
  claim_text: N,
  destroy_each: qe,
  detach: g,
  element: p,
  empty: it,
  ensure_array_like: pe,
  get_svelte_dataset: Ge,
  init: wt,
  insert_hydration: _e,
  listen: me,
  noop: ot,
  run_all: jt,
  safe_not_equal: St,
  set_data: te,
  set_input_value: rt,
  space: dt,
  svg_element: ct,
  text: I,
  toggle_class: ut
} = window.__gradio__svelte__internal;
function ht(e, t, l) {
  const n = e.slice();
  return n[36] = t[l], n;
}
function ft(e, t, l) {
  const n = e.slice();
  return n[39] = t[l], n;
}
function mt(e, t, l) {
  const n = e.slice();
  return n[39] = t[l], n;
}
function gt(e, t, l) {
  const n = e.slice();
  return n[39] = t[l], n;
}
function vt(e) {
  var $e;
  let t, l, n, s, c = (
    /*rows*/
    e[8].length.toLocaleString() + ""
  ), h, j, M = (
    /*selectedColumns*/
    e[12].length + ""
  ), _, m, y = (
    /*columns*/
    e[7].length + ""
  ), u, w, x = (
    /*value*/
    ($e = e[0]) != null && $e.description ? ` · ${/*value*/
    e[0].description}` : ""
  ), Y, J, q, T, se = "Columns", k, A, Q, V, C, L, K, be = "Search", P, ge, B, le, r, S, G, Te = "Spectrum", ie, Se, ue, a, z = (
    /*filteredRows*/
    (e[11].length ? (
      /*page*/
      e[6] * /*effectivePageSize*/
      e[10] + 1
    ) : 0) + ""
  ), W, oe, Z = Math.min(
    /*page*/
    (e[6] + 1) * /*effectivePageSize*/
    e[10],
    /*filteredRows*/
    e[11].length
  ) + "", $, re, ne = (
    /*filteredRows*/
    e[11].length + ""
  ), ke, de, ae, xe, Ae, ve, ee, Me, Pe, Ne, he, Be, Ie, ye, ze, Re, Ce, Ue, Ze, X = (
    /*label*/
    e[1] && pt(e)
  ), Ee = pe(
    /*columns*/
    e[7]
  ), R = [];
  for (let i = 0; i < Ee.length; i += 1)
    R[i] = _t(gt(e, Ee, i));
  let we = pe(
    /*selectedColumns*/
    e[12]
  ), U = [];
  for (let i = 0; i < we.length; i += 1)
    U[i] = bt(mt(e, we, i));
  let fe = pe(
    /*pageRows*/
    e[13]
  ), F = [];
  for (let i = 0; i < fe.length; i += 1)
    F[i] = xt(ht(e, fe, i));
  let O = null;
  return fe.length || (O = yt(e)), {
    c() {
      t = p("div"), l = p("div"), n = p("div"), X && X.c(), s = p("div"), h = I(c), j = I(" spectra · "), _ = I(M), m = I("/"), u = I(y), w = I(" columns"), Y = I(x), J = p("div"), q = p("details"), T = p("summary"), T.textContent = se, k = p("div"), A = p("label"), Q = p("input"), C = I("All columns");
      for (let i = 0; i < R.length; i += 1)
        R[i].c();
      L = p("label"), K = p("span"), K.textContent = be, P = p("input"), ge = dt(), B = p("div"), le = p("table"), r = p("thead"), S = p("tr"), G = p("th"), G.textContent = Te;
      for (let i = 0; i < U.length; i += 1)
        U[i].c();
      ie = p("tbody");
      for (let i = 0; i < F.length; i += 1)
        F[i].c();
      O && O.c(), Se = dt(), ue = p("div"), a = p("span"), W = I(z), oe = I("–"), $ = I(Z), re = I(" of "), ke = I(ne), de = p("div"), ae = p("button"), xe = I("‹"), ve = p("span"), ee = p("input"), Pe = I(" / "), Ne = I(
        /*pageCount*/
        e[9]
      ), he = p("button"), Be = I("›"), ye = p("span"), ze = I(
        /*effectivePageSize*/
        e[10]
      ), Re = I(" rows/page"), this.h();
    },
    l(i) {
      t = v(i, "DIV", { id: !0, class: !0 });
      var b = E(t);
      l = v(b, "DIV", { class: !0 });
      var D = E(l);
      n = v(D, "DIV", {});
      var f = E(n);
      X && X.l(f), s = v(f, "DIV", { class: !0 });
      var H = E(s);
      h = N(H, c), j = N(H, " spectra · "), _ = N(H, M), m = N(H, "/"), u = N(H, y), w = N(H, " columns"), Y = N(H, x), H.forEach(g), f.forEach(g), J = v(D, "DIV", { class: !0 });
      var Fe = E(J);
      q = v(Fe, "DETAILS", { class: !0 });
      var Oe = E(q);
      T = v(Oe, "SUMMARY", { class: !0, "data-svelte-h": !0 }), Ge(T) !== "svelte-xmejl7" && (T.textContent = se), k = v(Oe, "DIV", { class: !0 });
      var He = E(k);
      A = v(He, "LABEL", { class: !0 });
      var Ye = E(A);
      Q = v(Ye, "INPUT", { type: !0, class: !0 }), C = N(Ye, "All columns"), Ye.forEach(g);
      for (let ce = 0; ce < R.length; ce += 1)
        R[ce].l(He);
      He.forEach(g), Oe.forEach(g), L = v(Fe, "LABEL", { class: !0 });
      var Je = E(L);
      K = v(Je, "SPAN", { class: !0, "data-svelte-h": !0 }), Ge(K) !== "svelte-iecwuy" && (K.textContent = be), P = v(Je, "INPUT", { placeholder: !0, class: !0 }), Je.forEach(g), Fe.forEach(g), D.forEach(g), ge = at(b), B = v(b, "DIV", { class: !0 });
      var et = E(B);
      le = v(et, "TABLE", { class: !0 });
      var Ke = E(le);
      r = v(Ke, "THEAD", {});
      var tt = E(r);
      S = v(tt, "TR", {});
      var We = E(S);
      G = v(We, "TH", { class: !0, "data-svelte-h": !0 }), Ge(G) !== "svelte-1np41lm" && (G.textContent = Te);
      for (let ce = 0; ce < U.length; ce += 1)
        U[ce].l(We);
      We.forEach(g), tt.forEach(g), ie = v(Ke, "TBODY", { class: !0 });
      var Xe = E(ie);
      for (let ce = 0; ce < F.length; ce += 1)
        F[ce].l(Xe);
      O && O.l(Xe), Xe.forEach(g), Ke.forEach(g), et.forEach(g), Se = at(b), ue = v(b, "DIV", { class: !0 });
      var Le = E(ue);
      a = v(Le, "SPAN", { class: !0 });
      var je = E(a);
      W = N(je, z), oe = N(je, "–"), $ = N(je, Z), re = N(je, " of "), ke = N(je, ne), je.forEach(g), de = v(Le, "DIV", { class: !0 });
      var De = E(de);
      ae = v(De, "BUTTON", { class: !0 });
      var lt = E(ae);
      xe = N(lt, "‹"), lt.forEach(g), ve = v(De, "SPAN", { class: !0 });
      var Ve = E(ve);
      ee = v(Ve, "INPUT", {
        type: !0,
        min: !0,
        max: !0,
        class: !0
      }), Pe = N(Ve, " / "), Ne = N(
        Ve,
        /*pageCount*/
        e[9]
      ), Ve.forEach(g), he = v(De, "BUTTON", { class: !0 });
      var nt = E(he);
      Be = N(nt, "›"), nt.forEach(g), De.forEach(g), ye = v(Le, "SPAN", { class: !0 });
      var Qe = E(ye);
      ze = N(
        Qe,
        /*effectivePageSize*/
        e[10]
      ), Re = N(Qe, " rows/page"), Qe.forEach(g), Le.forEach(g), b.forEach(g), this.h();
    },
    h() {
      d(s, "class", "summary svelte-m7gf6j"), d(T, "class", "svelte-m7gf6j"), d(Q, "type", "checkbox"), Q.checked = V = /*selectedColumns*/
      e[12].length === /*columns*/
      e[7].length, d(Q, "class", "svelte-m7gf6j"), d(A, "class", "all svelte-m7gf6j"), d(k, "class", "column-menu svelte-m7gf6j"), d(q, "class", "svelte-m7gf6j"), d(K, "class", "svelte-m7gf6j"), d(P, "placeholder", "Filter metadata…"), d(P, "class", "svelte-m7gf6j"), d(L, "class", "search svelte-m7gf6j"), d(J, "class", "tools svelte-m7gf6j"), d(l, "class", "toolbar svelte-m7gf6j"), d(G, "class", "spectrum-column svelte-m7gf6j"), d(ie, "class", "svelte-m7gf6j"), d(le, "class", "svelte-m7gf6j"), d(B, "class", "table-wrap svelte-m7gf6j"), d(a, "class", "svelte-m7gf6j"), ae.disabled = Ae = /*page*/
      e[6] === 0, d(ae, "class", "svelte-m7gf6j"), d(ee, "type", "number"), d(ee, "min", "1"), d(
        ee,
        "max",
        /*pageCount*/
        e[9]
      ), ee.value = Me = /*page*/
      e[6] + 1, d(ee, "class", "svelte-m7gf6j"), d(ve, "class", "svelte-m7gf6j"), he.disabled = Ie = /*page*/
      e[6] >= /*pageCount*/
      e[9] - 1, d(he, "class", "svelte-m7gf6j"), d(de, "class", "page-controls svelte-m7gf6j"), d(ye, "class", "svelte-m7gf6j"), d(ue, "class", "pagination svelte-m7gf6j"), d(
        t,
        "id",
        /*elem_id*/
        e[3]
      ), d(t, "class", Ce = "msentity-viewer " + /*elem_classes*/
      e[4].join(" ") + " svelte-m7gf6j"), ut(
        t,
        "invisible",
        /*visible*/
        e[2] === "hidden"
      );
    },
    m(i, b) {
      _e(i, t, b), o(t, l), o(l, n), X && X.m(n, null), o(n, s), o(s, h), o(s, j), o(s, _), o(s, m), o(s, u), o(s, w), o(s, Y), o(l, J), o(J, q), o(q, T), o(q, k), o(k, A), o(A, Q), o(A, C);
      for (let D = 0; D < R.length; D += 1)
        R[D] && R[D].m(k, null);
      o(J, L), o(L, K), o(L, P), rt(
        P,
        /*query*/
        e[5]
      ), o(t, ge), o(t, B), o(B, le), o(le, r), o(r, S), o(S, G);
      for (let D = 0; D < U.length; D += 1)
        U[D] && U[D].m(S, null);
      o(le, ie);
      for (let D = 0; D < F.length; D += 1)
        F[D] && F[D].m(ie, null);
      O && O.m(ie, null), o(t, Se), o(t, ue), o(ue, a), o(a, W), o(a, oe), o(a, $), o(a, re), o(a, ke), o(ue, de), o(de, ae), o(ae, xe), o(de, ve), o(ve, ee), o(ve, Pe), o(ve, Ne), o(de, he), o(he, Be), o(ue, ye), o(ye, ze), o(ye, Re), Ue || (Ze = [
        me(
          Q,
          "change",
          /*change_handler*/
          e[23]
        ),
        me(
          P,
          "input",
          /*input1_input_handler*/
          e[25]
        ),
        me(
          P,
          "input",
          /*input_handler*/
          e[26]
        ),
        me(
          ae,
          "click",
          /*click_handler_1*/
          e[28]
        ),
        me(
          ee,
          "change",
          /*change_handler_2*/
          e[29]
        ),
        me(
          ee,
          "keydown",
          /*keydown_handler*/
          e[30]
        ),
        me(
          he,
          "click",
          /*click_handler_2*/
          e[31]
        )
      ], Ue = !0);
    },
    p(i, b) {
      var D;
      if (/*label*/
      i[1] ? X ? X.p(i, b) : (X = pt(i), X.c(), X.m(n, s)) : X && (X.d(1), X = null), b[0] & /*rows*/
      256 && c !== (c = /*rows*/
      i[8].length.toLocaleString() + "") && te(h, c), b[0] & /*selectedColumns*/
      4096 && M !== (M = /*selectedColumns*/
      i[12].length + "") && te(_, M), b[0] & /*columns*/
      128 && y !== (y = /*columns*/
      i[7].length + "") && te(u, y), b[0] & /*value*/
      1 && x !== (x = /*value*/
      (D = i[0]) != null && D.description ? ` · ${/*value*/
      i[0].description}` : "") && te(Y, x), b[0] & /*selectedColumns, columns*/
      4224 && V !== (V = /*selectedColumns*/
      i[12].length === /*columns*/
      i[7].length) && (Q.checked = V), b[0] & /*columns, selectedColumns, toggleColumn*/
      36992) {
        Ee = pe(
          /*columns*/
          i[7]
        );
        let f;
        for (f = 0; f < Ee.length; f += 1) {
          const H = gt(i, Ee, f);
          R[f] ? R[f].p(H, b) : (R[f] = _t(H), R[f].c(), R[f].m(k, null));
        }
        for (; f < R.length; f += 1)
          R[f].d(1);
        R.length = Ee.length;
      }
      if (b[0] & /*query*/
      32 && P.value !== /*query*/
      i[5] && rt(
        P,
        /*query*/
        i[5]
      ), b[0] & /*selectedColumns*/
      4096) {
        we = pe(
          /*selectedColumns*/
          i[12]
        );
        let f;
        for (f = 0; f < we.length; f += 1) {
          const H = mt(i, we, f);
          U[f] ? U[f].p(H, b) : (U[f] = bt(H), U[f].c(), U[f].m(S, null));
        }
        for (; f < U.length; f += 1)
          U[f].d(1);
        U.length = we.length;
      }
      if (b[0] & /*selectedColumns, display, pageRows, openSpectrum*/
      159744) {
        fe = pe(
          /*pageRows*/
          i[13]
        );
        let f;
        for (f = 0; f < fe.length; f += 1) {
          const H = ht(i, fe, f);
          F[f] ? F[f].p(H, b) : (F[f] = xt(H), F[f].c(), F[f].m(ie, null));
        }
        for (; f < F.length; f += 1)
          F[f].d(1);
        F.length = fe.length, !fe.length && O ? O.p(i, b) : fe.length ? O && (O.d(1), O = null) : (O = yt(i), O.c(), O.m(ie, null));
      }
      b[0] & /*filteredRows, page, effectivePageSize*/
      3136 && z !== (z = /*filteredRows*/
      (i[11].length ? (
        /*page*/
        i[6] * /*effectivePageSize*/
        i[10] + 1
      ) : 0) + "") && te(W, z), b[0] & /*page, effectivePageSize, filteredRows*/
      3136 && Z !== (Z = Math.min(
        /*page*/
        (i[6] + 1) * /*effectivePageSize*/
        i[10],
        /*filteredRows*/
        i[11].length
      ) + "") && te($, Z), b[0] & /*filteredRows*/
      2048 && ne !== (ne = /*filteredRows*/
      i[11].length + "") && te(ke, ne), b[0] & /*page*/
      64 && Ae !== (Ae = /*page*/
      i[6] === 0) && (ae.disabled = Ae), b[0] & /*pageCount*/
      512 && d(
        ee,
        "max",
        /*pageCount*/
        i[9]
      ), b[0] & /*page*/
      64 && Me !== (Me = /*page*/
      i[6] + 1) && ee.value !== Me && (ee.value = Me), b[0] & /*pageCount*/
      512 && te(
        Ne,
        /*pageCount*/
        i[9]
      ), b[0] & /*page, pageCount*/
      576 && Ie !== (Ie = /*page*/
      i[6] >= /*pageCount*/
      i[9] - 1) && (he.disabled = Ie), b[0] & /*effectivePageSize*/
      1024 && te(
        ze,
        /*effectivePageSize*/
        i[10]
      ), b[0] & /*elem_id*/
      8 && d(
        t,
        "id",
        /*elem_id*/
        i[3]
      ), b[0] & /*elem_classes*/
      16 && Ce !== (Ce = "msentity-viewer " + /*elem_classes*/
      i[4].join(" ") + " svelte-m7gf6j") && d(t, "class", Ce), b[0] & /*elem_classes, visible*/
      20 && ut(
        t,
        "invisible",
        /*visible*/
        i[2] === "hidden"
      );
    },
    d(i) {
      i && g(t), X && X.d(), qe(R, i), qe(U, i), qe(F, i), O && O.d(), Ue = !1, jt(Ze);
    }
  };
}
function pt(e) {
  let t, l;
  return {
    c() {
      t = p("div"), l = I(
        /*label*/
        e[1]
      ), this.h();
    },
    l(n) {
      t = v(n, "DIV", { class: !0 });
      var s = E(t);
      l = N(
        s,
        /*label*/
        e[1]
      ), s.forEach(g), this.h();
    },
    h() {
      d(t, "class", "label svelte-m7gf6j");
    },
    m(n, s) {
      _e(n, t, s), o(t, l);
    },
    p(n, s) {
      s[0] & /*label*/
      2 && te(
        l,
        /*label*/
        n[1]
      );
    },
    d(n) {
      n && g(t);
    }
  };
}
function _t(e) {
  let t, l, n, s = (
    /*c*/
    e[39] + ""
  ), c, h, j;
  function M() {
    return (
      /*change_handler_1*/
      e[24](
        /*c*/
        e[39]
      )
    );
  }
  return {
    c() {
      t = p("label"), l = p("input"), c = I(s), this.h();
    },
    l(_) {
      t = v(_, "LABEL", { class: !0 });
      var m = E(t);
      l = v(m, "INPUT", { type: !0, class: !0 }), c = N(m, s), m.forEach(g), this.h();
    },
    h() {
      d(l, "type", "checkbox"), l.checked = n = /*selectedColumns*/
      e[12].includes(
        /*c*/
        e[39]
      ), d(l, "class", "svelte-m7gf6j"), d(t, "class", "svelte-m7gf6j");
    },
    m(_, m) {
      _e(_, t, m), o(t, l), o(t, c), h || (j = me(l, "change", M), h = !0);
    },
    p(_, m) {
      e = _, m[0] & /*selectedColumns, columns*/
      4224 && n !== (n = /*selectedColumns*/
      e[12].includes(
        /*c*/
        e[39]
      )) && (l.checked = n), m[0] & /*columns*/
      128 && s !== (s = /*c*/
      e[39] + "") && te(c, s);
    },
    d(_) {
      _ && g(t), h = !1, j();
    }
  };
}
function bt(e) {
  let t, l = (
    /*c*/
    e[39] + ""
  ), n;
  return {
    c() {
      t = p("th"), n = I(l), this.h();
    },
    l(s) {
      t = v(s, "TH", { class: !0 });
      var c = E(t);
      n = N(c, l), c.forEach(g), this.h();
    },
    h() {
      d(t, "class", "svelte-m7gf6j");
    },
    m(s, c) {
      _e(s, t, c), o(t, n);
    },
    p(s, c) {
      c[0] & /*selectedColumns*/
      4096 && l !== (l = /*c*/
      s[39] + "") && te(n, l);
    },
    d(s) {
      s && g(t);
    }
  };
}
function yt(e) {
  let t, l, n, s;
  return {
    c() {
      t = p("tr"), l = p("td"), n = I("No spectra match this search."), this.h();
    },
    l(c) {
      t = v(c, "TR", {});
      var h = E(t);
      l = v(h, "TD", { colspan: !0, class: !0 });
      var j = E(l);
      n = N(j, "No spectra match this search."), j.forEach(g), h.forEach(g), this.h();
    },
    h() {
      d(l, "colspan", s = /*selectedColumns*/
      e[12].length + 1), d(l, "class", "empty svelte-m7gf6j");
    },
    m(c, h) {
      _e(c, t, h), o(t, l), o(l, n);
    },
    p(c, h) {
      h[0] & /*selectedColumns*/
      4096 && s !== (s = /*selectedColumns*/
      c[12].length + 1) && d(l, "colspan", s);
    },
    d(c) {
      c && g(t);
    }
  };
}
function kt(e) {
  var c;
  let t, l = (
    /*display*/
    e[14](
      /*item*/
      (c = e[36].row) == null ? void 0 : c[
        /*c*/
        e[39]
      ]
    ) + ""
  ), n, s;
  return {
    c() {
      t = p("td"), n = I(l), this.h();
    },
    l(h) {
      t = v(h, "TD", { title: !0, class: !0 });
      var j = E(t);
      n = N(j, l), j.forEach(g), this.h();
    },
    h() {
      var h;
      d(t, "title", s = /*display*/
      e[14](
        /*item*/
        (h = e[36].row) == null ? void 0 : h[
          /*c*/
          e[39]
        ]
      )), d(t, "class", "svelte-m7gf6j");
    },
    m(h, j) {
      _e(h, t, j), o(t, n);
    },
    p(h, j) {
      var M, _;
      j[0] & /*pageRows, selectedColumns*/
      12288 && l !== (l = /*display*/
      h[14](
        /*item*/
        (M = h[36].row) == null ? void 0 : M[
          /*c*/
          h[39]
        ]
      ) + "") && te(n, l), j[0] & /*pageRows, selectedColumns*/
      12288 && s !== (s = /*display*/
      h[14](
        /*item*/
        (_ = h[36].row) == null ? void 0 : _[
          /*c*/
          h[39]
        ]
      )) && d(t, "title", s);
    },
    d(h) {
      h && g(t);
    }
  };
}
function xt(e) {
  let t, l, n, s, c, h, j, M;
  function _() {
    return (
      /*click_handler*/
      e[27](
        /*item*/
        e[36]
      )
    );
  }
  let m = pe(
    /*selectedColumns*/
    e[12]
  ), y = [];
  for (let u = 0; u < m.length; u += 1)
    y[u] = kt(ft(e, m, u));
  return {
    c() {
      t = p("tr"), l = p("td"), n = p("button"), s = ct("svg"), c = ct("path");
      for (let u = 0; u < y.length; u += 1)
        y[u].c();
      this.h();
    },
    l(u) {
      t = v(u, "TR", {});
      var w = E(t);
      l = v(w, "TD", { class: !0 });
      var x = E(l);
      n = v(x, "BUTTON", { class: !0, title: !0 });
      var Y = E(n);
      s = st(Y, "svg", { viewBox: !0, class: !0 });
      var J = E(s);
      c = st(J, "path", { d: !0 }), E(c).forEach(g), J.forEach(g), Y.forEach(g), x.forEach(g);
      for (let q = 0; q < y.length; q += 1)
        y[q].l(w);
      w.forEach(g), this.h();
    },
    h() {
      d(c, "d", "M2 19h24M4 18V13m4 5V7m4 11v-4m4 4V3m4 15V9m4 9v-7"), d(s, "viewBox", "0 0 28 22"), d(s, "class", "svelte-m7gf6j"), d(n, "class", "spectrum-button svelte-m7gf6j"), d(n, "title", h = `Open spectrum ${/*item*/
      e[36].index + 1}`), d(l, "class", "spectrum-column svelte-m7gf6j");
    },
    m(u, w) {
      _e(u, t, w), o(t, l), o(l, n), o(n, s), o(s, c);
      for (let x = 0; x < y.length; x += 1)
        y[x] && y[x].m(t, null);
      j || (M = me(n, "click", _), j = !0);
    },
    p(u, w) {
      if (e = u, w[0] & /*pageRows*/
      8192 && h !== (h = `Open spectrum ${/*item*/
      e[36].index + 1}`) && d(n, "title", h), w[0] & /*display, pageRows, selectedColumns*/
      28672) {
        m = pe(
          /*selectedColumns*/
          e[12]
        );
        let x;
        for (x = 0; x < m.length; x += 1) {
          const Y = ft(e, m, x);
          y[x] ? y[x].p(Y, w) : (y[x] = kt(Y), y[x].c(), y[x].m(t, null));
        }
        for (; x < y.length; x += 1)
          y[x].d(1);
        y.length = m.length;
      }
    },
    d(u) {
      u && g(t), qe(y, u), j = !1, M();
    }
  };
}
function Mt(e) {
  let t, l = (
    /*visible*/
    e[2] !== !1 && vt(e)
  );
  return {
    c() {
      l && l.c(), t = it();
    },
    l(n) {
      l && l.l(n), t = it();
    },
    m(n, s) {
      l && l.m(n, s), _e(n, t, s);
    },
    p(n, s) {
      /*visible*/
      n[2] !== !1 ? l ? l.p(n, s) : (l = vt(n), l.c(), l.m(t.parentNode, t)) : l && (l.d(1), l = null);
    },
    i: ot,
    o: ot,
    d(n) {
      n && g(t), l && l.d(n);
    }
  };
}
function Tt(e, t) {
  const l = Array.isArray(t.mz) ? t.mz.map(Number) : [], n = Array.isArray(t.intensity) ? t.intensity.map(Number) : [], s = l.map((C, L) => {
    var K;
    return {
      x: C,
      y: (K = n[L]) !== null && K !== void 0 ? K : 0,
      index: L
    };
  }).filter((C) => Number.isFinite(C.x) && Number.isFinite(C.y)), c = e.document.querySelector("#plot-root"), h = e.document.querySelector("#peak-body"), j = e.document.querySelector("#reset-zoom");
  if (!c || !h || !j) return;
  const M = 900, _ = 540, m = 72, y = 32, u = 30, w = 62, x = s.length ? Math.min(...s.map((C) => C.x)) : 0, Y = s.length ? Math.max(...s.map((C) => C.x)) : 1, J = Math.max(1, Y - x), q = [Math.max(0, x - J * 0.03), Y + J * 0.06];
  let T = [...q], se = null, k = null, A = null;
  const Q = (C) => {
    var L;
    se = C, V(), (L = e.document.querySelector(`[data-row="${C}"]`)) === null || L === void 0 || L.scrollIntoView({ block: "nearest" });
  }, V = () => {
    const C = s.filter((r) => r.x >= T[0] && r.x <= T[1]), L = Math.max(1, ...C.map((r) => Math.max(0, r.y))) * 1.08, K = (r) => m + (r - T[0]) / (T[1] - T[0]) * (M - m - y), be = (r) => _ - w - Math.max(0, r) / L * (_ - u - w);
    let P = "";
    for (let r = 0; r <= 5; r++) {
      const S = m + r / 5 * (M - m - y), G = u + r / 5 * (_ - u - w);
      P += `<line x1="${S}" y1="${u}" x2="${S}" y2="${_ - w}" class="grid"/><text x="${S}" y="${_ - w + 26}" text-anchor="middle">${(T[0] + r / 5 * (T[1] - T[0])).toFixed(1)}</text><line x1="${m}" y1="${G}" x2="${M - y}" y2="${G}" class="grid"/><text x="${m - 10}" y="${G + 4}" text-anchor="end">${(L * (1 - r / 5)).toFixed(L < 10 ? 1 : 0)}</text>`;
    }
    const ge = C.map((r) => `<line data-peak="${r.index}" x1="${K(r.x)}" y1="${_ - w}" x2="${K(r.x)}" y2="${be(r.y)}" class="peak ${se === r.index ? "selected" : ""}"><title>m/z ${r.x} · intensity ${r.y}</title></line>`).join("");
    c.innerHTML = `<svg id="spectrum-svg" viewBox="0 0 ${M} ${_}"><style>text{font:13px system-ui;fill:#667085}.grid{stroke:#e4e7ec}.peak{stroke:#7c3aed;stroke-width:2;cursor:pointer}.peak:hover,.peak.selected{stroke:#e11d48;stroke-width:4}.axis{stroke:#344054;stroke-width:1.5}.axis-title{font-weight:600;fill:#344054}.selection{fill:#7c3aed22;stroke:#7c3aed;stroke-dasharray:5 3;pointer-events:none}</style>${P}<line x1="${m}" y1="${_ - w}" x2="${M - y}" y2="${_ - w}" class="axis"/><line x1="${m}" y1="${u}" x2="${m}" y2="${_ - w}" class="axis"/>${ge}<rect id="drag-box" x="${m}" y="${u}" width="0" height="${_ - u - w}" class="selection"/><text x="${(m + M - y) / 2}" y="${_ - 12}" text-anchor="middle" class="axis-title">m/z</text><text transform="translate(17 ${(u + _ - w) / 2}) rotate(-90)" text-anchor="middle" class="axis-title">Intensity</text></svg>`, h.innerHTML = s.map((r) => `<tr data-row="${r.index}" class="${se === r.index ? "selected" : ""}"><td><button data-button="${r.index}">${r.x.toFixed(5)}</button></td><td>${r.y.toLocaleString()}</td></tr>`).join(""), c.querySelectorAll("[data-peak]").forEach((r) => r.addEventListener("click", (S) => {
      S.stopPropagation(), Q(Number(r.dataset.peak));
    })), h.querySelectorAll("[data-button]").forEach((r) => r.addEventListener("click", () => Q(Number(r.dataset.button))));
    const B = c.querySelector("#spectrum-svg");
    if (!B) return;
    const le = (r) => {
      const S = B.getBoundingClientRect();
      return Math.min(M - y, Math.max(m, (r.clientX - S.left) / S.width * M));
    };
    B.addEventListener("pointerdown", (r) => {
      k = le(r), A = k, B.setPointerCapture(r.pointerId);
    }), B.addEventListener("pointermove", (r) => {
      if (k === null) return;
      A = le(r);
      const S = B.querySelector("#drag-box");
      S && (S.setAttribute("x", String(Math.min(k, A))), S.setAttribute("width", String(Math.abs(A - k))));
    }), B.addEventListener("pointerup", () => {
      const r = k !== null && A !== null && Math.abs(A - k) > 8;
      if (r) {
        const S = (G) => T[0] + (G - m) / (M - m - y) * (T[1] - T[0]);
        T = [S(Math.min(k, A)), S(Math.max(k, A))];
      }
      if (k = null, A = null, r) V();
      else {
        const S = B.querySelector("#drag-box");
        S == null || S.setAttribute("width", "0");
      }
    });
  };
  j.onclick = () => {
    T = [...q], k = null, A = null, V();
  }, V();
}
function At(e, t, l) {
  let n, s, c, h, j, M, _, m, y, { value: u = null } = t, { page_size: w = 20 } = t, { label: x = "MS Entity Dataset" } = t, { visible: Y = !0 } = t, { elem_id: J = "" } = t, { elem_classes: q = [] } = t, { gradio: T = void 0 } = t, se = "", k = 0, A = [], Q = "", V = null;
  const C = (a) => String(a ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"), L = (a) => a == null ? "—" : typeof a == "object" ? JSON.stringify(a) : String(a), K = (a, z) => {
    var W, oe, Z, $, re, ne;
    return String((ne = (re = ($ = (Z = (oe = (W = a == null ? void 0 : a.Name) !== null && W !== void 0 ? W : a == null ? void 0 : a.name) !== null && oe !== void 0 ? oe : a == null ? void 0 : a.TITLE) !== null && Z !== void 0 ? Z : a == null ? void 0 : a.Title) !== null && $ !== void 0 ? $ : a == null ? void 0 : a.ID) !== null && re !== void 0 ? re : a == null ? void 0 : a.id) !== null && ne !== void 0 ? ne : `Spectrum ${z + 1}`);
  };
  function be(a) {
    l(12, A = A.includes(a) ? A.filter((z) => z !== a) : n.filter((z) => z === a || A.includes(z)));
  }
  function P(a) {
    const z = Number.parseInt(a, 10);
    Number.isFinite(z) && l(6, k = Math.min(m, Math.max(1, z)) - 1);
  }
  function ge(a) {
    var z, W, oe, Z;
    const $ = (z = h[a]) !== null && z !== void 0 ? z : { mz: [], intensity: [] }, re = (W = c[a]) !== null && W !== void 0 ? W : {};
    if ((!V || V.closed) && (V = window.open("", "msentity-spectrum-viewer", "popup=yes,width=1280,height=760,resizable=yes,scrollbars=yes")), !V) return;
    const ne = K(re, a), ke = n.map((xe) => `<div><dt>${C(xe)}</dt><dd>${C(L(re[xe]))}</dd></div>`).join("");
    V.document.body.innerHTML = `<main><header><div><span class="eyebrow">MSENTITY · SPECTRUM ${a + 1}</span><h1>${C(ne)}</h1></div><div class="actions"><span>${(Z = (oe = $ == null ? void 0 : $.mz) === null || oe === void 0 ? void 0 : oe.length) !== null && Z !== void 0 ? Z : 0} peaks</span><button id="reset-zoom">Reset zoom</button></div></header><div class="workspace"><section class="plot" id="plot-root"></section><aside><h2>Peaks</h2><div class="peak-scroll"><table><thead><tr><th>m/z</th><th>Intensity</th></tr></thead><tbody id="peak-body"></tbody></table></div></aside></div><section class="metadata"><h2>Metadata</h2><dl>${ke}</dl></section></main>`;
    const de = V.document.createElement("style");
    de.textContent = "*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#101828;font-family:Inter,system-ui,sans-serif}main{max-width:1380px;margin:auto;padding:28px}header{display:flex;align-items:end;justify-content:space-between;margin-bottom:18px}.eyebrow{font-size:12px;font-weight:700;letter-spacing:.1em;color:#7c3aed}h1{margin:5px 0 0;font-size:26px}h2{font-size:16px;margin:0 0 12px}.actions{display:flex;gap:12px;align-items:center;color:#667085}.actions button{border:1px solid #d0d5dd;border-radius:8px;background:white;padding:7px 11px;cursor:pointer}.workspace{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:16px}.plot,aside,.metadata{background:white;border:1px solid #e4e7ec;border-radius:14px;box-shadow:0 1px 3px #10182812}.plot{padding:8px;touch-action:none}.plot svg{display:block;width:100%;height:auto;user-select:none}aside{padding:16px;min-width:0}.peak-scroll{max-height:535px;overflow:auto}table{width:100%;border-collapse:collapse;font-size:12px}th{position:sticky;top:0;background:#fff;text-align:right;padding:6px;border-bottom:1px solid #e4e7ec}td{text-align:right;padding:3px 6px;border-bottom:1px solid #f2f4f7}td button{width:100%;border:0;background:none;color:#6941c6;text-align:right;cursor:pointer;padding:3px}tr:hover,tr.selected{background:#fff1f2}tr.selected button{color:#e11d48;font-weight:700}.metadata{padding:18px;margin-top:16px}.metadata dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:0}.metadata dt{font-size:12px;color:#667085}.metadata dd{margin:0;overflow-wrap:anywhere}@media(max-width:850px){main{padding:14px}.workspace{grid-template-columns:1fr}.peak-scroll{max-height:260px}header{align-items:start;flex-direction:column}}";
    const ae = V.document.createElement("title");
    ae.textContent = `${ne} · Mass spectrum`, V.document.head.replaceChildren(ae, de), Tt(V, $), V.focus(), T == null || T.dispatch("select", { index: a, metadata: re });
  }
  const B = (a) => l(12, A = a.currentTarget.checked ? [...n] : []), le = (a) => be(a);
  function r() {
    se = this.value, l(5, se);
  }
  const S = () => {
    l(6, k = 0);
  }, G = (a) => ge(a.index), Te = () => l(6, k--, k), ie = (a) => P(a.currentTarget.value), Se = (a) => a.key === "Enter" && P(a.currentTarget.value), ue = () => l(6, k++, k);
  return e.$$set = (a) => {
    "value" in a && l(0, u = a.value), "page_size" in a && l(18, w = a.page_size), "label" in a && l(1, x = a.label), "visible" in a && l(2, Y = a.visible), "elem_id" in a && l(3, J = a.elem_id), "elem_classes" in a && l(4, q = a.elem_classes), "gradio" in a && l(19, T = a.gradio);
  }, e.$$.update = () => {
    e.$$.dirty[0] & /*value*/
    1 && l(7, n = Array.isArray(u == null ? void 0 : u.columns) ? u.columns.map(String) : []), e.$$.dirty[0] & /*columns*/
    128 && l(22, s = JSON.stringify(n)), e.$$.dirty[0] & /*nextColumnsKey, columnsKey, columns*/
    5243008 && s !== Q && (l(20, Q = s), l(12, A = [...n]), l(6, k = 0)), e.$$.dirty[0] & /*value*/
    1 && l(8, c = Array.isArray(u == null ? void 0 : u.rows) ? u.rows : []), e.$$.dirty[0] & /*value*/
    1 && (h = Array.isArray(u == null ? void 0 : u.spectra) ? u.spectra : []), e.$$.dirty[0] & /*page_size*/
    262144 && l(10, j = Number.isInteger(w) && w > 0 ? w : 20), e.$$.dirty[0] & /*query*/
    32 && l(21, M = se.trim().toLocaleLowerCase()), e.$$.dirty[0] & /*rows, normalizedQuery, columns*/
    2097536 && l(11, _ = c.map((a, z) => ({ row: a, index: z })).filter(({ row: a }) => !M || n.some((z) => {
      var W;
      return String((W = a == null ? void 0 : a[z]) !== null && W !== void 0 ? W : "").toLocaleLowerCase().includes(M);
    }))), e.$$.dirty[0] & /*filteredRows, effectivePageSize*/
    3072 && l(9, m = Math.max(1, Math.ceil(_.length / j))), e.$$.dirty[0] & /*page, pageCount*/
    576 && k >= m && l(6, k = m - 1), e.$$.dirty[0] & /*filteredRows, page, effectivePageSize*/
    3136 && l(13, y = _.slice(k * j, (k + 1) * j));
  }, [
    u,
    x,
    Y,
    J,
    q,
    se,
    k,
    n,
    c,
    m,
    j,
    _,
    A,
    y,
    L,
    be,
    P,
    ge,
    w,
    T,
    Q,
    M,
    s,
    B,
    le,
    r,
    S,
    G,
    Te,
    ie,
    Se,
    ue
  ];
}
class Nt extends Et {
  constructor(t) {
    super(), wt(
      this,
      t,
      At,
      Mt,
      St,
      {
        value: 0,
        page_size: 18,
        label: 1,
        visible: 2,
        elem_id: 3,
        elem_classes: 4,
        gradio: 19
      },
      null,
      [-1, -1]
    );
  }
}
const {
  SvelteComponent: It,
  claim_component: zt,
  create_component: Ct,
  destroy_component: Lt,
  init: Dt,
  mount_component: Vt,
  safe_not_equal: qt,
  transition_in: Pt,
  transition_out: Bt
} = window.__gradio__svelte__internal;
function Rt(e) {
  let t, l;
  return t = new Nt({ props: { value: (
    /*value*/
    e[0]
  ) } }), {
    c() {
      Ct(t.$$.fragment);
    },
    l(n) {
      zt(t.$$.fragment, n);
    },
    m(n, s) {
      Vt(t, n, s), l = !0;
    },
    p(n, [s]) {
      const c = {};
      s & /*value*/
      1 && (c.value = /*value*/
      n[0]), t.$set(c);
    },
    i(n) {
      l || (Pt(t.$$.fragment, n), l = !0);
    },
    o(n) {
      Bt(t.$$.fragment, n), l = !1;
    },
    d(n) {
      Lt(t, n);
    }
  };
}
function Ut(e, t, l) {
  let { value: n } = t;
  return e.$$set = (s) => {
    "value" in s && l(0, n = s.value);
  }, [n];
}
class Ft extends It {
  constructor(t) {
    super(), Dt(this, t, Ut, Rt, qt, { value: 0 });
  }
}
export {
  Ft as default
};
