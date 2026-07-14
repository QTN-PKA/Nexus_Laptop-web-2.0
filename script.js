// CƠ SỞ DỮ LIỆU SẢN PHẨM LAPTOP (BẢN CẬP NHẬT 2026)
const products = [
    {
        id: 1,
        name: "Acer Predator Helios Neo 16S",
        brand: "Acer",
        category: "gaming",
        tags: ["esports", "aaa"],
        price: 72890000,
        image: "https://cdn.hstatic.net/products/200000722513/i51-98cx-1laptop-gaming-acer-predator-helios-neo-16s-phn16s-i51-98cx-2_8ac89183318b45b9b346303cb8ea47e4_master.jpg",
        cpu: "Intel Ultra 9-386H",
        vga: "RTX 5060 8GB",
        ram: "16GB DDR5"
    },
    {
        id: 2,
        name: "Lenovo Legion Pro 7",
        brand: "Lenovo",
        category: "gaming",
        tags: ["aaa", "render"],
        price: 115990000,
        image: "https://cdn.hstatic.net/products/200000722513/laptop-gaming-lenovo-legion-pro-7-16iax10h-83f500jgvn-1_5cee332c521f49f99df248f0cdcb7516_master.jpg",
        cpu: "Intel Core Ultra 9-275HX",
        vga: "RTX 5070 12GB",
        ram: "32GB DDR5"
    },
    {
        id: 3,
        name: "HP OMEN MAX 16",
        brand: "HP Omen",
        category: "gaming",
        tags: ["esports", "aaa"],
        price: 129990000,
        image: "https://product.hstatic.net/200000722513/product/3_omen_16_max_front_view_3_4_00000_30248c41cbcd4905a3085d73dc811734_master.png",
        cpu: "Intel Core i7-12700H",
        vga: "RTX 5090 24GB",
        ram: "16GB DDR5"
    },
    {
        id: 4,
        name: "Asus ROG Zephyrus Duo 16 OLED",
        brand: "Asus",
        category: "graphics",
        tags: ["render", "studio"],
        price: 199990000,
        image: "https://cdn.hstatic.net/products/200000722513/us-duo-16-gx651ax-sr050ws-intel-u9-386h-64gbd5-2tb-3k-120hz-oled-w11-2_a16e7e7fb399478da02f222738ba2ead_master.jpg",
        cpu: "Intel Ultra 9-386H",
        vga: "RTX 5090 24GB",
        ram: "64GB DDR5"
    },
    {
        id: 5,
        name: "Acer Nitro ProPanel 16S",
        brand: "Acer",
        category: "gaming",
        tags: ["esports"],
        price: 59490000,
        image: "https://cdn.hstatic.net/products/200000722513/ro-16s-ai-an16s-61-non-fingerprint-with-backlit-on-wp-ai-logo-black-01_b09c8379ff3f437e9f26ff46ef269b5e_master.png",
        cpu: "AMD Ryzen AI 9 365",
        vga: "RTX 5070 8GB",
        ram: "16GB DDR5"
    },
    {
        id: 6,
        name: "Acer Predator Triton 14 AI",
        brand: "Acer",
        category: "gaming",
        tags: ["esports", "aaa"],
        price: 90490000,
        image: "https://cdn.hstatic.net/products/200000722513/-non-fingerprint-with-backlit-on-with-stylus-wp-oled-charcoal-black-01_3068479b4a1449bbb32477360a25566f_master.jpg",
        cpu: "Intel Ultra 9 288V",
        vga: "RTX 5070 8GB",
        ram: "32GB DDR5"
    },
    {
        id: 7,
        name: "MSI Stealth 16 AI+", 
        brand: "MSI", 
        category: "graphics",
        tags: ["render", "studio"],
        price: 86990000,
        image: "https://cdn.hstatic.net/products/200000722513/gx-051vn-core-ultra-9-386h-32gb-1tb-rtx-5070-16-qhd-oled-240hz-win11-1_48a66874ee344e25984d265e4cb93944_master.jpg", 
        cpu: "Intel Core Ultra 9 386H",
        vga: "RTX 5070 8GB",
        ram: "32GB DDR5"
    },
    {
        id: 8,
        name: "Laptop MSI Raider A16",
        brand: "MSI",
        category: "gaming",
        tags: ["aaa", "render"],
        price: 85000000,
        image: "https://cdn.hstatic.net/products/200000722513/-hx-b8wh-031vn-ryzen-9-8940hx-32gb-1tb-rtx-5070ti-16-qhd-240hz-win11-1_4d62a2d88cd642b9b6dcd9243e67831c_master.jpg",
        cpu: "Ryzen 9 8940HX",
        vga: "RTX 5070Ti 12GB",
        ram: "32GB DDR5"
    },
    {
        id: 9,
        name: "MSI Crosshair 16 HX",
        brand: "MSI",
        category: "gaming",
        tags: ["esports"],
        price: 61990000,
        image: "https://cdn.hstatic.net/products/200000722513/r-16-hx-e14wek-076vn-i9-14900hx-32gb-1tb-rtx-5050-16-qhd-240hz-win11-1_6da1f5c140624d9c847dca4aeb856032_master.jpg",
        cpu: "Intel I9-14900HX",
        vga: "RTX 4060 8GB",
        ram: "16GB DDR5"
    },
    {
        id: 10,
        name: "MSI Prestige 14 Flip AI+",
        brand: "MSI",
        category: "graphics",
        tags: ["studio"],
        price: 59990000,
        image: "https://cdn.hstatic.net/products/200000722513/ight-over-the-rhone-260vn-ultra-9-378h-32gb-1tb-14-0-fhd-oled-win-11-1_d552f0ad0181416f82e186335700dbc7_master.jpg",
        cpu: "Intel Core Ultra 9 378H",
        vga: "Intel Arc Graphics",
        ram: "32GB LPDDR5x"
    }
]; 

