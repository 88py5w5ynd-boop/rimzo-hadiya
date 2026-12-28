/* لحظة — منطق المتجر */

(function () {
  "use strict";

  var CART_KEY = "lahza_cart_v1";
  var WA_BASE = "https://wa.me/" + STORE.phone;

  /* ---------- أدوات ---------- */
  function el(id) { return document.getElementById(id); }
  function num(n) { return n.toLocaleString("en-US"); }
  function moneyHTML(n) {
    return '<span class="num">' + num(n) + '</span> <span class="cur">' + STORE.currency + "</span>";
  }
  function moneyText(n) { return num(n) + " " + STORE.currency; }
  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function catName(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name;
    return "";
  }
  function waLink(text) { return WA_BASE + "?text=" + encodeURIComponent(text); }

  /* ---------- السلة ---------- */
  function readCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (it) { return it && productById(it.id) && it.qty > 0; });
    } catch (e) { return []; }
  }
  function writeCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
    updateBadge();
  }
  function cartCount() {
    return readCart().reduce(function (s, it) { return s + it.qty; }, 0);
  }
  function cartSubtotal() {
    return readCart().reduce(function (s, it) {
      var p = productById(it.id);
      return s + (p ? p.price * it.qty : 0);
    }, 0);
  }
  function addToCart(id, qty, note) {
    var items = readCart();
    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) {
        items[i].qty += qty;
        if (note) items[i].note = note;
        found = true;
        break;
      }
    }
    if (!found) items.push({ id: id, qty: qty, note: note || "" });
    writeCart(items);
  }
  function setQty(id, qty) {
    var items = readCart();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) {
        items[i].qty = qty;
        if (items[i].qty < 1) items.splice(i, 1);
        break;
      }
    }
    writeCart(items);
  }
  function removeItem(id) {
    writeCart(readCart().filter(function (it) { return it.id !== id; }));
  }
  function deliveryFee(subtotal) {
    if (subtotal <= 0) return 0;
    return subtotal >= STORE.freeFrom ? 0 : STORE.delivery;
  }

  function updateBadge() {
    var b = el("cartCount");
    if (!b) return;
    var c = cartCount();
    b.textContent = num(c);
    if (c > 0) { b.hidden = false; } else { b.hidden = true; }
  }

  /* ---------- توست ---------- */
  var toastTimer;
  function toast(msg) {
    var t = el("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------- الهيدر ---------- */
  function initHeader() {
    var h = el("siteHeader");
    if (!h) return;
    function onScroll() {
      if (window.scrollY > 12) h.classList.add("scrolled");
      else h.classList.remove("scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- حركة الظهور ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- الرئيسية ---------- */
  function cardHTML(p) {
    return '<a class="card reveal" href="product.html?id=' + p.id + '">' +
      '<div class="card-media">' +
        (p.badge ? '<span class="badge">' + p.badge + "</span>" : "") +
        '<img src="assets/img/' + p.img + '" alt="' + p.name + '">' +
      "</div>" +
      '<div class="card-body">' +
        '<span class="card-cat">' + catName(p.cat) + "</span>" +
        '<span class="card-name">' + p.name + "</span>" +
        '<span class="card-price">' + moneyHTML(p.price) + "</span>" +
      "</div></a>";
  }

  function renderHome() {
    var rail = el("catRail");
    if (rail) {
      rail.innerHTML = CATS.map(function (c) {
        return '<a class="cat" href="#shop" data-cat="' + c.id + '">' +
          '<img src="assets/img/' + c.img + '" alt="' + c.name + '">' +
          "<small>" + c.note + "</small><span>" + c.name + "</span></a>";
      }).join("");
      rail.addEventListener("click", function (e) {
        var a = e.target.closest("[data-cat]");
        if (!a) return;
        setFilter(a.getAttribute("data-cat"));
      });
    }

    var chips = el("chips");
    var grid = el("productGrid");
    if (!grid) return;
    var current = "all";

    var chipData = [{ id: "all", name: "الكل" }].concat(CATS.map(function (c) {
      return { id: c.id, name: c.name };
    }));

    function paint() {
      if (chips) {
        chips.innerHTML = chipData.map(function (c) {
          return '<button class="chip' + (c.id === current ? " on" : "") + '" type="button" role="tab" aria-selected="' +
            (c.id === current) + '" data-cat="' + c.id + '">' + c.name + "</button>";
        }).join("");
      }
      var list = PRODUCTS.filter(function (p) { return current === "all" || p.cat === current; });
      grid.innerHTML = list.map(cardHTML).join("");
      initReveal();
    }

    function setFilter(id) {
      current = id;
      paint();
      var shop = el("shop");
      if (shop && window.scrollY > 40) shop.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setFilter = setFilter;

    if (chips) {
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        setFilter(b.getAttribute("data-cat"));
      });
    }
    paint();

    var occ = el("occList");
    if (occ) {
      occ.innerHTML = OCCASIONS.map(function (o) {
        var msg = "مساء الخير، عايز أجهز هدية لمناسبة " + o.name + ".";
        return '<a class="occ" href="' + waLink(msg) + '" target="_blank" rel="noopener">' +
          '<span class="n">' + o.n + "</span>" +
          '<span class="t">' + o.name + "</span>" +
          '<span class="d">' + o.d + "</span>" +
          '<span class="arrow">←</span></a>';
      }).join("");
    }
  }

  /* ---------- صفحة المنتج ---------- */
  function renderProduct() {
    var root = el("pdp");
    if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = productById(id) || PRODUCTS[0];

    document.title = p.name + " | لحظة";
    var crumbs = el("pdpCrumbs");
    if (crumbs) {
      crumbs.innerHTML = '<a href="index.html">الرئيسية</a><i>›</i>' +
        '<a href="index.html#shop">' + catName(p.cat) + "</a><i>›</i><span>" + p.name + "</span>";
    }

    root.innerHTML =
      '<div class="pdp-media">' +
        (p.badge ? '<span class="badge">' + p.badge + "</span>" : "") +
        '<img src="assets/img/' + p.img + '" alt="' + p.name + '">' +
      "</div>" +
      '<div class="pdp-body">' +
        '<span class="pdp-cat">' + catName(p.cat) + "</span>" +
        "<h1>" + p.name + "</h1>" +
        '<p class="pdp-short">' + p.short + "</p>" +
        '<div class="pdp-price">' + moneyHTML(p.price) + "</div>" +
        '<div class="pdp-sep"></div>' +
        '<div class="field">' +
          '<label for="cardNote">كلام الكارت (اختياري)</label>' +
          '<textarea id="cardNote" maxlength="160" placeholder="اكتب اللي تحبه وهنكتبه بخط إيد على الكارت"></textarea>' +
          '<div class="hint">لو سيبتها فاضية، بنبعت كارت فاضي وتكتبه انت.</div>' +
        "</div>" +
        '<div class="pdp-row">' +
          '<span class="lbl">الكمية</span>' +
          '<div class="qty">' +
            '<button type="button" id="qMinus" aria-label="تقليل الكمية">−</button>' +
            '<output id="qVal">1</output>' +
            '<button type="button" id="qPlus" aria-label="زيادة الكمية">+</button>' +
          "</div>" +
        "</div>" +
        '<div class="pdp-actions">' +
          '<button class="btn" type="button" id="addBtn">ضيف للسلة</button>' +
          '<a class="btn ghost" id="waBtn" href="#" target="_blank" rel="noopener">اطلب على واتساب</a>' +
        "</div>" +
        '<div class="accordion">' +
          "<details open><summary>المحتويات<span class=\"plus\">+</span></summary><div class=\"a\"><ul>" +
            p.contents.map(function (c) { return "<li>" + c + "</li>"; }).join("") +
          "</ul></div></details>" +
          '<details><summary>التغليف والتوصيل<span class="plus">+</span></summary><div class="a">' +
            "بنغلفها بإيد في بوكس أسود وشريطة ذهبي، وبنكتب الكارت قبل ما نقفل البوكس. التوصيل داخل الإسكندرية في نفس اليوم لو اتأكد قبل 4 العصر، وباقي المحافظات يوم إلى يومين." +
          "</div></details>" +
          '<details><summary>الدفع<span class="plus">+</span></summary><div class="a">' +
            "إنستاباي أو فودافون كاش على 01285877968، أو كاش عند الاستلام. بنأكد الطلب معاك على واتساب قبل التنفيذ." +
          "</div></details>" +
        "</div>" +
      "</div>";

    var qty = 1;
    var qVal = el("qVal");
    el("qMinus").addEventListener("click", function () {
      if (qty > 1) { qty--; qVal.textContent = qty; updateWa(); }
    });
    el("qPlus").addEventListener("click", function () {
      if (qty < 20) { qty++; qVal.textContent = qty; updateWa(); }
    });

    function noteText() {
      var n = el("cardNote") ? el("cardNote").value.trim() : "";
      return n;
    }
    function updateWa() {
      var msg = "مساء الخير، عايز أطلب من لحظة:\n" +
        "• " + p.name + " × " + qty + " — " + moneyText(p.price * qty) +
        (noteText() ? "\nكارت: " + noteText() : "") +
        "\n\nالإجمالي قبل التوصيل: " + moneyText(p.price * qty);
      var a = el("waBtn");
      if (a) a.href = waLink(msg);
    }
    var note = el("cardNote");
    if (note) note.addEventListener("input", updateWa);
    updateWa();

    el("addBtn").addEventListener("click", function () {
      addToCart(p.id, qty, noteText());
      toast("اتضافت للسلة");
    });
    var bar = document.querySelector(".buybar");
    if (bar) {
      var syncBar = function () {
        var r = el("addBtn").getBoundingClientRect();
        bar.classList.toggle("show", r.bottom < 8);
      };
      syncBar();
      window.addEventListener("scroll", syncBar, { passive: true });
      window.addEventListener("resize", syncBar);
    }
    var barAdd = el("barAdd");
    if (barAdd) {
      barAdd.addEventListener("click", function () {
        addToCart(p.id, qty, noteText());
        toast("اتضافت للسلة");
      });
    }
    var barPrice = el("barPrice");
    if (barPrice) barPrice.innerHTML = moneyHTML(p.price);

    var rel = el("relatedGrid");
    if (rel) {
      var others = PRODUCTS.filter(function (x) { return x.id !== p.id; });
      var picks = others.filter(function (x) { return x.cat === p.cat; });
      others.forEach(function (x) { if (picks.length < 4 && picks.indexOf(x) < 0) picks.push(x); });
      rel.innerHTML = picks.slice(0, 4).map(cardHTML).join("");
      initReveal();
    }
  }

  /* ---------- صفحة السلة ---------- */
  function renderCart() {
    var wrap = el("cartLines");
    if (!wrap) return;

    function paint() {
      var items = readCart();
      var sub = cartSubtotal();
      var fee = deliveryFee(sub);
      var total = sub + fee;

      if (!items.length) {
        wrap.innerHTML = '<div class="empty">' +
          "<h2>السلة فاضية</h2>" +
          "<p>لسه مفيش هدية في السلة. اختار حاجة من الهدايا وابدأ.</p>" +
          '<a class="btn" href="index.html#shop">شوف الهدايا</a></div>';
      } else {
        wrap.innerHTML = items.map(function (it) {
          var p = productById(it.id);
          return '<div class="cline" data-id="' + p.id + '">' +
            '<div class="cline-media"><img src="assets/img/' + p.img + '" alt="' + p.name + '"></div>' +
            '<div class="cline-main">' +
              '<div class="cline-top">' +
                '<a class="cline-name" href="product.html?id=' + p.id + '">' + p.name + "</a>" +
                '<span class="cline-price">' + moneyHTML(p.price * it.qty) + "</span>" +
              "</div>" +
              (it.note ? '<div class="cline-note">كارت: ' + it.note + "</div>" : "") +
              '<div class="cline-bottom">' +
                '<div class="qty sm">' +
                  '<button type="button" data-act="minus" aria-label="تقليل">−</button>' +
                  "<output>" + it.qty + "</output>" +
                  '<button type="button" data-act="plus" aria-label="زيادة">+</button>' +
                "</div>" +
                '<button class="remove" type="button" data-act="remove">شيلها</button>' +
              "</div>" +
            "</div></div>";
        }).join("");
      }

      var wrapEl = el("orderWrap");
      if (wrapEl) wrapEl.hidden = items.length === 0;
      var countEl = el("cartItemsCount");
      if (countEl) countEl.textContent = items.length ? cartCount() + " قطعة" : "";
      var sumBox = el("sumBox");
      if (sumBox) {
        var freeHint = "";
        if (sub > 0 && fee > 0) {
          freeHint = '<div class="note">فاضل ' + moneyText(STORE.freeFrom - sub) + " والتوصيل يبقى ببلاش.</div>";
        } else if (sub >= STORE.freeFrom) {
          freeHint = '<div class="note">التوصيل ببلاش لأن الطلب فوق ' + moneyText(STORE.freeFrom) + ".</div>";
        }
        sumBox.innerHTML =
          '<div class="sum-row"><span>المجموع</span><b>' + moneyHTML(sub) + "</b></div>" +
          '<div class="sum-row"><span>التوصيل</span><b>' + (fee ? moneyHTML(fee) : "ببلاش") + "</b></div>" +
          '<div class="sum-total"><span>الإجمالي</span><b>' + moneyHTML(total) + "</b></div>" +
          freeHint +
          '<button class="btn block" type="button" id="orderBtn"' + (items.length ? "" : " disabled") + ">ابعت الطلب على واتساب</button>" +
          '<div class="note">الطلب بيتبعت على واتساب، وبنتأكد معاك قبل التنفيذ. الدفع إنستاباي أو فودافون كاش أو كاش عند الاستلام.</div>';
        var ob = el("orderBtn");
        if (ob) ob.addEventListener("click", submitOrder);
      }
      updateBadge();
    }

    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (!b) return;
      var row = b.closest(".cline");
      var id = row.getAttribute("data-id");
      var items = readCart();
      var it = null;
      for (var i = 0; i < items.length; i++) if (items[i].id === id) it = items[i];
      if (!it) return;
      var act = b.getAttribute("data-act");
      if (act === "plus") setQty(id, it.qty + 1);
      if (act === "minus") setQty(id, it.qty - 1);
      if (act === "remove") { removeItem(id); toast("اتشالت من السلة"); }
      paint();
    });

    /* طرق الدفع */
    var payWrap = el("payList");
    var method = "instapay";
    if (payWrap) {
      payWrap.addEventListener("change", function (e) {
        var r = e.target.closest("input[name=pay]");
        if (!r) return;
        method = r.value;
        Array.prototype.forEach.call(payWrap.querySelectorAll(".pay"), function (p) {
          p.classList.toggle("on", p.contains(r));
        });
        var ex = el("payExtra");
        if (ex) {
          ex.classList.toggle("show", method !== "cod");
          ex.querySelectorAll("[data-pay]").forEach(function (n) {
            n.hidden = n.getAttribute("data-pay") !== method;
          });
        }
      });
    }

    var copyBtns = document.querySelectorAll("[data-copy]");
    copyBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(function () { toast("اتنسخ الرقم"); });
        } else {
          var ta = document.createElement("textarea");
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); toast("اتنسخ الرقم"); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    });

    function submitOrder() {
      var name = el("fName"), phone = el("fPhone"), addr = el("fAddr"), notes = el("fNotes");
      var ok = true;
      function check(input, valid) {
        var f = input.closest(".field");
        if (!valid) { f.classList.add("bad"); ok = false; }
        else f.classList.remove("bad");
      }
      check(name, name.value.trim().length >= 2);
      check(phone, /^01[0125][0-9]{8}$/.test(phone.value.replace(/\s|-/g, "")));
      check(addr, addr.value.trim().length >= 8);

      if (!ok) {
        toast("كمّل البيانات الأول");
        var bad = document.querySelector(".field.bad input, .field.bad textarea");
        if (bad) bad.focus();
        return;
      }

      var items = readCart();
      if (!items.length) return;
      var sub = cartSubtotal();
      var fee = deliveryFee(sub);
      var total = sub + fee;
      var payName = method === "instapay" ? "إنستاباي" : method === "vodafone" ? "فودافون كاش" : "كاش عند الاستلام";

      var lines = items.map(function (it) {
        var p = productById(it.id);
        return "• " + p.name + " × " + it.qty + " — " + moneyText(p.price * it.qty) +
          (it.note ? "\n   كارت: " + it.note : "");
      }).join("\n");

      var msg = "طلب جديد من لحظة\n\n" +
        "الاسم: " + name.value.trim() + "\n" +
        "الموبايل: " + phone.value.trim() + "\n" +
        "العنوان: " + addr.value.trim() + "\n" +
        "طريقة الدفع: " + payName + "\n" +
        (notes.value.trim() ? "ملاحظات: " + notes.value.trim() + "\n" : "") +
        "\nالطلب:\n" + lines + "\n\n" +
        "المجموع: " + moneyText(sub) + "\n" +
        "التوصيل: " + (fee ? moneyText(fee) : "ببلاش") + "\n" +
        "الإجمالي: " + moneyText(total);

      window.open(waLink(msg), "_blank", "noopener");
      toast("اتفتح واتساب برسالة الطلب");
    }

    paint();
  }

  /* ---------- منيو الموبايل ---------- */
  function initMenu() {
    var b = el("menuBtn"), m = el("mmenu");
    if (!b || !m) return;
    function close() {
      m.classList.remove("open");
      b.setAttribute("aria-expanded", "false");
    }
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = m.classList.toggle("open");
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    m.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("click", function (e) {
      if (!m.contains(e.target) && !b.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initMenu();
    updateBadge();
    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    if (page === "product") renderProduct();
    if (page === "cart") renderCart();
    initReveal();
  });
})();
