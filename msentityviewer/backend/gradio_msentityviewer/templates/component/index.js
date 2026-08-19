const {
  SvelteComponent: xt,
  append_hydration: o,
  attr: d,
  children: x,
  claim_element: v,
  claim_space: st,
  claim_svg_element: at,
  claim_text: N,
  destroy_each: Pe,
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
function ht(e, l, t) {
  const s = e.slice();
  return s[36] = l[t], s;
}
function ft(e, l, t) {
  const s = e.slice();
  return s[39] = l[t], s;
}
function mt(e, l, t) {
  const s = e.slice();
  return s[39] = l[t], s;
}
function gt(e, l, t) {
  const s = e.slice();
  return s[39] = l[t], s;
}
function vt(e) {
  var $e;
  let l, t, s, i, u = (
    /*rows*/
    e[8].length.toLocaleString() + ""
  ), h, j, M = (
    /*selectedColumns*/
    e[12].length + ""
  ), _, m, y = (
    /*columns*/
    e[7].length + ""
  ), c, w, E = (
    /*value*/
    ($e = e[0]) != null && $e.description ? ` · ${/*value*/
    e[0].description}` : ""
  ), Y, J, P, T, ae = "Columns", k, A, Q, V, L, C, K, be = "Search", B, ge, q, le, r, S, G, Te = "Spectrum", ie, Se, ue, n, z = (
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
  ), ke, de, se, Ee, Ae, ve, ee, Me, Be, Ne, he, qe, Ie, ye, ze, Re, Le, Ue, Ze, X = (
    /*label*/
    e[1] && pt(e)
  ), xe = pe(
    /*columns*/
    e[7]
  ), R = [];
  for (let a = 0; a < xe.length; a += 1)
    R[a] = _t(gt(e, xe, a));
  let we = pe(
    /*selectedColumns*/
    e[12]
  ), U = [];
  for (let a = 0; a < we.length; a += 1)
    U[a] = bt(mt(e, we, a));
  let fe = pe(
    /*pageRows*/
    e[13]
  ), F = [];
  for (let a = 0; a < fe.length; a += 1)
    F[a] = Et(ht(e, fe, a));
  let O = null;
  return fe.length || (O = yt(e)), {
    c() {
      l = p("div"), t = p("div"), s = p("div"), X && X.c(), i = p("div"), h = I(u), j = I(" spectra · "), _ = I(M), m = I("/"), c = I(y), w = I(" columns"), Y = I(E), J = p("div"), P = p("details"), T = p("summary"), T.textContent = ae, k = p("div"), A = p("label"), Q = p("input"), L = I("All columns");
      for (let a = 0; a < R.length; a += 1)
        R[a].c();
      C = p("label"), K = p("span"), K.textContent = be, B = p("input"), ge = dt(), q = p("div"), le = p("table"), r = p("thead"), S = p("tr"), G = p("th"), G.textContent = Te;
      for (let a = 0; a < U.length; a += 1)
        U[a].c();
      ie = p("tbody");
      for (let a = 0; a < F.length; a += 1)
        F[a].c();
      O && O.c(), Se = dt(), ue = p("div"), n = p("span"), W = I(z), oe = I("–"), $ = I(Z), re = I(" of "), ke = I(ne), de = p("div"), se = p("button"), Ee = I("‹"), ve = p("span"), ee = p("input"), Be = I(" / "), Ne = I(
        /*pageCount*/
        e[9]
      ), he = p("button"), qe = I("›"), ye = p("span"), ze = I(
        /*effectivePageSize*/
        e[10]
      ), Re = I(" rows/page"), this.h();
    },
    l(a) {
      l = v(a, "DIV", { id: !0, class: !0 });
      var b = x(l);
      t = v(b, "DIV", { class: !0 });
      var D = x(t);
      s = v(D, "DIV", {});
      var f = x(s);
      X && X.l(f), i = v(f, "DIV", { class: !0 });
      var H = x(i);
      h = N(H, u), j = N(H, " spectra · "), _ = N(H, M), m = N(H, "/"), c = N(H, y), w = N(H, " columns"), Y = N(H, E), H.forEach(g), f.forEach(g), J = v(D, "DIV", { class: !0 });
      var Fe = x(J);
      P = v(Fe, "DETAILS", { class: !0 });
      var Oe = x(P);
      T = v(Oe, "SUMMARY", { class: !0, "data-svelte-h": !0 }), Ge(T) !== "svelte-xmejl7" && (T.textContent = ae), k = v(Oe, "DIV", { class: !0 });
      var He = x(k);
      A = v(He, "LABEL", { class: !0 });
      var Ye = x(A);
      Q = v(Ye, "INPUT", { type: !0, class: !0 }), L = N(Ye, "All columns"), Ye.forEach(g);
      for (let ce = 0; ce < R.length; ce += 1)
        R[ce].l(He);
      He.forEach(g), Oe.forEach(g), C = v(Fe, "LABEL", { class: !0 });
      var Je = x(C);
      K = v(Je, "SPAN", { class: !0, "data-svelte-h": !0 }), Ge(K) !== "svelte-iecwuy" && (K.textContent = be), B = v(Je, "INPUT", { placeholder: !0, class: !0 }), Je.forEach(g), Fe.forEach(g), D.forEach(g), ge = st(b), q = v(b, "DIV", { class: !0 });
      var et = x(q);
      le = v(et, "TABLE", { class: !0 });
      var Ke = x(le);
      r = v(Ke, "THEAD", {});
      var tt = x(r);
      S = v(tt, "TR", {});
      var We = x(S);
      G = v(We, "TH", { class: !0, "data-svelte-h": !0 }), Ge(G) !== "svelte-1np41lm" && (G.textContent = Te);
      for (let ce = 0; ce < U.length; ce += 1)
        U[ce].l(We);
      We.forEach(g), tt.forEach(g), ie = v(Ke, "TBODY", { class: !0 });
      var Xe = x(ie);
      for (let ce = 0; ce < F.length; ce += 1)
        F[ce].l(Xe);
      O && O.l(Xe), Xe.forEach(g), Ke.forEach(g), et.forEach(g), Se = st(b), ue = v(b, "DIV", { class: !0 });
      var Ce = x(ue);
      n = v(Ce, "SPAN", { class: !0 });
      var je = x(n);
      W = N(je, z), oe = N(je, "–"), $ = N(je, Z), re = N(je, " of "), ke = N(je, ne), je.forEach(g), de = v(Ce, "DIV", { class: !0 });
      var De = x(de);
      se = v(De, "BUTTON", { class: !0 });
      var lt = x(se);
      Ee = N(lt, "‹"), lt.forEach(g), ve = v(De, "SPAN", { class: !0 });
      var Ve = x(ve);
      ee = v(Ve, "INPUT", {
        type: !0,
        min: !0,
        max: !0,
        class: !0
      }), Be = N(Ve, " / "), Ne = N(
        Ve,
        /*pageCount*/
        e[9]
      ), Ve.forEach(g), he = v(De, "BUTTON", { class: !0 });
      var nt = x(he);
      qe = N(nt, "›"), nt.forEach(g), De.forEach(g), ye = v(Ce, "SPAN", { class: !0 });
      var Qe = x(ye);
      ze = N(
        Qe,
        /*effectivePageSize*/
        e[10]
      ), Re = N(Qe, " rows/page"), Qe.forEach(g), Ce.forEach(g), b.forEach(g), this.h();
    },
    h() {
      d(i, "class", "summary svelte-m7gf6j"), d(T, "class", "svelte-m7gf6j"), d(Q, "type", "checkbox"), Q.checked = V = /*selectedColumns*/
      e[12].length === /*columns*/
      e[7].length, d(Q, "class", "svelte-m7gf6j"), d(A, "class", "all svelte-m7gf6j"), d(k, "class", "column-menu svelte-m7gf6j"), d(P, "class", "svelte-m7gf6j"), d(K, "class", "svelte-m7gf6j"), d(B, "placeholder", "Filter metadata…"), d(B, "class", "svelte-m7gf6j"), d(C, "class", "search svelte-m7gf6j"), d(J, "class", "tools svelte-m7gf6j"), d(t, "class", "toolbar svelte-m7gf6j"), d(G, "class", "spectrum-column svelte-m7gf6j"), d(ie, "class", "svelte-m7gf6j"), d(le, "class", "svelte-m7gf6j"), d(q, "class", "table-wrap svelte-m7gf6j"), d(n, "class", "svelte-m7gf6j"), se.disabled = Ae = /*page*/
      e[6] === 0, d(se, "class", "svelte-m7gf6j"), d(ee, "type", "number"), d(ee, "min", "1"), d(
        ee,
        "max",
        /*pageCount*/
        e[9]
      ), ee.value = Me = /*page*/
      e[6] + 1, d(ee, "class", "svelte-m7gf6j"), d(ve, "class", "svelte-m7gf6j"), he.disabled = Ie = /*page*/
      e[6] >= /*pageCount*/
      e[9] - 1, d(he, "class", "svelte-m7gf6j"), d(de, "class", "page-controls svelte-m7gf6j"), d(ye, "class", "svelte-m7gf6j"), d(ue, "class", "pagination svelte-m7gf6j"), d(
        l,
        "id",
        /*elem_id*/
        e[3]
      ), d(l, "class", Le = "msentity-viewer " + /*elem_classes*/
      e[4].join(" ") + " svelte-m7gf6j"), ut(
        l,
        "invisible",
        /*visible*/
        e[2] === "hidden"
      );
    },
    m(a, b) {
      _e(a, l, b), o(l, t), o(t, s), X && X.m(s, null), o(s, i), o(i, h), o(i, j), o(i, _), o(i, m), o(i, c), o(i, w), o(i, Y), o(t, J), o(J, P), o(P, T), o(P, k), o(k, A), o(A, Q), o(A, L);
      for (let D = 0; D < R.length; D += 1)
        R[D] && R[D].m(k, null);
      o(J, C), o(C, K), o(C, B), rt(
        B,
        /*query*/
        e[5]
      ), o(l, ge), o(l, q), o(q, le), o(le, r), o(r, S), o(S, G);
      for (let D = 0; D < U.length; D += 1)
        U[D] && U[D].m(S, null);
      o(le, ie);
      for (let D = 0; D < F.length; D += 1)
        F[D] && F[D].m(ie, null);
      O && O.m(ie, null), o(l, Se), o(l, ue), o(ue, n), o(n, W), o(n, oe), o(n, $), o(n, re), o(n, ke), o(ue, de), o(de, se), o(se, Ee), o(de, ve), o(ve, ee), o(ve, Be), o(ve, Ne), o(de, he), o(he, qe), o(ue, ye), o(ye, ze), o(ye, Re), Ue || (Ze = [
        me(
          Q,
          "change",
          /*change_handler*/
          e[23]
        ),
        me(
          B,
          "input",
          /*input1_input_handler*/
          e[25]
        ),
        me(
          B,
          "input",
          /*input_handler*/
          e[26]
        ),
        me(
          se,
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
    p(a, b) {
      var D;
      if (/*label*/
      a[1] ? X ? X.p(a, b) : (X = pt(a), X.c(), X.m(s, i)) : X && (X.d(1), X = null), b[0] & /*rows*/
      256 && u !== (u = /*rows*/
      a[8].length.toLocaleString() + "") && te(h, u), b[0] & /*selectedColumns*/
      4096 && M !== (M = /*selectedColumns*/
      a[12].length + "") && te(_, M), b[0] & /*columns*/
      128 && y !== (y = /*columns*/
      a[7].length + "") && te(c, y), b[0] & /*value*/
      1 && E !== (E = /*value*/
      (D = a[0]) != null && D.description ? ` · ${/*value*/
      a[0].description}` : "") && te(Y, E), b[0] & /*selectedColumns, columns*/
      4224 && V !== (V = /*selectedColumns*/
      a[12].length === /*columns*/
      a[7].length) && (Q.checked = V), b[0] & /*columns, selectedColumns, toggleColumn*/
      36992) {
        xe = pe(
          /*columns*/
          a[7]
        );
        let f;
        for (f = 0; f < xe.length; f += 1) {
          const H = gt(a, xe, f);
          R[f] ? R[f].p(H, b) : (R[f] = _t(H), R[f].c(), R[f].m(k, null));
        }
        for (; f < R.length; f += 1)
          R[f].d(1);
        R.length = xe.length;
      }
      if (b[0] & /*query*/
      32 && B.value !== /*query*/
      a[5] && rt(
        B,
        /*query*/
        a[5]
      ), b[0] & /*selectedColumns*/
      4096) {
        we = pe(
          /*selectedColumns*/
          a[12]
        );
        let f;
        for (f = 0; f < we.length; f += 1) {
          const H = mt(a, we, f);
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
          a[13]
        );
        let f;
        for (f = 0; f < fe.length; f += 1) {
          const H = ht(a, fe, f);
          F[f] ? F[f].p(H, b) : (F[f] = Et(H), F[f].c(), F[f].m(ie, null));
        }
        for (; f < F.length; f += 1)
          F[f].d(1);
        F.length = fe.length, !fe.length && O ? O.p(a, b) : fe.length ? O && (O.d(1), O = null) : (O = yt(a), O.c(), O.m(ie, null));
      }
      b[0] & /*filteredRows, page, effectivePageSize*/
      3136 && z !== (z = /*filteredRows*/
      (a[11].length ? (
        /*page*/
        a[6] * /*effectivePageSize*/
        a[10] + 1
      ) : 0) + "") && te(W, z), b[0] & /*page, effectivePageSize, filteredRows*/
      3136 && Z !== (Z = Math.min(
        /*page*/
        (a[6] + 1) * /*effectivePageSize*/
        a[10],
        /*filteredRows*/
        a[11].length
      ) + "") && te($, Z), b[0] & /*filteredRows*/
      2048 && ne !== (ne = /*filteredRows*/
      a[11].length + "") && te(ke, ne), b[0] & /*page*/
      64 && Ae !== (Ae = /*page*/
      a[6] === 0) && (se.disabled = Ae), b[0] & /*pageCount*/
      512 && d(
        ee,
        "max",
        /*pageCount*/
        a[9]
      ), b[0] & /*page*/
      64 && Me !== (Me = /*page*/
      a[6] + 1) && ee.value !== Me && (ee.value = Me), b[0] & /*pageCount*/
      512 && te(
        Ne,
        /*pageCount*/
        a[9]
      ), b[0] & /*page, pageCount*/
      576 && Ie !== (Ie = /*page*/
      a[6] >= /*pageCount*/
      a[9] - 1) && (he.disabled = Ie), b[0] & /*effectivePageSize*/
      1024 && te(
        ze,
        /*effectivePageSize*/
        a[10]
      ), b[0] & /*elem_id*/
      8 && d(
        l,
        "id",
        /*elem_id*/
        a[3]
      ), b[0] & /*elem_classes*/
      16 && Le !== (Le = "msentity-viewer " + /*elem_classes*/
      a[4].join(" ") + " svelte-m7gf6j") && d(l, "class", Le), b[0] & /*elem_classes, visible*/
      20 && ut(
        l,
        "invisible",
        /*visible*/
        a[2] === "hidden"
      );
    },
    d(a) {
      a && g(l), X && X.d(), Pe(R, a), Pe(U, a), Pe(F, a), O && O.d(), Ue = !1, jt(Ze);
    }
  };
}
function pt(e) {
  let l, t;
  return {
    c() {
      l = p("div"), t = I(
        /*label*/
        e[1]
      ), this.h();
    },
    l(s) {
      l = v(s, "DIV", { class: !0 });
      var i = x(l);
      t = N(
        i,
        /*label*/
        e[1]
      ), i.forEach(g), this.h();
    },
    h() {
      d(l, "class", "label svelte-m7gf6j");
    },
    m(s, i) {
      _e(s, l, i), o(l, t);
    },
    p(s, i) {
      i[0] & /*label*/
      2 && te(
        t,
        /*label*/
        s[1]
      );
    },
    d(s) {
      s && g(l);
    }
  };
}
function _t(e) {
  let l, t, s, i = (
    /*c*/
    e[39] + ""
  ), u, h, j;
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
      l = p("label"), t = p("input"), u = I(i), this.h();
    },
    l(_) {
      l = v(_, "LABEL", { class: !0 });
      var m = x(l);
      t = v(m, "INPUT", { type: !0, class: !0 }), u = N(m, i), m.forEach(g), this.h();
    },
    h() {
      d(t, "type", "checkbox"), t.checked = s = /*selectedColumns*/
      e[12].includes(
        /*c*/
        e[39]
      ), d(t, "class", "svelte-m7gf6j"), d(l, "class", "svelte-m7gf6j");
    },
    m(_, m) {
      _e(_, l, m), o(l, t), o(l, u), h || (j = me(t, "change", M), h = !0);
    },
    p(_, m) {
      e = _, m[0] & /*selectedColumns, columns*/
      4224 && s !== (s = /*selectedColumns*/
      e[12].includes(
        /*c*/
        e[39]
      )) && (t.checked = s), m[0] & /*columns*/
      128 && i !== (i = /*c*/
      e[39] + "") && te(u, i);
    },
    d(_) {
      _ && g(l), h = !1, j();
    }
  };
}
function bt(e) {
  let l, t = (
    /*c*/
    e[39] + ""
  ), s;
  return {
    c() {
      l = p("th"), s = I(t), this.h();
    },
    l(i) {
      l = v(i, "TH", { class: !0 });
      var u = x(l);
      s = N(u, t), u.forEach(g), this.h();
    },
    h() {
      d(l, "class", "svelte-m7gf6j");
    },
    m(i, u) {
      _e(i, l, u), o(l, s);
    },
    p(i, u) {
      u[0] & /*selectedColumns*/
      4096 && t !== (t = /*c*/
      i[39] + "") && te(s, t);
    },
    d(i) {
      i && g(l);
    }
  };
}
function yt(e) {
  let l, t, s, i;
  return {
    c() {
      l = p("tr"), t = p("td"), s = I("No spectra match this search."), this.h();
    },
    l(u) {
      l = v(u, "TR", {});
      var h = x(l);
      t = v(h, "TD", { colspan: !0, class: !0 });
      var j = x(t);
      s = N(j, "No spectra match this search."), j.forEach(g), h.forEach(g), this.h();
    },
    h() {
      d(t, "colspan", i = /*selectedColumns*/
      e[12].length + 1), d(t, "class", "empty svelte-m7gf6j");
    },
    m(u, h) {
      _e(u, l, h), o(l, t), o(t, s);
    },
    p(u, h) {
      h[0] & /*selectedColumns*/
      4096 && i !== (i = /*selectedColumns*/
      u[12].length + 1) && d(t, "colspan", i);
    },
    d(u) {
      u && g(l);
    }
  };
}
function kt(e) {
  var u;
  let l, t = (
    /*display*/
    e[14](
      /*item*/
      (u = e[36].row) == null ? void 0 : u[
        /*c*/
        e[39]
      ]
    ) + ""
  ), s, i;
  return {
    c() {
      l = p("td"), s = I(t), this.h();
    },
    l(h) {
      l = v(h, "TD", { title: !0, class: !0 });
      var j = x(l);
      s = N(j, t), j.forEach(g), this.h();
    },
    h() {
      var h;
      d(l, "title", i = /*display*/
      e[14](
        /*item*/
        (h = e[36].row) == null ? void 0 : h[
          /*c*/
          e[39]
        ]
      )), d(l, "class", "svelte-m7gf6j");
    },
    m(h, j) {
      _e(h, l, j), o(l, s);
    },
    p(h, j) {
      var M, _;
      j[0] & /*pageRows, selectedColumns*/
      12288 && t !== (t = /*display*/
      h[14](
        /*item*/
        (M = h[36].row) == null ? void 0 : M[
          /*c*/
          h[39]
        ]
      ) + "") && te(s, t), j[0] & /*pageRows, selectedColumns*/
      12288 && i !== (i = /*display*/
      h[14](
        /*item*/
        (_ = h[36].row) == null ? void 0 : _[
          /*c*/
          h[39]
        ]
      )) && d(l, "title", i);
    },
    d(h) {
      h && g(l);
    }
  };
}
function Et(e) {
  let l, t, s, i, u, h, j, M;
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
  for (let c = 0; c < m.length; c += 1)
    y[c] = kt(ft(e, m, c));
  return {
    c() {
      l = p("tr"), t = p("td"), s = p("button"), i = ct("svg"), u = ct("path");
      for (let c = 0; c < y.length; c += 1)
        y[c].c();
      this.h();
    },
    l(c) {
      l = v(c, "TR", {});
      var w = x(l);
      t = v(w, "TD", { class: !0 });
      var E = x(t);
      s = v(E, "BUTTON", { class: !0, title: !0 });
      var Y = x(s);
      i = at(Y, "svg", { viewBox: !0, class: !0 });
      var J = x(i);
      u = at(J, "path", { d: !0 }), x(u).forEach(g), J.forEach(g), Y.forEach(g), E.forEach(g);
      for (let P = 0; P < y.length; P += 1)
        y[P].l(w);
      w.forEach(g), this.h();
    },
    h() {
      d(u, "d", "M2 19h24M4 18V13m4 5V7m4 11v-4m4 4V3m4 15V9m4 9v-7"), d(i, "viewBox", "0 0 28 22"), d(i, "class", "svelte-m7gf6j"), d(s, "class", "spectrum-button svelte-m7gf6j"), d(s, "title", h = `Open spectrum ${/*item*/
      e[36].index + 1}`), d(t, "class", "spectrum-column svelte-m7gf6j");
    },
    m(c, w) {
      _e(c, l, w), o(l, t), o(t, s), o(s, i), o(i, u);
      for (let E = 0; E < y.length; E += 1)
        y[E] && y[E].m(l, null);
      j || (M = me(s, "click", _), j = !0);
    },
    p(c, w) {
      if (e = c, w[0] & /*pageRows*/
      8192 && h !== (h = `Open spectrum ${/*item*/
      e[36].index + 1}`) && d(s, "title", h), w[0] & /*display, pageRows, selectedColumns*/
      28672) {
        m = pe(
          /*selectedColumns*/
          e[12]
        );
        let E;
        for (E = 0; E < m.length; E += 1) {
          const Y = ft(e, m, E);
          y[E] ? y[E].p(Y, w) : (y[E] = kt(Y), y[E].c(), y[E].m(l, null));
        }
        for (; E < y.length; E += 1)
          y[E].d(1);
        y.length = m.length;
      }
    },
    d(c) {
      c && g(l), Pe(y, c), j = !1, M();
    }
  };
}
function Mt(e) {
  let l, t = (
    /*visible*/
    e[2] !== !1 && vt(e)
  );
  return {
    c() {
      t && t.c(), l = it();
    },
    l(s) {
      t && t.l(s), l = it();
    },
    m(s, i) {
      t && t.m(s, i), _e(s, l, i);
    },
    p(s, i) {
      /*visible*/
      s[2] !== !1 ? t ? t.p(s, i) : (t = vt(s), t.c(), t.m(l.parentNode, l)) : t && (t.d(1), t = null);
    },
    i: ot,
    o: ot,
    d(s) {
      s && g(l), t && t.d(s);
    }
  };
}
function Tt(e, l) {
  const t = Array.isArray(l.mz) ? l.mz.map(Number) : [], s = Array.isArray(l.intensity) ? l.intensity.map(Number) : [], i = t.map((L, C) => {
    var K;
    return {
      x: L,
      y: (K = s[C]) !== null && K !== void 0 ? K : 0,
      index: C
    };
  }).filter((L) => Number.isFinite(L.x) && Number.isFinite(L.y)), u = e.document.querySelector("#plot-root"), h = e.document.querySelector("#peak-body"), j = e.document.querySelector("#reset-zoom");
  if (!u || !h || !j) return;
  const M = 900, _ = 540, m = 72, y = 32, c = 30, w = 62, E = i.length ? Math.min(...i.map((L) => L.x)) : 0, Y = i.length ? Math.max(...i.map((L) => L.x)) : 1, J = Math.max(1, Y - E), P = [Math.max(0, E - J * 0.03), Y + J * 0.06];
  let T = [...P], ae = null, k = null, A = null;
  const Q = (L) => {
    var C;
    ae = L, V(), (C = e.document.querySelector(`[data-row="${L}"]`)) === null || C === void 0 || C.scrollIntoView({ block: "nearest" });
  }, V = () => {
    const L = i.filter((r) => r.x >= T[0] && r.x <= T[1]), C = Math.max(1, ...L.map((r) => Math.max(0, r.y))) * 1.08, K = (r) => m + (r - T[0]) / (T[1] - T[0]) * (M - m - y), be = (r) => _ - w - Math.max(0, r) / C * (_ - c - w);
    let B = "";
    for (let r = 0; r <= 5; r++) {
      const S = m + r / 5 * (M - m - y), G = c + r / 5 * (_ - c - w);
      B += `<line x1="${S}" y1="${c}" x2="${S}" y2="${_ - w}" class="grid"/><text x="${S}" y="${_ - w + 26}" text-anchor="middle">${(T[0] + r / 5 * (T[1] - T[0])).toFixed(1)}</text><line x1="${m}" y1="${G}" x2="${M - y}" y2="${G}" class="grid"/><text x="${m - 10}" y="${G + 4}" text-anchor="end">${(C * (1 - r / 5)).toFixed(C < 10 ? 1 : 0)}</text>`;
    }
    const ge = L.map((r) => `<line data-peak="${r.index}" x1="${K(r.x)}" y1="${_ - w}" x2="${K(r.x)}" y2="${be(r.y)}" class="peak ${ae === r.index ? "selected" : ""}"><title>m/z ${r.x} · intensity ${r.y}</title></line>`).join("");
    u.innerHTML = `<svg id="spectrum-svg" viewBox="0 0 ${M} ${_}"><style>text{font:13px system-ui;fill:#667085}.grid{stroke:#e4e7ec}.peak{stroke:#7c3aed;stroke-width:2;cursor:pointer}.peak:hover,.peak.selected{stroke:#e11d48;stroke-width:4}.axis{stroke:#344054;stroke-width:1.5}.axis-title{font-weight:600;fill:#344054}.selection{fill:#7c3aed22;stroke:#7c3aed;stroke-dasharray:5 3;pointer-events:none}</style>${B}<line x1="${m}" y1="${_ - w}" x2="${M - y}" y2="${_ - w}" class="axis"/><line x1="${m}" y1="${c}" x2="${m}" y2="${_ - w}" class="axis"/>${ge}<rect id="drag-box" x="${m}" y="${c}" width="0" height="${_ - c - w}" class="selection"/><text x="${(m + M - y) / 2}" y="${_ - 12}" text-anchor="middle" class="axis-title">m/z</text><text transform="translate(17 ${(c + _ - w) / 2}) rotate(-90)" text-anchor="middle" class="axis-title">Intensity</text></svg>`, h.innerHTML = i.map((r) => `<tr data-row="${r.index}" class="${ae === r.index ? "selected" : ""}"><td><button data-button="${r.index}">${r.x.toFixed(5)}</button></td><td>${r.y.toLocaleString()}</td></tr>`).join(""), u.querySelectorAll("[data-peak]").forEach((r) => r.addEventListener("click", (S) => {
      S.stopPropagation(), Q(Number(r.dataset.peak));
    })), h.querySelectorAll("[data-button]").forEach((r) => r.addEventListener("click", () => Q(Number(r.dataset.button))));
    const q = u.querySelector("#spectrum-svg");
    if (!q) return;
    const le = (r) => {
      const S = q.getBoundingClientRect();
      return Math.min(M - y, Math.max(m, (r.clientX - S.left) / S.width * M));
    };
    q.addEventListener("pointerdown", (r) => {
      k = le(r), A = k, q.setPointerCapture(r.pointerId);
    }), q.addEventListener("pointermove", (r) => {
      if (k === null) return;
      A = le(r);
      const S = q.querySelector("#drag-box");
      S && (S.setAttribute("x", String(Math.min(k, A))), S.setAttribute("width", String(Math.abs(A - k))));
    }), q.addEventListener("pointerup", () => {
      const r = k !== null && A !== null && Math.abs(A - k) > 8;
      if (r) {
        const S = (G) => T[0] + (G - m) / (M - m - y) * (T[1] - T[0]);
        T = [S(Math.min(k, A)), S(Math.max(k, A))];
      }
      if (k = null, A = null, r) V();
      else {
        const S = q.querySelector("#drag-box");
        S == null || S.setAttribute("width", "0");
      }
    });
  };
  j.onclick = () => {
    T = [...P], k = null, A = null, V();
  }, V();
}
function At(e, l, t) {
  let s, i, u, h, j, M, _, m, y, { value: c = null } = l, { page_size: w = 20 } = l, { label: E = "MS Entity Dataset" } = l, { visible: Y = !0 } = l, { elem_id: J = "" } = l, { elem_classes: P = [] } = l, { gradio: T = void 0 } = l, ae = "", k = 0, A = [], Q = "", V = null;
  const L = (n) => String(n ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"), C = (n) => n == null ? "—" : typeof n == "object" ? JSON.stringify(n) : String(n), K = (n, z) => {
    var W, oe, Z, $, re, ne;
    return String((ne = (re = ($ = (Z = (oe = (W = n == null ? void 0 : n.Name) !== null && W !== void 0 ? W : n == null ? void 0 : n.name) !== null && oe !== void 0 ? oe : n == null ? void 0 : n.TITLE) !== null && Z !== void 0 ? Z : n == null ? void 0 : n.Title) !== null && $ !== void 0 ? $ : n == null ? void 0 : n.ID) !== null && re !== void 0 ? re : n == null ? void 0 : n.id) !== null && ne !== void 0 ? ne : `Spectrum ${z + 1}`);
  };
  function be(n) {
    t(12, A = A.includes(n) ? A.filter((z) => z !== n) : s.filter((z) => z === n || A.includes(z)));
  }
  function B(n) {
    const z = Number.parseInt(n, 10);
    Number.isFinite(z) && t(6, k = Math.min(m, Math.max(1, z)) - 1);
  }
  function ge(n) {
    var z, W, oe, Z;
    const $ = (z = h[n]) !== null && z !== void 0 ? z : { mz: [], intensity: [] }, re = (W = u[n]) !== null && W !== void 0 ? W : {};
    if ((!V || V.closed) && (V = window.open("", "msentity-spectrum-viewer", "popup=yes,width=1280,height=760,resizable=yes,scrollbars=yes")), !V) return;
    const ne = K(re, n), ke = s.map((Ee) => `<div><dt>${L(Ee)}</dt><dd>${L(C(re[Ee]))}</dd></div>`).join("");
    V.document.body.innerHTML = `<main><header><div><span class="eyebrow">MSENTITY · SPECTRUM ${n + 1}</span><h1>${L(ne)}</h1></div><div class="actions"><span>${(Z = (oe = $ == null ? void 0 : $.mz) === null || oe === void 0 ? void 0 : oe.length) !== null && Z !== void 0 ? Z : 0} peaks</span><button id="reset-zoom">Reset zoom</button></div></header><div class="workspace"><section class="plot" id="plot-root"></section><aside><h2>Peaks</h2><div class="peak-scroll"><table><thead><tr><th>m/z</th><th>Intensity</th></tr></thead><tbody id="peak-body"></tbody></table></div></aside></div><section class="metadata"><h2>Metadata</h2><dl>${ke}</dl></section></main>`;
    const de = V.document.createElement("style");
    de.textContent = "*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#101828;font-family:Inter,system-ui,sans-serif}main{max-width:1380px;margin:auto;padding:28px}header{display:flex;align-items:end;justify-content:space-between;margin-bottom:18px}.eyebrow{font-size:12px;font-weight:700;letter-spacing:.1em;color:#7c3aed}h1{margin:5px 0 0;font-size:26px}h2{font-size:16px;margin:0 0 12px}.actions{display:flex;gap:12px;align-items:center;color:#667085}.actions button{border:1px solid #d0d5dd;border-radius:8px;background:white;padding:7px 11px;cursor:pointer}.workspace{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:16px}.plot,aside,.metadata{background:white;border:1px solid #e4e7ec;border-radius:14px;box-shadow:0 1px 3px #10182812}.plot{padding:8px;touch-action:none}.plot svg{display:block;width:100%;height:auto;user-select:none}aside{padding:16px;min-width:0}.peak-scroll{max-height:535px;overflow:auto}table{width:100%;border-collapse:collapse;font-size:12px}th{position:sticky;top:0;background:#fff;text-align:right;padding:6px;border-bottom:1px solid #e4e7ec}td{text-align:right;padding:3px 6px;border-bottom:1px solid #f2f4f7}td button{width:100%;border:0;background:none;color:#6941c6;text-align:right;cursor:pointer;padding:3px}tr:hover,tr.selected{background:#fff1f2}tr.selected button{color:#e11d48;font-weight:700}.metadata{padding:18px;margin-top:16px}.metadata dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:0}.metadata dt{font-size:12px;color:#667085}.metadata dd{margin:0;overflow-wrap:anywhere}@media(max-width:850px){main{padding:14px}.workspace{grid-template-columns:1fr}.peak-scroll{max-height:260px}header{align-items:start;flex-direction:column}}";
    const se = V.document.createElement("title");
    se.textContent = `${ne} · Mass spectrum`, V.document.head.replaceChildren(se, de), Tt(V, $), V.focus(), T == null || T.dispatch("select", { index: n, metadata: re });
  }
  const q = (n) => t(12, A = n.currentTarget.checked ? [...s] : []), le = (n) => be(n);
  function r() {
    ae = this.value, t(5, ae);
  }
  const S = () => {
    t(6, k = 0);
  }, G = (n) => ge(n.index), Te = () => t(6, k--, k), ie = (n) => B(n.currentTarget.value), Se = (n) => n.key === "Enter" && B(n.currentTarget.value), ue = () => t(6, k++, k);
  return e.$$set = (n) => {
    "value" in n && t(0, c = n.value), "page_size" in n && t(18, w = n.page_size), "label" in n && t(1, E = n.label), "visible" in n && t(2, Y = n.visible), "elem_id" in n && t(3, J = n.elem_id), "elem_classes" in n && t(4, P = n.elem_classes), "gradio" in n && t(19, T = n.gradio);
  }, e.$$.update = () => {
    e.$$.dirty[0] & /*value*/
    1 && t(7, s = Array.isArray(c == null ? void 0 : c.columns) ? c.columns.map(String) : []), e.$$.dirty[0] & /*columns*/
    128 && t(22, i = JSON.stringify(s)), e.$$.dirty[0] & /*nextColumnsKey, columnsKey, columns*/
    5243008 && i !== Q && (t(20, Q = i), t(12, A = [...s]), t(6, k = 0)), e.$$.dirty[0] & /*value*/
    1 && t(8, u = Array.isArray(c == null ? void 0 : c.rows) ? c.rows : []), e.$$.dirty[0] & /*value*/
    1 && (h = Array.isArray(c == null ? void 0 : c.spectra) ? c.spectra : []), e.$$.dirty[0] & /*page_size*/
    262144 && t(10, j = Number.isInteger(w) && w > 0 ? w : 20), e.$$.dirty[0] & /*query*/
    32 && t(21, M = ae.trim().toLocaleLowerCase()), e.$$.dirty[0] & /*rows, normalizedQuery, columns*/
    2097536 && t(11, _ = u.map((n, z) => ({ row: n, index: z })).filter(({ row: n }) => !M || s.some((z) => {
      var W;
      return String((W = n == null ? void 0 : n[z]) !== null && W !== void 0 ? W : "").toLocaleLowerCase().includes(M);
    }))), e.$$.dirty[0] & /*filteredRows, effectivePageSize*/
    3072 && t(9, m = Math.max(1, Math.ceil(_.length / j))), e.$$.dirty[0] & /*page, pageCount*/
    576 && k >= m && t(6, k = m - 1), e.$$.dirty[0] & /*filteredRows, page, effectivePageSize*/
    3136 && t(13, y = _.slice(k * j, (k + 1) * j));
  }, [
    c,
    E,
    Y,
    J,
    P,
    ae,
    k,
    s,
    u,
    m,
    j,
    _,
    A,
    y,
    C,
    be,
    B,
    ge,
    w,
    T,
    Q,
    M,
    i,
    q,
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
class Nt extends xt {
  constructor(l) {
    super(), wt(
      this,
      l,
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
export {
  Nt as default
};
