/* ==========================================================================
   ROFA BRAND - script.js
   ========================================================================== */

/* ---------- 1) الإعدادات (روابط التواصل) ---------- */
const WHATSAPP  = "201026342009";
const INSTAGRAM = "https://www.instagram.com/_rrofa_brand";
const FACEBOOK  = "#https://www.facebook.com/share/g/1Bmo5AH5Bi/?mibextid=wwXIfr"; // حطي لينك صفحة الفيسبوك هنا

/* ---------- 2) مسارات الصور (مكان الصور) ----------
   الشنط:       assets/products/1-a.jpg , 1-b.jpg  ...  لحد 10-a.jpg , 10-b.jpg
   الإكسسوارات: assets/accessories/1.jpg ... 5.jpg
   الريفيوهات:  assets/reviews/1.jpg ... 20.jpg
   كفاية تسمي الصور بنفس الأسماء وتحطيها في الفولدرات دي.            */
const bagImg = (i, side) => `assets/products/${i}-${side}.jpg`;
const accImg = (i) => `assets/accessories/${i}.jpg`;
const reviewImg = (i) => `assets/reviews/${i}.jpg`;

/* ---------- 3) الشنط العشرة ----------
   price = السعر الأصلي بالجنيه
   sale  = السعر بعد الأوفر (اختياري) ... اكتبيه بس لو فيه أوفر، والموقع بيحسب النسبة لوحده
   pics  = اكتبي 1 لو الشنطة ليها صورة واحدة بس (الافتراضي 2)         */
const products = [
  { n: ["شنطة كريستال بني بسلسلة دهبي", "Brown Crystal Bag with Golden Chain"],
    d: ["شنطة كريستال بني محروق بسلسلة دهبي مزدوجة وهاند مميز، تكمّل أي لوك سهرة أو خروجة.", "Burnt-brown crystal bag with a double golden chain and a top handle, perfect for evenings and outings."],
    price: 650 },
  { n: ["شنطة كريستال أسود لامع", "Shiny Black Crystal Bag"],
    d: ["شنطة كريستال أسود لامع مبطنة ببطانة ستان تركي.", "Shiny black crystal bag lined with Turkish satin."],
    price: 1300 },
  { n: ["شنطة بوتلي لولي أبيض", "White Pearl Pouch Bag"],
    d: ["شنطة بوتلي من اللولي الأبيض بشغل مفتوح وبطانة ستان ناعمة وإيد لولي شيك.", "White pearl pouch bag with an open weave, soft satin lining and a pearl handle."],
    price: 600 },
  { n: ["شنطة كريستال أحمر بسلسلة فضي", "Red Crystal Bag with Silver Chain"],
    d: ["شنطة كريستال أحمر لامع بإيد خرز وحلقات وسلسلة فضي.", "Sparkling red crystal bag with a beaded handle, rings and a silver chain."],
    price: 650 },
  { n: ["شنطة لولي كبيرة بفيونكة", "Large Pearl Bag with Bow"],
    d: ["شنطة لولي كبيرة بفيونكة ستان وإيد وحزام لولي طويل، قطعة مميزة للمناسبات.", "Large pearl bag with a satin bow, a top handle and a long pearl strap, a statement piece for occasions."],
    price: 1150, sale: 1050, pics: 1 },
  { n: ["شنطة لولي بسلسلة دهبي", "Pearl Bag with Golden Chain"],
    d: ["شنطة لولي بشكل بوكس صغير بإيد لولي وسلسلة دهبي، ناعمة وشيك.", "Small box-shaped pearl bag with a pearl handle and a golden chain, soft and elegant."],
    price: 650 },
  { n: ["شنطة بوتلي لولي دائرية", "Round Pearl Pouch Bag"],
    d: ["شنطة لولي دائرية بشكل بوتلي بفيونكة ستان وحزام لولي طويل.", "Round pearl pouch bag with a satin bow and a long pearl strap."],
    price: 500 },
  { n: ["شنطة كريستال أحمر بحزام خرز", "Red Crystal Bag with Beaded Strap"],
    d: ["شنطة كريستال أحمر بسلسلة دهبي وحزام كتف عريض من الخرز.", "Red crystal bag with a golden chain and a wide beaded shoulder strap."],
    price: 550 },
  { n: ["شنطة كريستال أسود وفضي", "Black and Silver Crystal Bag"],
    d: ["شنطة كريستال أسود بحزام وحواف من الخرز الفضي اللامع، شيك وعملية.", "Black crystal bag with a shiny silver beaded strap and edges, chic and practical."],
    price: 700 },
  { n: ["شنطة خرز فوشيا ميني", "Mini Fuchsia Beaded Bag"],
    d: ["شنطة ميني من الخرز الفوشيا بإيد وحزام طويل، لون مبهج لكل يوم.", "Mini fuchsia beaded bag with a handle and a long strap, a cheerful color for every day."],
    price: 500 }
];