let cart = [];
let currentCategory = "all";
let currentTag = "all";
let currentUser = null;
let displayedProducts = [...products]; 

// HÀM TẠO THÔNG BÁO Ở GÓC TRÊN BÊN TRÁI MÀN HÌNH (THAY THẾ ALERT)
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-msg ${type}`;
    toast.innerText = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// XỬ LÝ SỰ KIỆN NÚT CHỨC NĂNG CHÂN TRANG ĐANG BẢO TRÌ
function showMaintenance(e) {
    e.preventDefault();
    showToast("🛠️ Hệ thống phản hồi: Chức năng đang được bảo trì hoặc cập nhật dữ liệu phân hệ!", "warning");
}

// KHỞI ĐỘNG TRANG VÀ GẮN LẮNG NGHE SỰ KIỆN
document.addEventListener("DOMContentLoaded", () => {
    filterProducts();
    setupEventListeners();
    checkLoginState();
    setupFilterClickListeners();
});

function setupEventListeners() {
    document.getElementById("search-input").addEventListener("input", filterProducts);
}

function setupFilterClickListeners() {
    const filterInputs = document.querySelectorAll(".sidebar-filters input[type='checkbox']");
    filterInputs.forEach(input => {
        input.addEventListener("change", (e) => {
            const labelText = e.target.parentElement.innerText.trim();
            if (e.target.checked) {
                showToast(`🔍 Đã áp dụng bộ lọc: ${labelText}`, "info");
            } else {
                showToast(`🗑️ Đã gỡ bỏ bộ lọc: ${labelText}`, "warning");
            }
        });
    });
}

// CHUYỂN PHÂN HỆ DANH MỤC SẢN PHẨM (TRANG CHỦ / GAMING / ĐỒ HỌA)
function navigateTo(category) {
    currentCategory = category;
    const mainContent = document.getElementById("main-page-content");
    mainContent.classList.add("page-hidden");

    document.querySelectorAll(".nav-links .nav-item").forEach(item => item.classList.remove("active"));
    
    let targetName = "Trang chủ";
    if (category === 'all') document.getElementById("nav-all").classList.add("active");
    if (category === 'gaming') {
        document.getElementById("nav-gaming").classList.add("active");
        targetName = "Laptop Gaming";
    }
    if (category === 'graphics') {
        document.getElementById("nav-graphics").classList.add("active");
        targetName = "Laptop Đồ họa";
    }

    showToast(`🛸 Đang kết nối tới phân hệ: ${targetName}`, "purple");

    setTimeout(() => {
        filterProducts();
        mainContent.classList.remove("page-hidden");
    }, 400); 
}

// LỌC SẢN PHẨM THEO TẤT CẢ TIÊU CHÍ (TÌM KIẾM, SIDEBAR, SMART TAGS)
function filterProducts() {
    const searchValue = document.getElementById("search-input").value.toLowerCase().trim();
    
    const checkedBrands = Array.from(document.querySelectorAll("#brand-filters input:checked")).map(cb => cb.value);
    const checkedGpus = Array.from(document.querySelectorAll("#gpu-filters input:checked")).map(cb => cb.value);
    const checkedPrices = Array.from(document.querySelectorAll("#price-filters input:checked")).map(cb => cb.value);

    displayedProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchValue);
        const matchesCategory = currentCategory === "all" || product.category === currentCategory;
        const matchesTag = currentTag === "all" || product.tags.includes(currentTag);
        const matchesBrand = checkedBrands.length === 0 || checkedBrands.includes(product.brand);
        
        // Sửa lỗi GPU thế hệ RTX 50-series cập nhật năm 2026
        const matchesGpu = checkedGpus.length === 0 || checkedGpus.some(gpu => {
            // Rút trích chỉ số series (Ví dụ: "RTX 4070" lấy ra "4070" hoặc "5070")
            const gpuNumber = gpu.match(/\d+/)?.[0]; 
            if (gpuNumber && (product.vga.includes(gpuNumber) || product.vga.toLowerCase().includes(gpu.toLowerCase()))) {
                return true;
            }
            return product.vga.toLowerCase().includes(gpu.toLowerCase());
        });
        
        let matchesPrice = true;
        if (checkedPrices.length > 0) {
            matchesPrice = checkedPrices.some(range => {
                if (range === "under-30") return product.price < 30000000;
                if (range === "30-50") return product.price >= 30000000 && product.price <= 50000000;
                if (range === "50-70") return product.price >= 50000000 && product.price <= 70000000;
                if (range === "above-70") return product.price > 70000000;
                return false;
            });
        }

        return matchesSearch && matchesCategory && matchesTag && matchesBrand && matchesGpu && matchesPrice;
    });

    sortProducts();
}

// LỌC THEO SMART TAGS NHU CẦU TIẾN TRÌNH
function filterByTag(tag, button) {
    currentTag = tag;
    document.querySelectorAll(".tags-group .tag-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    
    const cleanTagName = button.innerText.replace(/🚀|🔥|🎨|📸/g, '').trim();
    showToast(`🎯 Lọc theo tiến trình nhu cầu: ${cleanTagName}`, "info");
    
    filterProducts();
}

// SẮP XẾP SẢN PHẨM
function sortProducts() {
    const sortSelect = document.getElementById("sort-select");
    const sortValue = sortSelect.value;
    const selectedText = sortSelect.options[sortSelect.selectedIndex].text;

    if (sortValue === "price-asc") {
        displayedProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-desc") {
        displayedProducts.sort((a, b) => b.price - a.price);
    } else if (sortValue === "name-asc") {
        displayedProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortValue !== "default" && document.readyState === "complete") {
        showToast(`📊 Đã cấu trúc lại danh sách: ${selectedText}`, "info");
    }

    renderProducts(displayedProducts);
}

// ĐỔ DỮ LIỆU LÊN GIAO DIỆN LƯỚI
function renderProducts(productsList) {
    const grid = document.getElementById("products-grid");
    const countSpan = document.getElementById("product-count");
    
    grid.innerHTML = "";
    countSpan.innerText = productsList.length;

    if (productsList.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:50px; color:var(--text-gray);">Không tìm thấy chiến binh phù hợp với bộ lọc hiện tại...</p>`;
        return;
    }

    productsList.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/300x200/111126/00f3ff?text=LAPTOP'">
            </div>
            <h3 class="product-title">${product.name}</h3>
            
            <div class="product-specs" id="specs-${product.id}" style="display: none;">
                <p><strong>CPU:</strong> ${product.cpu}</p>
                <p><strong>VGA:</strong> ${product.vga}</p>
                <p><strong>RAM:</strong> ${product.ram}</p>
            </div>

            <div class="product-price">${product.price.toLocaleString('vi-VN')} đ</div>
            <div class="card-buttons">
                <button class="btn-detail" onclick="toggleSpecs(${product.id}, this)">CHI TIẾT</button>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">NẠP KHOANG</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// BẬT / TẮT XEM CẤU HÌNH CHI TIẾT SẢN PHẨM
