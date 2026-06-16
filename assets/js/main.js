/* ストレッチ鍼灸イトー整骨院 — UIスクリプト */
(function () {
  "use strict";

  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const gnav = document.getElementById("gnav");
  const toTop = document.getElementById("toTop");

  /* ヘッダーの状態 & トップへ戻るボタン */
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    toTop.classList.toggle("is-show", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ハンバーガーメニュー */
  const closeMenu = () => {
    gnav.classList.remove("is-open");
    hamburger.classList.remove("is-active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "メニューを開く");
  };
  hamburger.addEventListener("click", () => {
    const open = gnav.classList.toggle("is-open");
    hamburger.classList.toggle("is-active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  });
  gnav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* スクロール演出（フェードイン） */
  const targets = document.querySelectorAll(
    ".feature-card, .service-card, .symptom-card, .flow__item, .price-card, .voice-card, .voice__rank, .news__col, .section__head, .about__body, .about__media, .about__stats li, .access__info, .access__map, .faq__item, .worries__list li"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("is-visible"));
  }

  /* FAQ：1つ開くと他を閉じる（アコーディオン） */
  const faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => { if (other !== item) other.open = false; });
      }
    });
  });

  /* 年号の自動更新 */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
