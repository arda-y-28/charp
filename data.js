/* global window */
// Bölüm 10: C# Kontrolleri — Tüm Ders İçeriği, Cheat Sheet & Quiz Verileri
// Sıfır bağımlılık, file:// üzerinden doğrudan çalışır.

window.COURSE_DATA = {
  sections: [
    // =========================================================================
    // 1. GENEL BAKIŞ
    // =========================================================================
    {
      id: "genel-bakis",
      icon: "🗺️",
      shortTitle: "1. Büyük Resim (Başla)",
      title: "Büyük Resim: C# Kontrolleri Nedir?",
      subtitle: "Hiçbir şey bilmiyormuş gibi 2 dakikada tüm mantığı kavra.",
      eli5Intro:
        "Bir Windows programını bir <strong>mutfak tezgâhı</strong> gibi düşün. Üzerine koyduğun <strong>boş tepsi</strong> <code>Form</code>'dur. Tepsinin üstüne koyduğun <strong>tencere, bıçak, kaşık</strong> ise <code>Kontrol</code>'dür (TextBox, Button, Label, ListBox...). Tüm bu bölüm, bu araçların düğmelerini ve özelliklerini nasıl kullanacağını anlatıyor!",
      blocks: [
        {
          type: "tiles",
          title: "Bu 4 Kelimeyi Bildin mi Her Şeyi Anlarsın",
          items: [
            {
              icon: "🪟",
              title: "Form (Pencere)",
              desc: "Programın ana penceresidir. Her şey (butonlar, kutular, yazılar) bunun içine konur."
            },
            {
              icon: "🧩",
              title: "Kontrol (Control)",
              desc: "Formun üstüne sürükleyip bıraktığın her parça: <code>TextBox</code>, <code>Button</code>, <code>Label</code>, <code>CheckBox</code>, <code>ListBox</code>..."
            },
            {
              icon: "🎨",
              title: "Özellik (Property)",
              desc: "Bir şeyin <em>nasıl göründüğünü/halini</em> belirler. Sonunda parantez <code>()</code> <strong>OLMAZ</strong>! Örn: <code>textBox1.Text = \"Ali\";</code>"
            },
            {
              icon: "⚡",
              title: "Metot (Method)",
              desc: "Kontrole <em>bir iş yaptırır</em> (eylem/fiil). Sonunda mutlaka <code>()</code> <strong>OLUR</strong>! Örn: <code>textBox1.Clear();</code>"
            }
          ]
        },
        {
          type: "card",
          title: "Olay (Event) Nedir?",
          html: "<p>Bir şey <strong>olduğunda</strong> çalışmasını istediğin kodların yazıldığı kutucuktur:</p>" +
            "<ul>" +
            "<li><code>Form1_Load</code> → Form ilk <strong>açıldığı anda</strong> çalışır.</li>" +
            "<li><code>Form1_Activated</code> → Form ekranda <strong>aktif hale gelince</strong> çalışır.</li>" +
            "<li><code>button1_Click</code> → Kullanıcı butona <strong>tıkladığı anda</strong> çalışır.</li>" +
            "<li><code>textBox1_TextChanged</code> → Kutudaki yazı <strong>her değiştiğinde</strong> çalışır.</li>" +
            "<li><code>linkLabel1_LinkClicked</code> → Linke <strong>tıklandığı anda</strong> çalışır.</li>" +
            "</ul>"
        },
        {
          type: "trap",
          title: "İlk ve En Büyük Kural: this vs Form1.ActiveForm",
          body: "Eski kitaplarda hep <code>Form1.ActiveForm.Text = \"Merhaba\";</code> yazar. <strong>SAKIN</strong> bunu <code>Form1_Load</code> içine yazma, program hata verip patlar! Çünkü form yüklenirken henüz 'aktif' sayılmaz. Onun yerine <strong><code>this</code></strong> ('şu anki bu form' demek) kullan. <code>this.Text = \"Merhaba\";</code> hem Load'da hem Activated'da her yerde sorunsuz çalışır!"
        },
        {
          type: "code",
          title: "Aynı İş, Güvenli Yol vs Tehlikeli Yol",
          code: `// YANLIS / RISKLI (Form1_Load icinde hata verir!)
private void Form1_Load(object sender, System.EventArgs e)
{
    Form1.ActiveForm.Text = "Prestige Education Center"; // HATA!
}

// DOGRU VE HER YERDE CALISAN YOL ("this" = bu formun kendisi)
private void Form1_Load(object sender, System.EventArgs e)
{
    this.Text = "Prestige Education Center"; // Kusursuz calisir!
}`
        },
        {
          type: "tip",
          title: "İyi Çalışma Tavsiyesi",
          body: "Her konunun üstünde mavi çerçeveli <strong>Canlı Simülatör</strong> göreceksin. Önce oradaki düğmelere basarak ne olduğunu gözünle gör, sonra tablodaki kısa özeti oku. En sonda <strong>Sınav Tuzakları</strong>, <strong>Yazdırılabilir Cheat Sheet</strong> ve <strong>15 Soruluk Quiz</strong> seni bekliyor!"
        }
      ]
    },

    // =========================================================================
    // 2. FORM ÖZELLİKLERİ
    // =========================================================================
    {
      id: "form-ozellikleri",
      icon: "🪟",
      shortTitle: "2. Form Özellikleri",
      title: "Form Özellikleri (Pencerenin Kendisi)",
      subtitle: "Pencerenin başlığını, şeffaflığını, tuşlarını, çerçevesini ve klavye davranışını kontrol et.",
      eli5Intro:
        "<code>Form</code>'u bir <strong>evin dış görünüşü</strong> gibi düşün. Tabelasında ne yazsın (<code>Text</code>)? Camları ne kadar şeffaf olsun (<code>Opacity</code>)? Sağ üstte küçültme/büyütme düğmeleri olsun mu (<code>MinimizeBox</code>, <code>MaximizeBox</code>, <code>ControlBox</code>)? Zile basınca hangi buton çalışsın (<code>AcceptButton</code>)? Hepsi burada!",
      playgroundId: "form-props",
      blocks: [
        {
          type: "table",
          title: "Temel Form Özellikleri (Hızlı Tablo)",
          columns: ["Özellik", "Sade Anlamı", "Kod Örneği", "Tuzak / Not"],
          rows: [
            ["<code>Text</code>", "Pencerenin en üstteki mavi başlık yazısı.", "<code>this.Text = \"Hesap Makinesi\";</code>", "<code>ActiveForm.Text</code> Load'da hata verir! <code>this</code> kullan."],
            ["<code>AcceptButton</code>", "Klavyeden <strong>Enter</strong>'a basınca tıklanacak buton.", "<code>this.AcceptButton = button2;</code>", "İmleç başka bir butondaysa Enter o butonu tıklar (TextBox'ta olmalı)."],
            ["<code>CancelButton</code>", "Klavyeden <strong>Esc</strong>'e basınca tıklanacak buton.", "<code>this.CancelButton = button2;</code>", "İmleç nerede olursa olsun (butonda bile) Esc bu butonu çalıştırır!"],
            ["<code>AllowDrop</code>", "Dosya/nesne sürükle-bırak (Drag & Drop) izni.", "<code>this.AllowDrop = true;</code>", "Varsayılan <code>false</code>. True olursa DragEnter, DragOver, DragDrop çalışır."],
            ["<code>AutoScroll</code>", "Kontroller sığmazsa otomatik kaydırma çubuğu çıkar.", "<code>this.AutoScroll = true;</code>", "Varsayılan <code>false</code>."],
            ["<code>ShowInTaskbar</code>", "Alt görev çubuğunda (Taskbar) görünsün mü?", "<code>this.ShowInTaskbar = false;</code>", "Varsayılan <code>true</code>. False ise küçültülse bile Taskbar'da görünmez."],
            ["<code>TopMost</code>", "Diğer tüm programların (Word, Excel) üstünde kal.", "<code>this.TopMost = true;</code>", "Başka programa tıklasan bile form hep en önde durur."],
            ["<code>MaximizeBox</code>", "Sağ üstteki <strong>Ekranı Kapla (□)</strong> tuşu.", "<code>this.MaximizeBox = false;</code>", "Tek başına false olursa pasif (soluk) görünür."],
            ["<code>MinimizeBox</code>", "Sağ üstteki <strong>Simge Durumu (_)</strong> tuşu.", "<code>this.MinimizeBox = false;</code>", "<strong>İkisi birden false</strong> yapılırsa iki tuş da tamamen <strong>kaybolur</strong>!"],
            ["<code>ControlBox</code>", "Sağ üstteki 3 tuşun tamamı (<code>_ □ X</code>).", "<code>this.ControlBox = false;</code>", "False olunca kapatma (X) dahil üçü de gizlenir."],
            ["<code>Opacity</code>", "Formun saydamlığı (hayalet modu).", "<code>this.Opacity = 0.8;</code>", "<strong>0 ile 1</strong> arasında değer alır. (0 = görünmez, 1 = tam mat)."],
            ["<code>ActiveControl</code>", "İmleç o an hangi kontrolün içinde?", "<code>if (this.ActiveControl == textBox1)</code>", "Timer (<code>Tick</code>) veya <code>Application.Idle</code> ile sürekli kontrol edilir."],
            ["<code>KeyPreview</code>", "Tuşlara basıldığında <strong>önce Form</strong> duysun.", "<code>this.KeyPreview = true;</code>", "Tüm form için genel kısayol (örn. yön tuşları) yazarken şarttır!"]
          ]
        },
        {
          type: "table",
          title: "StartPosition — Form Ekranda Nerede Açılsın?",
          columns: ["Değer (FormStartPosition)", "Ne Olur?"],
          rows: [
            ["<code>CenterScreen</code>", "Tam ekranın ortasında açılır. (En çok kullanılan!)"],
            ["<code>CenterParent</code>", "Tasarım anındaki yerde açılır <em>(kitap tanımı)</em>."],
            ["<code>Manual</code>", "Ekranın sol üst köşesinde açılır <em>(kitap tanımı)</em>."],
            ["<code>WindowsDefaultBounds</code>", "Boyut değişerek ekranın ortasında açılır."],
            ["<code>WindowsDefaultLocation</code>", "Rastgele bir yerde açılır."]
          ]
        },
        {
          type: "table",
          title: "WindowState — Form Hangi Boyutta Açılsın?",
          columns: ["Değer (FormWindowState)", "Ne Olur?"],
          rows: [
            ["<code>Maximized</code>", "Form <strong>tam ekran</strong> olarak açılır."],
            ["<code>Minimized</code>", "<code>ShowInTaskbar = true</code> ise Taskbar'da küçülmüş açılır."],
            ["<code>Normal</code>", "Tasarım anında çizdiğin normal boyutuyla açılır."]
          ]
        },
        {
          type: "table",
          title: "FormBorderStyle — Çerçeve ve Kenarlık Türleri (7 Seçenek)",
          columns: ["Değer (FormBorderStyle)", "Taşınır mı?", "Boyutlanır mı?", "Özel Not"],
          rows: [
            ["<code>Sizable</code> <span class='badge badge-default'>Varsayılan</span>", "Evet", "Evet", "Her şey serbest (Min, Max, X var)."],
            ["<code>Fixed3D</code>", "Evet", "<strong>Hayır</strong>", "3 boyutlu çerçeve var, boyut değiştirilemez."],
            ["<code>FixedSingle</code>", "Evet", "<strong>Hayır</strong>", "İnce tek çizgi çerçeve, boyut değiştirilemez."],
            ["<code>FixedDialog</code>", "Evet", "<strong>Hayır</strong>", "İletişim kutusu (çerçevesiz/kalın), boyut değişmez."],
            ["<code>FixedToolWindow</code>", "Evet", "<strong>Hayır</strong>", "Min/Max YOK, küçük X tuşu var (araç kutusu gibi)."],
            ["<code>SizableToolWindow</code>", "Evet", "Evet", "Min/Max YOK, küçük X tuşu var, boyutlanır."],
            ["<code>None</code>", "<strong>Hayır</strong>", "<strong>Hayır</strong>", "Başlık çubuğu, X, Min, Max hiçbiri YOK! (Sadece gri kutu)."]
          ]
        },
        {
          type: "code",
          title: "ActiveControl ve KeyPreview Kullanım Kalıpları",
          code: `// 1) Timer olmadan ActiveControl takibi (Application.Idle olayi)
private void Form1_Load(object sender, System.EventArgs e)
{
    Application.Idle += new System.EventHandler(aktif);
}
private void aktif(object sender, EventArgs e)
{
    if (this.ActiveControl == textBox1)
        this.Text = "Su Anda Kontrol textBox1'de";
    else if (this.ActiveControl == button1)
        this.Text = "Su Anda Kontrol button1'de";
}

// 2) KeyPreview ile tum formda yon tuslariyla kontrol hareketi
private void Form1_Load(object sender, System.EventArgs e)
{
    this.KeyPreview = true; // ONCE FORM DUYSUN!
}
private void Form1_KeyDown(object sender, KeyEventArgs e)
{
    if (e.KeyCode == Keys.Left)  textBox1.Left -= 50; // 50 birim sola
    if (e.KeyCode == Keys.Right) textBox1.Left += 50; // 50 birim saga
}`
        },
        {
          type: "trap",
          title: "Sınavda Çok Sorulan 2 Form Tuzağı",
          body: "<strong>1)</strong> <code>MaximizeBox = false</code> ve <code>MinimizeBox = false</code> <em>ikisi birden</em> yapılırsa düğmeler sadece soluklaşmaz, <strong>tamamen yok olur</strong> (sadece X kalır).<br><strong>2)</strong> <code>KeyPreview = true</code> yazmayı unutursan imleç <code>textBox1</code>'deyken <code>Form1_KeyDown</code> olayı <strong>hiç çalışmaz!</strong>"
        }
      ]
    },

    // =========================================================================
    // 3. FORM METOTLARI & MDI
    // =========================================================================
    {
      id: "form-metotlari-mdi",
      icon: "🗂️",
      shortTitle: "3. Form Metotları & MDI",
      title: "Form Metotları ve MDI (Ana–Yavru) Formlar",
      subtitle: "Yeni pencere açma, kilitleme (Modal), gizleme/kapatma ve iç içe pencere sistemi.",
      eli5Intro:
        "MDI formu <strong>Photoshop veya eski Excel</strong> gibi düşün: Kocaman bir <strong>Ana Pencere</strong> vardır, açtığın tüm küçük dosyalar (<strong>Yavru Formlar</strong>) o ana pencerenin sınırları içinde gezer, dışarı çıkamaz!",
      playgroundId: "form-mdi",
      blocks: [
        {
          type: "table",
          title: "Form Açma, Gizleme, Kapatma ve Kontrol Ekleme Metotları",
          columns: ["Metot", "Ne Yapar?", "Kritik Fark / Not"],
          rows: [
            ["<code>this.Controls.Add(yeni)</code>", "Kodla oluşturulan kontrolü forma yapıştırır.", "Önce <code>Button yeni = new Button();</code> diye nesne yaratılmalı."],
            ["<code>yeni.Show()</code>", "Yeni formu normal olarak açar.", "Arkada kalan forma tıklayıp işlem yapabilirsin."],
            ["<code>yeni.ShowDialog()</code>", "Yeni formu <strong>MODAL</strong> açar.", "Bu pencere kapanmadan <strong>diğer formlara tıklayamazsın!</strong> (Mesaj kutusu gibi)."],
            ["<code>this.Hide()</code>", "Formu ekrandan <strong>gizler</strong>.", "Form hâlâ <strong>BELLEKTE</strong> durur. <code>Show()</code> ile geri gelir."],
            ["<code>this.Close()</code>", "Formu <strong>kapatır</strong>.", "<strong>Bellekten atılır!</strong> Başka açık form yoksa program komple kapanır."]
          ]
        },
        {
          type: "code",
          title: "Yeni Form Açma ve Kodla Buton Ekleme",
          code: `// Kodla yeni buton olusturup forma eklemek
Button yeniBtn = new Button();
this.Controls.Add(yeniBtn);

// Form2'yi acmadan ONCE nesnesini uretmek ZORUNLUDUR!
Form2 yeni = new Form2();
yeni.Show();       // Normal acar (arkaya gecilebilir)
// yeni.ShowDialog(); // Modal acar (kapanmadan arkaya gecilemez)

// Gizle vs Kapat
this.Hide();  // Gizler, RAM'de yasar
this.Close(); // Kapatir, RAM'den siler`
        },
        {
          type: "card",
          title: "Adım Adım MDI (Ana–Yavru) Form Kurulumu",
          html: "<ol>" +
            "<li>Ana formu (<code>Form1</code>) kap yap: <code>this.IsMdiContainer = true;</code> (Gri bir arka plan olur).</li>" +
            "<li>Projeye ikinci bir form (<code>Form2</code>) ekle.</li>" +
            "<li>Yavru formu yaratıp babasını göster: <code>yeni.MdiParent = this;</code></li>" +
            "<li>Göster: <code>yeni.Show();</code> (Artık yavru form ana formun dışına taşamaz!).</li>" +
            "<li>Genellikle <code>MainMenu</code> (Aç → Yavru Formu Aç) tıklamasına bağlanır.</li>" +
            "</ol>"
        },
        {
          type: "code",
          title: "MDI Form Örneği (MainMenu ile)",
          code: `private void Form1_Load(object sender, System.EventArgs e)
{
    this.IsMdiContainer = true; // Form1 artik bir Ana (MDI) form!
}

private void menuItem2_Click(object sender, System.EventArgs e)
{
    Form2 yeni = new Form2();   // Yavru formu yarat
    yeni.MdiParent = this;      // "Senin annen/baban Form1'dir"
    yeni.Show();                // Ana formun icinde ac!
}`
        }
      ]
    },

    // =========================================================================
    // 4. YARDIMCI KONTROLLER
    // =========================================================================
    {
      id: "yardimci-kontroller",
      icon: "🔗",
      shortTitle: "4. LinkLabel, Help & Error",
      title: "Yardımcı Kontroller: LinkLabel, HelpProvider, ErrorProvider",
      subtitle: "Web linkleri, F1 yardım baloncukları ve yanıp sönen kırmızı hata ikonları.",
      eli5Intro:
        "Bu 3 kontrol uygulamanı profesyonel yapar: <strong>LinkLabel</strong> tıklayınca web sitesi açar, <strong>HelpProvider</strong> kullanıcı <code>F1</code>'e basınca kulağına fısıldar, <strong>ErrorProvider</strong> ise kutu boş kalınca yanında kırmızı ünlem yakar!",
      playgroundId: "helpers",
      blocks: [
        {
          type: "card",
          title: "1) LinkLabel — Tıklanabilir Web Linki",
          html: "<ul>" +
            "<li><code>linkLabel1.Text</code> → Etikette görünen yazı.</li>" +
            "<li><code>linkLabel1.LinkColor</code> → Linkin normal rengi (örn. <code>Color.Aqua</code>).</li>" +
            "<li><code>linkLabel1.VisitedLinkColor</code> → Tıklandıktan (ziyaret edildikten) sonraki rengi (örn. <code>Color.Red</code>).</li>" +
            "<li><code>linkLabel1.Links.Add(başlangıç, kaçTane, adres)</code> → Yazının <em>kaçıncı harften başlayıp kaç harfinin</em> link olacağını ve gideceği URL'i belirler.</li>" +
            "</ul>"
        },
        {
          type: "code",
          title: "LinkLabel Tam Örnek (Site Açma)",
          code: `private void Form2_Load(object sender, System.EventArgs e)
{
    linkLabel1.Text = "Prestige Education Center";
    linkLabel1.LinkColor = Color.Aqua;
    linkLabel1.VisitedLinkColor = Color.Red;
    // 0. harften basla, ilk 8 harfi ("Prestige") link yap
    linkLabel1.Links.Add(0, 8, "http://prestigeturk.com");
}

// Linke tiklaninca tarayiciyi acan olay:
private void linkLabel1_LinkClicked(object sender, LinkLabelLinkClickedEventArgs e)
{
    System.Diagnostics.Process.Start(e.Link.LinkData.ToString());
}`
        },
        {
          type: "card",
          title: "2) HelpProvider — F1 Yardım Baloncuğu",
          html: "<p>Kullanıcı bir kutuya tıklayıp klavyeden <strong><code>F1</code></strong> tuşuna bastığında yardım baloncuğu çıkar. Forma <code>helpProvider1</code> sürüklenir ve <code>Form_Load</code> içinde her kontrole açıklaması bağlanır:</p>"
        },
        {
          type: "code",
          title: "HelpProvider Kullanımı",
          code: `private void Form1_Load(object sender, System.EventArgs e)
{
    helpProvider1.SetHelpString(textBox1, "Toplam Fiyat Girilecek");
    helpProvider1.SetHelpString(textBox2, "Kac Adet Oldugu Girilecek");
    helpProvider1.SetHelpString(textBox3, "Sonuc Hesaplanacak");
}`
        },
        {
          type: "card",
          title: "3) ErrorProvider — Yanıp Sönen Kırmızı Hata İkonu",
          html: "<p>Kullanıcı bir alanı boş bırakırsa veya hatalı girerse, o kutunun sağında <strong>kırmızı bir ünlem ikonu</strong> çıkar. Fareyle üstüne gelince hata mesajı görünür.</p>"
        },
        {
          type: "code",
          title: "ErrorProvider Kullanımı",
          code: `private void button1_Click(object sender, System.EventArgs e)
{
    if (textBox1.Text == "")
        errorProvider1.SetError(textBox1, "Toplam Fiyati Yazmalisiniz");
    else if (textBox2.Text == "")
        errorProvider1.SetError(textBox2, "Kac Adet Oldugunu Yazmadan Olmaz");
}`
        }
      ]
    },

    // =========================================================================
    // 5. TEXTBOX ÖZELLİKLERİ
    // =========================================================================
    {
      id: "textbox-ozellikleri",
      icon: "⌨️",
      shortTitle: "5. TextBox Özellikleri",
      title: "TextBox Özellikleri ve Tip Dönüşümleri",
      subtitle: "Veri girişinin kralı! Buradaki özelliklerin çoğu diğer kontrollerde de aynen geçerlidir.",
      eli5Intro:
        "<code>TextBox</code> ekrandaki <strong>yazı yazma kutusudur</strong>. Bilgisayar onun içindeki HER ŞEYİ yazı (<code>string</code>) sanır — <code>\"100\"</code> yazsan bile o bir sayı değildir, metindir! Matematik yapmak için önce onu sayıya çevirmen gerekir (<code>Convert.ToInt32</code>, <code>Convert.ToSingle</code>...).",
      playgroundId: "textbox-props",
      blocks: [
        {
          type: "table",
          title: "Tip Dönüşümleri (En Çok Hata Yapılan Yer!)",
          columns: ["Hedef Tip", "Kod", "Tuzak / Dikkat"],
          rows: [
            ["<code>string</code> → TextBox", "<code>textBox1.Text = adres;</code>", "Zaten yazı olduğu için çevirme gerekmez."],
            ["<code>int/double</code> → TextBox", "<code>textBox1.Text = sonuc.ToString();</code>", "Sayıyı kutuya yazarken <code>.ToString()</code> şart!"],
            ["TextBox → <code>string</code>", "<code>string d = textBox1.Text;</code>", "Direkt aktarılır."],
            ["TextBox → <code>int</code>", "<code>int s = Convert.ToInt32(textBox1.Text);</code>", "Tam sayı dönüşümü."],
            ["TextBox → <code>float</code> <span class='badge badge-trap'>TUZAK</span>", "<code>float s = Convert.ToSingle(textBox1.Text);</code>", "<strong><code>ToDouble</code> yazarsan hata verir!</strong> Float = <code>ToSingle</code>!"],
            ["TextBox → <code>double</code>", "<code>double s = Convert.ToDouble(textBox1.Text);</code>", "Ondalıklı sayı dönüşümü (<code>ToSingle</code> da olabilir)."],
            ["TextBox → <code>DateTime</code>", "<code>DateTime t = Convert.ToDateTime(textBox1.Text);</code>", "İki tarih farkı: <code>(son - ilk).ToString()</code> (saat dahil gösterir)."]
          ]
        },
        {
          type: "table",
          title: "Görünüm, Kısıtlama ve Davranış Özellikleri",
          columns: ["Özellik", "Ne İşe Yarar?", "Kod / Değerler & Kritik Not"],
          rows: [
            ["<code>CharacterCasing</code>", "Yazılan harfleri zorla büyütür/küçültür.", "<code>Normal</code> (varsayılan), <code>Upper</code> (hep BÜYÜK), <code>Lower</code> (hep küçük). Caps Lock işe yaramaz!"],
            ["<code>PasswordChar</code>", "Şifre gibi yıldız (*) gizleme.", "<code>textBox1.PasswordChar = '*';</code> — <code>char</code> tipindedir, <strong>tek tırnak</strong>!"],
            ["<code>AutoSize</code>", "Punto büyüyünce kutunun yüksekliğini ayarlar.", "<code>textBox1.AutoSize = true;</code>"],
            ["<code>Anchor</code>", "Form büyüyüp küçülürken kutunun esnemesi.", "Properties penceresinden kenarlara sabitlenir."],
            ["<code>TextAlign</code>", "Yazıyı sola, sağa veya ortaya yaslar.", "<code>HorizontalAlignment.Left</code> / <code>.Center</code> / <code>.Right</code>"],
            ["<code>ReadOnly</code>", "Sadece okunur mod.", "<code>true</code> → Klavyeden yazılamaz AMA <strong>tıklanır, kopyalanır, kodla yazılır, olaylar çalışır!</strong>"],
            ["<code>Enabled</code>", "Kutuyu tamamen dondurma / kilitleme.", "<code>false</code> → <strong>Tıklanamaz, kopyalanamaz, hiçbir olayı çalışmaz!</strong>"],
            ["<code>Visible</code>", "Görünür / gizli yapma.", "<code>false</code> → Ekrandan kaybolur ama <strong>bellekten silinmez</strong>."],
            ["<code>Multiline</code>", "Birden fazla satır yazma (Enter çalışır).", "<code>textBox1.Multiline = true;</code> (Varsayılan <code>false</code>)."],
            ["<code>ScrollBars</code> <span class='badge badge-trap'>TUZAK</span>", "Yatay / dikey kaydırma çubuğu.", "<code>ScrollBars.Vertical</code> / <code>.Horizontal</code>. <strong>ŞART: <code>Multiline = true</code> olmalı!</strong>"],
            ["<code>MaxLength</code>", "Klavyeden en fazla kaç harf girilebilsin?", "<code>MaxLength = 6;</code> \| <strong><code>0</code> → Sınırı kaldırır.</strong> Kodla atamayı engellemez!"],
            ["<code>TabStop</code> / <code>TabIndex</code>", "Tab tuşu uğrasın mı? / Sıra numarası.", "<code>TabStop = false</code> ise Tab atlar ama fareyle tıklanır."],
            ["<code>Cursor</code>", "Fare üstüne gelince imleç şekli.", "<code>Cursors.Hand</code>, <code>Arrow</code>, <code>Cross</code>, <code>IBeam</code>, <code>No</code>, <code>AppStarting</code>, <code>Help</code>..."]
          ]
        },
        {
          type: "table",
          title: "Konum, Boyut, Font ve Odak/Seçim Özellikleri",
          columns: ["Özellik", "Ne İşe Yarar?", "Kod Örneği"],
          rows: [
            ["<code>Left</code> / <code>Top</code>", "Yatay (X) ve Düşey (Y) koordinat.", "<code>textBox1.Left -= 50;</code> (sola), <code>Top += 50;</code> (aşağı)"],
            ["<code>Width</code> / <code>Height</code>", "Genişlik ve Yükseklik.", "<code>textBox1.Width += 50;</code>"],
            ["<code>Location</code>", "X ve Y'yi tek seferde atar.", "<code>textBox1.Location = new Point(0, 0);</code>"],
            ["<code>Size</code>", "Width ve Height'ı tek seferde atar.", "<code>textBox1.Size = new Size(152, 20);</code>"],
            ["<code>BorderStyle</code>", "Kenarlık stili.", "<code>BorderStyle.FixedSingle</code> / <code>.Fixed3D</code> / <code>.None</code>"],
            ["<code>Font</code>", "Yazı tipi ve büyüklüğü.", "<code>textBox1.Font = new Font(\"Arial\", 20);</code>"],
            ["<code>TextLength</code>", "İçindeki karakter sayısı (<code>int</code>).", "<code>int uzunluk = textBox1.TextLength;</code>"],
            ["<code>CanFocus</code>", "Bu kutuya odaklanılabilir mi? (<code>bool</code>)", "<code>Visible</code> VE <code>Enabled</code> true ise <code>true</code> döner."],
            ["<code>Focused</code> <span class='badge badge-trap'>TUZAK</span>", "İmleç şu an bu kutuda mı? (<code>bool</code>)", "Buton <code>Click</code>'te bakarsan hep <code>false</code> çıkar (odak butona geçti)! <code>TextChanged</code>'de bak."],
            ["<code>SelectedText</code>", "Fareyle seçili olan metin.", "<code>if (textBox1.SelectedText != \"\")</code>"],
            ["<code>SelectionStart</code> / <code>SelectionLength</code>", "Seçimin başladığı yer / seçili harf sayısı.", "<code>Focus(); SelectionStart = 0; SelectionLength = TextLength;</code>"]
          ]
        },
        {
          type: "trap",
          title: "TextBox'ta En Çok Sorulan Karşılaştırma: ReadOnly vs Enabled",
          body: "Bunu bir mağaza vitrini gibi düşün:<br>• <strong><code>ReadOnly = true</code>:</strong> İçeri girebilirsin, vitrine dokunabilirsin, yazıyı kopyalayabilirsin ama kalemle üstüne yazı yazamazsın.<br>• <strong><code>Enabled = false</code>:</strong> Kapıya kilit vurulmuştur! Gri görünür; içine tıklayamazsın, kopyalayamazsın, hiçbir olay tetiklenmez."
        }
      ]
    },

    // =========================================================================
    // 6. TEXTBOX METOTLARI
    // =========================================================================
    {
      id: "textbox-metotlari",
      icon: "🛠️",
      shortTitle: "6. TextBox Metotları",
      title: "TextBox Metotları (Eylemler)",
      subtitle: "Odaklama, kes–kopyala–yapıştır, geri alma (Undo), temizleme ve kalıcı silme (Dispose).",
      eli5Intro:
        "Özellikler kutunun 'halini' değiştiriyordu; <strong>Metotlar</strong> ise kutuya <strong>emir verir</strong> (Kes! Yapıştır! Geri Al! Temizle! Yok Et!). Dikkat et: Hepsinin sonunda parantez <code>()</code> vardır.",
      playgroundId: "textbox-methods",
      blocks: [
        {
          type: "table",
          title: "Tüm TextBox Metotları",
          columns: ["Metot", "Ne Yapar?", "Kritik Not / Tuzak"],
          rows: [
            ["<code>Focus()</code> <span class='badge badge-trap'>TUZAK</span>", "İmleci (yanıp sönen çizgiyi) bu kutuya taşır.", "<strong><code>Form_Load</code> içinde çalışmaz!</strong> Önce <code>CanFocus</code> kontrol et."],
            ["<code>Cut()</code>", "Seçili yazıyı keser (panoya alır, kutudan siler).", "Word'deki Ctrl+X."],
            ["<code>Copy()</code>", "Seçili yazıyı kopyalar (kutudan silmez).", "Word'deki Ctrl+C."],
            ["<code>Paste()</code>", "Panodaki yazıyı imlecin olduğu yere yapıştırır.", "<strong>Eski veriyi silmez</strong>, yanına/ortasına ekler!"],
            ["<code>Undo()</code>", "Son değişikliği bir tur geri alır.", "Tek başına yerine önce <code>CanUndo</code> kontrolü önerilir."],
            ["<code>CanUndo</code> / <code>ClearUndo()</code>", "Geri alınabilir mi? / Geri alma geçmişini temizler.", "<code>if (tb.CanUndo) { tb.Undo(); tb.ClearUndo(); }</code>"],
            ["<code>AppendText(\"yazi\")</code>", "Mevcut yazıyı silmeden <strong>sonuna ekler</strong>.", "Yan yana yapıştırır."],
            ["<code>Clear()</code> / <code>ResetText()</code>", "Kutunun içini komple temizler.", "<code>textBox1.Text = \"\";</code> ile aynı kapıya çıkar."],
            ["<code>SelectAll()</code>", "Kutudaki tüm metni mavi seçili yapar.", "Odak başka kontroldeyse önce <strong><code>Focus()</code></strong> çağır!"],
            ["<code>Select(bas, uzunluk)</code>", "Belirtilen aralıktaki karakterleri seçer.", "<code>textBox1.Select(0, textBox1.Text.Length);</code>"],
            ["<code>SetBounds(x, y, w, h)</code>", "Tek satırda <code>Left, Top, Width, Height</code> atar.", "Sıra: <strong>x (Left), y (Top), w (Width), h (Height)</strong>."],
            ["<code>Update()</code>", "Kontrolün görüntüsünü/içeriğini yeniler.", "<code>textBox1.Update();</code>"],
            ["<code>Hide()</code> / <code>Show()</code>", "Kutuyu gizler / tekrar gösterir.", "<strong>Bellekten atılmaz!</strong> <code>Show()</code> ile geri gelir."],
            ["<code>Dispose()</code> <span class='badge badge-trap'>ÖLÜMCÜL</span>", "Kontrolü <strong>kalıcı olarak yok eder</strong>.", "<strong>Bir daha <code>Show()</code> ile ASLA geri getirilemez!</strong>"]
          ]
        },
        {
          type: "code",
          title: "Güvenli Undo, Focus+SelectAll ve SetBounds Örnekleri",
          code: `// 1) Saglikli Geri Alma (Undo)
if (textBox1.CanUndo == true)
{
    textBox1.Undo();
    textBox1.ClearUndo();
}

// 2) Baska butona basinca TextBox'in tumunu secmek (ONCE Focus!)
textBox1.Focus();
textBox1.SelectAll();
// Alternatif:
// textBox1.Focus();
// textBox1.Select(0, textBox1.Text.Length);

// 3) Tek satirda konum + boyut: (Left, Top, Width, Height)
textBox1.SetBounds(0, 0, 100, 200);`
        }
      ]
    },

    // =========================================================================
    // 7. LABEL, BUTTON & TOOLTIP
    // =========================================================================
    {
      id: "label-button-tooltip",
      icon: "🏷️",
      shortTitle: "7. Label, Button & ToolTip",
      title: "Label, Button ve ToolTip",
      subtitle: "Sadece yazı gösteren etiket, tıklama tetikleyicisi ve üzerine gelince çıkan açıklama balonu.",
      eli5Intro:
        "<strong>Label</strong> duvardaki tabela gibidir (dokunup yazısını değiştiremezsin). <strong>Button</strong> kapı zilidir (basınca kod çalışır). <strong>ToolTip</strong> ise düğmenin yanına yapıştırdığın küçük sarı yapışkan nottur!",
      playgroundId: "label-button",
      blocks: [
        {
          type: "card",
          title: "Label Kontrolü (Sadece Gösterim)",
          html: "<p>Klavyeden veri girişine izin vermez, kullanıcıya bilgi/etiket göstermek için kullanılır:</p>" +
            "<ul>" +
            "<li><code>label1.Text</code> → Etiketin üstündeki yazı.</li>" +
            "<li><code>label1.FlatStyle</code> → <code>Flat</code> | <code>Popup</code> | <code>Standard</code> | <code>System</code></li>" +
            "<li><code>label1.BorderStyle</code> → <code>Fixed3D</code> | <code>FixedSingle</code> | <code>None</code></li>" +
            "<li><code>label1.BackColor</code> / <code>label1.ForeColor</code> → Arka plan rengi / Yazı rengi.</li>" +
            "<li><code>label1.Image</code> / <code>label1.ImageAlign</code> → Yazının yanında resim gösterme ve hizalama.</li>" +
            "</ul>"
        },
        {
          type: "card",
          title: "Button Kontrolü (Tetikleyici) & Klavye Kısayolu",
          html: "<ul>" +
            "<li><code>button1.FlatStyle</code> → <code>Flat</code> (düz), <code>Popup</code> (fare üstüne gelince kabarır!), <code>Standard</code>, <code>System</code>.</li>" +
            "<li><strong><code>&amp;</code> ile Klavye Kısayolu:</strong> <code>button1.Text = \"&amp;Print\";</code> yazarsan Alt tuşuna basınca <strong>P</strong> harfinin altı çizilir ve <strong><code>Alt + P</code></strong> kombinasyonu butonu tıklar!</li>" +
            "<li><em>VB 6.0 Notu:</em> VB'deki Default/Cancel özelliği C#'ta butonun değil, <strong>Form'un</strong> <code>AcceptButton</code> / <code>CancelButton</code> özelliğidir.</li>" +
            "</ul>"
        },
        {
          type: "code",
          title: "ToolTip (TÜM Kontrollerde Çalışır!)",
          code: `private void Form1_Load(object sender, System.EventArgs e)
{
    button1.Text = "&Print"; // Alt + P ile butona tiklanir!

    // ToolTip sadece Button'a degil, TUM kontrollere eklenebilir:
    ToolTip goster = new ToolTip();
    goster.SetToolTip(this.button1, "Yazdirma islemini baslatir");
    goster.SetToolTip(this.textBox1, "Urunun Fiyati");
}`
        }
      ]
    },

    // =========================================================================
    // 8. SEÇİM & GRUPLAMA
    // =========================================================================
    {
      id: "secim-gruplama",
      icon: "☑️",
      shortTitle: "8. CheckBox, Radio, Group & Panel",
      title: "Seçim ve Gruplama: CheckBox, RadioButton, GroupBox, Panel",
      subtitle: "Çoklu seçim mi, tekli seçim mi? İkisini karıştırma ve gruplamayı öğren!",
      eli5Intro:
        "Bir pizzacıda düşün: <strong>Malzemeler</strong> <code>CheckBox</code>'tır (hem peynir, hem zeytin, hem mısır seçebilirsin!). <strong>Hamur kalınlığı</strong> <code>RadioButton</code>'dur (ya ince ya kalın — ikisi birden olmaz!). <strong>GroupBox</strong> ise farklı soruları ayrı kutulara böler ki her sorudan bir tane seçebilesin!",
      playgroundId: "choice-controls",
      blocks: [
        {
          type: "table",
          title: "CheckBox vs RadioButton vs GroupBox vs Panel",
          columns: ["Kontrol", "Kural / Görev", "Önemli Özellikler", "if Yapısı"],
          rows: [
            ["<code>CheckBox</code>", "Evet/Hayır. Aynı anda <strong>birden fazla</strong> işaretlenir (diller, sertifikalar).", "<code>Checked</code> (true/false), <code>CheckAlign</code> (9 <code>ContentAlignment</code> değeri), <code>FlatStyle</code>.", "<strong>Ayrı ayrı <code>if</code></strong> yazılır (else if KULLANILMAZ!)."],
            ["<code>RadioButton</code>", "Birbirinin alternatifi. Aynı grupta <strong>sadece 1 tane</strong> seçilir (medeni hal, üniversite).", "<code>Checked</code>, <code>Image = Image.FromFile(...)</code>, <code>BackgroundImage</code>, <code>FlatStyle</code>.", "<strong><code>if / else if / else</code></strong> kullanılır."],
            ["<code>GroupBox</code>", "Bir formda <strong>birden fazla bağımsız RadioButton grubu</strong> yapmayı sağlar.", "İçine sürüklenen kontrolleri sahiplenir. Aşırı kullanım performansı düşürür.", "Her GroupBox ayrı değerlendirilir."],
            ["<code>Panel</code>", "Görsel çerçeve/gruplama kutusu. İçindekiler dışarı taşamaz.", "<code>Dock</code> (<code>DockStyle</code>: <code>Top</code>, <code>Bottom</code>, <code>Left</code>, <code>Right</code>, <code>Fill</code>, <code>None</code>).", "—"]
          ]
        },
        {
          type: "card",
          title: "CheckAlign — 9 ContentAlignment Konumu",
          html: "<p><code>checkBox1.CheckAlign = ContentAlignment.MiddleRight;</code> — Kutucuğun yerini belirler:</p>" +
            "<p><code>TopLeft</code> · <code>TopCenter</code> · <code>TopRight</code><br>" +
            "<code>MiddleLeft</code> · <code>MiddleCenter</code> · <code>MiddleRight</code><br>" +
            "<code>BottomLeft</code> · <code>BottomCenter</code> · <code>BottomRight</code></p>"
        },
        {
          type: "code",
          title: "CheckBox (Ayrı if) vs RadioButton (else if) Altın Kuralı",
          code: `// CheckBox: Bagimsiz olduklari icin HER BIRI ayri "if"!
int a = 100;
if (checkBox1.Checked == true) a += 10; // MCP
if (checkBox2.Checked == true) a += 10; // MCSE
if (checkBox3.Checked == true) a += 10; // MCDBA
// (else if yazsaydin sadece ilk seciliyi sayardi -> HATA!)

// RadioButton: Birbirinin alternatifi -> "if / else if / else"
if (radioButton1.Checked == true)      fiyat = 2000 * (kdv + katsayi) / 100;
else if (radioButton2.Checked == true) fiyat = 1500 * (kdv + katsayi) / 100;
else if (radioButton3.Checked == true) fiyat = 2500 * (kdv + katsayi) / 100;
else                                   fiyat = 4000 * (kdv + katsayi) / 100;

// Panel yaslama:
panel1.Dock = DockStyle.Bottom;`
        }
      ]
    },

    // =========================================================================
    // 9. LISTBOX
    // =========================================================================
    {
      id: "listbox",
      icon: "📋",
      shortTitle: "9. ListBox Kontrolü",
      title: "ListBox Kontrolü (listBox1.Items)",
      subtitle: "Alt alta sıralı liste kutusu — 0'dan sayma kuralını ASLA unutma!",
      eli5Intro:
        "<code>ListBox</code>, bir <strong>apartman gibi</strong> alt alta satırlardan oluşur. Ama C# apartmanlarında katlar <strong>1'den değil, <code>0</code>'dan başlar!</strong> İlk satır <code>0</code>, ikinci satır <code>1</code>, üçüncü satır <code>2</code>'dir. Sınavda en çok buradan avlarlar!",
      playgroundId: "listbox-lab",
      blocks: [
        {
          type: "table",
          title: "listBox1.Items — Bilmen Gereken 6 Altın Komut",
          columns: ["Komut", "Ne Yapar?", "Örnek", "Tuzak / Not"],
          rows: [
            ["<code>Items.Add(veri)</code>", "Listenin <strong>en sonuna</strong> 1 eleman ekler.", "<code>listBox1.Items.Add(\"Ali\");</code>", "Sayıysa <code>ekle.ToString()</code> ile eklemek temizdir."],
            ["<code>Items.AddRange(dizi)</code>", "Bir <strong>dizinin tamamını</strong> tek seferde ekler.", "<code>listBox1.Items.AddRange(dizi);</code>", "Değişken mutlaka <strong>dizi</strong> (<code>string[]</code>) olmalıdır."],
            ["<code>Items.Clear()</code>", "Listedeki <strong>her şeyi</strong> siler.", "<code>listBox1.Items.Clear();</code>", "Geri dönüşü yoktur."],
            ["<code>Items.Count</code>", "Toplam eleman/satır sayısını verir (<code>int</code>).", "<code>this.Text = listBox1.Items.Count.ToString();</code>", "Sayarken 1, 2, 3... normal sayar! (3 satır varsa <code>3</code>)."],
            ["<code>Items.IndexOf(deger)</code>", "Aranan yazının sıra numarasını (indeksini) bulur.", "<code>int i = listBox1.Items.IndexOf(\"ZEKI TAN\");</code>", "İlk eleman <strong><code>0</code></strong>! Bulamazsa <strong><code>-1</code></strong> döner."],
            ["<code>Items.Insert(no, veri)</code> <span class='badge badge-trap'>TUZAK</span>", "Belirtilen indekse <strong>araya</strong> eleman sıkıştırır.", "<code>listBox1.Items.Insert(2, \"SALMAN\");</code>", "2. indeks = <strong>3. satır!</strong> (0, 1, <strong>2</strong>)"]
          ]
        },
        {
          type: "code",
          title: "ListBox Toplu Ekleme, Arama ve Araya Ekleme",
          code: `// Dizi ile tek seferde ekleme (AddRange)
string[] ekle = new string[3] { "Nihat Demirli", "Zeki Tan", "Osman Calis" };
listBox1.Items.AddRange(ekle);

// TextBox'taki degeri listede bulma
string bul = textBox1.Text;
this.Text = listBox1.Items.IndexOf(bul).ToString(); // Ilk eleman = 0!

// Araya ekleme: 2 yazdik -> 3. SATIRA ekler! (0, 1, 2)
listBox1.Items.Insert(2, "SALMAN SALMANLI");`
        }
      ]
    },

    // =========================================================================
    // 10. SINAV TUZAKLARI
    // =========================================================================
    {
      id: "sinav-tuzaklari",
      icon: "🚨",
      shortTitle: "10. 10 Sınav Tuzağı",
      title: "10 Altın Sınav Tuzağı & Karşılaştırma",
      subtitle: "Hocaların ve testlerin sormaya bayıldığı tüm kafa karıştırıcı farklar tek ekranda.",
      eli5Intro:
        "Sınava girmeden 5 dakika önce sadece bu sayfayı okusan bile 3–4 soruyu cepte bil! Her kartta en çok karıştırılan iki kavramı yan yana koyduk.",
      blocks: [
        {
          type: "vs",
          items: [
            {
              title: "Form1.ActiveForm vs this",
              aLabel: "Form1.ActiveForm",
              aText: "<code>Form_Load</code> içinde <strong>HATA VERİR!</strong> Çünkü form henüz aktif değildir. Sadece <code>Activated</code> gibi olaylarda güvenlidir.",
              bLabel: "this",
              bText: "<strong>Her yerde çalışır!</strong> Hem <code>Load</code> hem <code>Click</code> hem <code>Activated</code> içinde güvenle kullanılır.",
              summary: "Özet: Kod yazarken her zaman <code>this</code> kullan."
            },
            {
              title: "ReadOnly = true vs Enabled = false",
              aLabel: "ReadOnly = true",
              aText: "Klavyeden yazılamaz AMA içine tıklanır, kopyalanır, kodla değer atanır ve olayları çalışır.",
              bLabel: "Enabled = false",
              bText: "Kontrol tamamen kilitlenir/ölür. Gri görünür, tıklanamaz, kopyalanamaz, hiçbir olayı çalışmaz.",
              summary: "Özet: Kopyalatacaksan ReadOnly, tamamen kilitleyeceksen Enabled."
            },
            {
              title: "Hide() vs Close() vs Dispose()",
              aLabel: "Hide() / Close()",
              aText: "<code>Hide()</code> gizler, <strong>RAM'de kalır</strong> (Show() ile döner). <code>Close()</code> formu kapatır, bellekten siler.",
              bLabel: "Dispose()",
              bText: "Kontrolü <strong>kalıcı olarak yok eder</strong>. Bir daha <code>Show()</code> ile <strong>ASLA geri gelmez!</strong>",
              summary: "Özet: Gizle (Hide) ≠ Kapat (Close) ≠ Kalıcı Sil (Dispose)."
            },
            {
              title: "Show() vs ShowDialog()",
              aLabel: "Show()",
              aText: "Normal pencere açar. Açıkken arkadaki forma tıklayıp çalışmaya devam edebilirsin.",
              bLabel: "ShowDialog()",
              bText: "<strong>Modal</strong> açar. Bu pencereyi kapatmadan arkadaki formla hiçbir işlem yapamazsın.",
              summary: "Özet: Şifre/uyarı penceresi gibi zorunlu form = ShowDialog()."
            },
            {
              title: "Focus() Tuzağı",
              aLabel: "Form_Load içinde",
              aText: "<code>textBox1.Focus();</code> <strong>ÇALIŞMAZ!</strong> Form henüz ekranda çizilmediği için odak verilemez.",
              bLabel: "SelectAll() öncesi",
              bText: "Odak başka kontroldeyse (örn. butona bastıysan) <code>SelectAll()</code> öncesi önce <code>Focus()</code> çağır.",
              summary: "Özet: Load'da Focus yok, SelectAll'dan önce Focus var."
            },
            {
              title: "ScrollBars Şartı",
              aLabel: "Multiline = false",
              aText: "<code>ScrollBars.Vertical</code> ayarlasan bile kaydırma çubuğu <strong>ÇIKMAZ!</strong>",
              bLabel: "Multiline = true",
              aIsBad: true,
              bText: "Önce çok satırlı modu açmalısın; o zaman dikey/yatay kaydırma çubuğu görünür.",
              summary: "Özet: ScrollBars için <code>Multiline = true</code> şart!"
            },
            {
              title: "MaxLength = 0 & Kodla Atama",
              aLabel: "MaxLength = 0",
              aText: "0 karakter izni demek DEĞİLDİR! Aksine <strong>karakter sınırını kaldırır</strong> (sınırsız).",
              bLabel: "Kodla atama",
              bText: "<code>MaxLength = 6</code> iken bile kodla <code>textBox1.Text = \"Uzun Metin\"</code> atanabilir; sadece klavyeyi kısıtlar.",
              summary: "Özet: 0 = sınırsız; sadece kullanıcı klavyesine etki eder."
            },
            {
              title: "MinimizeBox + MaximizeBox",
              aLabel: "Sadece biri false",
              aText: "O düğme hâlâ görünür ama soluk ve <strong>pasif</strong> (tıklanamaz) olur.",
              bLabel: "İkisi birden false",
              bText: "İki düğme de formun üzerinden <strong>tamamen kaybolur!</strong> Sadece kapatma (X) kalır.",
              summary: "Özet: İkisi false = ikisi de gizlenir."
            },
            {
              title: "float Dönüşümü (ToSingle!)",
              aLabel: "Convert.ToDouble()",
              aText: "<code>float</code> değişkene <code>ToDouble</code> atarsan <strong>DERLEME HATASI</strong> alırsın!",
              bLabel: "Convert.ToSingle()",
              bText: "C#'ta <code>float</code> veri tipinin Convert karşılığı <strong><code>ToSingle</code></strong>'dır.",
              summary: "Özet: int→ToInt32 | float→ToSingle | double→ToDouble."
            },
            {
              title: "ListBox 0-Tabanlı İndeks",
              aLabel: "Items.Count",
              aText: "Toplam satır sayısını normal sayar (3 satır varsa <strong>3</strong> döner).",
              bLabel: "Insert(2, ...) & IndexOf",
              bText: "İlk satır <strong>0</strong>'dır! <code>Insert(2, \"X\")</code> 2. satıra değil <strong>3. satıra</strong> ekler!",
              summary: "Özet: Count 1'den, IndexOf ve Insert 0'dan sayar."
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 11. YAZDIRILABİLİR CHEAT SHEET
    // =========================================================================
    {
      id: "cheat-sheet",
      icon: "📄",
      shortTitle: "11. Cheat Sheet (Yazdır)",
      title: "Tek Sayfalık Cheat Sheet — Bölüm 10: C# Kontrolleri",
      subtitle: "Sınav öncesi hızlı arama yap veya 'Yazdır / PDF Kaydet' ile A4'e bas.",
      customView: "cheat-sheet",
      cheatSheet: {
        cards: [
          {
            title: "Form Özellikleri & Enumlar",
            items: [
              ["this.Text", "Başlık (ActiveForm Load'da çalışmaz!)"],
              ["AcceptButton", "Enter tuşu butonu (TextBox odaktayken)"],
              ["CancelButton", "Esc tuşu butonu (her zaman)"],
              ["AllowDrop", "Sürükle-bırak izni (bool, varsayılan false)"],
              ["AutoScroll", "Otomatik kaydırma çubuğu (bool)"],
              ["ShowInTaskbar", "Görev çubuğunda göster (bool)"],
              ["TopMost", "Hep en üstte kal (bool)"],
              ["MaximizeBox / MinBox", "İkisi birden false → ikisi de GİZLENİR"],
              ["ControlBox", "false → Min, Max ve X hepsi gizlenir"],
              ["Opacity", "Saydamlık: 0 (görünmez) – 1 (mat)"],
              ["ActiveControl", "Aktif kontrol (Timer / Application.Idle)"],
              ["KeyPreview = true", "Tuşu önce Form yakalar (KeyDown)"],
              ["StartPosition", "CenterScreen, CenterParent, Manual, WindowsDefaultBounds, WindowsDefaultLocation"],
              ["WindowState", "Maximized, Minimized, Normal"],
              ["FormBorderStyle", "Sizable (vars.), Fixed3D, FixedSingle, FixedDialog, FixedToolWindow, SizableToolWindow, None"]
            ]
          },
          {
            title: "Form Metotları & MDI Form",
            items: [
              ["this.Controls.Add(x)", "Kodla yaratılan kontrolü forma ekler"],
              ["f2.Show()", "Normal açar (arkaya geçilebilir)"],
              ["f2.ShowDialog()", "MODAL açar (kapanmadan arkaya geçilemez)"],
              ["this.Hide()", "Gizler (RAM'de kalır)"],
              ["this.Close()", "Kapatır (RAM'den siler)"],
              ["IsMdiContainer = true", "Ana formu MDI konteyner yapar"],
              ["yavru.MdiParent = this", "Yavru formu ana forma bağlar (dışarı taşamaz)"]
            ]
          },
          {
            title: "LinkLabel, HelpProvider, ErrorProvider",
            items: [
              ["linkLabel1.Text", "Görünen metin"],
              ["LinkColor / VisitedLinkColor", "Normal renk / tıklanmış renk"],
              ["Links.Add(bas, adet, url)", "Belirli harf aralığına link verir"],
              ["LinkClicked olayı", "Process.Start(e.Link.LinkData.ToString())"],
              ["helpProvider1.SetHelpString", "(kontrol, mesaj) → F1 ile baloncuk"],
              ["errorProvider1.SetError", "(kontrol, mesaj) → Kırmızı ünlem uyarısı"]
            ]
          },
          {
            title: "TextBox Dönüşümleri & Özellikleri",
            items: [
              ["Sayı → TextBox", "sayi.ToString()"],
              ["TextBox → int", "Convert.ToInt32(tb.Text)"],
              ["TextBox → float", "Convert.ToSingle(tb.Text) (ToDouble HATA!)"],
              ["TextBox → double", "Convert.ToDouble(tb.Text)"],
              ["TextBox → DateTime", "Convert.ToDateTime(tb.Text)"],
              ["CharacterCasing", "Normal, Upper, Lower"],
              ["PasswordChar", "'*' (char, tek tırnak!)"],
              ["AutoSize / Anchor", "Boyuta göre büyüme / kenara sabitleme"],
              ["TextAlign", "HorizontalAlignment.Left / Center / Right"],
              ["ReadOnly vs Enabled", "ReadOnly: tıkla/kopyala OK | Enabled=false: ölü"],
              ["Visible = false", "Gizler, bellekten atmaz"],
              ["Multiline + ScrollBars", "Çubuk için Multiline=true ŞART"],
              ["MaxLength", "0 = sınırsız (sadece klavye kısıtı)"],
              ["TabStop / TabIndex", "Tab uğrasın mı / odak sırası"],
              ["Cursor", "Cursors.Hand, Arrow, Cross, IBeam, No..."],
              ["Left / Top / Width / Height", "Tek tek konum ve boyut"],
              ["Location / Size", "new Point(x,y) / new Size(w,h)"],
              ["BorderStyle", "FixedSingle, Fixed3D, None"],
              ["Font", "new Font(\"Arial\", 20)"],
              ["TextLength", "Karakter sayısı (int)"],
              ["CanFocus / Focused", "Odaklanabilir mi / şu an odakta mı"],
              ["SelectedText / Start / Len", "Seçili metin, başlangıç, uzunluk"]
            ]
          },
          {
            title: "TextBox Metotları",
            items: [
              ["Focus()", "İmleci taşır (Form_Load'da ÇALIŞMAZ!)"],
              ["Cut() / Copy() / Paste()", "Kes / Kopyala / Yapıştır (eskisini silmez)"],
              ["Undo() / CanUndo / ClearUndo()", "Geri al (önce CanUndo kontrol et)"],
              ["AppendText(s)", "Silmeden sonuna ekler"],
              ["Clear() / ResetText()", "İçeriği temizler"],
              ["SelectAll()", "Hepsini seçer (önce Focus!)"],
              ["Select(bas, uzunluk)", "Aralık seçer"],
              ["SetBounds(x, y, w, h)", "Tek satırda Left, Top, Width, Height"],
              ["Update()", "Görüntüyü yeniler"],
              ["Hide() / Show()", "Gizler / Gösterir (RAM'de kalır)"],
              ["Dispose()", "Kalıcı SİLER (Show ile geri gelmez!)"]
            ]
          },
          {
            title: "Label, Button, ToolTip, Seçim & ListBox",
            items: [
              ["Label", "Text, FlatStyle, BorderStyle, Back/ForeColor, Image, ImageAlign"],
              ["Button.FlatStyle", "Flat, Popup, Standard, System"],
              ["Button Kısayol", "\"&Print\" → Alt + P butonu tıklar"],
              ["ToolTip", "new ToolTip(); g.SetToolTip(ctrl, \"not\");"],
              ["CheckBox", "Çoklu seçim. Checked, CheckAlign (9), ayrı if"],
              ["RadioButton", "Tekli seçim. Checked, Image, if / else if"],
              ["GroupBox", "Bağımsız RadioButton grupları oluşturur"],
              ["Panel.Dock", "DockStyle: Top, Bottom, Left, Right, Fill, None"],
              ["ListBox.Items.Add(v)", "Sona 1 eleman ekler"],
              ["Items.AddRange(dizi)", "Dizinin tamamını tek seferde ekler"],
              ["Items.Clear()", "Tüm listeyi temizler"],
              ["Items.Count", "Toplam eleman sayısı (1'den sayar)"],
              ["Items.IndexOf(v)", "İndeks döner (ilk=0, yoksa=-1)"],
              ["Items.Insert(no, v)", "Araya ekler (no=2 → 3. SATIR!)"]
            ]
          }
        ],
        traps: [
          "ActiveForm Form_Load'da hata verir → this kullan.",
          "ReadOnly=true tıklanır/kopyalanır; Enabled=false tamamen ölüdür.",
          "Hide() gizler (RAM'de); Close() kapatır; Dispose() kalıcı siler.",
          "ShowDialog() modal açar (kapanmadan arkaya geçilemez).",
          "Focus() Form_Load'da çalışmaz; SelectAll öncesi Focus gerekir.",
          "ScrollBars için Multiline=true zorunludur.",
          "MaxLength=0 sınırı kaldırır, kodla atamayı kısıtlamaz.",
          "MinimizeBox + MaximizeBox ikisi false ise ikisi de gizlenir.",
          "float dönüşümü Convert.ToSingle() (ToDouble hata verir!).",
          "ListBox Insert(2, \"X\") 2. satıra değil 3. satıra ekler (0-tabanlı)."
        ]
      }
    },

    // =========================================================================
    // 12. QUIZ (15 SORU)
    // =========================================================================
    {
      id: "quiz",
      icon: "🎯",
      shortTitle: "12. 15 Soruluk Quiz",
      title: "Hızlı Tekrar Testi (15 Sınav Sorusu)",
      subtitle: "Gerçekten öğrenip öğrenmediğini hemen test et — her sorunun açıklaması var!",
      customView: "quiz",
      questions: [
        {
          q: "Form1_Load olayında formun başlığını değiştirmek için hangi kod HATASIZ çalışır?",
          options: [
            "Form1.ActiveForm.Text = \"Deneme\";",
            "this.Text = \"Deneme\";",
            "Form1.Text = \"Deneme\";",
            "ActiveControl.Text = \"Deneme\";"
          ],
          answerIndex: 1,
          explanation: "Form_Load sırasında form henüz aktif sayılmadığı için Form1.ActiveForm hata verir. Her yerde çalışan güvenli kullanım 'this.Text'tir.",
          relatedSectionId: "genel-bakis"
        },
        {
          q: "Bir formda HEM MaximizeBox = false HEM DE MinimizeBox = false yapılırsa ne olur?",
          options: [
            "Sadece sağ üstteki Kapat (X) tuşu gizlenir.",
            "İki düğme de soluk ve pasif olarak görünmeye devam eder.",
            "İki düğme de formun üzerinden tamamen gizlenir, sadece X kalır.",
            "Program derleme hatası verir."
          ],
          answerIndex: 2,
          explanation: "Tek biri false yapılırsa pasif görünür ama İKİSİ BİRDEN false yapılırsa iki düğme de tamamen kaybolur.",
          relatedSectionId: "form-ozellikleri"
        },
        {
          q: "Klavyeden bir tuşa basıldığında (imleç TextBox'ta olsa bile) İLK olarak Form'un KeyDown olayının çalışması için hangi özellik true yapılır?",
          options: [
            "this.TopMost = true;",
            "this.AllowDrop = true;",
            "this.KeyPreview = true;",
            "this.AutoScroll = true;"
          ],
          answerIndex: 2,
          explanation: "KeyPreview = true yapıldığında klavye olaylarından ilk olarak Form haberdar olur.",
          relatedSectionId: "form-ozellikleri"
        },
        {
          q: "Hangi FormBorderStyle değerinde başlık çubuğu ve tüm sağ üst düğmeler yok olur; form taşınamaz ve boyutlandırılamaz?",
          options: [
            "FormBorderStyle.FixedDialog",
            "FormBorderStyle.FixedToolWindow",
            "FormBorderStyle.Sizable",
            "FormBorderStyle.None"
          ],
          answerIndex: 3,
          explanation: "FormBorderStyle.None çerçevesiz, başlıksız, taşınamaz ve boyutlandırılamaz bir form oluşturur.",
          relatedSectionId: "form-ozellikleri"
        },
        {
          q: "Form2'yi kapatmadan arkadaki Form1 ile işlem yapılamamasını (modal açılış) sağlayan metot hangisidir?",
          options: [
            "yeni.Show();",
            "yeni.ShowDialog();",
            "yeni.Hide();",
            "yeni.MdiParent = this;"
          ],
          answerIndex: 1,
          explanation: "ShowDialog() formu modal olarak açar; kullanıcı o formu kapatmadan diğer formlara geçemez.",
          relatedSectionId: "form-metotlari-mdi"
        },
        {
          q: "Bir formu MDI (Ana Form) konteyneri yapmak ve yavru formu ona bağlamak için sırasıyla hangi iki özellik kullanılır?",
          options: [
            "IsMdiContainer = true  ve  yeni.MdiParent = this;",
            "AllowDrop = true  ve  yeni.Owner = this;",
            "TopMost = true  ve  yeni.Parent = this;",
            "Dock = DockStyle.Fill  ve  yeni.ShowDialog();"
          ],
          answerIndex: 0,
          explanation: "Ana form için this.IsMdiContainer = true; yavru form için ise yeni.MdiParent = this; yazılır.",
          relatedSectionId: "form-metotlari-mdi"
        },
        {
          q: "linkLabel1 kontrolünde tıklanan URL'yi sistemin web tarayıcısında açmak için LinkClicked olayında hangi kod kullanılır?",
          options: [
            "linkLabel1.Links.Open();",
            "System.Diagnostics.Process.Start(e.Link.LinkData.ToString());",
            "MessageBox.Show(linkLabel1.Text);",
            "this.ShowDialog(linkLabel1.Text);"
          ],
          answerIndex: 1,
          explanation: "LinkData içinde tutulan adres System.Diagnostics.Process.Start(...) ile varsayılan tarayıcıda açılır.",
          relatedSectionId: "yardimci-kontroller"
        },
        {
          q: "TextBox'taki metni float tipindeki bir değişkene aktarırken hangisi DOĞRU dönüşümdür?",
          options: [
            "Convert.ToFloat(textBox1.Text)",
            "Convert.ToDouble(textBox1.Text)",
            "Convert.ToSingle(textBox1.Text)",
            "Convert.ToInt32(textBox1.Text)"
          ],
          answerIndex: 2,
          explanation: "C#'ta float veri tipinin Convert metodu ToSingle()'dır. float değişkene ToDouble() atamak hata verir.",
          relatedSectionId: "textbox-ozellikleri"
        },
        {
          q: "textBox1.ReadOnly = true ile textBox1.Enabled = false arasındaki temel fark nedir?",
          options: [
            "Hiçbir fark yoktur, ikisi de aynı şeyi yapar.",
            "ReadOnly = true iken kutuya tıklanır ve kopyalama yapılır; Enabled = false iken kontrol tamamen kilitlenir.",
            "ReadOnly = true kutuyu gizler; Enabled = false bellekten siler.",
            "Enabled = false iken klavyeden veri girilebilir."
          ],
          answerIndex: 1,
          explanation: "ReadOnly = true sadece klavyeden girişi engeller (tıklama, olaylar, kopyalama ve kodla atama çalışır). Enabled = false tüm özellikleri kapatır.",
          relatedSectionId: "textbox-ozellikleri"
        },
        {
          q: "TextBox'ta ScrollBars (kaydırma çubuğu) özelliğinin çalışması için hangi özelliğin true olması ŞARTTIR?",
          options: [
            "AutoSize",
            "ReadOnly",
            "Multiline",
            "TabStop"
          ],
          answerIndex: 2,
          explanation: "Tek satırlı TextBox'ta kaydırma çubuğu görünmez. Önce textBox1.Multiline = true; yapılmalıdır.",
          relatedSectionId: "textbox-ozellikleri"
        },
        {
          q: "textBox1.MaxLength = 0; yazmak ne anlama gelir?",
          options: [
            "Kullanıcı kutuya hiç karakter giremez.",
            "Karakter sayısı kısıtlaması kaldırılır (sınırsız olur).",
            "Sadece rakam girilmesine izin verilir.",
            "TextBox içindeki metin silinir."
          ],
          answerIndex: 1,
          explanation: "MaxLength değerini 0 yapmak kısıtlamayı kaldırır. Ayrıca MaxLength sadece klavyeden girişi kısıtlar.",
          relatedSectionId: "textbox-ozellikleri"
        },
        {
          q: "Aşağıdaki metotlardan hangisi bir kontrolü KALICI olarak siler ve Show() ile bir daha geri getirilemez?",
          options: [
            "textBox1.Hide();",
            "textBox1.Clear();",
            "textBox1.ResetText();",
            "textBox1.Dispose();"
          ],
          answerIndex: 3,
          explanation: "Hide() sadece gizler (bellekte kalır). Dispose() ise komponenti kalıcı olarak yok eder.",
          relatedSectionId: "textbox-metotlari"
        },
        {
          q: "button1.Text = \"&Print\"; yazıldığında ne olur?",
          options: [
            "Butonun üstünde yalnızca 'Print' değil '&Print' yazar.",
            "Alt tuşuna basınca 'P' harfinin altı çizilir ve Alt + P butonu tıklar.",
            "Esc tuşuna basınca buton tıklanır.",
            "Fareyle üstüne gelince ToolTip balonu açılır."
          ],
          answerIndex: 1,
          explanation: "'&' işaretinin önündeki harf klavye kısayolu (access key) olur ve Alt + P kombinasyonu Click olayını çalıştırır.",
          relatedSectionId: "label-button-tooltip"
        },
        {
          q: "Birbirinden bağımsız 4 CheckBox'tan seçili olanların her biri için maaşa %10 zam yapılırken hangi kontrol yapısı kullanılmalıdır?",
          options: [
            "Tek bir if / else if / else zinciri",
            "4 tane birbirinden ayrı if bloğu",
            "switch-case bloğu",
            "Sadece while döngüsü"
          ],
          answerIndex: 1,
          explanation: "CheckBox'lar birbirinden bağımsızdır; else if kullanırsan sadece ilk işaretli kutu çalışır. Her biri için ayrı if yazılmalıdır.",
          relatedSectionId: "secim-gruplama"
        },
        {
          q: "Dolu bir ListBox'ta listBox1.Items.Insert(2, \"SALMAN\"); kodu çalıştırıldığında yeni eleman kaçıncı satıra eklenir?",
          code: `// Mevcut liste:
// 0: OSMAN
// 1: ZEKİ
// 2: METİN
listBox1.Items.Insert(2, "SALMAN");`,
          options: [
            "1. satıra",
            "2. satıra",
            "3. satıra",
            "Listenin en sonuna (4. satıra)"
          ],
          answerIndex: 2,
          explanation: "ListBox indeksleri 0'dan başlar (0 = 1. satır, 1 = 2. satır, 2 = 3. satır). Bu yüzden Insert(2, ...) 3. satıra ekler!",
          relatedSectionId: "listbox"
        }
      ]
    }
  ]
};
