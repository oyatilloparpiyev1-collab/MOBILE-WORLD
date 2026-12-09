/* ==========================================================================
   MOBILE WORLD — 200 TA SMARTFON KATALOGI VA BARCHA INTERAKTIV FUNKSIYALAR
   ========================================================================== */

// Brendlar va real rasm manbalari (har bir brend uchun bir nechta real smartfon rasmlari)
const BRAND_IMAGES = {
    "Apple": [
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1726587912121-ea21fcc57ff8?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=600&q=80"
    ],
    "Samsung": [
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1707227156484-41d0f9f3b1e0?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=600&q=80"
    ],
    "Xiaomi": [
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=600&q=80"
    ],
    "Redmi": [
        "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=600&q=80"
    ],
    "Honor": [
        "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1533228100845-08145b01de14?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=600&q=80"
    ],
    "Google Pixel": [
        "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1635870723802-e88d76ae324e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?auto=format&fit=crop&w=600&q=80"
    ],
    "OnePlus": [
        "https://images.unsplash.com/photo-1649859394614-dc4f7290b7f2?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80"
    ],
    "Nothing": [
        "https://images.unsplash.com/photo-1676115724698-7044b14483a1?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=600&q=80"
    ],
    "ASUS": [
        "https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=600&q=80"
    ]
};

