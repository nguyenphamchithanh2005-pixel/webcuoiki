// js/script.js

// 1. DỮ LIỆU 20 MÓN ĂN (MÔ TẢ CHI TIẾT & HẤP DẪN)
const products = [
    // --- MÓN CHÍNH ---
    { 
        id: 1, name: "Cơm Sườn Bì Chả", price: 45000, category: "main", 
        img: "images/comsuon.jpg", 
        desc: "Sườn cốt lết được tẩm ướp mật ong và gia vị bí truyền suốt 12 tiếng, nướng trên than hồng cháy cạnh, mọng nước. Ăn kèm bì thính, chả trứng đúc thịt mềm mịn và nước mắm chua ngọt kẹo kẹo đậm đà." 
    },
    { 
        id: 2, name: "Bún Bò Huế", price: 50000, category: "main", 
        img: "images/bunbo.jpg", 
        desc: "Nước dùng hầm xương bò 24h dậy mùi mắm ruốc đặc trưng. Topping đầy đặn bao gồm nạm bò gân giòn, chả cua bể dai ngọt, huyết và móng giò heo béo ngậy. Sợi bún to, trắng ngần." 
    },
    { 
        id: 3, name: "Phở Bò Đặc Biệt", price: 55000, category: "main", 
        img: "images/phobo.jpg", 
        desc: "Hương vị phở gia truyền. Nước dùng thanh ngọt tự nhiên từ xương bò và sá sùng, thơm nức mũi mùi quế, hồi. Thịt bò tái đỏ hồng chần chín tới, gầu bò giòn sần sật." 
    },
    { 
        id: 4, name: "Cơm Gà Xối Mỡ", price: 40000, category: "main", 
        img: "images/comga.jpg", 
        desc: "Đùi gà góc tư chiên giòn rụm tách dầu, thịt bên trong vẫn mềm ẩm. Cơm chiên dương châu hạt tơi xốp, màu đỏ óng ánh. Ăn kèm dưa leo và tương ớt xào cay nồng." 
    },
    { 
        id: 5, name: "Mì Xào Bò", price: 45000, category: "main", 
        img: "images/mixaobo.jpg", 
        desc: "Mì trứng tươi xào lửa lớn tạo mùi khói đặc trưng. Thịt bò thăn thái lát mỏng xào vừa chín tới giữ độ mềm ngọt, kết hợp cải ngọt xanh mướt và sốt tương đen đậm đà." 
    },
    { 
        id: 6, name: "Bánh Canh Cua", price: 60000, category: "main", 
        img: "images/banhcanhcua.jpg", 
        desc: "Nước dùng sệt ngọt từ gạch cua và hải sản. Sợi bánh canh bột gạo dai ngon. Nhân đầy ắp thịt cua xé, tôm sú, trứng cút và chả cá thác lác." 
    },

    // --- ĂN VẶT ---
    { id: 7, name: "Gà Rán Giòn", price: 35000, category: "snack", img: "images/garan.jpg", desc: "Cánh gà tẩm bột chiên xù bí mật 11 loại thảo mộc, vỏ vàng ươm giòn tan, thịt bên trong nóng hổi mọng nước." },
    { id: 8, name: "Khoai Tây Chiên", price: 25000, category: "snack", img: "images/khoaitay.jpg", desc: "Khoai tây cọng lớn nhập khẩu, chiên vàng đều, lắc với bột phô mai cheddar mặn ngọt béo ngậy cực kỳ bắt miệng." },
    { id: 9, name: "Bánh Tráng Trộn", price: 20000, category: "snack", img: "images/banhtrang.jpg", desc: "Bánh tráng phơi sương trộn xoài xanh, rau răm, bò khô, trứng cút và nước sốt tắc sa tế chua cay mặn ngọt hòa quyện." },
    { id: 10, name: "Nem Chua Rán", price: 30000, category: "snack", img: "images/nemchua.jpg", desc: "Nem chua lăn bột chiên xù vàng ruộm. Vỏ giòn, nhân dẻo thơm, chấm cùng tương ớt cay nồng là chuẩn bài." },
    { id: 20, name: "Bánh Mì Thịt", price: 20000, category: "snack", img: "images/banhmi.jpg", desc: "Bánh mì Việt Nam nóng giòn, kẹp thịt nướng, pate gan béo ngậy, đồ chua và rưới nước sốt thịt đậm đà." },

    // --- ĐỒ UỐNG ---
    { id: 11, name: "Trà Sữa Trân Châu", price: 30000, category: "drink", img: "images/trasua.jpg", desc: "Hồng trà ủ lạnh kết hợp sữa béo ngậy. Topping trân châu đường đen nấu mới mỗi ngày, dẻo dai, ngọt ngào." },
    { id: 12, name: "Trà Đào Cam Sả", price: 35000, category: "drink", img: "images/tradao.jpg", desc: "Vị trà thanh mát kết hợp nước cam tươi và hương sả thư giãn. Đi kèm là những miếng đào ngâm vàng ươm, giòn sần sật." },
    { id: 13, name: "Cà Phê Sữa Đá", price: 25000, category: "drink", img: "images/caphe.jpg", desc: "Cà phê Robusta rang xay đậm vị pha phin truyền thống. Khuấy đều với sữa đặc Ông Thọ ngọt béo, giúp tỉnh táo tức thì." },
    { id: 14, name: "Nước Ép Dưa Hấu", price: 30000, category: "drink", img: "images/nuocep.jpg", desc: "Nước ép nguyên chất 100% từ dưa hấu đỏ mọng, không đường, không nước, giữ trọn vitamin và sự thanh mát." },
    { id: 15, name: "Sinh Tố Bơ", price: 40000, category: "drink", img: "images/sinhto.jpg", desc: "Bơ sáp dẻo quánh xay nhuyễn cùng sữa tươi và sữa đặc. Ly sinh tố sánh mịn, béo ngậy, bổ dưỡng." },

    // --- TRÁNG MIỆNG ---
    { id: 16, name: "Bánh Flan", price: 15000, category: "dessert", img: "images/banh.jpg", desc: "Bánh flan mềm mịn, thơm trứng sữa. Lớp caramel thắng vừa tới, đắng nhẹ quyện với đá bào và chút cafe đen." },
    { id: 17, name: "Chè Thái", price: 25000, category: "dessert", img: "images/che.jpg", desc: "Ly chè rực rỡ với mít, hạt lựu, thạch dừa và sầu riêng tươi thơm nức mũi. Nước cốt dừa béo ngậy chan ngập topping." },
    { id: 18, name: "Kem Dâu", price: 20000, category: "dessert", img: "images/kem.jpg", desc: "Kem tươi làm từ dâu tây Đà Lạt xay nhuyễn. Vị chua ngọt tự nhiên, mát lạnh tan ngay đầu lưỡi." },
    { id: 19, name: "Rau Câu Dừa", price: 10000, category: "dessert", img: "images/raucau.jpg", desc: "Rau câu làm từ nước dừa xiêm trong veo, giòn dai sần sật. Lớp cốt dừa trắng đục béo ngậy phủ bên trên." }
];

