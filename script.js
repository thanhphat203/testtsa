// ÂM THANH CLICK PHÍM CƠ
const clickAudio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
clickAudio.volume = 0.6;
document.addEventListener('click', function(e) {
    if(e.target.closest('.click-sound') || e.target.closest('button') || e.target.closest('.tab-btn') || e.target.closest('.product-card')) {
        clickAudio.currentTime = 0; clickAudio.play().catch(e => {});
    }
});

let cartItems = [];
function formatCurrency(number) { return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(number); }

// -----------------------------------------------------------
// TELEGRAM BOT SETUP
const TELEGRAM_TOKEN = "8435781616:AAGJm3LWK64P9QKg8KrB_Tr_0p3IcEWN6zM"; 
const CHAT_ID = "5221388128"; 
function sendToTelegram(message) {
    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' }) }).catch(err => console.error(err));
}
// -----------------------------------------------------------

// KHO HÀNG 40+ SẢN PHẨM CHUẨN XÁC HÌNH ẢNH (Bỏ Hi-end, Quà tặng)
const db = [
    // --- KHU VỰC DÒNG 1: MÀN HÌNH --- (Dùng ảnh màn hình)
    { id: 'mh1', cat: 'man-hinh', brand: 'LG', name: 'Màn hình LG UltraGear 27" 165Hz', price: 5500000, tag: 'Sale Sốc', img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=300', images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800', 'https://images.unsplash.com/photo-1552831388-6a0b35077328?q=80&w=800'], desc: 'Tấm nền IPS, tần số quét 165Hz chiến Game siêu mượt.' },
    { id: 'mh2', cat: 'man-hinh', brand: 'DELL', name: 'Màn hình Dell Ultrasharp 27" 4K', price: 11200000, tag: '', img: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=300', desc: 'Chuẩn màu đồ họa. Viền mỏng vô cực.' },
    { id: 'mh3', cat: 'man-hinh', brand: 'ASUS', name: 'Màn hình Gaming ASUS ROG 360Hz', price: 15900000, tag: 'Chuyên Game', img: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=300', desc: 'Tần số quét cao nhất hiện tại, dành cho Try Hard.' },
    { id: 'mh4', cat: 'man-hinh', brand: 'SAMSUNG', name: 'Màn hình Cong Samsung Odyssey G5', price: 6890000, tag: 'Giảm 5%', img: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?q=80&w=300', desc: 'Độ cong 1000R ôm trọn góc nhìn.' },
    { id: 'mh5', cat: 'man-hinh', brand: 'AOC', name: 'Màn hình AOC 24G2 144Hz IPS', price: 3200000, tag: 'Bán Chạy', img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=300', desc: 'Lựa chọn quốc dân giá rẻ.' }, // Note: ảnh generic để minh họa

    // --- KHU VỰC DÒNG 2: BÀN PHÍM --- (Dùng ảnh bàn phím cơ)
    { id: 'k1', cat: 'ban-phim', brand: 'AKKO', name: 'Bàn Phím Cơ AKKO 3098 Neon', price: 939000, tag: 'Giảm 10%', img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=300', images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800', 'https://images.unsplash.com/photo-1511467687858-23d3ce510bfd?q=80&w=800'], desc: 'Màu Cyberpunk cực chất. Switch gõ siêu êm.' },
    { id: 'k2', cat: 'ban-phim', brand: 'KEYCHRON', name: 'Keychron Q1 Pro Nhôm Khối', price: 4200000, tag: '', img: 'https://images.unsplash.com/photo-1605493725791-236b04873133?q=80&w=300', desc: 'Vỏ nhôm CNC, Bluetooth siêu mượt.' },
    { id: 'k3', cat: 'ban-phim', brand: 'LOGITECH', name: 'Bàn phím Logitech G Pro X TKL', price: 2850000, tag: 'Hot', img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=300', desc: 'Layout TKL tối ưu cho Game thủ.' },
    { id: 'k4', cat: 'ban-phim', brand: 'DAREU', name: 'Bàn phím DareU EK1280 RGB', price: 650000, tag: 'Giá Rẻ', img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=300', desc: 'Phím cơ giá học sinh sinh viên.' },
    { id: 'k5', cat: 'ban-phim', brand: 'CORSAIR', name: 'Bàn phím Corsair K70 RGB PRO', price: 3450000, tag: '', img: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=300', desc: 'Switch Cherry MX Speed huyền thoại.' },

    // --- KHU VỰC DÒNG 3: CASE PC --- (Dùng ảnh Case/Dàn máy)
    { id: 'cs1', cat: 'case', brand: 'NZXT', name: 'Case NZXT H9 Flow White', price: 4500000, tag: 'Bán Chạy', img: 'https://images.unsplash.com/photo-1555617781-fa89bf263e8a?q=80&w=300', desc: 'Thiết kế bể cá 2 mặt kính siêu đẹp.' },
    { id: 'cs2', cat: 'case', brand: 'MIK', name: 'Thùng máy MIK Aether Gaming Đen', price: 590000, tag: 'Rẻ vô địch', img: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=300', desc: 'Form vuông vức mạnh mẽ.' },
    { id: 'cs3', cat: 'case', brand: 'CORSAIR', name: 'Case Corsair 4000D Airflow', price: 2150000, tag: '', img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=300', desc: 'Luồng gió cực kỳ tối ưu.' },
    { id: 'cs4', cat: 'case', brand: 'LIAN LI', name: 'Case Lian Li O11 Dynamic EVO', price: 3890000, tag: 'Hot', img: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=300', desc: 'Case quốc dân cho dân chơi tản nhiệt nước.' },
    { id: 'cs5', cat: 'case', brand: 'XIGMATEK', name: 'Thùng máy Xigmatek Infinity 1F', price: 450000, tag: 'Giảm 5%', img: 'https://images.unsplash.com/photo-1555617781-fa89bf263e8a?q=80&w=300', desc: 'Có sẵn fan LED đi kèm.' },

    // --- KHU VỰC DÒNG 4: RAM PC --- (Dùng ảnh thanh RAM)
    { id: 'r1', cat: 'ram', brand: 'CORSAIR', name: 'RAM Corsair Dominator 32GB DDR5', price: 4200000, tag: 'Hot', img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=300', desc: 'Đèn LED Capellix sáng rực, bus 6000MHz.' },
    { id: 'r2', cat: 'ram', brand: 'G.SKILL', name: 'RAM G.Skill Trident Z5 RGB 32GB', price: 3800000, tag: 'Giảm 4%', img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=300', desc: 'Thiết kế nhôm xước cực ngầu.' },
    { id: 'r3', cat: 'ram', brand: 'KINGSTON', name: 'RAM Kingston Fury Beast 16GB DDR4', price: 1100000, tag: 'Bán Chạy', img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=300', desc: 'Giá rẻ, ổn định cao.' },
    { id: 'r4', cat: 'ram', brand: 'ADATA', name: 'RAM Adata XPG Spectrix D41 16GB', price: 1350000, tag: '', img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=300', desc: 'LED RGB Sync mượt mà.' },
    { id: 'r5', cat: 'ram', brand: 'TEAMGROUP', name: 'RAM TeamGroup T-Force Delta RGB', price: 1450000, tag: '', img: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=300', desc: 'Bus 3200Mhz tản nhiệt trắng.' },

    // --- LINH KIỆN KHÁC (VGA, CPU, MAIN, SSD, CHUỘT, LAPTOP) --- 
    { id: 'v1', cat: 'vga', brand: 'NVIDIA', name: 'VGA RTX 4090 ROG Strix 24GB', price: 55000000, tag: 'Sale Sốc', img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=300', desc: 'Trùm cuối sức mạnh đồ họa.' },
    { id: 'v2', cat: 'vga', brand: 'GIGABYTE', name: 'VGA RTX 4070 Ti Super Aero', price: 23500000, tag: 'Hot', img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=300', desc: 'Màu trắng hợp dàn PC Full White.' },
    { id: 'c1', cat: 'cpu', brand: 'INTEL', name: 'CPU Intel Core i9-14900K', price: 15200000, tag: '', img: 'https://images.unsplash.com/photo-1591799265444-d66432b91588?q=80&w=300', desc: '24 Nhân 32 Luồng.' },
    { id: 'c2', cat: 'cpu', brand: 'AMD', name: 'CPU AMD Ryzen 7 7800X3D', price: 10500000, tag: 'Best Seller', img: 'https://images.unsplash.com/photo-1626218174358-7769486c4b79?q=80&w=300', desc: 'Cache 3D siêu khủng.' },
    { id: 'mb1', cat: 'mainboard', brand: 'ASUS', name: 'Mainboard Asus ROG Z790', price: 16500000, tag: '', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=300', desc: 'Bo mạch chủ cân mọi loại chip.' },
    { id: 's1', cat: 'ssd', brand: 'SAMSUNG', name: 'SSD Samsung 990 Pro 1TB', price: 2850000, tag: 'Giảm 5%', img: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?q=80&w=300', desc: 'Ổ cứng lưu trữ M.2 siêu tốc.' },
    { id: 's2', cat: 'ssd', brand: 'WD', name: 'SSD WD Black SN850X 2TB', price: 4500000, tag: '', img: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=300', desc: 'Lưu trữ tẹt ga game AAA.' },
    { id: 'mo1', cat: 'chuot', brand: 'LOGITECH', name: 'Chuột G Pro X Superlight', price: 2990000, tag: 'Try Hard', img: 'https://images.unsplash.com/photo-1615663245857-ac93bb5c90d0?q=80&w=300', desc: 'Chuột Esports siêu nhẹ.' },
    { id: 'lt1', cat: 'laptop', brand: 'ACER', name: 'Laptop Gaming Nitro 5', price: 18990000, tag: 'Hot', img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=300', desc: 'Chiến game mọi nơi.' }
];

// HÀM SINH HTML THẺ SẢN PHẨM
function generateCardHTML(item) {
    let tagHtml = item.tag ? `<span class="sale-tag">${item.tag}</span>` : '';
    return `
        <div class="product-card click-sound" onclick="openQuickView('${item.id}')">
            <div class="img-wrapper">
                ${tagHtml}
                <img id="img-${item.id}" src="${item.img}" alt="${item.name}">
            </div>
            <div class="info">
                <p class="brand">${item.brand}</p>
                <h3>${item.name}</h3>
                <div class="price-row">
                    <span class="new-price">${formatCurrency(item.price)}</span>
                    <button class="add-to-cart click-sound" onclick="event.stopPropagation(); addCartWithAnim('${item.name}', ${item.price}, '${item.id}')"><i class="fa-solid fa-cart-plus"></i></button>
                </div>
            </div>
        </div>
    `;
}

// RENDER CÁC DÒNG CỐ ĐỊNH (Màn hình, Phím, Case, RAM - mỗi dòng 5 cái)
function renderFixedRow(category, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const items = db.filter(item => item.cat === category).slice(0, 5);
    items.forEach(item => { container.innerHTML += generateCardHTML(item); });
}

// RENDER CÁC LINH KIỆN KHÁC (Chạy trong Tab)
function renderCustomTabs(categoryFilter) {
    const container = document.getElementById('grid-khac');
    container.innerHTML = '';
    // Loại trừ các món đã có dòng riêng
    const excludeCats = ['man-hinh', 'ban-phim', 'case', 'ram'];
    let filteredDB = db.filter(item => {
        if (categoryFilter === 'all') return !excludeCats.includes(item.cat);
        return item.cat === categoryFilter;
    });
    filteredDB.slice(0, 10).forEach(item => { container.innerHTML += generateCardHTML(item); });
}

function changeCustomTab(category, btnElement) {
    const buttons = btnElement.parentElement.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    renderCustomTabs(category);
}

// KHỞI CHẠY LÚC LOAD TRANG
window.onload = () => {
    // 1. Đổ dữ liệu vào 4 dòng cứng
    renderFixedRow('man-hinh', 'grid-man-hinh');
    renderFixedRow('ban-phim', 'grid-ban-phim');
    renderFixedRow('case', 'grid-case');
    renderFixedRow('ram', 'grid-ram');
    // 2. Đổ dữ liệu vào khu hỗn hợp
    renderCustomTabs('all');

    AOS.init({ once: true, offset: 50, duration: 800 });
    particlesJS("particles-js", { "particles": { "number": {"value": 60}, "color": {"value": "#00ffcc"}, "shape": {"type": "circle"}, "opacity": {"value": 0.5}, "size": {"value": 3}, "line_linked": {"enable": true, "distance": 150, "color": "#00ffcc", "opacity": 0.4, "width": 1}, "move": {"enable": true, "speed": 1.5} }, "interactivity": {"events": {"onhover": {"enable": true, "mode": "grab"}, "onclick": {"enable": true, "mode": "push"}}} });

    // TÌM KIẾM SỐNG
    const searchInput = document.getElementById('live-search');
    const mainContent = document.getElementById('main-content-wrapper');
    const searchSection = document.getElementById('search-results-section');
    const searchGrid = document.getElementById('grid-search');

    searchInput.addEventListener('input', function(e) {
        let keyword = e.target.value.toLowerCase().trim();
        if(keyword.length > 0) {
            mainContent.style.display = 'none'; searchSection.style.display = 'block'; searchGrid.innerHTML = '';
            let results = db.filter(item => item.name.toLowerCase().includes(keyword) || item.brand.toLowerCase().includes(keyword) || item.cat.toLowerCase().includes(keyword));
            if(results.length > 0) { results.forEach(item => { searchGrid.innerHTML += generateCardHTML(item); }); } 
            else { searchGrid.innerHTML = `<p style="color:#888; grid-column: span 5; text-align:center; padding: 50px; font-size: 18px;">Không tìm thấy món đồ nào tên "${keyword}" bro ơi!</p>`; }
        } else {
            mainContent.style.display = 'block'; searchSection.style.display = 'none';
        }
    });

    // ĐỒNG HỒ FLASH SALE FOMO
    let time = 2 * 3600 + 45 * 60 + 30; // 2h45p30s
    setInterval(() => {
        time--;
        let h = Math.floor(time / 3600); let m = Math.floor((time % 3600) / 60); let s = time % 60;
        document.getElementById('h').innerText = h < 10 ? '0'+h : h;
        document.getElementById('m').innerText = m < 10 ? '0'+m : m;
        document.getElementById('s').innerText = s < 10 ? '0'+s : s;
    }, 1000);
}

// XEM NHIỀU ẢNH CHI TIẾT (QUICK VIEW)
function openQuickView(id) {
    const product = db.find(p => p.id === id);
    if(!product) return;
    document.getElementById('qv-title').innerText = product.name;
    document.getElementById('qv-price').innerText = formatCurrency(product.price);
    document.getElementById('qv-desc').innerText = product.desc;
    
    const imgArray = product.images ? product.images : [product.img];
    const mainImg = document.getElementById('qv-main-img');
    const thumbContainer = document.getElementById('qv-thumbnails');
    mainImg.src = imgArray[0]; 
    thumbContainer.innerHTML = ''; 
    
    if(imgArray.length > 1) {
        imgArray.forEach((url, index) => {
            let tImg = document.createElement('img'); tImg.src = url; tImg.className = 'click-sound';
            if(index === 0) tImg.classList.add('active');
            tImg.onclick = function() {
                mainImg.src = url;
                thumbContainer.querySelectorAll('img').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
            };
            thumbContainer.appendChild(tImg);
        });
    }
    document.getElementById('qv-add-btn').onclick = function() { addCart(product.name, product.price); closeQuickView(); };
    document.getElementById('quickview-modal').classList.add('active');
}
function closeQuickView() { document.getElementById('quickview-modal').classList.remove('active'); }

// HIỆU ỨNG ẢNH BAY VÀO GIỎ HÀNG
function addCartWithAnim(name, price, id) {
    addCart(name, price);
    const sourceImg = document.getElementById(`img-${id}`);
    const cartIcon = document.getElementById('cart-icon-target');
    if(!sourceImg || !cartIcon) return;
    const srcRect = sourceImg.getBoundingClientRect(); const targetRect = cartIcon.getBoundingClientRect();
    const flyingImg = document.createElement('img');
    flyingImg.src = sourceImg.src; flyingImg.className = 'flying-img';
    flyingImg.style.top = `${srcRect.top}px`; flyingImg.style.left = `${srcRect.left + srcRect.width/2 - 30}px`;
    document.body.appendChild(flyingImg);
    setTimeout(() => { flyingImg.style.top = `${targetRect.top}px`; flyingImg.style.left = `${targetRect.left}px`; flyingImg.style.transform = 'scale(0.1)'; flyingImg.style.opacity = '0.3'; }, 10);
    setTimeout(() => { flyingImg.remove(); cartIcon.style.transform = 'scale(1.4)'; cartIcon.style.filter = 'drop-shadow(0 0 10px #00ffcc)'; setTimeout(() => { cartIcon.style.transform = 'scale(1)'; cartIcon.style.filter = 'none'; }, 300); }, 800);
}

// LOGIC GIỎ HÀNG
function addCart(name, price) { cartItems.push({ name, price }); document.getElementById("cart-count").innerText = cartItems.length; showToast(`<i class="fa-solid fa-circle-check" style="color:#00ffcc;"></i> Đã ném <b>${name}</b> vào giỏ!`); renderCart(); }
function renderCart() {
    const body = document.getElementById("cart-items"); const totalEl = document.getElementById("cart-total-price");
    if (cartItems.length === 0) { body.innerHTML = '<div class="text-center" style="color:#888; margin-top:50px; font-size: 16px;">Giỏ hàng trống trơn! Mua gì đi bro.</div>'; totalEl.innerText = '0đ'; return; }
    let html = '', total = 0;
    cartItems.forEach((item, idx) => {
        total += item.price;
        html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:15px; background:#111; border-radius:8px; margin-bottom:12px; border:1px solid #333; color: white;">
            <div><h4 style="font-size:14px; margin-bottom:5px; color: #eee;">${item.name}</h4><p style="color:var(--neon-cyan); font-weight:800; font-size:15px;">${formatCurrency(item.price)}</p></div>
            <button class="click-sound" onclick="removeItem(${idx})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-size: 18px;"><i class="fa-solid fa-trash"></i></button>
        </div>`;
    });
    body.innerHTML = html; totalEl.innerText = formatCurrency(total);
}
function removeItem(i) { cartItems.splice(i, 1); document.getElementById("cart-count").innerText = cartItems.length; renderCart(); }
function toggleCart() { document.getElementById("cart-sidebar").classList.toggle("active"); document.getElementById("cart-overlay").classList.toggle("active"); }
function checkoutProcess() { if(cartItems.length === 0) { showToast("Giỏ hàng trống!"); return; } toggleCart(); document.getElementById("checkout-modal").classList.add("active"); }
function closeCheckout() { document.getElementById("checkout-modal").classList.remove("active"); }
function confirmOrder() {
    const name = document.getElementById("cus-name").value; const phone = document.getElementById("cus-phone").value; const address = document.getElementById("cus-address").value;
    if(!name || !phone || !address) { alert("Điền đủ thông tin để shop giao hàng nhé!"); return; }
    let total = 0, msg = `📦 <b>CÓ ĐƠN ĐẶT HÀNG MỚI</b>\n\n👤 Khách: ${name}\n📞 SĐT: ${phone}\n🏠 Địa chỉ: ${address}\n\n🛒 <b>Chi tiết:</b>\n`;
    cartItems.forEach(item => { msg += `- ${item.name} (${formatCurrency(item.price)})\n`; total += item.price; }); msg += `\n💰 <b>TỔNG TIỀN: ${formatCurrency(total)}</b>`;
    sendToTelegram(msg); closeCheckout(); cartItems = []; document.getElementById("cart-count").innerText = 0; renderCart();
    document.getElementById("cus-name").value = ""; document.getElementById("cus-phone").value = ""; document.getElementById("cus-address").value = ""; showToast(`Chốt đơn thành công! Shop sẽ gọi ngay.`);
}

// LOGIC GỬI FORM TELEGRAM
function submitBuild() {
    const n = document.getElementById("b-name").value; const p = document.getElementById("b-phone").value; const b = document.getElementById("b-budget").value; const ne = document.getElementById("b-need").value;
    if(!n || !p || !b) { alert("Nhập đủ Tên, SĐT và Ngân sách nha bro!"); return; }
    let msg = `🛠️ <b>YÊU CẦU BUILD PC</b>\n\n👤 Tên: ${n}\n📞 SĐT: ${p}\n💰 Ngân sách: ${formatCurrency(b)}\n🎮 Nhu cầu: ${ne}`;
    sendToTelegram(msg); showToast(`Đã gửi yêu cầu Build PC!`);
    document.getElementById("b-name").value = ""; document.getElementById("b-phone").value = ""; document.getElementById("b-budget").value = "";
}
function submitRepair() {
    const n = document.getElementById("r-name").value; const p = document.getElementById("r-phone").value; const a = document.getElementById("r-address").value; const i = document.getElementById("r-issue").value;
    if(!n || !p || !a || !i) { alert("Bro nhập đủ thông tin để thợ biết đường chạy qua cứu nét nhé!"); return; }
    let msg = `🚑 <b>CỨU HỘ MÁY TÍNH TẠI NHÀ</b>\n\n👤 Khách: ${n}\n📞 SĐT: ${p}\n🏠 Địa chỉ: ${a}\n⚠️ Tình trạng: ${i}`;
    sendToTelegram(msg); showToast(`Đã gọi thợ! PVZ sẽ alo bro ngay.`);
    document.getElementById("r-name").value = ""; document.getElementById("r-phone").value = ""; document.getElementById("r-address").value = ""; document.getElementById("r-issue").value = "";
}
function showToast(html) {
    let box = document.getElementById("toast-box"); let t = document.createElement("div"); t.className = "toast"; t.innerHTML = html; box.appendChild(t);
    setTimeout(() => { t.style.animation = 'slideIn 0.4s reverse forwards'; setTimeout(() => t.remove(), 400); }, 3000);
}