function toggleSpecs(id, button) {
    const specsDiv = document.getElementById(`specs-${id}`);
    const product = products.find(p => p.id === id);
    
    if (specsDiv.style.display === "none") {
        specsDiv.style.display = "block";
        button.innerText = "THU GỌN";
        button.classList.add("active");
        showToast(`📋 Đang xem thông số: ${product.name}`, "info");
    } else {
        specsDiv.style.display = "none";
        button.innerText = "CHI TIẾT";
        button.classList.remove("active");
    }
}

// ĐĂNG NHẬP / ĐĂNG XUẤT TÀI KHOẢN
function openLoginModal() { 
    document.getElementById("login-modal").classList.add("show"); 
    showToast("🔑 Đang kết nối cổng xác thực tài khoản...", "purple");
}

function closeLoginModal() { 
    document.getElementById("login-modal").classList.remove("show"); 
}

function handleLogin(e) {
    e.preventDefault();
    const userVal = document.getElementById("username").value.trim();
    if (userVal) {
        currentUser = userVal;
        localStorage.setItem("nexus_user", currentUser);
        checkLoginState();
        closeLoginModal();
        showToast(`🧑‍🚀 Chào mừng Trở lại! Phi hành gia: ${currentUser}`, "success");
    }
}

function handleLogout() {
    showToast(`🔒 Đã ngắt kết nối tài khoản: ${currentUser}`, "danger");
    currentUser = null;
    localStorage.removeItem("nexus_user");
    checkLoginState();
}