let cart = JSON.parse(localStorage.getItem('MY_CART')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    
    // Render Trang chủ (4 món)
    const homeContainer = document.getElementById('home-products');
    if (homeContainer) renderProducts(homeContainer, products.slice(0, 4));

    // Render Trang Menu (Tất cả)
    const menuContainer = document.getElementById('menu-products');
    if (menuContainer) renderProducts(menuContainer, products);

    // Render Giỏ hàng & Thanh toán
    const cartTable = document.getElementById('cart-table-body');
    if (cartTable) renderCartPage(cartTable);
    const checkoutSummary = document.getElementById('checkout-summary');
    if (checkoutSummary) renderCheckoutPage(checkoutSummary);
});

// --- RENDER SẢN PHẨM ---
function renderProducts(container, dataList) {
    container.innerHTML = '';
    let html = '';
    dataList.forEach(p => {
        html += `
        <div class="col-md-3 mb-4 fade-in">
            <div class="card h-100 shadow-sm border-0 product-card">
                <div class="overflow-hidden position-relative" onclick="showDetail(${p.id})">
                    <img src="${p.img}" class="card-img-top" alt="${p.name}">
                    <span class="badge bg-warning text-dark position-absolute top-0 end-0 m-2">${getCategoryName(p.category)}</span>
                </div>
                <div class="card-body text-center d-flex flex-column">
                    <h5 class="card-title fw-bold text-truncate" onclick="showDetail(${p.id})">${p.name}</h5>
                    <p class="text-danger fw-bold fs-5 mb-auto">${p.price.toLocaleString()}đ</p>
                    <div class="d-grid gap-2 mt-3">
                         <button class="btn btn-outline-secondary rounded-pill btn-sm" onclick="showDetail(${p.id})">Xem chi tiết</button>
                        <button class="btn btn-primary rounded-pill shadow-sm" onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Thêm ngay</button>
                    </div>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

// --- HIỆN MODAL CHI TIẾT ---
function showDetail(id) {
    const p = products.find(i => i.id === id);
    if(!p) return;
    document.getElementById('modal-img').src = p.img;
    document.getElementById('modal-title').innerText = p.name;
    document.getElementById('modal-price').innerText = p.price.toLocaleString() + 'đ';
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-cat').innerText = getCategoryName(p.category);
    
    const btn = document.getElementById('modal-add-btn');
    btn.onclick = function() {
        addToCart(p.id);
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    };
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

// --- XỬ LÝ ĐẶT HÀNG (SỬA LỖI ẢNH: DÙNG ICON CHUẨN) ---
function handleCheckout(e) {
    e.preventDefault();
    if(cart.length === 0) { 
        Swal.fire({
            icon: 'error',
            title: 'Giỏ hàng trống!',
            text: 'Vui lòng chọn món trước nhé!',
            confirmButtonColor: '#d33'
        }); 
        return; 
    }
    const name = document.getElementById('cus-name').value || "Khách hàng";
    
    Swal.fire({
        title: '🎉 ĐẶT HÀNG THÀNH CÔNG!',
        html: `
            <p>Cảm ơn <b>${name}</b> đã ủng hộ FoodApp.</p>
            <p>Đơn hàng sẽ được giao trong <b>30 phút</b>.</p>
            <p class="text-success fw-bold">Chúc bạn ngon miệng! 😋</p>
        `,
        icon: 'success', // Icon dấu tích xanh mặc định đẹp
        confirmButtonText: 'QUAY VỀ TRANG CHỦ',
        confirmButtonColor: '#ffc107',
        allowOutsideClick: false
    }).then((result) => {
        if (result.isConfirmed) {
            cart = [];
            saveCart();
            window.location.href = 'index.html';
        }
    });
}

// --- XỬ LÝ LIÊN HỆ (THÊM MỚI) ---
function handleContact(e) {
    e.preventDefault();
    const nameInput = document.getElementById('contact-name');
    const name = nameInput ? nameInput.value : 'bạn';

    Swal.fire({
        title: 'ĐÃ GỬI THÀNH CÔNG! 📩',
        html: `<p>Cảm ơn <b>${name}</b> đã để lại lời nhắn.</p><p>Chúng tôi sẽ phản hồi sớm nhất!</p>`,
        icon: 'success',
        confirmButtonColor: '#ffc107',
        confirmButtonText: 'OK'
    }).then(() => {
        e.target.reset();
    });
}

// --- CÁC HÀM CƠ BẢN KHÁC ---
function addToCart(id) {
    const p = products.find(i => i.id === id);
    const ex = cart.find(i => i.id === id);
    if (ex) ex.quantity++; else cart.push({ ...p, quantity: 1 });
    saveCart(); updateCartBadge(); 
    Swal.fire({ toast: true, position: 'top-end', icon: 'success', title: `Đã thêm ${p.name}`, showConfirmButton: false, timer: 1500 });
}

function updateQty(i, delta) {
    cart[i].quantity += delta;
    if (cart[i].quantity <= 0) cart.splice(i, 1);
    saveCart(); renderCartPage(document.getElementById('cart-table-body')); updateCartBadge();
}

function removeItem(i) {
    Swal.fire({ title: 'Xóa món này?', icon: 'warning', showCancelButton: true, confirmButtonText: 'Xóa đi', cancelButtonText: 'Giữ lại' }).then((result) => {
        if (result.isConfirmed) { cart.splice(i, 1); saveCart(); renderCartPage(document.getElementById('cart-table-body')); updateCartBadge(); }
    });
}

function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active', 'btn-primary'); b.classList.add('btn-outline-primary'); });
    btn.classList.remove('btn-outline-primary'); btn.classList.add('active', 'btn-primary');
    const container = document.getElementById('menu-products');
    if (cat === 'all') renderProducts(container, products);
    else renderProducts(container, products.filter(p => p.category === cat));
}

function getCategoryName(c) { return c==='main'?'Món chính':c==='snack'?'Ăn vặt':c==='drink'?'Đồ uống':c==='dessert'?'Tráng miệng':'Khác'; }
function renderCartPage(tbody) {
    const totalEl = document.getElementById('cart-total');
    if (cart.length === 0) { tbody.innerHTML = `<tr><td colspan="5" class="text-center py-5">Giỏ hàng trống</td></tr>`; totalEl.innerText = '0'; return; }
    let html = '', total = 0;
    cart.forEach((item, i) => {
        let sub = item.price * item.quantity; total += sub;
        html += `<tr><td class="align-middle"><img src="${item.img}" width="50" class="rounded me-2">${item.name}</td><td class="align-middle">${item.price.toLocaleString()}đ</td><td class="align-middle"><div class="btn-group btn-group-sm"><button class="btn btn-outline-secondary" onclick="updateQty(${i},-1)">-</button><button class="btn border" disabled>${item.quantity}</button><button class="btn btn-outline-secondary" onclick="updateQty(${i},1)">+</button></div></td><td class="align-middle fw-bold">${sub.toLocaleString()}đ</td><td class="align-middle"><button class="btn btn-sm btn-danger" onclick="removeItem(${i})">X</button></td></tr>`;
    });
    tbody.innerHTML = html; totalEl.innerText = total.toLocaleString();
}
function renderCheckoutPage(container) {
    let html = '<ul class="list-group mb-3 shadow-sm">', total = 0;
    cart.forEach(item => { let sub = item.price * item.quantity; total += sub; html += `<li class="list-group-item d-flex justify-content-between lh-sm"><div><h6 class="my-0">${item.name}</h6><small class="text-muted">x${item.quantity}</small></div><span class="text-muted">${sub.toLocaleString()}đ</span></li>`; });
    html += `<li class="list-group-item d-flex justify-content-between bg-light"><span class="fw-bold">TỔNG</span><span class="fw-bold text-danger">${total.toLocaleString()}đ</span></li></ul>`;
    container.innerHTML = html;
}
function saveCart() { localStorage.setItem('MY_CART', JSON.stringify(cart)); }
function updateCartBadge() { document.querySelectorAll('.cart-badge-count').forEach(b => b.innerText = cart.reduce((s,i)=>s+i.quantity,0)); }