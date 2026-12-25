/* Link tuyển sinh của cán bộ (Bản 60 – thử). tuyensinhvcet.vn/?gt=MÃ
 * - Nhớ tối đa 3 mã cán bộ trong 60 ngày (localStorage "vcet-cb").
 * - Hiện thẻ "Thầy/cô tư vấn cho em", đổi nút Gọi/Zalo sang cán bộ, thêm Messenger.
 * - Đăng ký gửi kèm mã cán bộ (gt) → về Google Sheet riêng của cán bộ.
 * - Chatbox biết cán bộ để mời liên hệ đúng người.
 */
(function () {
  "use strict";
  var API = "https://script.google.com/macros/s/AKfycbzNSQJMOURAFVrGaNKgF0lqLLHR6SoTt3_0mY6zGAkjFrUcqTPgSRrxsYcU5XJZdKblrQ/exec";
  var SO = "0989465017", FANPAGE = "https://m.me/thaybinhhuongnghiep";
  var KEY = "vcet-cb", NGAY = 60 * 864e5, MA = /^[A-Z2-9]{6}$/;
  var ds = [];
  try { ds = JSON.parse(localStorage.getItem(KEY) || "[]").filter(function (x) { return x && MA.test(x.m) && Date.now() - x.t < NGAY; }); } catch (e) { ds = []; }
  try {
    var g = (new URLSearchParams(location.search).get("gt") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (MA.test(g)) { ds = ds.filter(function (x) { return x.m !== g; }); ds.unshift({ m: g, t: Date.now() }); ds = ds.slice(0, 3); }
    localStorage.setItem(KEY, JSON.stringify(ds));
  } catch (e) {}
  var maList = ds.map(function (x) { return x.m; });
  var CB = null;

  // Gửi kèm mã cán bộ khi đăng ký; báo chatbox biết cán bộ
  var of = window.fetch;
  if (of) window.fetch = function (u, o) {
    try {
      if (String(u).indexOf(API) === 0 && o && typeof o.body === "string" && maList.length) {
        var d = JSON.parse(o.body);
        if (!d.action && d.phone) { d.gt = maList; d.page = location.pathname + location.search; o = Object.assign({}, o, { body: JSON.stringify(d) }); }
        else if (d.action === "chat" && CB && d.msgs && d.msgs[0] && d.msgs[0].role === "user") {
          d.msgs[0].content = "[QUAN TRỌNG – người tư vấn của em là thầy/cô " + CB.ten + " (" + CB.donvi + "), SĐT/Zalo " + fmt(CB.zalo || CB.sdt) + ". Trong mọi câu trả lời KHÔNG nhắc Thầy Phan Thanh Bình, Thầy Bình hay số 0989 465 017; mọi chỗ mời gọi, nhắn Zalo, hỏi thêm, để lại số điện thoại đều là thầy/cô " + CB.ten + ".] " + d.msgs[0].content;
          o = Object.assign({}, o, { body: JSON.stringify(d) });
        }
      }
    } catch (e) {}
    return of.call(this, u, o);
  };

  function fmt(p) { return String(p).replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3"); }
  function messLink(fb) {
    if (!fb) return "";
    var m = String(fb).match(/facebook\.com\/(?:profile\.php\?id=(\d+)|([A-Za-z0-9.]+))/i);
    if (m && (m[1] || (m[2] && !/^(share|groups|pages|people)$/i.test(m[2])))) return "https://m.me/" + (m[1] || m[2]);
    return fb;
  }
  function el(t, a, h) { var e = document.createElement(t); for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function track(n) { try { window.goatcounter && goatcounter.count({ path: n, event: true }); } catch (e) {} }

  var css = ".cb-bar{background:#fff;border-bottom:1px solid #E2E8F2;font-family:inherit}.cb-bar .in{max-width:1280px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:space-between}" +
    ".cb-who{display:flex;gap:10px;align-items:center;min-width:0}.cb-av{width:40px;height:40px;border-radius:50%;background:#274081;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex:none}" +
    ".cb-who small{display:block;color:#4A5468;font-size:12px}.cb-who b{color:#1C2233;font-size:15px}.cb-act{display:flex;gap:8px;flex-wrap:wrap}" +
    ".cb-act a{display:inline-flex;align-items:center;gap:6px;border-radius:10px;padding:9px 13px;font-weight:700;font-size:14px;text-decoration:none;min-height:40px}" +
    ".cb-call{background:#E6EEFB;color:#274081}.cb-zalo{background:#E3F1FF;color:#0052CC}.cb-mess{background:#EEE8FF;color:#5B2BD6}" +
    ".cb-note{font-size:12.5px;color:#4A5468;margin:8px 0 0;line-height:1.5}.cb-note b{color:#1C2233}" +
    "@media(max-width:640px){.cb-act{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.cb-act a{justify-content:center;padding:9px 6px}.cb-n{display:none}.cb-2 .cb-act{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
    "a.cb-mess-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#EEE8FF;color:#5B2BD6;border-radius:12px;padding:10px 14px;font-weight:700;text-decoration:none}" +
    ".fab-mess{position:fixed;left:calc(16px + env(safe-area-inset-left,0px));bottom:calc(198px + env(safe-area-inset-bottom,0px));z-index:44;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#00B2FF,#7B2BFF 60%,#FF4F8B);display:grid;place-items:center;box-shadow:0 8px 22px rgba(90,40,200,.35);transition:opacity .2s,transform .2s}" +
    "@media(max-width:520px){.fab-mess{left:auto;right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(202px + env(safe-area-inset-bottom,0px))}}" +
    ".fab-mess.fab-an,.quiz-on .fab-mess{opacity:0!important;pointer-events:none!important;transform:scale(.6)!important}";
  var ICON = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var I_CALL = ICON + '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
  var I_CHAT = ICON + '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/></svg>';

  function nutNoiMessenger(link) {
    // Nút Messenger nổi trên điện thoại, xếp trên nút Gọi; ẩn/hiện theo nút Gọi (25/12/2026)
    if (document.querySelector(".fab-mess")) return;
    var call = document.querySelector(".fab-call");
    if (!call) return;
    var a = el("a", { class: "fab-mess", href: link, target: "_blank", rel: "noopener", "aria-label": "Nhắn Messenger tư vấn" },
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.1 7.1v3.3l3-1.7c1.2.3 2.5.5 3.9.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z"/></svg>');
    a.addEventListener("click", function () { track("messenger-noi"); });
    var dong = function () { a.classList.toggle("fab-an", call.classList.contains("fab-an")); };
    dong();
    try { new MutationObserver(dong).observe(call, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
    call.parentNode.insertBefore(a, call.nextSibling);
  }

  function themMessenger(link, nhan) {
    nutNoiMessenger(link);
    // Messenger cạnh mọi nút Zalo trong menu và form (không thêm ở nút nổi để tránh chật màn hình)
    [].forEach.call(document.querySelectorAll(".mm-ct,.lbtns,.rf-btns,form .zl-row"), function (box) {
      if (box.querySelector(".cb-mess-btn")) return;
      var a = el("a", { class: "cb-mess-btn", href: link, target: "_blank", rel: "noopener" }, I_CHAT + esc(nhan));
      a.addEventListener("click", function () { track("messenger"); });
      box.appendChild(a);
    });
  }

  function apDung() {
    document.head.appendChild(el("style", {}, css));
    if (!CB) { themMessenger(FANPAGE, "Nhắn Messenger"); return; }
    var sdt = CB.sdt, zalo = CB.zalo || CB.sdt, ml = messLink(CB.fb), ten = CB.ten;
    // Messenger: chỉ hiện khi cán bộ có Facebook riêng; link của Thầy Bình (số chung) mới dùng Fanpage (16/12/2026)
    if (!ml && sdt === SO) ml = FANPAGE;
    // Đổi mọi nút Gọi/Zalo sang cán bộ
    [].forEach.call(document.querySelectorAll('a[href^="tel:' + SO + '"],a[href*="zalo.me/' + SO + '"]'), function (a) {
      if (/^tel:/.test(a.getAttribute("href"))) a.setAttribute("href", "tel:" + sdt); else a.setAttribute("href", "https://zalo.me/" + zalo);
    });
    // Ẩn thẻ chuyên gia của Thầy Bình; thay mọi chữ "Thầy Bình", "0989 465 017" (kể cả chữ hiện sau, như lời chatbox, thông báo gửi form)
    if (sdt !== SO) {
      [].forEach.call(document.querySelectorAll(".expert"), function (e) { e.hidden = true; e.style.display = "none"; });
      var T = "Thầy/cô " + ten, P = fmt(sdt), Z = fmt(zalo);
      var thayChu = function (v) {
        return v.replace(/Thầy Phan Thanh Bình\s*\(Phó Giám đốc[^)]*\)/g, T)
          .replace(/Thầy Phan Thanh Bình\s*[–,-]\s*Phó Giám đốc Trung tâm(?: Tuyển sinh và Hợp tác doanh nghiệp)?/g, T)
          .replace(/[Tt]hầy Phan Thanh Bình/g, T).replace(/[Tt]hầy Bình/g, T)
          .replace(/Zalo(\s*[/:]?\s*(?:Điện thoại)?:?\s*)0989[ .]?465[ .]?017/g, "Zalo$1" + Z)
          .replace(/0989[ .]?465[ .]?017/g, P).replace(/cho thầy nhé/g, "cho thầy/cô nhé");
      };
      var lam = function (root) {
        if (!root || (root.closest && root.closest(".cb-bar,script,style"))) return;
        if (root.nodeType === 3) { var v = root.nodeValue; if (/Bình|0989/.test(v)) { var w0 = thayChu(v); if (w0 !== v) root.nodeValue = w0; } return; }
        if (root.nodeType !== 1) return;
        var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode; return p && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName) || (p.closest && p.closest(".cb-bar")) ? 2 : 1; } }), n, L = [];
        while ((n = tw.nextNode())) if (/Bình|0989/.test(n.nodeValue)) L.push(n);
        L.forEach(function (x) { var w1 = thayChu(x.nodeValue); if (w1 !== x.nodeValue) x.nodeValue = w1; });
        [].forEach.call(root.querySelectorAll ? root.querySelectorAll("[aria-label],[alt],[title],[placeholder]") : [], function (e) {
          ["aria-label", "alt", "title", "placeholder"].forEach(function (k) { var v = e.getAttribute(k); if (v && /Bình|0989/.test(v)) e.setAttribute(k, thayChu(v)); });
        });
      };
      lam(document.body);
      try {
        new MutationObserver(function (ms) {
          ms.forEach(function (m) {
            if (m.type === "characterData") lam(m.target);
            else [].forEach.call(m.addedNodes, function (x) { lam(x.nodeType === 3 ? x : x); });
          });
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
      } catch (e) {}
    }
    // Chatbox: dòng "Gặp Thầy Bình"
    [].forEach.call(document.querySelectorAll("#tl .hot span"), function (s) { s.innerHTML = s.innerHTML.replace("Gặp Thầy Bình", "Gặp thầy/cô " + esc(ten)); });
    // Thẻ cán bộ ngay dưới đầu trang
    var bar = el("div", { class: "cb-bar", role: "region", "aria-label": "Thầy/cô tư vấn cho em" },
      '<div class="in"><div class="cb-who"><span class="cb-av" aria-hidden="true">' + esc(ten.trim().split(/\s+/).pop().charAt(0)) + '</span><span><small>Thầy/cô tư vấn cho em</small><b>' + esc(ten) + '</b> <small style="display:inline">· ' + esc(CB.donvi) + '</small></span></div>' +
      '<div class="cb-act"><a class="cb-call" href="tel:' + sdt + '">' + I_CALL + 'Gọi<span class="cb-n"> ' + fmt(sdt) + '</span></a><a class="cb-zalo" href="https://zalo.me/' + zalo + '" target="_blank" rel="noopener">' + I_CHAT + 'Zalo</a>' + (ml ? '<a class="cb-mess" href="' + esc(ml) + '" target="_blank" rel="noopener">' + I_CHAT + 'Messenger</a>' : '') + '</div></div>');
    if (!ml) bar.classList.add("cb-2");
    var hd = document.querySelector("header");
    if (hd && hd.parentNode) hd.parentNode.insertBefore(bar, hd.nextSibling); else document.body.insertBefore(bar, document.body.firstChild);
    [].forEach.call(bar.querySelectorAll("a"), function (a) { a.addEventListener("click", function () { track("can-bo-" + a.className.replace("cb-", "")); }); });
    if (ml) themMessenger(ml, "Nhắn Messenger");
    // Dòng thông báo dưới form đăng ký
    [].forEach.call(document.querySelectorAll("form"), function (f) {
      if (!f.querySelector('input[type="tel"],input[id$="phone"],input[autocomplete="tel"]') || f.querySelector(".cb-note") || f.id === "tl-form") return;
      var p = el("p", { class: "cb-note" }, "Thông tin đăng ký được chuyển cho thầy/cô <b>" + esc(ten) + "</b> để tư vấn cho em.");
      var cn = f.querySelector(".cnote"), b = f.querySelector('[type="submit"]');
      if (cn) cn.parentNode.insertBefore(p, cn.nextSibling); else if (b) b.parentNode.insertBefore(p, b); else f.appendChild(p);
    });
    track("mo-link-can-bo");
  }

  function batDau() {
    if (!maList.length) { apDung(); return; }
    var m = maList[0], k = "vcet-cbx-" + m, c = null;
    try { c = JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) {}
    if (c) { CB = c.ok ? c : null; apDung(); return; }
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { ctl && ctl.abort(); }, 8000);
    of.call(window, API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "cb-xem", gt: m }), signal: ctl && ctl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(to);
        if (!j || !j.ok) { // mã sai hoặc cán bộ đã khóa: bỏ mã này, thử mã kế tiếp
          ds = ds.filter(function (x) { return x.m !== m; }); maList = ds.map(function (x) { return x.m; });
          try { localStorage.setItem(KEY, JSON.stringify(ds)); } catch (e) {}
          return batDau();
        }
        try { sessionStorage.setItem(k, JSON.stringify(j)); } catch (e) {} CB = j; apDung();
      })
      .catch(function () { apDung(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", batDau); else batDau();
})();
