// البيانات الافتراضية للمنيو (قابلة للتعديل والحفظ من لوحة التحكم بدون مبرمج)
const defaultMenu = [
  {
    id: 1,
    nameAr: "منقوشة زعتر بلدي",
    nameEn: "Baladi Zaatar Manakish",
    category: "manakish",
    price: 12,
    bestSeller: true,
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nameAr: "منقوشة جبنة عكاوي",
    nameEn: "Akkawi Cheese Manakish",
    category: "manakish",
    price: 16,
    bestSeller: true,
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nameAr: "فطيرة لحمة بعجين",
    nameEn: "Meat Sfiha Pie",
    category: "pies",
    price: 18,
    bestSeller: true,
    img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nameAr: "كنافة نابلسية ناعمة",
    nameEn: "Soft Nabulsi Kunafa",
    category: "sweets",
    price: 20,
    bestSeller: true,
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    nameAr: "بوكس معجنات مشكلة (12 قطعة)",
    nameEn: "Mixed Pastries Box (12 Pcs)",
    category: "pastries",
    price: 28,
    bestSeller: false,
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    nameAr: "براد شاي بالنعناع الطازج",
    nameEn: "Fresh Mint Tea Pot",
    category: "drinks",
    price: 10,
    bestSeller: false,
    img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  }
];

const defaultTransactions = [
  { id: 101, date: "2026-11-26", type: "income", title: "طلب واتساب - 4 مناقيش زعتر وعكاوي", method: "تحويل / واتساب", amount: 56 },
  { id: 102, date: "2026-11-26", type: "expense", title: "توريد دقيق فاخر وزعتر بلدي", method: "كاش", amount: 25 }
];