/* ---------- 4) إكسسوارات الشنط (5 منتجات) ---------- */
const accessories = [
  { n: ["ميدالية حرف بالخرز", "Beaded Letter Keychain"],
    d: ["ميدالية حرف باسمك أو اسم حد بتحبيه، متنفذة بالخرز الوردي ومتاحة بأي حرف.", "Beaded keychain with any letter you like, handmade in pink beads."],
    price: 80 },
  { n: ["ميدالية قلب لولي", "Pearl Heart Keychain"],
    d: ["ميدالية قلب من اللولي الأبيض، تفصيلة صغيرة تفرق في شنطتك.", "Heart keychain made of white pearls, a small detail that makes your bag special."],
    price: 90 },
  { n: ["سلسلة موبايل لولي بفيونكة", "Pearl Phone Strap with Bow"],
    d: ["سلسلة موبايل من اللولي بفيونكة وردي من الخرز، تتعلق في الموبايل أو الشنطة.", "Pearl phone strap with a pink beaded bow, for your phone or your bag."],
    price: 120 },
  { n: ["ميدالية حرف كريستال", "Crystal Letter Keychain"],
    d: ["ميدالية حرف من الكريستال البنفسجي اللامع، متاحة بأي حرف.", "Shiny purple crystal letter keychain, available in any letter."],
    price: 100 },
  { n: ["ميدالية حرف وقلب", "Letter and Heart Keychain"],
    d: ["ميدالية حرف أسود لامع مع قلب أحمر من الكريستال، تتباع منفردة أو مع بعض.", "Shiny black letter with a red crystal heart, available separately or together."],
    price: 110 }
];

/* ---------- 5) صور الريفيوهات: 20 صورة ---------- */
const REVIEWS_COUNT = 20;