function checkLoginState() {
    const savedUser = localStorage.getItem("nexus_user");
    if (savedUser) currentUser = savedUser;
    const authZone = document.getElementById("user-auth-zone");
    if (currentUser) {
        authZone.innerHTML = `<div class="user-profile-box"><span class="user-name">🧑‍🚀 ${currentUser}</span><button class="btn-logout" onclick="handleLogout()">THOÁT</button></div>`;
    } else {
        authZone.innerHTML = `<button class="btn-login" onclick="openLoginModal()">ĐĂNG NHẬP</button>`;
    }
}

// QUẢN LÝ KHOANG CHỨA ĐỒ (GIỎ HÀNG)
function toggleCart() { 
    const cartSidebar = document.getElementById("cart-sidebar");
    cartSidebar.classList.toggle("open"); 
    if (cartSidebar.classList.contains("open")) {
        showToast("📦 Đã truy cập vào khoang chứa đồ cá nhân.", "purple");
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);
    if (cartItem) { 
        cartItem.quantity += 1; 
    } else { 
        cart.push({ ...product, quantity: 1 }); 
    }
    showToast(`📥 Đã đưa chiến binh vào khoang đồ: ${product.name}`, "success");
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    showToast(`📤 Đã giải phóng vật phẩm khỏi khoang đồ`, "warning");
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalItems;
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;
    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.image}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toLocaleString('vi-VN')} đ x ${item.quantity}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Xóa</button>`;
        cartItemsContainer.appendChild(div);
    });
    document.getElementById("cart-total").innerText = totalPrice.toLocaleString('vi-VN') + " đ";
}

function checkout() {
    if (cart.length === 0) {
        showToast("⚠️ Khoang chứa đồ rỗng, không có tài nguyên thanh toán!", "warning");
        return;
    }
    if (!currentUser) { 
        showToast("🛑 Truy cập bị từ chối! Vui lòng đăng nhập trước khi thanh toán.", "danger");
        return openLoginModal(); 
    }
    
    showToast(`🎉 Khởi động thanh toán thành công cho phi hành gia ${currentUser}! Giỏ hàng đã làm trống.`, "success");
    cart = []; 
    updateCartUI(); 
    document.getElementById("cart-sidebar").classList.remove("open");
} 