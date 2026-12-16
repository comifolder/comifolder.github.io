/* スマホ幅の時の ≡ (上の帯のページの一覧を開く・閉じる)。トップ以外のページ用(トップは top.js が持つ) */
"use strict";
(() => {
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("topnav");
  if (!btn || !nav) return;
  btn.addEventListener("click", e => {
    e.stopPropagation();
    btn.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
  });
  document.addEventListener("click", e => {
    if (nav.classList.contains("open") && !nav.contains(e.target)) {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
})();