/* ---------- الترجمة الإنجليزي (العربي مأخوذ من الـ HTML) ---------- */
const EN = {
  brandSlogan: "Handmade bags, made with love ✨", navHome: "Home", navProducts: "Bags",
  navAccessories: "Bag Accessories", navReviews: "Reviews", navAbout: "About", navContact: "Contact",
  heroBadge: "New special collection ✨", heroTitlePrefix: "Handmade bags", heroTitleHighlight: "made with love for you 💕",
  heroDesc: "Every bag is handmade just for you, with the best materials, so you carry a bag that looks like you.",
  heroShopBtn: "Shop our collection 👜", featHandmade: "100% Handmade", featQuality: "Clean imported materials",
  featQualityDesc: "Sparkling crystal beads and strong chains", featShipping: "Fast delivery to your door",
  featShippingDesc: "Safe delivery across Egypt", featGift: "Elegant gift wrapping", featGiftDesc: "Box and gift card for presents",
  prodsTag: "Bags Collection", prodsTitle: "Our Handmade Bags Collection",
  prodsSubtitle: "Pick the bag that suits you. Any custom color or size is available.",
  accTag: "ROFA Accessories ✨", accTitle: "Bag Accessories",
  accSubtitle: "Finishing touches for your bag: golden chains, bead charms and little poms.",
  revsTag: "Customer Reviews", revsTitle: "Customer Review Screenshots", revsSubtitle: "Happy with our customers' experiences and photos 💕",
  shareReviewBtn: "Share your review and bag photo on WhatsApp", aboutTag: "Our Story", aboutTitle: "An Egyptian brand made with love",
  aboutText: "We started ROFA to make different, special handmade bags. We care about every tiny detail, like each bag is a piece of art, using quality materials that keep shining with you.",
  valHandmade: "Fine handmade work", valQuality: "Clean, trusted materials", valCustom: "Custom colors available",
  contactTag: "Here for you anytime", contactTitle: "Need to ask anything?",
  contactSubtitle: "Questions about a bag, a color change or a custom design? Message us on WhatsApp or Instagram.",
  contactWa: "ROFA WhatsApp", contactIg: "ROFA Instagram", contactFb: "ROFA Facebook",
  footerDesc: "Egyptian handmade bags and accessories brand. Every piece is made by hand with love.",
  footerRights: "", cartModalTitle: "🛒 Your Cart", formName: "Full name", formPhone: "Mobile number (WhatsApp)",
  formGov: "Governorate", formAddress: "Detailed address", formNotes: "Notes or color change (optional)",
  btnClose: "Close", btnConfirmWa: "Confirm and send on WhatsApp"
};
const UI = {
  ar: { cur: "جنيه", add: "أضيفي للسلة", buy: "اطلبي دلوقتي", added: "اتضافت للسلة ✓", empty: "السلة فاضية 🛍️", sub: "الإجمالي قبل الخصم", save: "الخصم", total: "الإجمالي النهائي", req: "من فضلك املي الاسم والموبايل والمحافظة والعنوان", gov: "-- اختاري محافظتك --", lg: "EN", noimg: "حطي الصورة هنا" },
  en: { cur: "EGP", add: "Add to cart", buy: "Order now", added: "Added to cart ✓", empty: "Your cart is empty 🛍️", sub: "Total before discount", save: "Discount", total: "Final total", req: "Please fill in name, phone, governorate and address", gov: "-- Choose governorate --", lg: "عربي", noimg: "Photo here" }
};
const GOVS = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","شمال سيناء","جنوب سيناء","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح"];

/* ---------- أدوات ---------- */
const $ = (id) => document.getElementById(id);
const finalPrice = (p) => (p.sale != null ? p.sale : Math.round(p.price * (1 - (p.disc || 0) / 100)));
const pct = (p) => (p.price > finalPrice(p) ? Math.round((p.price - finalPrice(p)) / p.price * 100) : 0);
let lang = "ar", cart = {};
try { lang = localStorage.getItem("rofa-lang") || "ar"; cart = JSON.parse(localStorage.getItem("rofa-cart") || "{}"); } catch (e) {}
const saveCart = () => { try { localStorage.setItem("rofa-cart", JSON.stringify(cart)); } catch (e) {} };
const idx = () => (lang === "ar" ? 0 : 1);
const itemOf = (key) => (key[0] === "p" ? products : accessories)[+key.slice(1)];
const imgsOf = (key) => {
  const n = +key.slice(1) + 1;
  if (key[0] !== "p") return [accImg(n)];
  return products[n - 1].pics === 1 ? [bagImg(n, "a")] : [bagImg(n, "a"), bagImg(n, "b")];
};

// نخزن النص العربي الأصلي من الـ HTML
const arText = {};
document.querySelectorAll("[data-i18n]").forEach((el) => { arText[el.dataset.i18n] = el.innerHTML; });