// قواميس الترجمة AR / EN
const translations = {
  ar: {
    brandName: "مناقيشو",
    brandSub: "مطعم ومخبز",
    navHome: "الرئيسية",
    navMenu: "المنيو",
    navAbout: "من نحن",
    navBranches: "الفروع",
    navContact: "تواصل",
    navAdmin: "لوحة التحكم والمحاسبة",
    orderWhatsapp: "اطلب عبر واتساب",
    heroPill: "نكهة دافئة من الفرن إليك مباشرة",
    heroTitle: "مناقيش ومعجنات طازة كل يوم",
    heroDesc: "عجينة محضّرة يومياً بعناية، مخبوزة على الأصول بأجود المكونات الطبيعية والزعتر البلدي والأجبان الفاخرة، مع تشكيلة مميزة من الفطائر والحلويات الشرقية.",
    seeMenu: "شوف المنيو",
    branchesHours: "فروعنا وأوقات الدوام",
    heroCaption: "تُخبز طازجة عند الطلب • طابع بيتي أصيل",
    bestTitle: "الأصناف الأكثر طلباً",
    bestSub: "اختيارات زبائننا المفضلة يومياً من الفرن",
    aboutTitle: "نبذة عن مناقيشو",
    aboutDesc: "مطعم ومخبز متخصص في تقديم المناقيش الشامية، المعجنات الهشة، الفطائر، والحلويات الشرقية بوصفات بيتية دافئة وجودة ثابتة كل يوم.",
    aboutPoint1: "عجينة طازجة تُحضّر فجر كل يوم",
    aboutPoint2: "زيت زيتون بكر وزعتر بلدي وأجبان مختارة",
    aboutPoint3: "تجهيز فوري للطلبات الفردية والولائم",
    branchesTitle: "الفروع + الخريطة",
    branch1: "الفرع الرئيسي: الرياض – حي الياسمين، طريق الملك عبدالعزيز",
    branch2: "فرع النخيل: الرياض – حي النخيل، شارع التخصصي",
    openMap: "افتح الموقع على خرائط جوجل ←",
    hoursTitle: "أوقات الدوام + التواصل",
    hoursWeek: "السبت – الخميس: 6:30 ص – 12:00 م",
    hoursFri: "الجمعة: 1:00 ظ – 1:00 ص",
    menuTitle: "المنيو",
    menuSub: "اختر القسم واضغط «اطلب» لفتح واتساب باسم الصنف جاهزاً في الرسالة",
    catAll: "الكل",
    catManakish: "مناقيش",
    catPastries: "معجنات",
    catPies: "فطائر",
    catSweets: "حلويات",
    catDrinks: "مشروبات",
    contactTitle: "تواصل معنا أو اطلب للمناسبات",
    contactDesc: "نجهز طلبات الضيافة، الاجتماعات، والولائم طازجة في الموعد المحدد وبكميات تناسب مناسبتك.",
    contactWaBtn: "محادثة فورية عبر واتساب",
    formTitle: "أرسل استفسار أو طلب خاص",
    formSubmit: "إرسال الرسالة",
    footerCopy: "© 2026 مطعم ومخبز مناقيشو. جميع الحقوق محفوظة.",
    currency: "ر.س",
    orderBtnText: "[ اطلب ]"
  },
  en: {
    brandName: "Manakisho",
    brandSub: "Restaurant & Bakery",
    navHome: "Home",
    navMenu: "Menu",
    navAbout: "About Us",
    navBranches: "Branches",
    navContact: "Contact",
    navAdmin: "Dashboard & Accounting",
    orderWhatsapp: "Order via WhatsApp",
    heroPill: "Warm homemade flavor straight from the oven",
    heroTitle: "Fresh Manakish & Pastries Every Day",
    heroDesc: "Daily freshly prepared dough baked to perfection with natural ingredients, authentic zaatar, premium cheeses, pies, and oriental sweets.",
    seeMenu: "Explore Menu",
    branchesHours: "Branches & Hours",
    heroCaption: "Baked fresh to order • Authentic homemade touch",
    bestTitle: "Most Ordered Items",
    bestSub: "Our customers' daily favorites straight from the oven",
    aboutTitle: "About Manakisho",
    aboutDesc: "A restaurant and bakery specializing in Levantine manakish, flaky pastries, savory pies, and oriental sweets made daily with warm homemade recipes.",
    aboutPoint1: "Fresh dough prepared every dawn",
    aboutPoint2: "Extra virgin olive oil, wild zaatar & fine cheeses",
    aboutPoint3: "Fast preparation for individual orders & catering",
    branchesTitle: "Branches + Map",
    branch1: "Main Branch: Riyadh – Al Yasmin Dist., King Abdulaziz Rd",
    branch2: "Al Nakheel Branch: Riyadh – Al Nakheel Dist., Takhassusi St",
    openMap: "Open in Google Maps →",
    hoursTitle: "Opening Hours + Contact",
    hoursWeek: "Sat – Thu: 6:30 AM – 12:00 AM",
    hoursFri: "Friday: 1:00 PM – 1:00 AM",
    menuTitle: "Our Menu",
    menuSub: "Pick a category and tap 'Order' to open WhatsApp with the item name ready",
    catAll: "All",
    catManakish: "Manakish",
    catPastries: "Pastries",
    catPies: "Pies",
    catSweets: "Sweets",
    catDrinks: "Drinks",
    contactTitle: "Contact Us or Book Catering",
    contactDesc: "We prepare fresh hospitality boxes for meetings, gatherings, and special events right on time.",
    contactWaBtn: "Chat Now on WhatsApp",
    formTitle: "Send an Inquiry or Custom Order",
    formSubmit: "Send Message",
    footerCopy: "© 2026 Manakisho Restaurant & Bakery. All rights reserved.",
    currency: "SAR",
    orderBtnText: "[ Order ]"
  }
};

// الحالة المخزنة محلياً
let currentLang = "ar";
let activeCategory = "all";
let menuItems = JSON.parse(localStorage.getItem("manakisho_menu")) || defaultMenu;
let transactions = JSON.parse(localStorage.getItem("manakisho_tx")) || defaultTransactions;
let whatsappNumber = localStorage.getItem("manakisho_wa") || "966500000000";

function saveState() {
  localStorage.setItem("manakisho_menu", JSON.stringify(menuItems));
  localStorage.setItem("manakisho_tx", JSON.stringify(transactions));
  localStorage.setItem("manakisho_wa", whatsappNumber);
}

function buildWaLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function updateGlobalWhatsappLinks() {
  const genericMsg = currentLang === "ar"
    ? "السلام عليكم، أرغب في الطلب من مطعم ومخبز مناقيشو"
    : "Hello, I would like to place an order from Manakisho";
  const url = buildWaLink(genericMsg);
  document.getElementById("topWhatsappBtn").href = url;
  document.getElementById("contactWhatsappBtn").href = url;
  document.getElementById("mobileWhatsappBtn").href = url;
  document.getElementById("displayPhoneLine").textContent =
    currentLang === "ar" ? `الهاتف / واتساب: +${whatsappNumber}` : `Phone / WhatsApp: +${whatsappNumber}`;
  document.getElementById("waNumberInput").value = whatsappNumber;
}

