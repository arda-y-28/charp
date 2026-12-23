/* global window, document, localStorage, navigator */
// Ana Uygulama Motoru — Hash Routing, Arama, İlerleme, Yazdırma ve Quiz

(function () {
  const DATA = window.COURSE_DATA;
  const PLAYGROUNDS = window.PLAYGROUNDS || {};
  const SECTIONS = DATA.sections;

  const STORAGE_DONE = "cs_k10_done_v1";
  const STORAGE_THEME = "cs_k10_theme_v1";

  let completedSet = loadCompleted();
  let currentId = resolveInitialSection();
  let quizAnswers = {}; // { qIndex: chosenOptionIndex }

  // Elements
  const navList = document.getElementById("nav-list");
  const viewContainer = document.getElementById("view-container");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const completeBtn = document.getElementById("complete-btn");
  const searchInput = document.getElementById("global-search");
  const searchResults = document.getElementById("search-results");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const menuToggle = document.getElementById("menu-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const themeBtnMobile = document.getElementById("theme-toggle-mobile");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const mainContent = document.getElementById("main-content");

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE);
      if (!raw) return new Set();
      return new Set(JSON.parse(raw));
    } catch (e) {
      return new Set();
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(STORAGE_DONE, JSON.stringify(Array.from(completedSet)));
    } catch (e) {
      // ignore storage errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = theme === "dark" ? "☀️" : "🌙";
    themeBtn.textContent = icon;
    if (themeBtnMobile) themeBtnMobile.textContent = icon;
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch (e) {
      // ignore
    }
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "light";
    } catch (e) {
      saved = "light";
    }
    applyTheme(saved);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  function resolveInitialSection() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    if (SECTIONS.some((s) => s.id === hash)) return hash;
    return SECTIONS[0].id;
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  // Safe, lightweight C# syntax highlighter using single-pass regex tokenization
  function highlightCSharp(rawCode) {
    const tokenRe = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:private|public|void|if|else|new|return|true|false|this|int|float|double|string|char|bool|object|DateTime|Button|Form1|Form2|ToolTip|KeyEventArgs|EventArgs|LinkLabelLinkClickedEventArgs|System|FormBorderStyle|FormStartPosition|FormWindowState|HorizontalAlignment|ScrollBars|BorderStyle|FlatStyle|ContentAlignment|DockStyle|Color|Font|Point|Size|Cursors|Keys|Convert|Application|Image)\b|\b\d+(?:\.\d+)?\b)/g;
    const typeWords = new Set([
      "int", "float", "double", "string", "char", "bool", "object", "DateTime",
      "Button", "Form1", "Form2", "ToolTip", "KeyEventArgs", "EventArgs",
      "LinkLabelLinkClickedEventArgs", "System", "FormBorderStyle",
      "FormStartPosition", "FormWindowState", "HorizontalAlignment", "ScrollBars",
      "BorderStyle", "FlatStyle", "ContentAlignment", "DockStyle", "Color", "Font",
      "Point", "Size", "Cursors", "Keys", "Convert", "Application", "Image"
    ]);

    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(rawCode)) !== null) {
      out += escHtml(rawCode.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) {
        out += '<span class="tok-cmt">' + escHtml(tok) + "</span>";
      } else if (tok.startsWith('"') || tok.startsWith("'")) {
        out += '<span class="tok-str">' + escHtml(tok) + "</span>";
      } else if (/^\d/.test(tok)) {
        out += '<span class="tok-num">' + escHtml(tok) + "</span>";
      } else if (typeWords.has(tok)) {
        out += '<span class="tok-type">' + escHtml(tok) + "</span>";
      } else {
        out += '<span class="tok-kw">' + escHtml(tok) + "</span>";
      }
      last = tokenRe.lastIndex;
    }
    out += escHtml(rawCode.slice(last));
    return out;
  }

  function renderCodeBlock(title, code) {
    const id = "code-" + Math.random().toString(36).slice(2, 9);
    return (
      '<div class="code-block">' +
      '  <div class="code-header">' +
      '    <span>C# · ' + escHtml(title || "Örnek Kod") + "</span>" +
      '    <button type="button" class="copy-btn" data-copy-target="' + id + '">Kopyala</button>' +
      "  </div>" +
      '  <pre><code id="' + id + '">' + highlightCSharp(code) + "</code></pre>" +
      "</div>"
    );
  }

  function renderBlock(block) {
    if (block.type === "tiles") {
      const items = block.items
        .map(
          (it) =>
            '<div class="overview-tile">' +
            '  <div class="overview-tile-icon">' + it.icon + "</div>" +
            "  <h4>" + it.title + "</h4>" +
            "  <p>" + it.desc + "</p>" +
            "</div>"
        )
        .join("");
      return '<div class="card"><h2>' + escHtml(block.title) + '</h2><div class="overview-grid">' + items + "</div></div>";
    }
    if (block.type === "card") {
      return '<div class="card"><h2>' + escHtml(block.title) + "</h2>" + block.html + "</div>";
    }
    if (block.type === "trap") {
      return (
        '<div class="trap-box">' +
        '  <div class="trap-title">🚨 ' + escHtml(block.title) + "</div>" +
        "  <p>" + block.body + "</p>" +
        "</div>"
      );
    }
    if (block.type === "tip") {
      return (
        '<div class="tip-box">' +
        '  <div class="tip-title">💡 ' + escHtml(block.title) + "</div>" +
        "  <p>" + block.body + "</p>" +
        "</div>"
      );
    }
    if (block.type === "code") {
      return '<div class="card" style="padding:14px 16px;">' + renderCodeBlock(block.title, block.code) + "</div>";
    }
    if (block.type === "table") {
      const thead = "<tr>" + block.columns.map((c) => "<th>" + escHtml(c) + "</th>").join("") + "</tr>";
      const tbody = block.rows
        .map((r) => "<tr>" + r.map((cell) => "<td>" + cell + "</td>").join("") + "</tr>")
        .join("");
      return (
        '<div class="card">' +
        "  <h2>" + escHtml(block.title) + "</h2>" +
        '  <div class="table-wrap"><table class="prop-table"><thead>' + thead + "</thead><tbody>" + tbody + "</tbody></table></div>" +
        "</div>"
      );
    }
    if (block.type === "vs") {
      const cards = block.items
        .map(
          (it, idx) =>
            '<article class="vs-card">' +
            '  <div class="vs-head"><span class="vs-num">' + (idx + 1) + "</span><span>" + escHtml(it.title) + "</span></div>" +
            '  <div class="vs-cols">' +
            '    <div class="vs-col"><strong>' + escHtml(it.aLabel) + "</strong>" + it.aText + "</div>" +
            '    <div class="vs-col"><strong>' + escHtml(it.bLabel) + "</strong>" + it.bText + "</div>" +
            "  </div>" +
            '  <div class="vs-foot">' + it.summary + "</div>" +
            "</article>"
        )
        .join("");
      return '<div class="vs-grid">' + cards + "</div>";
    }
    return "";
  }

  function renderCheatSheet(section) {
    const cs = section.cheatSheet;
    const cardsHtml = cs.cards
      .map((card) => {
        const lis = card.items
          .map(
            (pair) =>
              '<li data-cs-item="' + escHtml((pair[0] + " " + pair[1] + " " + card.title).toLowerCase()) + '">' +
              "<code>" + escHtml(pair[0]) + "</code>" +
              "<span>" + escHtml(pair[1]) + "</span>" +
              "</li>"
          )
          .join("");
        return '<div class="cs-card" data-cs-card><h3>' + escHtml(card.title) + '</h3><ul class="cs-list">' + lis + "</ul></div>";
      })
      .join("");

    const trapsHtml = cs.traps
      .map((t) => '<li data-cs-item="' + escHtml(t.toLowerCase()) + '">' + escHtml(t) + "</li>")
      .join("");

    viewContainer.innerHTML =
      '<div class="section-hero">' +
      '  <div class="section-kicker">' + section.icon + " Yazdırılabilir Özet</div>" +
      '  <h1 class="section-title">' + escHtml(section.title) + "</h1>" +
      '  <p class="section-subtitle">' + escHtml(section.subtitle) + "</p>" +
      "</div>" +
      '<div class="cs-toolbar">' +
      '  <input type="search" id="cs-filter" placeholder="Cheat sheet içinde filtrele... (örn: Focus, ListBox, float)">' +
      '  <button type="button" id="cs-print" class="print-btn">🖨️ Yazdır / PDF Kaydet</button>' +
      "</div>" +
      '<div class="cs-grid" id="cs-grid">' + cardsHtml + "</div>" +
      '<div class="cs-traps-box" id="cs-traps-box">' +
      '  <h3>🚨 10 Altın Sınav Tuzağı (Hızlı Hatırlatma)</h3>' +
      '  <ol class="cs-traps-list">' + trapsHtml + "</ol>" +
      "</div>";

    document.getElementById("cs-print").addEventListener("click", () => window.print());

    const filterEl = document.getElementById("cs-filter");
    filterEl.addEventListener("input", () => {
      const q = filterEl.value.trim().toLowerCase();
      viewContainer.querySelectorAll("[data-cs-card]").forEach((card) => {
        let anyVisible = false;
        card.querySelectorAll("[data-cs-item]").forEach((li) => {
          const show = !q || li.dataset.csItem.includes(q);
          li.style.display = show ? "" : "none";
          if (show) anyVisible = true;
        });
        card.style.display = anyVisible ? "" : "none";
      });
      const trapsBox = document.getElementById("cs-traps-box");
      let anyTrap = false;
      trapsBox.querySelectorAll("[data-cs-item]").forEach((li) => {
        const show = !q || li.dataset.csItem.includes(q);
        li.style.display = show ? "" : "none";
        if (show) anyTrap = true;
      });
      trapsBox.style.display = anyTrap ? "" : "none";
    });
  }

  function renderQuiz(section) {
    const letters = ["A", "B", "C", "D"];
    const questions = section.questions;
    const answeredCount = Object.keys(quizAnswers).length;
    let correctCount = 0;
    questions.forEach((q, i) => {
      if (quizAnswers[i] === q.answerIndex) correctCount += 1;
    });

    const cardsHtml = questions
      .map((q, qi) => {
        const chosen = quizAnswers[qi];
        const isAnswered = chosen !== undefined;
        const optsHtml = q.options
          .map((opt, oi) => {
            let cls = "quiz-opt";
            if (isAnswered) {
              if (oi === q.answerIndex) cls += " correct";
              else if (oi === chosen) cls += " wrong";
            }
            return (
              '<button type="button" class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' +
              (isAnswered ? " disabled" : "") + ">" +
              '<span class="quiz-letter">' + letters[oi] + "</span>" +
              "<span>" + escHtml(opt) + "</span>" +
              "</button>"
            );
          })
          .join("");

        let expHtml = "";
        if (isAnswered) {
          const ok = chosen === q.answerIndex;
          const relSec = SECTIONS.find((s) => s.id === q.relatedSectionId);
          expHtml =
            '<div class="quiz-explanation">' +
            "<strong>" + (ok ? "✅ Doğru!" : "❌ Yanlış!") + "</strong> " +
            escHtml(q.explanation) +
            (relSec
              ? '<br><button type="button" class="goto-link" data-goto="' + relSec.id + '">→ Konuya Git: ' + escHtml(relSec.shortTitle) + "</button>"
              : "") +
            "</div>";
        }

        return (
          '<article class="quiz-card">' +
          '  <div class="quiz-q-meta">Soru ' + (qi + 1) + " / " + questions.length + "</div>" +
          '  <h3 class="quiz-q-text">' + escHtml(q.q) + "</h3>" +
          (q.code ? renderCodeBlock("Soru Kodu", q.code) : "") +
          '  <div class="quiz-options">' + optsHtml + "</div>" +
          expHtml +
          "</article>"
        );
      })
      .join("");

    viewContainer.innerHTML =
      '<div class="section-hero">' +
      '  <div class="section-kicker">' + section.icon + " Sınav Provası</div>" +
      '  <h1 class="section-title">' + escHtml(section.title) + "</h1>" +
      '  <p class="section-subtitle">' + escHtml(section.subtitle) + "</p>" +
      "</div>" +
      '<div class="quiz-score-banner">' +
      "  <div><strong>Cevaplanan:</strong> " + answeredCount + " / " + questions.length +
      " &nbsp;·&nbsp; <strong>Doğru:</strong> <span style='color:var(--success);font-weight:800;'>" + correctCount + "</span>" +
      (answeredCount === questions.length
        ? " &nbsp;·&nbsp; <strong>Başarı: %" + Math.round((correctCount / questions.length) * 100) + "</strong>"
        : "") +
      "  </div>" +
      '  <button type="button" id="quiz-retry" class="pg-action-btn">🔄 Testi Sıfırla</button>' +
      "</div>" +
      cardsHtml;

    viewContainer.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qi = parseInt(btn.dataset.q, 10);
        const oi = parseInt(btn.dataset.o, 10);
        quizAnswers[qi] = oi;
        if (Object.keys(quizAnswers).length === questions.length) {
          completedSet.add(section.id);
          saveCompleted();
          renderNav();
        }
        renderQuiz(section);
        wireCopyButtons();
      });
    });

    viewContainer.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.goto));
    });

    document.getElementById("quiz-retry").addEventListener("click", () => {
      quizAnswers = {};
      renderQuiz(section);
    });
  }

  function wireCopyButtons() {
    viewContainer.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (!target) return;
        const text = target.innerText || target.textContent || "";
        const done = () => {
          btn.textContent = "Kopyalandı ✓";
          setTimeout(() => { btn.textContent = "Kopyala"; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
        function fallbackCopy() {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) { /* ignore */ }
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  function renderNav() {
    navList.innerHTML = SECTIONS.map((s) => {
      const isActive = s.id === currentId;
      const isDone = completedSet.has(s.id);
      return (
        '<li><button type="button" class="nav-item-btn ' +
        (isActive ? "active " : "") +
        (isDone ? "done" : "") +
        '" data-nav-id="' + s.id + '">' +
        '<span class="nav-icon">' + s.icon + "</span>" +
        '<span class="nav-label">' + escHtml(s.shortTitle) + "</span>" +
        '<span class="nav-check">✓</span>' +
        "</button></li>"
      );
    }).join("");

    navList.querySelectorAll("[data-nav-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.dataset.navId);
        closeSidebar();
      });
    });

    const total = SECTIONS.length;
    const done = SECTIONS.filter((s) => completedSet.has(s.id)).length;
    progressText.textContent = done + " / " + total;
    progressBar.style.width = Math.round((done / total) * 100) + "%";
  }

  function updateBottomNav() {
    const idx = SECTIONS.findIndex((s) => s.id === currentId);
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= SECTIONS.length - 1;
    prevBtn.onclick = () => { if (idx > 0) navigateTo(SECTIONS[idx - 1].id); };
    nextBtn.onclick = () => { if (idx < SECTIONS.length - 1) navigateTo(SECTIONS[idx + 1].id); };

    const isDone = completedSet.has(currentId);
    completeBtn.classList.toggle("done", isDone);
    completeBtn.textContent = isDone ? "Tamamlandı ✓ (Geri Al)" : "Bu Konuyu Anladım ✓";
    completeBtn.onclick = () => {
      if (completedSet.has(currentId)) completedSet.delete(currentId);
      else completedSet.add(currentId);
      saveCompleted();
      renderNav();
      updateBottomNav();
    };
  }

  function renderView() {
    const section = SECTIONS.find((s) => s.id === currentId) || SECTIONS[0];
    currentId = section.id;

    if (section.customView === "cheat-sheet") {
      renderCheatSheet(section);
    } else if (section.customView === "quiz") {
      renderQuiz(section);
    } else {
      const blocksHtml = (section.blocks || []).map(renderBlock).join("");
      viewContainer.innerHTML =
        '<div class="section-hero">' +
        '  <div class="section-kicker">' + section.icon + " Bölüm 10 · C# Kontrolleri</div>" +
        '  <h1 class="section-title">' + escHtml(section.title) + "</h1>" +
        '  <p class="section-subtitle">' + escHtml(section.subtitle) + "</p>" +
        (section.eli5Intro
          ? '<div class="eli5-box"><div class="eli5-title">🧠 Yani Ne Demek? (En Basit Haliyle)</div><p>' +
            section.eli5Intro + "</p></div>"
          : "") +
        "</div>" +
        '<div id="pg-mount"></div>' +
        blocksHtml;

      if (section.playgroundId && PLAYGROUNDS[section.playgroundId]) {
        const mount = document.getElementById("pg-mount");
        PLAYGROUNDS[section.playgroundId](mount);
      }
    }

    wireCopyButtons();
    renderNav();
    updateBottomNav();
  }

  function navigateTo(id) {
    if (!SECTIONS.some((s) => s.id === id)) return;
    currentId = id;
    if (window.location.hash !== "#" + id) {
      window.location.hash = "#" + id;
    }
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (mainContent) mainContent.scrollTop = 0;
  }

  // Global search index
  const searchIndex = [];
  SECTIONS.forEach((sec) => {
    searchIndex.push({
      sectionId: sec.id,
      title: sec.shortTitle,
      text: stripTags(sec.title + " " + sec.subtitle + " " + (sec.eli5Intro || ""))
    });
    (sec.blocks || []).forEach((b) => {
      if (b.type === "table") {
        b.rows.forEach((row) => {
          searchIndex.push({
            sectionId: sec.id,
            title: sec.shortTitle + " · " + stripTags(row[0]),
            text: stripTags(row.join(" "))
          });
        });
      } else if (b.type === "card") {
        searchIndex.push({
          sectionId: sec.id,
          title: sec.shortTitle + " · " + b.title,
          text: stripTags(b.html)
        });
      } else if (b.type === "trap" || b.type === "tip") {
        searchIndex.push({
          sectionId: sec.id,
          title: sec.shortTitle + " · " + b.title,
          text: stripTags(b.body)
        });
      } else if (b.type === "vs") {
        b.items.forEach((it) => {
          searchIndex.push({
            sectionId: sec.id,
            title: sec.shortTitle + " · " + it.title,
            text: stripTags(it.aText + " " + it.bText + " " + it.summary)
          });
        });
      }
    });
    if (sec.cheatSheet) {
      sec.cheatSheet.cards.forEach((c) => {
        c.items.forEach((pair) => {
          searchIndex.push({
            sectionId: sec.id,
            title: "Cheat Sheet · " + pair[0],
            text: c.title + " — " + pair[1]
          });
        });
      });
    }
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }
    const hits = searchIndex
      .filter((entry) => entry.title.toLowerCase().includes(q) || entry.text.toLowerCase().includes(q))
      .slice(0, 12);

    if (hits.length === 0) {
      searchResults.innerHTML = '<div class="search-empty">Sonuç bulunamadı: "' + escHtml(q) + '"</div>';
    } else {
      searchResults.innerHTML = hits
        .map(
          (h) =>
            '<button type="button" class="search-result-item" data-s-id="' + h.sectionId + '">' +
            '<div class="search-result-title">' + escHtml(h.title) + "</div>" +
            '<div class="search-result-snippet">' + escHtml(h.text.slice(0, 110)) + "</div>" +
            "</button>"
        )
        .join("");
      searchResults.querySelectorAll("[data-s-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          searchResults.hidden = true;
          searchInput.value = "";
          navigateTo(btn.dataset.sId);
          closeSidebar();
        });
      });
    }
    searchResults.hidden = false;
  });

  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.hidden = true;
    }
  });

  // Mobile drawer
  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  }
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    backdrop.classList.toggle("open");
  });
  backdrop.addEventListener("click", closeSidebar);

  // Theme & Reset
  themeBtn.addEventListener("click", toggleTheme);
  if (themeBtnMobile) themeBtnMobile.addEventListener("click", toggleTheme);
  resetProgressBtn.addEventListener("click", () => {
    completedSet = new Set();
    saveCompleted();
    renderNav();
    updateBottomNav();
  });

  window.addEventListener("hashchange", () => {
    const target = resolveInitialSection();
    if (target !== currentId) {
      currentId = target;
      renderView();
    }
  });

  // Init
  initTheme();
  renderView();
})();