// Base modellar shabloni (200 ta unikal konfiguratsiyani generatsiya qilish uchun)
const BASE_MODELS = [
    // Apple
    { brand: "Apple", name: "iPhone 16 Pro Max", basePrice: 1299, cpu: "Apple A18 Pro (3nm)", cam: "48MP + 48MP + 12MP (5x)", bat: "4685 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 16 Pro", basePrice: 1099, cpu: "Apple A18 Pro (3nm)", cam: "48MP + 48MP + 12MP", bat: "3582 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 16 Plus", basePrice: 949, cpu: "Apple A18", cam: "48MP Fusion + 12MP", bat: "4674 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 16", basePrice: 849, cpu: "Apple A18", cam: "48MP Fusion + 12MP", bat: "3561 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 15 Pro Max", basePrice: 1149, cpu: "Apple A17 Pro", cam: "48MP + 12MP + 12MP", bat: "4441 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 15 Pro", basePrice: 979, cpu: "Apple A17 Pro", cam: "48MP + 12MP + 12MP", bat: "3274 mAh", ram: "8GB" },
    { brand: "Apple", name: "iPhone 15", basePrice: 749, cpu: "Apple A16 Bionic", cam: "48MP + 12MP", bat: "3349 mAh", ram: "6GB" },
    { brand: "Apple", name: "iPhone 14 Pro Max", basePrice: 920, cpu: "Apple A16 Bionic", cam: "48MP + 12MP + 12MP", bat: "4323 mAh", ram: "6GB" },
    { brand: "Apple", name: "iPhone 14", basePrice: 630, cpu: "Apple A15 Bionic", cam: "12MP + 12MP", bat: "3279 mAh", ram: "6GB" },
    { brand: "Apple", name: "iPhone 13", basePrice: 530, cpu: "Apple A15 Bionic", cam: "12MP + 12MP", bat: "3240 mAh", ram: "4GB" },

    // Samsung
    { brand: "Samsung", name: "Galaxy S25 Ultra", basePrice: 1299, cpu: "Snapdragon 8 Elite", cam: "200MP + 50MP + 50MP + 10MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy S25+", basePrice: 999, cpu: "Snapdragon 8 Elite", cam: "50MP + 12MP + 10MP", bat: "4900 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy S25", basePrice: 829, cpu: "Snapdragon 8 Elite", cam: "50MP + 12MP + 10MP", bat: "4000 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy S24 Ultra", basePrice: 1080, cpu: "Snapdragon 8 Gen 3", cam: "200MP + 50MP + 12MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy Z Fold 6", basePrice: 1699, cpu: "Snapdragon 8 Gen 3", cam: "50MP + 12MP + 10MP", bat: "4400 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy Z Flip 6", basePrice: 950, cpu: "Snapdragon 8 Gen 3", cam: "50MP + 12MP", bat: "4000 mAh", ram: "12GB" },
    { brand: "Samsung", name: "Galaxy S24 FE", basePrice: 620, cpu: "Exynos 2400e", cam: "50MP + 12MP + 8MP", bat: "4700 mAh", ram: "8GB" },
    { brand: "Samsung", name: "Galaxy A55 5G", basePrice: 390, cpu: "Exynos 1480", cam: "50MP + 12MP + 5MP", bat: "5000 mAh", ram: "8GB" },
    { brand: "Samsung", name: "Galaxy A35 5G", basePrice: 310, cpu: "Exynos 1380", cam: "50MP + 8MP + 5MP", bat: "5000 mAh", ram: "8GB" },
    { brand: "Samsung", name: "Galaxy M55 5G", basePrice: 340, cpu: "Snapdragon 7 Gen 1", cam: "50MP + 8MP + 2MP", bat: "5000 mAh", ram: "8GB" },

    // Xiaomi
    { brand: "Xiaomi", name: "Xiaomi 15 Pro", basePrice: 949, cpu: "Snapdragon 8 Elite", cam: "50MP Leica + 50MP + 50MP", bat: "6100 mAh", ram: "16GB" },
    { brand: "Xiaomi", name: "Xiaomi 15", basePrice: 760, cpu: "Snapdragon 8 Elite", cam: "50MP Leica Triple", bat: "5400 mAh", ram: "12GB" },
    { brand: "Xiaomi", name: "Xiaomi 14 Ultra", basePrice: 1050, cpu: "Snapdragon 8 Gen 3", cam: "50MP 1-inch Leica Quad", bat: "5000 mAh", ram: "16GB" },
    { brand: "Xiaomi", name: "Xiaomi 14T Pro", basePrice: 680, cpu: "Dimensity 9300+", cam: "50MP Leica + 50MP + 12MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "Xiaomi", name: "Xiaomi 14T", basePrice: 520, cpu: "Dimensity 8300 Ultra", cam: "50MP Leica + 50MP + 12MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "Xiaomi", name: "Xiaomi Mix Fold 4", basePrice: 1450, cpu: "Snapdragon 8 Gen 3", cam: "50MP Leica Quad", bat: "5100 mAh", ram: "16GB" },
    { brand: "Xiaomi", name: "Xiaomi 13T Pro", basePrice: 540, cpu: "Dimensity 9200+", cam: "50MP Leica + 50MP", bat: "5000 mAh", ram: "12GB" },

    // Redmi
    { brand: "Redmi", name: "Redmi Note 14 Pro+ 5G", basePrice: 410, cpu: "Snapdragon 7s Gen 3", cam: "200MP OIS + 8MP + 2MP", bat: "6200 mAh", ram: "12GB" },
    { brand: "Redmi", name: "Redmi Note 14 Pro 5G", basePrice: 340, cpu: "Dimensity 7300 Ultra", cam: "200MP OIS + 8MP + 2MP", bat: "5500 mAh", ram: "8GB" },
    { brand: "Redmi", name: "Redmi Note 13 Pro+ 5G", basePrice: 360, cpu: "Dimensity 7200 Ultra", cam: "200MP OIS + 8MP + 2MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "Redmi", name: "Redmi Note 13 Pro", basePrice: 270, cpu: "Helio G99 Ultra", cam: "200MP + 8MP + 2MP", bat: "5000 mAh", ram: "8GB" },
    { brand: "Redmi", name: "Redmi K80 Pro", basePrice: 560, cpu: "Snapdragon 8 Elite", cam: "50MP + 50MP + 32MP", bat: "6000 mAh", ram: "16GB" },
    { brand: "Redmi", name: "Redmi Turbo 3", basePrice: 330, cpu: "Snapdragon 8s Gen 3", cam: "50MP Sony LYT-600", bat: "5000 mAh", ram: "12GB" },
    { brand: "Redmi", name: "Redmi Note 13", basePrice: 195, cpu: "Snapdragon 685", cam: "108MP + 8MP + 2MP", bat: "5000 mAh", ram: "8GB" },

    // Honor
    { brand: "Honor", name: "Honor Magic 7 Pro", basePrice: 1040, cpu: "Snapdragon 8 Elite", cam: "200MP Periscope + 50MP + 50MP", bat: "5850 mAh", ram: "16GB" },
    { brand: "Honor", name: "Honor Magic 6 Pro", basePrice: 890, cpu: "Snapdragon 8 Gen 3", cam: "180MP + 50MP + 50MP", bat: "5600 mAh", ram: "12GB" },
    { brand: "Honor", name: "Honor Magic V3", basePrice: 1590, cpu: "Snapdragon 8 Gen 3", cam: "50MP + 50MP + 40MP", bat: "5150 mAh", ram: "16GB" },
    { brand: "Honor", name: "Honor 200 Pro", basePrice: 580, cpu: "Snapdragon 8s Gen 3", cam: "50MP Harcourt + 50MP + 12MP", bat: "5200 mAh", ram: "12GB" },
    { brand: "Honor", name: "Honor 200", basePrice: 430, cpu: "Snapdragon 7 Gen 3", cam: "50MP + 50MP + 12MP", bat: "5200 mAh", ram: "12GB" },
    { brand: "Honor", name: "Honor X9b 5G", basePrice: 310, cpu: "Snapdragon 6 Gen 1", cam: "108MP + 5MP + 2MP", bat: "5800 mAh", ram: "12GB" },

    // Google Pixel
    { brand: "Google Pixel", name: "Pixel 9 Pro XL", basePrice: 1099, cpu: "Google Tensor G4", cam: "50MP + 48MP + 48MP", bat: "5060 mAh", ram: "16GB" },
    { brand: "Google Pixel", name: "Pixel 9 Pro", basePrice: 999, cpu: "Google Tensor G4", cam: "50MP + 48MP + 48MP", bat: "4700 mAh", ram: "16GB" },
    { brand: "Google Pixel", name: "Pixel 9", basePrice: 799, cpu: "Google Tensor G4", cam: "50MP + 48MP", bat: "4700 mAh", ram: "12GB" },
    { brand: "Google Pixel", name: "Pixel 9 Pro Fold", basePrice: 1699, cpu: "Google Tensor G4", cam: "48MP + 10.8MP + 10.5MP", bat: "4650 mAh", ram: "16GB" },
    { brand: "Google Pixel", name: "Pixel 8 Pro", basePrice: 780, cpu: "Google Tensor G3", cam: "50MP + 48MP + 48MP", bat: "5050 mAh", ram: "12GB" },
    { brand: "Google Pixel", name: "Pixel 8a", basePrice: 460, cpu: "Google Tensor G3", cam: "64MP + 13MP", bat: "4492 mAh", ram: "8GB" },

    // OnePlus
    { brand: "OnePlus", name: "OnePlus 13", basePrice: 899, cpu: "Snapdragon 8 Elite", cam: "50MP Hasselblad Triple", bat: "6000 mAh", ram: "16GB" },
    { brand: "OnePlus", name: "OnePlus 12", basePrice: 740, cpu: "Snapdragon 8 Gen 3", cam: "50MP + 64MP + 48MP", bat: "5400 mAh", ram: "16GB" },
    { brand: "OnePlus", name: "OnePlus 12R", basePrice: 499, cpu: "Snapdragon 8 Gen 2", cam: "50MP Sony IMX890", bat: "5500 mAh", ram: "16GB" },
    { brand: "OnePlus", name: "OnePlus Open", basePrice: 1399, cpu: "Snapdragon 8 Gen 2", cam: "48MP + 64MP + 48MP", bat: "4805 mAh", ram: "16GB" },
    { brand: "OnePlus", name: "OnePlus Nord 4", basePrice: 420, cpu: "Snapdragon 7+ Gen 3", cam: "50MP + 8MP", bat: "5500 mAh", ram: "12GB" },

    // Nothing & ASUS
    { brand: "Nothing", name: "Nothing Phone (2)", basePrice: 560, cpu: "Snapdragon 8+ Gen 1", cam: "50MP + 50MP", bat: "4700 mAh", ram: "12GB" },
    { brand: "Nothing", name: "Nothing Phone (2a) Plus", basePrice: 380, cpu: "Dimensity 7350 Pro", cam: "50MP + 50MP", bat: "5000 mAh", ram: "12GB" },
    { brand: "ASUS", name: "ASUS ROG Phone 9 Pro", basePrice: 1199, cpu: "Snapdragon 8 Elite", cam: "50MP + 32MP + 13MP", bat: "5800 mAh", ram: "24GB" },
    { brand: "ASUS", name: "ASUS Zenfone 11 Ultra", basePrice: 850, cpu: "Snapdragon 8 Gen 3", cam: "50MP Gimbal + 32MP", bat: "5500 mAh", ram: "16GB" }
];

const STORAGES = ["128GB", "256GB", "512GB", "1TB"];
const COLORS = ["Titanium Black", "Natural Titanium", "Desert Gold", "Arctic Silver", "Midnight Blue", "Emerald Green"];

// 200 ta unikal smartfon katalogini yaratish funksiyasi
function generate200Smartphones() {
    const phones = [];
    let idCounter = 1;

    while (phones.length < 200) {
        const base = BASE_MODELS[(idCounter - 1) % BASE_MODELS.length];
        const storageIndex = Math.floor((idCounter - 1) / BASE_MODELS.length) % STORAGES.length;
        const storage = STORAGES[storageIndex];
        const color = COLORS[idCounter % COLORS.length];

        // Xotira hajmiga qarab narx qo'shish
        const storageExtra = storage === "128GB" ? 0 : storage === "256GB" ? 90 : storage === "512GB" ? 210 : 380;
        const rawPrice = base.basePrice + storageExtra;

        // Chegirma va bestseller belgilarini taqsimlash
        const hasDiscount = idCounter % 4 === 0; // Har 4-telefon chegirmada
        const discountPercent = hasDiscount ? (idCounter % 8 === 0 ? 15 : 10) : 0;
        const finalPrice = hasDiscount ? Math.round(rawPrice * (1 - discountPercent / 100)) : rawPrice;
        const isBestseller = idCounter % 5 === 1 || idCounter <= 8;

        // Brendga mos rasm tanlash
        const brandImgs = BRAND_IMAGES[base.brand] || BRAND_IMAGES["Apple"];
        const image = brandImgs[idCounter % brandImgs.length];

        phones.push({
            id: idCounter,
            brand: base.brand,
            name: `${base.name} (${storage})`,
            shortName: base.name,
            color: color,
            storage: storage,
            ram: storage === "1TB" && base.ram === "12GB" ? "16GB" : base.ram,
            camera: base.cam,
            battery: base.bat,
            processor: base.cpu,
            price: finalPrice,
            oldPrice: hasDiscount ? rawPrice : null,
            discount: discountPercent,
            bestseller: isBestseller,
            image: image,
            description: `${base.name} (${color}) — ${base.cpu} protsessori va ${base.cam} professional kamera tizimi bilan jihozlangan zamonaviy smartfon. ${base.bat} sig‘imli batareya kun davomida uzluksiz ishlashni ta'minlaydi.`
        });

        idCounter++;
    }
    return phones;
}

const ALL_PRODUCTS = generate200Smartphones();

// Aksessuarlar ma'lumotlari
const ACCESSORIES = [
    { id: 1001, name: "Apple AirPods Pro (2-avlod USB-C)", desc: "Faol shovqinni bostirish (ANC) va H2 chipi.", price: 239, image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=80" },
    { id: 1002, name: "Samsung Galaxy Watch Ultra", desc: "Titan korpus, GPS va 100 soatgacha batareya.", price: 549, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=500&q=80" },
    { id: 1003, name: "MagSafe PowerBank 10,000 mAh", desc: "15W tezkor simsiz va 30W PD quvvatlash.", price: 79, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=80" },
    { id: 1004, name: "GaN 100W Tezkor Quvvatlagich", desc: "3 ta USB-C portli universal tezkor adapter.", price: 55, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80" }
];

/* ==========================================================================
   HOLAT (STATE) VA LOCALSTORAGE BOSHQARUVI
   ========================================================================== */
let filteredProducts = [...ALL_PRODUCTS];
let visibleCount = 20;
let cart = JSON.parse(localStorage.getItem("mw_cart")) || [];
let compareList = JSON.parse(localStorage.getItem("mw_compare")) || [];

// DOM Elementlari
const productsGrid = document.getElementById("productsGrid");
const resultsCounter = document.getElementById("resultsCounter");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("liveSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");

const brandFilter = document.getElementById("brandFilter");
const storageFilter = document.getElementById("storageFilter");
const priceFilter = document.getElementById("priceFilter");
const tagFilter = document.getElementById("tagFilter");
const sortFilter = document.getElementById("sortFilter");

/* ==========================================================================
   MAHSULOTLARNI RENDER QILISH VA FILTRLASH
   ========================================================================== */
function renderProducts() {
    const toShow = filteredProducts.slice(0, visibleCount);
    resultsCounter.textContent = `${filteredProducts.length} ta smartfon topildi`;

    if (toShow.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class='bx bx-search-alt' style="font-size: 3.5rem; color: var(--text-secondary);"></i>
                <h3 style="margin: 12px 0 6px;">Hech qanday smartfon topilmadi</h3>
                <p style="color: var(--text-secondary); margin-bottom: 18px;">Qidiruv so‘zini yoki filtrlarni o‘zgartirib ko‘ring.</p>
                <button class="btn btn-primary" onclick="resetAllFilters()">Barcha filtrlarni tozalash</button>
            </div>
        `;
        loadMoreBtn.style.display = "none";
        return;
    }

    productsGrid.innerHTML = toShow.map(phone => {
        const isCompared = compareList.includes(phone.id);
        const fallbackUrl = `https://placehold.co/500x500/1d1d1f/ffffff?text=${encodeURIComponent(phone.shortName)}`;

        return `
            <div class="product-card">
                <div class="card-badges">
                    <div class="badge-group">
                        ${phone.discount ? `<span class="card-badge badge-discount">-${phone.discount}%</span>` : ""}
                        ${phone.bestseller ? `<span class="card-badge badge-bestseller">BESTSELLER</span>` : ""}
                    </div>
                    <button class="compare-toggle-btn ${isCompared ? 'active' : ''}" 
                            onclick="toggleCompare(${phone.id})" 
                            title="Taqqoslashga qo‘shish">
                        <i class='bx bx-git-compare'></i>
                    </button>
                </div>

                <div class="product-img-wrap" onclick="openProductModal(${phone.id})">
                    <img src="${phone.image}" alt="${phone.name}" loading="lazy"
                         onerror="this.onerror=null; this.src='${fallbackUrl}';">
                </div>

                <div>
                    <span class="product-brand">${phone.brand}</span>
                    <h3 class="product-title" onclick="openProductModal(${phone.id})">${phone.name}</h3>
                    
                    <div class="product-specs-mini">
                        <span><i class='bx bx-microchip'></i> ${phone.processor.split(' ')[0]} ${phone.processor.split(' ')[1] || ''}</span>
                        <span><i class='bx bx-memory-card'></i> ${phone.ram} / ${phone.storage}</span>
                        <span><i class='bx bx-camera'></i> ${phone.camera.split('+')[0]}</span>
                        <span><i class='bx bx-battery'></i> ${phone.battery}</span>
                    </div>

                    <div class="product-bottom">
                        <div class="price-box">
                            ${phone.oldPrice ? `<span class="old-price">$${phone.oldPrice.toLocaleString()}</span>` : ""}
                            <span class="current-price">$${phone.price.toLocaleString()}</span>
                        </div>
                        <div class="card-actions">
                            <button class="btn-detail" onclick="openProductModal(${phone.id})" title="Batafsil">
                                <i class='bx bx-show'></i>
                            </button>
                            <button class="btn-add-cart" onclick="addToCart(${phone.id})">
                                <i class='bx bx-cart-add'></i> Qo‘shish
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // "Yana ko'rsatish" tugmasi holati
    if (visibleCount < filteredProducts.length) {
        loadMoreBtn.style.display = "inline-flex";
        const remaining = filteredProducts.length - visibleCount;
        loadMoreBtn.textContent = `Yana ko‘rsatish (${Math.min(20, remaining)} ta / qolgan: ${remaining})`;
    } else {
        loadMoreBtn.style.display = "none";
    }
}

function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const brand = brandFilter.value;
    const storage = storageFilter.value;
    const priceRange = priceFilter.value;
    const tag = tagFilter.value;
    const sortBy = sortFilter.value;

    clearSearchBtn.style.display = query ? "block" : "none";

    filteredProducts = ALL_PRODUCTS.filter(phone => {
        // Jonli qidiruv
        const matchesSearch = !query || 
            phone.name.toLowerCase().includes(query) ||
            phone.brand.toLowerCase().includes(query) ||
            phone.processor.toLowerCase().includes(query);

        // Brend
        const matchesBrand = brand === "all" || phone.brand === brand;

        // Xotira
        const matchesStorage = storage === "all" || phone.storage === storage;

        // Narx
        let matchesPrice = true;
        if (priceRange !== "all") {
            const [min, max] = priceRange.split("-").map(Number);
            matchesPrice = phone.price >= min && phone.price <= max;
        }

        // Chegirma / Bestseller
        let matchesTag = true;
        if (tag === "bestseller") matchesTag = phone.bestseller;
        if (tag === "discount") matchesTag = phone.discount > 0;

        return matchesSearch && matchesBrand && matchesStorage && matchesPrice && matchesTag;
    });

    // Saralash
    if (sortBy === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Brend tugmachalarini sinxronlash
    document.querySelectorAll(".brand-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.brand === brand);
    });

    visibleCount = 20;
    renderProducts();
}

function resetAllFilters() {
    searchInput.value = "";
    brandFilter.value = "all";
    storageFilter.value = "all";
    priceFilter.value = "all";
    tagFilter.value = "all";
    sortFilter.value = "default";
    applyFilters();
}

/* ==========================================================================
   AKSESSUARLARNI CHIQARISH
   ========================================================================== */
function renderAccessories() {
    const grid = document.getElementById("accessoriesGrid");
    grid.innerHTML = ACCESSORIES.map(acc => `
        <div class="acc-card">
            <img src="${acc.image}" alt="${acc.name}" 
                 onerror="this.src='https://placehold.co/400x300/1d1d1f/fff?text=Accessory'">
            <h4>${acc.name}</h4>
            <p>${acc.desc}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
                <strong style="font-size:1.15rem;">$${acc.price}</strong>
                <button class="btn-add-cart" onclick="addAccessoryToCart(${acc.id})">
                    <i class='bx bx-cart-add'></i> Savatga
                </button>
            </div>
        </div>
    `).join("");
}

/* ==========================================================================
   BATAFSIL MODAL OYNA
   ========================================================================== */
function openProductModal(id) {
    const phone = ALL_PRODUCTS.find(p => p.id === id);
    if (!phone) return;

    const fallbackUrl = `https://placehold.co/600x600/1d1d1f/ffffff?text=${encodeURIComponent(phone.shortName)}`;
    const content = document.getElementById("productModalContent");

    content.innerHTML = `
        <img src="${phone.image}" alt="${phone.name}" 
             onerror="this.onerror=null; this.src='${fallbackUrl}';">
        <div>
            <span class="product-brand">${phone.brand} • ${phone.color}</span>
            <h2 style="font-size:1.8rem; margin:6px 0 12px;">${phone.name}</h2>
            <p style="color:var(--text-secondary); font-size:0.95rem;">${phone.description}</p>

            <div class="spec-list">
                <div class="spec-box"><small>Protsessor</small><strong>${phone.processor}</strong></div>
                <div class="spec-box"><small>Operativ va Ichki xotira</small><strong>${phone.ram} RAM / ${phone.storage}</strong></div>
                <div class="spec-box"><small>Asosiy kamera</small><strong>${phone.camera}</strong></div>
                <div class="spec-box"><small>Batareya sig‘imi</small><strong>${phone.battery}</strong></div>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:20px; padding-top:16px; border-top:1px solid var(--border-color);">
                <div>
                    ${phone.oldPrice ? `<span style="text-decoration:line-through; color:var(--text-secondary); font-size:0.95rem;">$${phone.oldPrice.toLocaleString()}</span><br>` : ""}
                    <strong style="font-size:1.8rem; color:var(--accent);">$${phone.price.toLocaleString()}</strong>
                </div>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-secondary" onclick="toggleCompare(${phone.id})">
                        <i class='bx bx-git-compare'></i> Taqqoslash
                    </button>
                    <button class="btn btn-primary" onclick="addToCart(${phone.id}); closeModal('productModal');">
                        <i class='bx bx-shopping-bag'></i> Savatchaga qo‘shish
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("productModal").classList.add("open");
}

/* ==========================================================================
   SAVATCHA (CART) VA LOCALSTORAGE FUNKSIYALARI
   ========================================================================== */
function saveCart() {
    localStorage.setItem("mw_cart", JSON.stringify(cart));
    updateCartUI();
}

function addToCart(id) {
    const product = ALL_PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }
    saveCart();
    showToast(`"${product.name}" savatchaga qo‘shildi`);
}

function addAccessoryToCart(id) {
    const acc = ACCESSORIES.find(a => a.id === id);
    if (!acc) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: acc.id,
            name: acc.name,
            price: acc.price,
            image: acc.image,
            qty: 1
        });
    }
    saveCart();
    showToast(`"${acc.name}" savatchaga qo‘shildi`);
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
}

function updateCartUI() {
    const cartCountBadge = document.getElementById("cartCount");
    const container = document.getElementById("cartItemsContainer");
    const totalQtyEl = document.getElementById("cartTotalQty");
    const totalPriceEl = document.getElementById("cartTotalPrice");
    const checkoutBtn = document.getElementById("proceedCheckoutBtn");

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCountBadge.textContent = totalQty;
    totalQtyEl.textContent = `${totalQty} dona`;
    totalPriceEl.textContent = `$${totalPrice.toLocaleString()}`;
    checkoutBtn.disabled = cart.length === 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:60px 10px; color:var(--text-secondary);">
                <i class='bx bx-shopping-bag' style="font-size:3.5rem; margin-bottom:10px;"></i>
                <p>Savatchangiz hozircha bo‘sh</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" 
                 onerror="this.src='https://placehold.co/150x150/1d1d1f/fff?text=Phone'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${(item.price * item.qty).toLocaleString()}</p>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="O‘chirish">
                <i class='bx bx-trash'></i>
            </button>
        </div>
    `).join("");
}

/* ==========================================================================
   TELEFONLARNI TAQQOSLASH (COMPARE)
   ========================================================================== */
function toggleCompare(id) {
    if (compareList.includes(id)) {
        compareList = compareList.filter(item => item !== id);
        showToast("Taqqoslash ro‘yxatidan olib tashlandi");
    } else {
        if (compareList.length >= 3) {
            showToast("Maksimum 3 ta telefonni taqqoslash mumkin!");
            return;
        }
        compareList.push(id);
        showToast("Taqqoslash ro‘yxatiga qo‘shildi");
    }

    localStorage.setItem("mw_compare", JSON.stringify(compareList));
    updateCompareBadge();
    renderProducts();
}

function updateCompareBadge() {
    document.getElementById("compareCount").textContent = compareList.length;
}

function openCompareModal() {
    const container = document.getElementById("compareContainer");
    const phones = compareList.map(id => ALL_PRODUCTS.find(p => p.id === id)).filter(Boolean);

    if (phones.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:50px 20px; color:var(--text-secondary);">
                <i class='bx bx-git-compare' style="font-size:3rem; margin-bottom:10px;"></i>
                <p>Taqqoslash uchun mahsulot kartochkasidagi <i class='bx bx-git-compare'></i> belgisini bosing.</p>
            </div>
        `;
    } else {
        container.innerHTML = `
            <table class="compare-table">
                <tr>
                    <th>Model</th>
                    ${phones.map(p => `
                        <td>
                            <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/150x150/1d1d1f/fff?text=Phone'"><br>
                            <strong>${p.name}</strong><br>
                            <button class="remove-item-btn" style="font-size:0.8rem;" onclick="toggleCompare(${p.id}); openCompareModal();">Olib tashlash</button>
                        </td>
                    `).join("")}
                </tr>
                <tr>
                    <th>Brend</th>
                    ${phones.map(p => `<td>${p.brand}</td>`).join("")}
                </tr>
                <tr>
                    <th>Narxi</th>
                    ${phones.map(p => `<td><strong style="color:var(--accent); font-size:1.1rem;">$${p.price.toLocaleString()}</strong></td>`).join("")}
                </tr>
                <tr>
                    <th>Protsessor</th>
                    ${phones.map(p => `<td>${p.processor}</td>`).join("")}
                </tr>
                <tr>
                    <th>RAM / Xotira</th>
                    ${phones.map(p => `<td>${p.ram} / ${p.storage}</td>`).join("")}
                </tr>
                <tr>
                    <th>Kamera</th>
                    ${phones.map(p => `<td>${p.camera}</td>`).join("")}
                </tr>
                <tr>
                    <th>Batareya</th>
                    ${phones.map(p => `<td>${p.battery}</td>`).join("")}
                </tr>
                <tr>
                    <th>Harakat</th>
                    ${phones.map(p => `
                        <td>
                            <button class="btn-add-cart" onclick="addToCart(${p.id})">Savatga qo‘shish</button>
                        </td>
                    `).join("")}
                </tr>
            </table>
        `;
    }

    document.getElementById("compareModal").classList.add("open");
}

/* ==========================================================================
   BUYURTMA BERISH (CHECKOUT)
   ========================================================================== */
document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    closeModal("cartDrawer");
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);

    document.getElementById("checkoutSummaryBox").innerHTML = `
        <strong>Buyurtma tarkibi:</strong> ${totalQty} ta mahsulot <br>
        <strong>To‘lanadigan summa:</strong> <span style="color:var(--accent); font-weight:800;">$${totalPrice.toLocaleString()}</span>
    `;
    document.getElementById("checkoutModal").classList.add("open");
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value;
    const phone = document.getElementById("custPhone").value;

    cart = [];
    saveCart();
    closeModal("checkoutModal");
    e.target.reset();

    showToast(`Rahmat, ${name}! Buyurtmangiz qabul qilindi. Tez orada ${phone} raqamiga qo‘ng‘iroq qilamiz.`);
});

/* ==========================================================================
   DARK / LIGHT MODE VA YORDAMCHI HODISALAR
   ========================================================================== */
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");

function initTheme() {
    const savedTheme = localStorage.getItem("mw_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeIcon.className = savedTheme === "dark" ? "bx bx-sun" : "bx bx-moon";
}

themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("mw_theme", next);
    themeIcon.className = next === "dark" ? "bx bx-sun" : "bx bx-moon";
});

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class='bx bx-check-circle' style="color:#34c759; font-size:1.2rem;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Hodisalarni ulash (Event Listeners)
searchInput.addEventListener("input", applyFilters);
clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    applyFilters();
});

brandFilter.addEventListener("change", applyFilters);
storageFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
tagFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);
document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);

loadMoreBtn.addEventListener("click", () => {
    visibleCount += 20;
    renderProducts();
});

// Brend pill tugmalari
document.querySelectorAll(".brand-pill").forEach(btn => {
    btn.addEventListener("click", () => {
        brandFilter.value = btn.dataset.brand;
        applyFilters();
        document.getElementById("smartphones").scrollIntoView({ behavior: "smooth" });
    });
});

// Chegirma va Bestseller banner tugmalari
document.querySelectorAll(".filter-shortcut").forEach(btn => {
    btn.addEventListener("click", () => {
        tagFilter.value = btn.dataset.filterType;
        applyFilters();
        document.getElementById("smartphones").scrollIntoView({ behavior: "smooth" });
    });
});

// Modal va Drawer tugmalari
document.getElementById("openCartBtn").addEventListener("click", () => {
    document.getElementById("cartDrawer").classList.add("open");
});
document.getElementById("closeCartBtn").addEventListener("click", () => closeModal("cartDrawer"));
document.getElementById("closeProductModal").addEventListener("click", () => closeModal("productModal"));
document.getElementById("closeCheckoutModal").addEventListener("click", () => closeModal("checkoutModal"));

document.getElementById("openCompareBtn").addEventListener("click", openCompareModal);
document.getElementById("closeCompareModal").addEventListener("click", () => closeModal("compareModal"));
document.getElementById("clearCompareBtn").addEventListener("click", () => {
    compareList = [];
    localStorage.setItem("mw_compare", JSON.stringify(compareList));
    updateCompareBadge();
    renderProducts();
    openCompareModal();
});

// Tashqi fonga bosganda modallarni yopish
document.querySelectorAll(".modal-overlay, .drawer-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("open");
    });
});

// Mobil menyu
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// Ilovani ishga tushirish
initTheme();
renderProducts();
renderAccessories();
updateCartUI();
updateCompareBadge();