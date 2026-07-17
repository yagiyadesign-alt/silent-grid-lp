(() => {
  'use strict';

  /* ============================================================
     1. header — mobile menu toggle
     ============================================================ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'メニューを開く');
        mobileNav.hidden = true;
      });
    });
  }

  /* ============================================================
     2. hero — 初回訪問時のみ導入アニメーション再生
        (sessionStorage フラグ。2回目以降は最終状態を即表示)
     ============================================================ */
  const hero = document.getElementById('hero');
  const INTRO_KEY = 'sgIntroPlayed';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (hero) {
    const alreadyPlayed = sessionStorage.getItem(INTRO_KEY);
    if (!alreadyPlayed && !reduceMotion) {
      hero.classList.add('intro-play');
      sessionStorage.setItem(INTRO_KEY, '1');
    }
  }

  /* --- HUDラベルのタイプライター表示 --- */
  function typewrite(el, text, speed) {
    el.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      el.textContent = text.slice(0, i + 1);
      i += 1;
      if (i >= text.length) clearInterval(timer);
    }, speed);
  }

  const hudEls = document.querySelectorAll('[data-typewriter]');
  if (hero && hero.classList.contains('intro-play') && !reduceMotion) {
    hudEls.forEach((el, index) => {
      const text = el.getAttribute('data-typewriter') || '';
      el.textContent = '';
      setTimeout(() => typewrite(el, text, 28), 1000 + index * 120);
    });
  } else {
    hudEls.forEach((el) => {
      el.textContent = el.getAttribute('data-typewriter') || '';
    });
  }

  /* ============================================================
     3. hero grid — スクロール開始でGRIDセルが明滅（常時有効）
     ============================================================ */
  if (hero && 'IntersectionObserver' in window) {
    const gridObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hero.classList.add('grid-active');
            gridObserver.unobserve(hero);
          }
        });
      },
      { threshold: 0.3 }
    );
    gridObserver.observe(hero);
  } else if (hero) {
    hero.classList.add('grid-active');
  }

  /* ============================================================
     4. scroll fade-in（世界観セクション本文など）
     ============================================================ */
  document.querySelectorAll('.story-text, .story-image').forEach((el) => {
    el.classList.add('fade-in-up');
  });

  const fadeTargets = document.querySelectorAll('.fade-in-up');
  if ('IntersectionObserver' in window && fadeTargets.length) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    fadeTargets.forEach((el) => fadeObserver.observe(el));
  } else {
    fadeTargets.forEach((el) => el.classList.add('in-view'));
  }

  /* ============================================================
     5. 設定資料・GRID解説 — クリック/タップで独立トグル開閉
        （複数ブロック同時オープン可、排他制御なし。
         Figmaのclosed⇄openコンポーネントバリアントに合わせ、
         同一カード内で表示を入れ替えるスワップ式で実装）
     ============================================================ */
  document.querySelectorAll('.grid-log-block').forEach((block) => {
    block.addEventListener('click', () => {
      const isOpen = block.getAttribute('aria-expanded') === 'true';
      block.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ============================================================
     6. キャラクター紹介 — ホバー/タップでキャプション切替
        PC: CSSの:hoverで対応。タッチ端末はJSでトグル。
        タップで再タップ／別セルのタップで解除。
     ============================================================ */
  const charCells = document.querySelectorAll('.char-cell');
  const isTouch = window.matchMedia('(hover: none)').matches;

  if (isTouch) {
    charCells.forEach((cell) => {
      cell.addEventListener('click', (e) => {
        e.preventDefault();
        const wasActive = cell.classList.contains('is-active');
        charCells.forEach((c) => c.classList.remove('is-active'));
        if (!wasActive) cell.classList.add('is-active');
      });
    });
  }

  /* ============================================================
     7. 予告動画・メイキング — 再生ボタン（実映像なしのプレースホルダー）
     ============================================================ */
  function wirePlaceholderPlayer(buttonId, statusId) {
    const btn = document.getElementById(buttonId);
    const status = document.getElementById(statusId);
    if (!btn || !status) return;
    btn.addEventListener('click', () => {
      status.hidden = !status.hidden;
    });
  }
  wirePlaceholderPlayer('trailerButton', 'trailerStatus');
  wirePlaceholderPlayer('makingButton', 'makingStatus');
})();