// عرض الأصناف الأكثر طلباً (4 كروت)
function renderBestSellers() {
  const grid = document.getElementById("bestSellersGrid");
  const t = translations[currentLang];
  const best = menuItems.filter(i => i.bestSeller).slice(0, 4);

  grid.innerHTML = best.map(item => {
    const title = currentLang === "ar" ? item.nameAr : item.nameEn;
    return `
      <article class="item-card">
        <div class="item-img">
          <img src="${item.img}" alt="${title}" />
        </div>
        <div class="item-info">
          <h3>${title}</h3>
          <span class="price">${item.price} ${t.currency}</span>
        </div>
      </article>
    `;
  }).join("");
}

// عرض شبكة المنيو كاملة مع زر واتساب يحمل اسم الصنف وسعره
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const t = translations[currentLang];
  const filtered = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  grid.innerHTML = filtered.map(item => {
    const title = currentLang === "ar" ? item.nameAr : item.nameEn;
    const msg = currentLang === "ar"
      ? `السلام عليكم، أريد طلب: ${item.nameAr} (السعر: ${item.price} ر.س)`
      : `Hello, I want to order: ${item.nameEn} (Price: ${item.price} SAR)`;

    return `
      <article class="menu-card">
        <img src="${item.img}" alt="${title}" />
        <div class="menu-card-body">
          <h3>${title}</h3>
          <span class="menu-price">${item.price} ${t.currency}</span>
          <a class="order-btn" href="${buildWaLink(msg)}" target="_blank" rel="noopener">
            ${t.orderBtnText}
          </a>
        </div>
      </article>
    `;
  }).join("");
}

// التبديل بين العربية والإنجليزية
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.getElementById("langToggle").textContent = lang === "ar" ? "EN" : "عربي";
  document.getElementById("langToggleMobile").textContent = lang === "ar" ? "English (EN)" : "العربية (AR)";

  updateGlobalWhatsappLinks();
  renderBestSellers();
  renderMenu();
}

// =========================================================
// لوحة التحكم وإدارة المنيو بدون مبرمج
// =========================================================
function renderAdminMenu() {
  const tbody = document.getElementById("adminMenuTbody");
  tbody.innerHTML = menuItems.map(item => `
    <tr>
      <td><img src="${item.img}" alt="" class="thumb-img" /></td>
      <td><strong>${item.nameAr}</strong><br><small>${item.nameEn}</small></td>
      <td>${item.category}</td>
      <td>
        <input type="number" class="inline-price-input" value="${item.price}" min="1" step="0.5"
               onchange="updateItemPrice(${item.id}, this.value)" /> ر.س
      </td>
      <td>
        <input type="checkbox" ${item.bestSeller ? "checked" : ""}
               onchange="toggleBestSeller(${item.id}, this.checked)" />
      </td>
      <td>
        <button type="button" class="btn-danger" onclick="deleteMenuItem(${item.id})">حذف</button>
      </td>
    </tr>
  `).join("");
}

window.updateItemPrice = function (id, newPrice) {
  const item = menuItems.find(i => i.id === id);
  if (item && Number(newPrice) > 0) {
    item.price = Number(newPrice);
    saveState();
    renderBestSellers();
    renderMenu();
  }
};

window.toggleBestSeller = function (id, checked) {
  const item = menuItems.find(i => i.id === id);
  if (item) {
    item.bestSeller = checked;
    saveState();
    renderBestSellers();
  }
};

window.deleteMenuItem = function (id) {
  menuItems = menuItems.filter(i => i.id !== id);
  saveState();
  renderAdminMenu();
  renderBestSellers();
  renderMenu();
};