/* ---------- كروت المنتجات ---------- */
function slideHTML(src, name, i) {
  const fb = `<div class="img-fallback"><span class="img-fallback-icon">👜</span><span class="img-fallback-name">${name}</span><span class="img-fallback-badge">${UI[lang].noimg}</span></div>`;
  return `<div class="media-slide${i === 0 ? " active" : ""}"><img src="${src}" alt="${name}" loading="lazy" onerror="this.outerHTML=this.dataset.fb" data-fb='${fb.replace(/'/g, "&#39;")}'></div>`;
}
function cardHTML(p, key) {
  const t = UI[lang], i = idx(), imgs = imgsOf(key), name = p.n[i];
  const arrows = imgs.length > 1
    ? `<button class="slide-arrow prev" data-slide="-1" aria-label="prev">‹</button><button class="slide-arrow next" data-slide="1" aria-label="next">›</button>
       <div class="slide-dots">${imgs.map((_, j) => `<span class="slide-dot${j === 0 ? " active" : ""}"></span>`).join("")}</div>` : "";
  return `<article class="product-card">
    <div class="card-media">
      ${pct(p) ? `<span class="card-badge discount">-${pct(p)}%</span>` : ""}
      ${imgs.map((s, j) => slideHTML(s, name, j)).join("")}${arrows}
    </div>
    <div class="card-body">
      <h3 class="card-title">${name}</h3>
      <p class="card-desc">${p.d[i]}</p>
      <div class="card-price-row">
        <span class="price-current">${finalPrice(p)} ${t.cur}</span>
        ${pct(p) ? `<span class="price-old">${p.price} ${t.cur}</span>` : ""}
      </div>
      <div class="card-actions">
        <button class="btn-card-cart" data-add="${key}">🛒 ${t.add}</button>
        <button class="btn-card-buy" data-buy="${key}"> ${t.buy}</button>
      </div>
    </div>
  </article>`;
}

/* ---------- الريفيوهات ---------- */
function renderReviews() {
  let html = "";
  for (let n = 1; n <= REVIEWS_COUNT; n++) {
    html += `<div class="review-card review-img"><img src="${reviewImg(n)}" alt="review ${n}" loading="lazy" onerror="this.outerHTML='<div class=&quot;review-ph&quot;>💬 ${n}</div>'"></div>`;
  }
  $("reviewsTrack").innerHTML = html + html; // مكررة عشان الحركة المستمرة
}

/* ---------- الرسم الرئيسي ---------- */
function render() {
  const t = UI[lang], root = document.documentElement;
  root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === "ar" ? arText[k] : (EN[k] !== undefined ? EN[k] : arText[k]);
  });
  $("langToggleBtn").textContent = t.lg;
  $("productsGrid").innerHTML = products.map((p, k) => cardHTML(p, "p" + k)).join("");
  $("accessoriesGrid").innerHTML = accessories.map((p, k) => cardHTML(p, "a" + k)).join("");
  const sel = $("orderGov"), cur = sel.value;
  sel.innerHTML = `<option value="">${t.gov}</option>` + GOVS.map((g) => `<option>${g}</option>`).join("");
  sel.value = cur;
  renderCart();
}

/* ---------- السلة ---------- */
function renderCart() {
  const t = UI[lang], i = idx(), keys = Object.keys(cart);
  const count = keys.reduce((a, k) => a + cart[k], 0);
  const badge = $("cartCountBadge");
  badge.textContent = count; badge.style.display = count ? "flex" : "none";

  $("cartItemsList").innerHTML = keys.length ? keys.map((k) => {
    const p = itemOf(k);
    return `<div class="cart-item">
      <img class="cart-item-img" src="${imgsOf(k)[0]}" alt="" onerror="this.style.visibility='hidden'">
      <div class="cart-item-info"><div class="cart-item-title">${p.n[i]}</div><div class="cart-item-price">${finalPrice(p)} ${t.cur}</div></div>
      <div class="cart-qty-ctrl"><button class="cart-qty-btn" data-minus="${k}">−</button><span class="cart-qty-val">${cart[k]}</span><button class="cart-qty-btn" data-plus="${k}">+</button></div>
      <button class="cart-item-remove" data-remove="${k}" aria-label="x">×</button></div>`;
  }).join("") : `<div class="cart-empty-message"><div class="cart-empty-icon">🛍️</div>${t.empty}</div>`;

  let sub = 0, tot = 0;
  keys.forEach((k) => { const p = itemOf(k); sub += p.price * cart[k]; tot += finalPrice(p) * cart[k]; });
  $("cartSummaryBox").innerHTML = keys.length
    ? (sub > tot ? `<div class="summary-row"><span>${t.sub}</span><span>${sub} ${t.cur}</span></div><div class="summary-row"><span>${t.save}</span><span>−${sub - tot} ${t.cur}</span></div>` : "") +
      `<div class="summary-row total"><span>${t.total}</span><span>${tot} ${t.cur}</span></div>` : "";
  $("cartSummaryBox").style.display = $("checkoutForm").style.display = $("btnConfirmOrder").style.display = keys.length ? "" : "none";
}

