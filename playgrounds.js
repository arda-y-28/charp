/* global window, document */
// Etkileşimli Windows Forms Simülatörleri (Sıfır Bağımlılık)

(function () {
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function makeShell(title, badgeText, bodyHtml) {
    return (
      '<section class="playground-card">' +
      '  <div class="pg-header">' +
      '    <h3>🧪 ' + escHtml(title) + '</h3>' +
      '    <span class="pg-tag">' + escHtml(badgeText) + '</span>' +
      '  </div>' +
      '  <div class="pg-body">' + bodyHtml + '</div>' +
      '</section>'
    );
  }

  window.PLAYGROUNDS = {
    // =========================================================================
    // 1. FORM ÖZELLİKLERİ SİMÜLATÖRÜ
    // =========================================================================
    "form-props": function (container) {
      container.innerHTML = makeShell(
        "Canlı Form Simülatörü — Özellikleri Kurcala!",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-group">
              <label for="fp-text">this.Text (Pencere Başlığı)</label>
              <input id="fp-text" type="text" value="Prestige Education Center">
            </div>
            <div class="pg-ctrl-group">
              <label for="fp-opacity">this.Opacity: <strong id="fp-op-val">1.0</strong></label>
              <input id="fp-opacity" type="range" min="0.2" max="1" step="0.1" value="1">
            </div>
            <div class="pg-ctrl-group">
              <label for="fp-border">this.FormBorderStyle</label>
              <select id="fp-border">
                <option value="Sizable">FormBorderStyle.Sizable (Varsayılan)</option>
                <option value="Fixed3D">FormBorderStyle.Fixed3D</option>
                <option value="FixedSingle">FormBorderStyle.FixedSingle</option>
                <option value="FixedDialog">FormBorderStyle.FixedDialog</option>
                <option value="FixedToolWindow">FormBorderStyle.FixedToolWindow</option>
                <option value="SizableToolWindow">FormBorderStyle.SizableToolWindow</option>
                <option value="None">FormBorderStyle.None</option>
              </select>
            </div>
            <div class="pg-ctrl-row">
              <label class="pg-check-label"><input id="fp-max" type="checkbox" checked> MaximizeBox</label>
              <label class="pg-check-label"><input id="fp-min" type="checkbox" checked> MinimizeBox</label>
              <label class="pg-check-label"><input id="fp-ctrl" type="checkbox" checked> ControlBox</label>
              <label class="pg-check-label"><input id="fp-scroll" type="checkbox"> AutoScroll</label>
            </div>
            <div class="pg-log" id="fp-code"></div>
          </div>
          <div class="pg-stage">
            <div id="fp-win" class="winform-window">
              <div id="fp-titlebar" class="winform-titlebar">
                <div class="winform-title-left">
                  <span>🪟</span>
                  <span id="fp-win-title">Prestige Education Center</span>
                </div>
                <div id="fp-cap-btns" class="wf-cap-btns"></div>
              </div>
              <div id="fp-body" class="winform-body" style="max-height:145px;">
                <div style="margin-bottom:8px;font-weight:700;">AcceptButton &amp; CancelButton Testi:</div>
                <input id="fp-test-input" class="winform-input" style="width:100%;margin-bottom:8px;" placeholder="Buraya yaz → Enter veya Esc'e bas!">
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button id="fp-btn-ok" class="winform-btn accept-ring" type="button">Tamam (Enter)</button>
                  <button id="fp-btn-cancel" class="winform-btn" type="button">İptal (Esc)</button>
                </div>
                <div id="fp-overflow" style="margin-top:14px;padding:8px;background:#dbeafe;border:1px dashed #2563eb;font-size:11px;display:none;">
                  Aşağıda gizli kontrol var! AutoScroll açık olduğu için kaydırma çubuğu çıktı.
                </div>
                <div id="fp-msg" style="margin-top:8px;font-size:11px;color:#0a246a;min-height:15px;"></div>
              </div>
            </div>
            <div id="fp-caps" class="cap-pills"></div>
          </div>
        </div>`
      );

      const elText = container.querySelector("#fp-text");
      const elOp = container.querySelector("#fp-opacity");
      const elOpVal = container.querySelector("#fp-op-val");
      const elBorder = container.querySelector("#fp-border");
      const elMax = container.querySelector("#fp-max");
      const elMin = container.querySelector("#fp-min");
      const elCtrl = container.querySelector("#fp-ctrl");
      const elScroll = container.querySelector("#fp-scroll");
      const elWin = container.querySelector("#fp-win");
      const elTitlebar = container.querySelector("#fp-titlebar");
      const elWinTitle = container.querySelector("#fp-win-title");
      const elCapBtns = container.querySelector("#fp-cap-btns");
      const elBody = container.querySelector("#fp-body");
      const elOverflow = container.querySelector("#fp-overflow");
      const elCaps = container.querySelector("#fp-caps");
      const elCode = container.querySelector("#fp-code");
      const elTestInput = container.querySelector("#fp-test-input");
      const elMsg = container.querySelector("#fp-msg");

      function update() {
        const title = elText.value || "Form1";
        const op = parseFloat(elOp.value);
        const border = elBorder.value;
        const maxOn = elMax.checked;
        const minOn = elMin.checked;
        const ctrlOn = elCtrl.checked;
        const scrollOn = elScroll.checked;

        elWinTitle.textContent = title;
        elOpVal.textContent = op.toFixed(1);
        elWin.style.opacity = String(op);

        elWin.className = "winform-window";
        elTitlebar.style.display = border === "None" ? "none" : "flex";
        const isTool = border === "FixedToolWindow" || border === "SizableToolWindow";
        elTitlebar.className = isTool ? "winform-titlebar tool" : "winform-titlebar";

        if (border === "FixedSingle") elWin.classList.add("border-fixed-single");
        if (border === "FixedDialog") elWin.classList.add("border-fixed-dialog");
        if (border === "Fixed3D") elWin.classList.add("border-fixed-3d");
        if (border === "None") elWin.classList.add("border-none");

        // Buttons logic (authentic WinForms behavior)
        let btnsHtml = "";
        if (ctrlOn && border !== "None") {
          if (isTool) {
            btnsHtml = '<button type="button" class="wf-cap-btn small" title="Kapat">×</button>';
          } else {
            const bothFalse = !maxOn && !minOn;
            if (!bothFalse) {
              btnsHtml += `<button type="button" class="wf-cap-btn ${minOn ? "" : "disabled"}" title="Küçült">_</button>`;
              btnsHtml += `<button type="button" class="wf-cap-btn ${maxOn ? "" : "disabled"}" title="Ekranı Kapla">□</button>`;
            }
            btnsHtml += '<button type="button" class="wf-cap-btn" title="Kapat">×</button>';
          }
        }
        elCapBtns.innerHTML = btnsHtml;

        elOverflow.style.display = scrollOn ? "block" : "none";
        elBody.style.overflowY = scrollOn ? "auto" : "hidden";

        const movable = border !== "None";
        const resizable = border === "Sizable" || border === "SizableToolWindow";
        const showMinMax = ctrlOn && !isTool && border !== "None" && (maxOn || minOn);

        elCaps.innerHTML =
          `<span class="cap-pill ${movable ? "yes" : "no"}">${movable ? "✓ Taşınabilir" : "✗ Taşınamaz"}</span>` +
          `<span class="cap-pill ${resizable ? "yes" : "no"}">${resizable ? "✓ Boyutlanır" : "✗ Boyutu Sabit"}</span>` +
          `<span class="cap-pill ${showMinMax ? "yes" : "no"}">${showMinMax ? "✓ Min/Max Görünür" : "✗ Min/Max Gizli"}</span>`;

        const lines = [
          `this.Text = "${title}";`,
          `this.Opacity = ${op.toFixed(1)};`,
          `this.FormBorderStyle = FormBorderStyle.${border};`,
          `this.MaximizeBox = ${maxOn}; this.MinimizeBox = ${minOn};`,
          `this.ControlBox = ${ctrlOn}; this.AutoScroll = ${scrollOn};`
        ];
        elCode.innerHTML = "<strong>Canlı C# Kodu:</strong><br><code>" + lines.map(escHtml).join("</code><br><code>") + "</code>";
      }

      [elText, elOp, elBorder, elMax, elMin, elCtrl, elScroll].forEach((el) => {
        el.addEventListener("input", update);
        el.addEventListener("change", update);
      });

      function fireOk() {
        elMsg.textContent = "✓ button1_Click çalıştı! (AcceptButton → Enter)";
      }
      function fireCancel() {
        elMsg.textContent = "✕ button2_Click çalıştı! (CancelButton → Esc)";
      }
      container.querySelector("#fp-btn-ok").addEventListener("click", fireOk);
      container.querySelector("#fp-btn-cancel").addEventListener("click", fireCancel);
      elTestInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); fireOk(); }
        if (e.key === "Escape") { e.preventDefault(); fireCancel(); }
      });

      update();
    },

    // =========================================================================
    // 2. FORM METOTLARI & MDI SİMÜLATÖRÜ
    // =========================================================================
    "form-mdi": function (container) {
      let form2State = "closed"; // closed | normal | modal | hidden
      let childCount = 0;

      container.innerHTML = makeShell(
        "Show vs ShowDialog, Hide vs Close ve MDI Masaüstü",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="modal">Show / ShowDialog &amp; Hide / Close</button>
          <button type="button" class="pg-tab-btn" data-tab="mdi">MDI (Ana–Yavru) Form</button>
        </div>
        <div id="fm-tab-modal">
          <div class="pg-split">
            <div class="pg-controls">
              <p style="margin:0;color:var(--text-muted);font-size:0.83rem;">Butonlara sırayla tıkla ve sağdaki pencere ile <strong>RAM durumunu</strong> takip et:</p>
              <div class="pg-ctrl-row">
                <button type="button" class="pg-action-btn" id="fm-show">f2.Show() (Normal)</button>
                <button type="button" class="pg-action-btn" id="fm-dialog">f2.ShowDialog() (Modal)</button>
              </div>
              <div class="pg-ctrl-row">
                <button type="button" class="pg-action-btn" id="fm-hide">f2.Hide() (Gizle)</button>
                <button type="button" class="pg-action-btn danger" id="fm-close">f2.Close() (Kapat)</button>
              </div>
              <div class="pg-log" id="fm-ram"></div>
            </div>
            <div class="pg-stage" id="fm-stage" style="min-height:210px;">
              <div class="winform-window" style="max-width:340px;">
                <div class="winform-titlebar"><span>🪟 Form1 (Ana Pencere)</span><span class="wf-cap-btns"><span class="wf-cap-btn">×</span></span></div>
                <div class="winform-body">
                  <button type="button" class="winform-btn" id="fm-bg-btn">Form1'deki Butona Tıkla</button>
                  <div id="fm-bg-msg" style="margin-top:8px;font-size:11px;min-height:16px;color:#0a246a;"></div>
                </div>
              </div>
              <div id="fm-normal-f2" class="winform-window" style="max-width:210px;display:none;position:absolute;right:14px;bottom:14px;z-index:5;">
                <div class="winform-titlebar"><span>Form2 (Normal)</span><button type="button" class="wf-cap-btn" id="fm-normal-x">×</button></div>
                <div class="winform-body" style="font-size:11px;">Ben normal açıldım. Arkadaki <strong>Form1</strong>'e tıklayabilirsin!</div>
              </div>
              <div id="fm-modal-overlay" class="winform-modal-overlay" style="display:none;">
                <div class="winform-window" style="max-width:230px;">
                  <div class="winform-titlebar"><span>🔒 Form2 (Modal)</span><button type="button" class="wf-cap-btn" id="fm-modal-x">×</button></div>
                  <div class="winform-body" style="font-size:11px;">
                    <strong>ShowDialog()!</strong> Beni kapatmadan arkadaki Form1'e <strong>dokunamazsın!</strong>
                    <div style="margin-top:8px;text-align:right;">
                      <button type="button" class="winform-btn" id="fm-modal-close">Kapat</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="fm-tab-mdi" style="display:none;">
          <div class="pg-ctrl-row" style="margin-bottom:10px;">
            <button type="button" class="pg-action-btn" id="mdi-add">+ Yavru Form Aç (MdiParent = this)</button>
            <button type="button" class="pg-action-btn danger" id="mdi-clear">Hepsini Kapat</button>
          </div>
          <div class="winform-window" style="max-width:100%;">
            <div class="winform-titlebar"><span>🗂️ Ana Form (IsMdiContainer = true)</span><span class="wf-cap-btns"><span class="wf-cap-btn">_</span><span class="wf-cap-btn">□</span><span class="wf-cap-btn">×</span></span></div>
            <div class="winform-mdi-menu"><span><strong>Aç</strong></span><span>Yavru Formu Aç</span></div>
            <div class="winform-mdi-bg" id="mdi-bg">
              <div style="color:#e5e7eb;font-size:11px;">Yavru formlar sadece bu gri alanın içinde yaşar, dışarı taşamaz!</div>
            </div>
          </div>
        </div>`
      );

      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelector("#fm-tab-modal").style.display = btn.dataset.tab === "modal" ? "block" : "none";
          container.querySelector("#fm-tab-mdi").style.display = btn.dataset.tab === "mdi" ? "block" : "none";
        });
      });

      const elNormal = container.querySelector("#fm-normal-f2");
      const elModal = container.querySelector("#fm-modal-overlay");
      const elRam = container.querySelector("#fm-ram");
      const elBgMsg = container.querySelector("#fm-bg-msg");
      let bgClicks = 0;

      function renderState() {
        elNormal.style.display = form2State === "normal" ? "block" : "none";
        elModal.style.display = form2State === "modal" ? "flex" : "none";
        const labels = {
          closed: "<strong>Durum:</strong> Kapalı — Form2 <strong>RAM'den silindi</strong> (Close).",
          normal: "<strong>Durum:</strong> Normal Açık (<code>Show()</code>) — Form2 RAM'de, arka plan serbest.",
          modal: "<strong>Durum:</strong> Modal Açık (<code>ShowDialog()</code>) — Form2 RAM'de, <strong>arka plan KİLİTLİ!</strong>",
          hidden: "<strong>Durum:</strong> Gizli (<code>Hide()</code>) — Ekranda yok AMA <strong>hâlâ RAM'de!</strong> Show() ile döner."
        };
        elRam.innerHTML = labels[form2State];
      }

      container.querySelector("#fm-show").addEventListener("click", () => { form2State = "normal"; renderState(); });
      container.querySelector("#fm-dialog").addEventListener("click", () => { form2State = "modal"; renderState(); });
      container.querySelector("#fm-hide").addEventListener("click", () => { form2State = "hidden"; renderState(); });
      container.querySelector("#fm-close").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-normal-x").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-modal-x").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-modal-close").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-bg-btn").addEventListener("click", () => {
        bgClicks += 1;
        elBgMsg.textContent = `✓ Form1'e tıklandı (${bgClicks}. kez)`;
      });
      renderState();

      // MDI logic
      const mdiBg = container.querySelector("#mdi-bg");
      container.querySelector("#mdi-add").addEventListener("click", () => {
        childCount += 1;
        const offset = ((childCount - 1) % 5) * 26;
        const child = document.createElement("div");
        child.className = "winform-mdi-child";
        child.style.left = (12 + offset) + "px";
        child.style.top = (28 + offset * 0.8) + "px";
        child.innerHTML =
          `<div class="winform-titlebar tool"><span>Yavru Form #${childCount}</span><button type="button" class="wf-cap-btn small">×</button></div>` +
          `<div class="winform-body" style="padding:8px;font-size:11px;"><code>MdiParent = this;</code><br>Sınır dışına çıkamam!</div>`;
        child.querySelector("button").addEventListener("click", () => child.remove());
        mdiBg.appendChild(child);
      });
      container.querySelector("#mdi-clear").addEventListener("click", () => {
        mdiBg.querySelectorAll(".winform-mdi-child").forEach((el) => el.remove());
        childCount = 0;
      });
    },

    // =========================================================================
    // 3. LINKLABEL, HELPPROVIDER & ERRORPROVIDER
    // =========================================================================
    "helpers": function (container) {
      const sampleText = "Prestige Education Center";
      let visited = false;

      container.innerHTML = makeShell(
        "LinkLabel, HelpProvider (F1) & ErrorProvider Deney Alanı",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="link">LinkLabel</button>
          <button type="button" class="pg-tab-btn" data-tab="help">HelpProvider (F1)</button>
          <button type="button" class="pg-tab-btn" data-tab="error">ErrorProvider (!)</button>
        </div>

        <div id="hl-link">
          <div class="pg-split">
            <div class="pg-controls">
              <div class="pg-ctrl-group">
                <label>Başlangıç İndeksi (start): <strong id="ll-start-v">0</strong></label>
                <input id="ll-start" type="range" min="0" max="20" value="0">
              </div>
              <div class="pg-ctrl-group">
                <label>Kaç Karakter (length): <strong id="ll-len-v">8</strong></label>
                <input id="ll-len" type="range" min="1" max="25" value="8">
              </div>
              <button type="button" class="pg-action-btn" id="ll-reset">Ziyaret Rengini Sıfırla</button>
              <div class="pg-log" id="ll-code"></div>
            </div>
            <div class="pg-stage">
              <div class="winform-window" style="max-width:320px;">
                <div class="winform-titlebar"><span>Form2 — LinkLabel</span></div>
                <div class="winform-body" style="text-align:center;padding:24px 12px;">
                  <div id="ll-preview" style="font-size:15px;"></div>
                  <div id="ll-status" style="margin-top:10px;font-size:11px;color:#475569;min-height:14px;">Linkli kısma tıkla!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="hl-help" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:360px;">
              <div class="winform-titlebar"><span>Form1 — HelpProvider (F1'e Bas!)</span></div>
              <div class="winform-body">
                <p style="margin:0 0 8px;font-size:11px;">Bir kutuya tıkla, sonra klavyeden <strong>F1</strong>'e (veya alttaki butona) bas:</p>
                <div style="display:grid;grid-template-columns:100px 1fr;gap:8px;align-items:center;">
                  <label>TOPLAM FİYAT</label><input class="winform-input hp-f" data-help="Toplam Fiyat Girilecek">
                  <label>ADET</label><input class="winform-input hp-f" data-help="Kaç Adet Olduğu Girilecek">
                  <label>BİRİM FİYAT</label><input class="winform-input hp-f" data-help="Sonuç Hesaplanacak">
                </div>
                <div style="margin-top:10px;display:flex;justify-content:flex-end;">
                  <button type="button" class="winform-btn" id="hp-trigger">F1 Yardımını Göster</button>
                </div>
                <div id="hp-bubble" class="winform-help-bubble" style="display:none;"></div>
              </div>
            </div>
          </div>
        </div>

        <div id="hl-error" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:380px;">
              <div class="winform-titlebar"><span>Form1 — ErrorProvider</span></div>
              <div class="winform-body">
                <p style="margin:0 0 8px;font-size:11px;">Kutuları <strong>boş bırakıp</strong> Hesapla'ya tıkla:</p>
                <div style="display:grid;grid-template-columns:95px 1fr 22px;gap:8px;align-items:center;">
                  <label>TOPLAM FİYAT</label>
                  <input id="ep-1" class="winform-input">
                  <span id="ep-i1"></span>
                  <label>ADET</label>
                  <input id="ep-2" class="winform-input">
                  <span id="ep-i2"></span>
                </div>
                <div style="margin-top:10px;display:flex;gap:8px;align-items:center;">
                  <button type="button" class="winform-btn" id="ep-btn">Hesapla</button>
                  <span id="ep-msg" style="font-size:11px;color:#dc2626;"></span>
                </div>
              </div>
            </div>
          </div>
        </div>`
      );

      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelector("#hl-link").style.display = btn.dataset.tab === "link" ? "block" : "none";
          container.querySelector("#hl-help").style.display = btn.dataset.tab === "help" ? "block" : "none";
          container.querySelector("#hl-error").style.display = btn.dataset.tab === "error" ? "block" : "none";
        });
      });

      // LinkLabel
      const llStart = container.querySelector("#ll-start");
      const llLen = container.querySelector("#ll-len");
      const llPreview = container.querySelector("#ll-preview");
      const llCode = container.querySelector("#ll-code");
      const llStatus = container.querySelector("#ll-status");

      function renderLink() {
        const s = parseInt(llStart.value, 10);
        const l = parseInt(llLen.value, 10);
        container.querySelector("#ll-start-v").textContent = s;
        container.querySelector("#ll-len-v").textContent = l;
        const end = Math.min(sampleText.length, s + l);
        const before = escHtml(sampleText.slice(0, s));
        const mid = escHtml(sampleText.slice(s, end));
        const after = escHtml(sampleText.slice(end));
        const color = visited ? "red" : "#0088aa";
        llPreview.innerHTML =
          before +
          `<a href="#yardimci-kontroller" id="ll-anchor" style="color:${color};text-decoration:underline;font-weight:700;cursor:pointer;">${mid}</a>` +
          after;
        const anchor = llPreview.querySelector("#ll-anchor");
        if (anchor) {
          anchor.addEventListener("click", (e) => {
            e.preventDefault();
            visited = true;
            llStatus.textContent = "✓ Tıklandı! Renk VisitedLinkColor (Red) oldu. Process.Start() çalışır.";
            renderLink();
          });
        }
        llCode.innerHTML = `<code>linkLabel1.Links.Add(${s}, ${l}, "http://prestigeturk.com");</code>`;
      }
      llStart.addEventListener("input", renderLink);
      llLen.addEventListener("input", renderLink);
      container.querySelector("#ll-reset").addEventListener("click", () => {
        visited = false;
        llStatus.textContent = "Linkli kısma tıkla!";
        renderLink();
      });
      renderLink();

      // HelpProvider
      let activeHelp = "Toplam Fiyat Girilecek";
      const hpBubble = container.querySelector("#hp-bubble");
      container.querySelectorAll(".hp-f").forEach((inp) => {
        inp.addEventListener("focus", () => { activeHelp = inp.dataset.help; });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "F1") {
            e.preventDefault();
            hpBubble.style.display = "block";
            hpBubble.textContent = "💡 F1 Yardım Balonu: " + activeHelp;
          }
        });
      });
      container.querySelector("#hp-trigger").addEventListener("click", () => {
        hpBubble.style.display = "block";
        hpBubble.textContent = "💡 F1 Yardım Balonu: " + activeHelp;
      });

      // ErrorProvider
      container.querySelector("#ep-btn").addEventListener("click", () => {
        const v1 = container.querySelector("#ep-1").value.trim();
        const v2 = container.querySelector("#ep-2").value.trim();
        const i1 = container.querySelector("#ep-i1");
        const i2 = container.querySelector("#ep-i2");
        const msg = container.querySelector("#ep-msg");
        i1.innerHTML = "";
        i2.innerHTML = "";
        if (!v1) {
          i1.innerHTML = '<span class="winform-error-icon" title="Toplam Fiyatı Yazmalısınız">!</span>';
          msg.textContent = "Toplam Fiyatı Yazmalısınız (kırmızı ! üstüne gel)";
        } else if (!v2) {
          i2.innerHTML = '<span class="winform-error-icon" title="Kaç Adet Olduğunu Yazmadan Olmaz">!</span>';
          msg.textContent = "Kaç Adet Olduğunu Yazmadan Olmaz";
        } else {
          const unit = parseFloat(v1) / (parseFloat(v2) || 1);
          msg.style.color = "#15803d";
          msg.textContent = `✓ Hata yok! Birim fiyat = ${unit.toFixed(2)}`;
        }
      });
    },

    // =========================================================================
    // 4. TEXTBOX ÖZELLİKLERİ SİMÜLATÖRÜ
    // =========================================================================
    "textbox-props": function (container) {
      container.innerHTML = makeShell(
        "TextBox Özellik Laboratuvarı + ReadOnly vs Enabled Karşılaştırması",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;">
                <label>CharacterCasing</label>
                <select id="tp-case">
                  <option value="Normal">Normal</option>
                  <option value="Upper">Upper (HEP BÜYÜK)</option>
                  <option value="Lower">Lower (hep küçük)</option>
                </select>
              </div>
              <div class="pg-ctrl-group" style="flex:1;">
                <label>TextAlign</label>
                <select id="tp-align">
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
            </div>
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;">
                <label>MaxLength (0 = sınırsız)</label>
                <input id="tp-max" type="number" min="0" max="50" value="0">
              </div>
              <div class="pg-ctrl-group" style="flex:1;">
                <label>Cursor</label>
                <select id="tp-cursor">
                  <option value="text">IBeam (Normal)</option>
                  <option value="pointer">Hand (El)</option>
                  <option value="crosshair">Cross (Artı)</option>
                  <option value="not-allowed">No (Yasak)</option>
                  <option value="wait">WaitCursor</option>
                </select>
              </div>
            </div>
            <div class="pg-ctrl-row">
              <label class="pg-check-label"><input id="tp-pwd" type="checkbox"> PasswordChar = '*'</label>
              <label class="pg-check-label"><input id="tp-multi" type="checkbox"> Multiline</label>
              <label class="pg-check-label"><input id="tp-scroll" type="checkbox"> ScrollBars.Vertical</label>
            </div>
            <div id="tp-warn" style="font-size:0.79rem;color:var(--danger);font-weight:700;min-height:18px;"></div>
          </div>

          <div class="pg-stage">
            <div class="winform-window" style="max-width:360px;">
              <div class="winform-titlebar"><span>Canlı textBox1</span></div>
              <div class="winform-body">
                <div id="tp-box-wrap"></div>
                <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11px;color:#334155;">
                  <span>TextLength: <strong id="tp-len">0</strong></span>
                  <span id="tp-limit-info">Sınır: Sınırsız (0)</span>
                </div>
                <hr style="border:none;border-top:1px solid #999;margin:10px 0;">
                <div style="font-weight:700;font-size:11px;margin-bottom:5px;">Farkı Kendin Dene (İkisine de tıkla &amp; kopyalamayı dene!):</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <div>
                    <div style="font-size:10px;font-weight:700;color:#0284c7;">ReadOnly = true</div>
                    <input class="winform-input" style="width:100%;" value="Kopyalanır!" readonly>
                  </div>
                  <div>
                    <div style="font-size:10px;font-weight:700;color:#dc2626;">Enabled = false</div>
                    <input class="winform-input" style="width:100%;" value="Tıklanamaz!" disabled>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
      );

      const elCase = container.querySelector("#tp-case");
      const elAlign = container.querySelector("#tp-align");
      const elMax = container.querySelector("#tp-max");
      const elCursor = container.querySelector("#tp-cursor");
      const elPwd = container.querySelector("#tp-pwd");
      const elMulti = container.querySelector("#tp-multi");
      const elScroll = container.querySelector("#tp-scroll");
      const elWrap = container.querySelector("#tp-box-wrap");
      const elLen = container.querySelector("#tp-len");
      const elLimit = container.querySelector("#tp-limit-info");
      const elWarn = container.querySelector("#tp-warn");

      let currentText = "Merhaba C#!";

      function renderBox() {
        const isMulti = elMulti.checked;
        const wantScroll = elScroll.checked;
        const isPwd = elPwd.checked;
        const maxLen = parseInt(elMax.value, 10) || 0;
        const casing = elCase.value;

        if (wantScroll && !isMulti) {
          elWarn.textContent = "⚠ TUZAK! Multiline = false iken ScrollBars ÇALIŞMAZ! Önce Multiline'ı aç.";
        } else {
          elWarn.textContent = "";
        }

        let tag;
        if (isMulti && !isPwd) {
          tag = document.createElement("textarea");
          tag.rows = 3;
          tag.style.resize = "none";
          tag.style.overflowY = wantScroll ? "scroll" : "hidden";
        } else {
          tag = document.createElement("input");
          tag.type = isPwd ? "password" : "text";
        }
        tag.className = "winform-input";
        tag.style.width = "100%";
        tag.style.textAlign = elAlign.value;
        tag.style.cursor = elCursor.value;
        if (maxLen > 0) tag.maxLength = maxLen;

        if (casing === "Upper") currentText = currentText.toUpperCase();
        if (casing === "Lower") currentText = currentText.toLowerCase();
        tag.value = currentText;

        tag.addEventListener("input", () => {
          let v = tag.value;
          if (casing === "Upper") v = v.toUpperCase();
          if (casing === "Lower") v = v.toLowerCase();
          if (v !== tag.value) tag.value = v;
          currentText = v;
          elLen.textContent = v.length;
        });

        elWrap.innerHTML = "";
        elWrap.appendChild(tag);
        elLen.textContent = currentText.length;
        elLimit.textContent = maxLen === 0 ? "Sınır: Sınırsız (0)" : `Sınır: Maks ${maxLen} karakter`;
      }

      [elCase, elAlign, elMax, elCursor, elPwd, elMulti, elScroll].forEach((el) => {
        el.addEventListener("change", renderBox);
        el.addEventListener("input", renderBox);
      });
      renderBox();
    },

    // =========================================================================
    // 5. TEXTBOX METOTLARI SİMÜLATÖRÜ
    // =========================================================================
    "textbox-methods": function (container) {
      let clipboard = "";
      let history = ["Prestige Education"];
      let disposed = false;

      container.innerHTML = makeShell(
        "TextBox Metotları — Canlı Kes, Kopyala, Geri Al & Dispose!",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="append">AppendText(" C#")</button>
              <button type="button" class="pg-action-btn" data-m="selectall">Focus() + SelectAll()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="cut">Cut()</button>
              <button type="button" class="pg-action-btn" data-m="copy">Copy()</button>
              <button type="button" class="pg-action-btn" data-m="paste">Paste()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="undo">Undo()</button>
              <button type="button" class="pg-action-btn" data-m="clear">Clear()</button>
              <button type="button" class="pg-action-btn" data-m="hide">Hide()</button>
              <button type="button" class="pg-action-btn" data-m="show">Show()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn danger" data-m="dispose">Dispose() (KALICI SİL!)</button>
              <button type="button" class="pg-action-btn" data-m="recreate" id="tm-recreate" style="display:none;">Yeniden Oluştur (Reset)</button>
            </div>
            <div class="pg-log" id="tm-info"></div>
          </div>
          <div class="pg-stage">
            <div class="winform-window" style="max-width:340px;">
              <div class="winform-titlebar"><span>Form1 — textBox1</span></div>
              <div class="winform-body" style="min-height:110px;">
                <input id="tm-tb" class="winform-input" style="width:100%;" value="Prestige Education">
                <div id="tm-note" style="margin-top:10px;font-size:11px;color:#0a246a;min-height:20px;"></div>
              </div>
            </div>
          </div>
        </div>`
      );

      const tb = container.querySelector("#tm-tb");
      const info = container.querySelector("#tm-info");
      const note = container.querySelector("#tm-note");
      const btnRecreate = container.querySelector("#tm-recreate");

      tb.addEventListener("input", () => {
        history.push(tb.value);
        updateInfo("Kullanıcı yazdı.");
      });

      function updateInfo(msg) {
        info.innerHTML =
          `<strong>Son işlem:</strong> ${escHtml(msg)}<br>` +
          `<strong>Pano (Clipboard):</strong> <code>${clipboard ? escHtml(clipboard) : "(boş)"}</code> · ` +
          `<strong>CanUndo:</strong> <code>${history.length > 1}</code> · ` +
          `<strong>Durum:</strong> <code>${disposed ? "DISPOSED (Yok Edildi)" : (tb.style.visibility === "hidden" ? "Gizli (RAM'de)" : "Görünür")}</code>`;
      }

      container.querySelectorAll("[data-m]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.m;
          if (m === "recreate") {
            disposed = false;
            tb.style.display = "block";
            tb.style.visibility = "visible";
            tb.value = "Prestige Education";
            history = [tb.value];
            btnRecreate.style.display = "none";
            note.textContent = "Yeni bir TextBox nesnesi oluşturuldu.";
            updateInfo("Yeniden oluşturuldu.");
            return;
          }
          if (disposed) {
            note.innerHTML = "<strong style='color:#dc2626;'>HATA! Dispose() edilmiş kontrol " + m + "() ile geri getirilemez!</strong>";
            updateInfo("Kontrol zaten yok edildi!");
            return;
          }
          if (m === "append") {
            history.push(tb.value + " C#");
            tb.value += " C#";
            note.textContent = "Mevcut yazıyı silmeden sonuna eklendi.";
            updateInfo('textBox1.AppendText(" C#");');
          } else if (m === "selectall") {
            tb.focus();
            tb.select();
            note.textContent = "Önce Focus() sonra SelectAll() çalıştı!";
            updateInfo("textBox1.Focus(); textBox1.SelectAll();");
          } else if (m === "copy") {
            const s = tb.selectionStart, e = tb.selectionEnd;
            clipboard = s !== e ? tb.value.slice(s, e) : tb.value;
            note.textContent = `Panoya kopyalandı: "${clipboard}" (metin silinmedi)`;
            updateInfo("textBox1.Copy();");
          } else if (m === "cut") {
            const s = tb.selectionStart, e = tb.selectionEnd;
            if (s !== e) {
              clipboard = tb.value.slice(s, e);
              tb.value = tb.value.slice(0, s) + tb.value.slice(e);
            } else {
              clipboard = tb.value;
              tb.value = "";
            }
            history.push(tb.value);
            note.textContent = `Kesildi ve panoya alındı: "${clipboard}"`;
            updateInfo("textBox1.Cut();");
          } else if (m === "paste") {
            if (clipboard) {
              const s = tb.selectionStart;
              tb.value = tb.value.slice(0, s) + clipboard + tb.value.slice(tb.selectionEnd);
              history.push(tb.value);
              note.textContent = "Eski metin silinmeden imleç yerine yapıştırıldı!";
            } else {
              note.textContent = "Pano boş! Önce Copy() veya Cut() yap.";
            }
            updateInfo("textBox1.Paste();");
          } else if (m === "undo") {
            if (history.length > 1) {
              history.pop();
              tb.value = history[history.length - 1];
              note.textContent = "Bir adım geri alındı (Undo).";
            } else {
              note.textContent = "Geri alınacak değişiklik yok (CanUndo = false).";
            }
            updateInfo("if (textBox1.CanUndo) textBox1.Undo();");
          } else if (m === "clear") {
            history.push("");
            tb.value = "";
            note.textContent = "İçerik temizlendi.";
            updateInfo("textBox1.Clear();");
          } else if (m === "hide") {
            tb.style.visibility = "hidden";
            note.textContent = "Gizlendi ama BELLEKTE! Show() ile geri gelir.";
            updateInfo("textBox1.Hide();");
          } else if (m === "show") {
            tb.style.visibility = "visible";
            note.textContent = "Show() ile geri geldi!";
            updateInfo("textBox1.Show();");
          } else if (m === "dispose") {
            disposed = true;
            tb.style.display = "none";
            btnRecreate.style.display = "inline-block";
            note.innerHTML = "<strong style='color:#dc2626;'>textBox1 KALICI silindi! Şimdi Show() butonuna basıp dene — GELMEZ!</strong>";
            updateInfo("textBox1.Dispose();");
          }
        });
      });

      updateInfo("Hazır.");
    },

    // =========================================================================
    // 6. LABEL, BUTTON & TOOLTIP
    // =========================================================================
    "label-button": function (container) {
      let altHint = false;
      container.innerHTML = makeShell(
        "FlatStyle Farkı, &Print Kısayolu ve ToolTip Deney Alanı",
        "İnteraktif Lab",
        `<div class="pg-stage">
          <div class="winform-window" style="max-width:420px;">
            <div class="winform-titlebar"><span>Button FlatStyle, Kısayol &amp; ToolTip</span></div>
            <div class="winform-body">
              <div style="font-size:11px;font-weight:700;margin-bottom:6px;">Fareyi butonların üstüne getir (FlatStyle farkını gör!):</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <button type="button" class="winform-btn flat lb-demo" data-tip="FlatStyle.Flat — Düz çerçeve">Flat</button>
                <button type="button" class="winform-btn popup lb-demo" data-tip="FlatStyle.Popup — Fare üstüne gelince kabarır!">Popup</button>
                <button type="button" class="winform-btn lb-demo" data-tip="FlatStyle.Standard — Klasik 3D buton">Standard</button>
                <button type="button" class="winform-btn lb-demo" id="lb-print-btn" data-tip="button1.Text = &quot;&amp;Print&quot; (Alt+P kısayolu!)">
                  <span id="lb-p">P</span>rint
                </button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <label class="pg-check-label" style="font-size:11px;background:#fff;color:#000;">
                  <input type="checkbox" id="lb-alt"> Alt tuşuna basılı gibi göster
                </label>
                <div id="lb-tooltip" class="winform-tooltip" style="display:none;"></div>
              </div>
              <div id="lb-msg" style="margin-top:8px;font-size:11px;color:#0a246a;min-height:15px;"></div>
            </div>
          </div>
        </div>`
      );

      const tip = container.querySelector("#lb-tooltip");
      const msg = container.querySelector("#lb-msg");
      const pSpan = container.querySelector("#lb-p");

      container.querySelectorAll(".lb-demo").forEach((b) => {
        b.addEventListener("mouseenter", () => {
          tip.style.display = "inline-block";
          tip.textContent = "💬 ToolTip: " + b.dataset.tip;
        });
        b.addEventListener("mouseleave", () => { tip.style.display = "none"; });
      });

      container.querySelector("#lb-alt").addEventListener("change", (e) => {
        altHint = e.target.checked;
        pSpan.style.textDecoration = altHint ? "underline" : "none";
      });

      container.querySelector("#lb-print-btn").addEventListener("click", () => {
        msg.textContent = "🖨 Printer'a Gönderildi! (&Print butonu tıklandı)";
      });
    },

    // =========================================================================
    // 7. CHECKBOX, RADIOBUTTON, GROUPBOX & PANEL
    // =========================================================================
    "choice-controls": function (container) {
      container.innerHTML = makeShell(
        "Kitaptaki Gerçek Örnekler: Maaş, Fiyat (GroupBox) & Panel.Dock",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="cert">CheckBox (Sertifika Maaş)</button>
          <button type="button" class="pg-tab-btn" data-tab="price">GroupBox + RadioButton (Fiyat)</button>
          <button type="button" class="pg-tab-btn" data-tab="dock">Panel.Dock</button>
        </div>

        <div id="cc-cert">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:390px;">
              <div class="winform-titlebar"><span>Sertifika Maaş Hesaplayıcı (Her sertifika +%10)</span></div>
              <div class="winform-body" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div>
                  <label style="font-size:11px;">Standart Maaş ($)</label>
                  <input id="cc-maas" class="winform-input" type="number" value="1000" style="width:100%;margin-bottom:8px;">
                  <label style="font-size:11px;">Zamlı Maaş</label>
                  <input id="cc-sonuc" class="winform-input" readonly style="width:100%;font-weight:700;" value="1000">
                </div>
                <fieldset class="winform-groupbox">
                  <legend>Sertifikaları (Ayrı if!)</legend>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCP (+%10)</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCSE (+%10)</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCDBA (+%10)</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCSD (+%10)</label>
                </fieldset>
              </div>
              <div id="cc-cert-trace" style="padding:0 12px 10px;font-size:11px;color:#0a246a;"></div>
            </div>
          </div>
        </div>

        <div id="cc-price" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:440px;">
              <div class="winform-titlebar"><span>Prestige Education Center (GroupBox Örneği)</span></div>
              <div class="winform-body" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <fieldset class="winform-groupbox">
                  <legend>Eğitimin Adı</legend>
                  <label style="display:block;"><input type="radio" name="egitim" value="2000" checked> MCSE (2000$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="1500"> MCDBA (1500$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="2500"> MCSD (2500$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="4000"> FOR.NET (4000$)</label>
                </fieldset>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <fieldset class="winform-groupbox">
                    <legend>Öğrenci İndirimi</legend>
                    <label><input type="checkbox" id="cc-ogr" checked> Evet (-%20)</label>
                  </fieldset>
                  <fieldset class="winform-groupbox">
                    <legend>KDV Oranı</legend>
                    <label style="display:block;"><input type="radio" name="kdv" value="20" checked> %20</label>
                    <label style="display:block;"><input type="radio" name="kdv" value="25"> %25</label>
                  </fieldset>
                </div>
                <div style="grid-column:1 / -1;display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #999;padding-top:8px;">
                  <div><strong>KDV Dahil Toplam:</strong> <span id="cc-fiyat" style="font-size:15px;color:#0a246a;font-weight:800;">2000 $</span></div>
                  <div id="cc-formula" style="font-size:10px;color:#475569;"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="cc-dock" style="display:none;">
          <div class="pg-ctrl-row" style="justify-content:center;margin-bottom:12px;">
            <button type="button" class="pg-action-btn dock-b" data-dock="Top">Top</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Bottom">Bottom</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Left">Left</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Right">Right</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Fill">Fill</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="None">None</button>
          </div>
          <div class="pg-stage">
            <div class="winform-dock-stage">
              <div id="dock-panel" class="winform-dock-panel">panel1</div>
            </div>
            <div id="dock-code" style="font-size:0.82rem;"></div>
          </div>
        </div>`
      );

      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelector("#cc-cert").style.display = btn.dataset.tab === "cert" ? "block" : "none";
          container.querySelector("#cc-price").style.display = btn.dataset.tab === "price" ? "block" : "none";
          container.querySelector("#cc-dock").style.display = btn.dataset.tab === "dock" ? "block" : "none";
        });
      });

      // Sertifika
      function calcCert() {
        const maas = parseFloat(container.querySelector("#cc-maas").value) || 0;
        let a = 100;
        let count = 0;
        container.querySelectorAll(".cc-chk").forEach((c) => { if (c.checked) { a += 10; count += 1; } });
        const res = (maas * a) / 100;
        container.querySelector("#cc-sonuc").value = res.toFixed(0);
        container.querySelector("#cc-cert-trace").textContent = `${count} ayrı if çalıştı → katsayı a = ${a} → ${maas} * ${a} / 100 = ${res.toFixed(0)} $`;
      }
      container.querySelector("#cc-maas").addEventListener("input", calcCert);
      container.querySelectorAll(".cc-chk").forEach((c) => c.addEventListener("change", calcCert));
      calcCert();

      // Fiyat
      function calcPrice() {
        const base = parseFloat(container.querySelector('input[name="egitim"]:checked').value);
        const kdv = parseFloat(container.querySelector('input[name="kdv"]:checked').value);
        const katsayi = container.querySelector("#cc-ogr").checked ? 80 : 100;
        const fiyat = (base * (kdv + katsayi)) / 100;
        container.querySelector("#cc-fiyat").textContent = `${fiyat.toFixed(0)} $`;
        container.querySelector("#cc-formula").textContent = `Formül: ${base} * (${kdv} + ${katsayi}) / 100`;
      }
      container.querySelectorAll('input[name="egitim"], input[name="kdv"], #cc-ogr').forEach((el) => {
        el.addEventListener("change", calcPrice);
      });
      calcPrice();

      // Panel Dock
      const dockPanel = container.querySelector("#dock-panel");
      const dockCode = container.querySelector("#dock-code");
      function setDock(d) {
        dockPanel.style.top = ""; dockPanel.style.bottom = "";
        dockPanel.style.left = ""; dockPanel.style.right = "";
        dockPanel.style.width = ""; dockPanel.style.height = "";
        if (d === "Top") { dockPanel.style.top = "0"; dockPanel.style.left = "0"; dockPanel.style.right = "0"; dockPanel.style.height = "46px"; }
        if (d === "Bottom") { dockPanel.style.bottom = "0"; dockPanel.style.left = "0"; dockPanel.style.right = "0"; dockPanel.style.height = "46px"; }
        if (d === "Left") { dockPanel.style.top = "0"; dockPanel.style.bottom = "0"; dockPanel.style.left = "0"; dockPanel.style.width = "84px"; }
        if (d === "Right") { dockPanel.style.top = "0"; dockPanel.style.bottom = "0"; dockPanel.style.right = "0"; dockPanel.style.width = "84px"; }
        if (d === "Fill") { dockPanel.style.inset = "0"; }
        if (d === "None") { dockPanel.style.top = "45px"; dockPanel.style.left = "85px"; dockPanel.style.width = "120px"; dockPanel.style.height = "60px"; }
        dockPanel.textContent = "panel1 (" + d + ")";
        dockCode.innerHTML = `<code>panel1.Dock = DockStyle.${d};</code>`;
      }
      container.querySelectorAll(".dock-b").forEach((b) => b.addEventListener("click", () => setDock(b.dataset.dock)));
      setDock("Bottom");
    },

    // =========================================================================
    // 8. LISTBOX 0-TABANLI İNDEKS LABORATUVARI
    // =========================================================================
    "listbox-lab": function (container) {
      let items = ["OSMAN ÇALIŞ", "ZEKİ TAN", "METİN KAYA", "CEMİL PARLAK"];
      let highlightNew = -1;
      let highlightFound = -1;

      container.innerHTML = makeShell(
        "ListBox 0-Tabanlı İndeks Laboratuvarı — Insert(2, ...) Nereye Ekler?",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <input id="lb-val" type="text" value="SALMAN" style="flex:1;" placeholder="Eklenecek / aranacak yazı">
              <input id="lb-idx" type="number" min="0" value="2" style="width:68px;" title="İndeks">
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" id="lb-add">Items.Add()</button>
              <button type="button" class="pg-action-btn" id="lb-insert">Items.Insert(no, yazi)</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" id="lb-range">Items.AddRange(dizi)</button>
              <button type="button" class="pg-action-btn" id="lb-find">Items.IndexOf(yazi)</button>
              <button type="button" class="pg-action-btn danger" id="lb-clear">Items.Clear()</button>
            </div>
            <div class="pg-log" id="lb-log">Hazır! Sol taraftaki gri sayılar <strong>0-tabanlı indekslerdir</strong>.</div>
          </div>
          <div class="pg-stage">
            <div class="winform-window" style="max-width:340px;">
              <div class="winform-titlebar">
                <span>listBox1</span>
                <span style="font-size:11px;">Count = <strong id="lb-count">4</strong></span>
              </div>
              <div class="winform-body">
                <ul id="lb-ul" class="winform-listbox"></ul>
              </div>
            </div>
          </div>
        </div>`
      );

      const ul = container.querySelector("#lb-ul");
      const countEl = container.querySelector("#lb-count");
      const logEl = container.querySelector("#lb-log");
      const valEl = container.querySelector("#lb-val");
      const idxEl = container.querySelector("#lb-idx");

      function render() {
        countEl.textContent = items.length;
        if (items.length === 0) {
          ul.innerHTML = '<li style="color:#64748b;justify-content:center;padding:30px 0;">(Liste boş)</li>';
          return;
        }
        ul.innerHTML = items
          .map((item, i) => {
            const cls = i === highlightNew ? "highlight-new" : (i === highlightFound ? "highlight-found" : "");
            return `<li class="${cls}"><span class="lb-idx">[${i}]</span><span>${escHtml(item)}</span></li>`;
          })
          .join("");
      }

      container.querySelector("#lb-add").addEventListener("click", () => {
        const v = valEl.value.trim();
        if (!v) return;
        items.push(v);
        highlightNew = items.length - 1;
        highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.Add("${escHtml(v)}");</code> → En sona (indeks <strong>${highlightNew}</strong>, ${highlightNew + 1}. satır) eklendi.`;
        render();
      });

      container.querySelector("#lb-insert").addEventListener("click", () => {
        const v = valEl.value.trim();
        if (!v) return;
        let idx = parseInt(idxEl.value, 10);
        if (isNaN(idx) || idx < 0) idx = 0;
        if (idx > items.length) idx = items.length;
        items.splice(idx, 0, v);
        highlightNew = idx;
        highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.Insert(${idx}, "${escHtml(v)}");</code> → İndeks <strong>${idx}</strong> yani <strong>${idx + 1}. SATIRA</strong> eklendi!`;
        render();
      });

      container.querySelector("#lb-range").addEventListener("click", () => {
        const extra = ["Nihat Demirli", "Zeki Tan", "Osman Çalış"];
        highlightNew = items.length;
        highlightFound = -1;
        items = items.concat(extra);
        logEl.innerHTML = `<code>listBox1.Items.AddRange(dizi);</code> → 3 eleman tek seferde eklendi!`;
        render();
      });

      container.querySelector("#lb-find").addEventListener("click", () => {
        const v = valEl.value.trim();
        const found = items.indexOf(v);
        highlightNew = -1;
        highlightFound = found;
        if (found >= 0) {
          logEl.innerHTML = `<code>listBox1.Items.IndexOf("${escHtml(v)}")</code> → <strong>${found}</strong> döndü! (Yani ${found + 1}. satır)`;
        } else {
          logEl.innerHTML = `<code>listBox1.Items.IndexOf("${escHtml(v)}")</code> → <strong>-1</strong> döndü! (Bulunamadı)`;
        }
        render();
      });

      container.querySelector("#lb-clear").addEventListener("click", () => {
        items = [];
        highlightNew = -1;
        highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.Clear();</code> → Tüm elemanlar silindi. Count = 0.`;
        render();
      });

      render();
    }
  };
})();
