/*
 * theme.js — Matajer storefront starter
 * تحسين تدريجي (progressive enhancement) بدون أي مكتبات خارجية.
 * كل السلوك موصول عبر data-attributes، فلا شيء يتعطل لو غاب أي عنصر.
 * الوصل الحقيقي للسلة والدفع مسؤولية المنصة/التاجر — هنا مجرد نقاط ربط.
 */
(function () {
  "use strict";

  // أداة اختيار مختصرة
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  document.addEventListener("DOMContentLoaded", function () {

    // زر "أضف إلى السلة" — placeholder فقط
    $$("[data-add-to-cart]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-add-to-cart");
        console.log("[theme] add to cart:", id || "(no id)");
        // TODO: استبدل هذا بنداء API الحقيقي للسلة
      });
    });

    // تبديل قائمة الموبايل — يبدّل صنف is-open على [data-menu]
    $$("[data-menu-toggle]").forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        var menu = $("[data-menu]");
        if (menu) menu.classList.toggle("is-open");
      });
    });

    // زرّا زيادة/نقصان الكمية حول input[data-qty]
    var stepQty = function (btn, delta) {
      var wrap = btn.closest("[data-qty-wrap]") || document;
      var input = $("input[data-qty]", wrap);
      if (!input) return;
      var min = parseInt(input.getAttribute("min"), 10) || 1;
      var next = (parseInt(input.value, 10) || min) + delta;
      input.value = next < min ? min : next;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    };

    $$("[data-qty-plus]").forEach(function (b) {
      b.addEventListener("click", function () { stepQty(b, 1); });
    });
    $$("[data-qty-minus]").forEach(function (b) {
      b.addEventListener("click", function () { stepQty(b, -1); });
    });

  });
})();