// =========================================================
// نظام المحاسبة المتكامل
// =========================================================
function renderAccounting() {
  const tbody = document.getElementById("accountingTbody");
  let revenue = 0;
  let expenses = 0;

  transactions.forEach(tx => {
    if (tx.type === "income") revenue += Number(tx.amount);
    else expenses += Number(tx.amount);
  });

  const profit = revenue - expenses;
  document.getElementById("kpiRevenue").textContent = `${revenue.toFixed(2)} ر.س`;
  document.getElementById("kpiExpenses").textContent = `${expenses.toFixed(2)} ر.س`;
  document.getElementById("kpiProfit").textContent = `${profit.toFixed(2)} ر.س`;
  document.getElementById("kpiCount").textContent = transactions.length;

  tbody.innerHTML = transactions.map(tx => `
    <tr>
      <td>${tx.date}</td>
      <td><span class="${tx.type === "income" ? "badge-in" : "badge-out"}">${tx.type === "income" ? "مبيعات (+)" : "مصروفات (-)"}</span></td>
      <td>${tx.title}</td>
      <td>${tx.method}</td>
      <td><strong>${Number(tx.amount).toFixed(2)} ر.س</strong></td>
      <td><button type="button" class="btn-danger" onclick="deleteTx(${tx.id})">حذف</button></td>
    </tr>
  `).join("");
}

window.deleteTx = function (id) {
  transactions = transactions.filter(t => t.id !== id);
  saveState();
  renderAccounting();
};

// الأحداث والتفاعلات
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage("ar");
  renderAdminMenu();
  renderAccounting();

  // أزرار تصنيفات المنيو
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      renderMenu();
    });
  });

  // تبديل اللغة AR / EN
  const handleLangSwitch = () => applyLanguage(currentLang === "ar" ? "en" : "ar");
  document.getElementById("langToggle").addEventListener("click", handleLangSwitch);
  document.getElementById("langToggleMobile").addEventListener("click", handleLangSwitch);

  // قائمة الجوال
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mobileDrawer").classList.toggle("open");
  });

  // فتح وإغلاق لوحة التحكم
  const modal = document.getElementById("adminModal");
  const openModal = () => modal.classList.add("open");
  const closeModal = () => modal.classList.remove("open");

  document.getElementById("openAdminBtn").addEventListener("click", openModal);
  document.getElementById("openAdminMobileBtn").addEventListener("click", openModal);
  document.getElementById("footerAdminBtn").addEventListener("click", openModal);
  document.getElementById("closeAdminBtn").addEventListener("click", closeModal);

  // تبويبات لوحة التحكم
  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });

  // إضافة صنف جديد من لوحة التحكم
  document.getElementById("addItemForm").addEventListener("submit", e => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      nameAr: document.getElementById("itemNameAr").value.trim(),
      nameEn: document.getElementById("itemNameEn").value.trim(),
      category: document.getElementById("itemCategory").value,
      price: Number(document.getElementById("itemPrice").value),
      bestSeller: document.getElementById("itemBestSeller").checked,
      img: document.getElementById("itemImgUrl").value.trim() ||
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
    };
    menuItems.unshift(newItem);
    saveState();
    e.target.reset();
    renderAdminMenu();
    renderBestSellers();
    renderMenu();
  });

  // إضافة عملية محاسبية
  document.getElementById("accountingForm").addEventListener("submit", e => {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0];
    transactions.unshift({
      id: Date.now(),
      date: today,
      type: document.getElementById("txType").value,
      title: document.getElementById("txTitle").value.trim(),
      method: document.getElementById("txMethod").value,
      amount: Number(document.getElementById("txAmount").value)
    });
    saveState();
    e.target.reset();
    renderAccounting();
  });

  // تصدير كشف الحساب CSV
  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const rows = [["Date", "Type", "Description", "Method", "Amount"]];
    transactions.forEach(t => rows.push([t.date, t.type, `"${t.title}"`, t.method, t.amount]));
    const csvContent = "\uFEFF" + rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "manakisho-accounting.csv";
    link.click();
  });

  // حفظ رقم الواتساب
  document.getElementById("settingsForm").addEventListener("submit", e => {
    e.preventDefault();
    whatsappNumber = document.getElementById("waNumberInput").value.replace(/\D/g, "");
    saveState();
    updateGlobalWhatsappLinks();
    renderMenu();
    document.getElementById("settingsFeedback").textContent = "تم حفظ رقم الواتساب وتحديث جميع أزرار الطلب بنجاح.";
  });

  // نموذج تواصل معنا
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const msg = document.getElementById("cMsg").value.trim();
    const waText = `استفسار من الموقع:\nالاسم: ${name}\nالجوال: ${phone}\nالرسالة: ${msg}`;
    window.open(buildWaLink(waText), "_blank", "noopener");
    document.getElementById("contactFeedback").textContent = "جاري تحويلك إلى واتساب لإرسال رسالتك...";
    e.target.reset();
  });
});