function toast(msg) {
  const e = $("toastNotice"); e.textContent = msg; e.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("show"), 1500);
}
const openCart = () => { renderCart(); $("orderModalOverlay").classList.add("active"); };
const closeCart = () => $("orderModalOverlay").classList.remove("active");
function addToCart(key) { cart[key] = Math.min(99, (cart[key] || 0) + 1); saveCart(); renderCart(); }

/* ---------- الأحداث ---------- */
function onGridClick(e) {
  const arrow = e.target.closest(".slide-arrow");
  if (arrow) {
    const media = arrow.closest(".card-media"), slides = [...media.querySelectorAll(".media-slide")];
    const cur = slides.findIndex((s) => s.classList.contains("active"));
    const nxt = (cur + (+arrow.dataset.slide) + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle("active", j === nxt));
    media.querySelectorAll(".slide-dot").forEach((d, j) => d.classList.toggle("active", j === nxt));
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) { addToCart(add.dataset.add); toast(UI[lang].added); return; }
  const buy = e.target.closest("[data-buy]");
  if (buy) { addToCart(buy.dataset.buy); openCart(); }
}
$("productsGrid").addEventListener("click", onGridClick);
$("accessoriesGrid").addEventListener("click", onGridClick);

$("cartItemsList").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.plus) cart[d.plus] = Math.min(99, cart[d.plus] + 1);
  if (d.minus) { cart[d.minus]--; if (cart[d.minus] < 1) delete cart[d.minus]; }
  if (d.remove) delete cart[d.remove];
  saveCart(); renderCart();
});

$("headerCartBtn").onclick = openCart;
$("modalCloseBtn").onclick = closeCart;
$("btnCloseModal").onclick = closeCart;
$("orderModalOverlay").addEventListener("click", (e) => { if (e.target.id === "orderModalOverlay") closeCart(); });
$("langToggleBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("rofa-lang", lang); } catch (e) {} render(); };

// قائمة الموبايل
$("mobileToggle").onclick = () => { $("mobileToggle").classList.toggle("active"); $("navMenu").classList.toggle("open"); };
document.querySelectorAll(".nav-link").forEach((a) => a.addEventListener("click", () => { $("mobileToggle").classList.remove("active"); $("navMenu").classList.remove("open"); }));
window.addEventListener("scroll", () => document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

// روابط التواصل
const waLink = (text) => "https://wa.me/" + WHATSAPP + (text ? "?text=" + encodeURIComponent(text) : "");
$("contactWaBtn").href = waLink();
$("floatingWaBtn").href = waLink();
$("shareReviewBtn").href = waLink("رأيي في ROFA Brand: ");
$("contactIgBtn").href = INSTAGRAM;
$("contactFbBtn").href = FACEBOOK;

// تأكيد الطلب على الواتساب
$("btnConfirmOrder").onclick = () => {
  const n = $("orderName").value.trim(), p = $("orderPhone").value.trim(), g = $("orderGov").value,
        a = $("orderAddress").value.trim(), note = $("orderNotes").value.trim();
  if (!n || !p || !g || !a) { toast(UI[lang].req); return; }
  let sub = 0, tot = 0;
  const lines = Object.keys(cart).map((k) => {
    const it = itemOf(k), q = cart[k]; sub += it.price * q; tot += finalPrice(it) * q;
    return `• ${it.n[0]} × ${q} = ${finalPrice(it) * q} جنيه` + (pct(it) ? ` (خصم ${pct(it)}%)` : "");
  }).join("\n");
  const msg = `طلب جديد من موقع ROFA Brand 🛒\n\n${lines}\n\n` +
    (sub > tot ? `الإجمالي قبل الخصم: ${sub} جنيه\nالخصم: ${sub - tot} جنيه\n` : "") +
    `الإجمالي النهائي: ${tot} جنيه\n\nالاسم: ${n}\nالموبايل: ${p}\nالمحافظة: ${g}\nالعنوان: ${a}` + (note ? `\nملاحظات: ${note}` : "");
  window.open(waLink(msg), "_blank");
  cart = {}; saveCart(); renderCart(); closeCart();
};

renderReviews();
render();
