// DÁN HÀM NÀY VÀO TỆP cart.js

function addToCart(productId) {
    if (!isLoggedIn) {
        // Nếu chưa đăng nhập, mở modal đăng nhập
        const loginModalBtn = document.getElementById('show-login-modal');
        if (loginModalBtn) {
            loginModalBtn.click();
        } else {
            alert("Vui lòng ĐĂNG NHẬP để sử dụng chức năng Giỏ hàng.");
        }
        return;     
    }

    // Dùng masterProductList từ script.js (vì nó đã được tải)
    const p = masterProductList.find(p => p.id === productId);
    if (!p) return;

    // 1. Lấy tùy chọn mặc định
    const defaultOption = p.ramStorageOptions[0];
    const defaultColor = p.colors[0];

    // 2. Tạo ID phiên bản duy nhất (Dung lượng + Màu)
    const variantId = `${p.id}-${defaultOption.name}-${defaultColor.name}`;

    let cart = getCart();
    const existingItem = cart.find(item => item.variantId === variantId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: p.id,
            name: p.name,
            price: defaultOption.price, // Giá mặc định
            image: defaultColor.thumbnail, // Ảnh mặc định
            quantity: 1,
            variantId: variantId,
            variantName: defaultOption.name, // Tên biến thể mặc định
            colorName: defaultColor.name   // Màu mặc định
        });
    }

    saveCart(cart);
    
    // Hiển thị thông báo (sử dụng hàm từ script.js)
    if (typeof showGlobalToast === "function") {
         showGlobalToast(
            "Thành công!",
            `Đã thêm "${p.name}" vào giỏ hàng.`,
            "success"
         );
    } else {
        alert(`Đã thêm "${p.name}" vào giỏ hàng!`);
    }
}
function showCartView() {
    // Ẩn view thanh toán
    document.getElementById('checkout-view').style.display = 'none';
    // Hiện view giỏ hàng
    document.getElementById('cart-view').style.display = 'block';
    
    // Tải lại giỏ hàng (phòng trường hợp có lỗi)
    displayCart();
}
function getCart() {
const cart = localStorage.getItem("cart");
return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCartWithOptions(productId) {
    if (!isLoggedIn) {
        const loginModalBtn = document.getElementById('show-login-modal');
        if (loginModalBtn) {
            loginModalBtn.click();
        } else {
            alert("Vui lòng ĐĂNG NHẬP để sử dụng chức năng Giỏ hàng.");
        }
        return;
    }

    const p = masterProductList.find(p => p.id === productId);
    if (!p) return;

    // 1. Lấy tùy chọn đang active
    const activeOptionEl = document.querySelector('.option-btn.active');
    const activeColorEl = document.querySelector('.color-swatch.active');

    const selectedPrice = parseInt(activeOptionEl.dataset.price);
    const selectedVariantName = activeOptionEl.dataset.variantName;
    const selectedColorName = activeColorEl.dataset.colorName;  
    // Sửa lỗi 3: Lấy đúng ảnh thumbnail của màu đã chọn
    const colorData = p.colors.find(c => c.name === selectedColorName);
    const selectedImage = colorData ? colorData.thumbnail : p.image; // Dùng ảnh thumbnail, nếu lỗi thì mới dùng ảnh mặc định

    // 2. Tạo ID phiên bản duy nhất (Dung lượng + Màu)
    const variantId = `${p.id}-${selectedVariantName}-${selectedColorName}`;

    let cart = getCart();
    const existingItem = cart.find(item => item.variantId === variantId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: p.id,
            name: p.name,
            price: selectedPrice,
            image: selectedImage,
            quantity: 1,
            variantId: variantId,
            variantName: selectedVariantName,
            colorName: selectedColorName
        });
    }

    saveCart(cart);
    // Tạo một tin nhắn chung
    const message = `Đã thêm "${p.name} (${selectedVariantName} - ${selectedColorName})" vào giỏ hàng!`;

    if (typeof showGlobalToast === "function") {
         showGlobalToast(
            "Thành công!",
            message, // <-- Dùng tin nhắn chung
            "success"
         );
    } else {
        alert(message); // <-- Dùng tin nhắn chung
    }
}
function goToCart() {
  if (!isLoggedIn) {
    const loginModalBtn = document.getElementById('show-login-modal');
    if (loginModalBtn) {
        loginModalBtn.click(); // Kích hoạt nút mở modal
    } else {
        alert("Vui lòng ĐĂNG NHẬP để sử dụng chức năng Giỏ hàng.");
    }
  } else {
    // Nếu đã đăng nhập, chuyển đến trang giỏ hàng
    window.location.href = "cart.html";
  }
}
// TRONG TỆP cart.js
// THAY THẾ TOÀN BỘ HÀM displayCart() CŨ BẰNG HÀM NÀY

function displayCart() {
  const cartList = document.getElementById("cart-list");
  const cartActionsFooter = document.getElementById("cart-actions-footer");
  const cartPageContainer = document.querySelector('.cart-page-container');
  const cartHeader = document.querySelector('.cart-header');
  if (!cartList || !cartActionsFooter || !cartPageContainer) return;
  // 1. Ghi nhớ trạng thái của các checkbox (NẾU CÓ)
  const existingCheckboxes = document.querySelectorAll('.cart-item-checkbox');
  const isFirstLoad = existingCheckboxes.length === 0;
  
  // SỬA LỖI BIẾN (dùng checkedVariantIds)
  let checkedVariantIds = new Set();
  if (!isFirstLoad) {
      const checkedBoxes = document.querySelectorAll('.cart-item-checkbox:checked');
      
      // Lấy đúng 'data-variant-id' và KHÔNG dùng parseInt
      checkedVariantIds = new Set(Array.from(checkedBoxes).map(cb => cb.dataset.variantId)); 
  }

  // Kiểm tra đăng nhập
  if (!isLoggedIn) {
    cartList.innerHTML = `<div class="cart-empty-state"><h3>🚫 Vui lòng đăng nhập để xem Giỏ hàng.</h3><a href="login.html" class="auth-btn">Đăng nhập ngay</a></div>`;
    cartPageContainer.classList.add('cart-is-empty');
    return;
  }

  const cart = getCart();

  // Xử lý giỏ hàng rỗng
  if (cart.length === 0) {
    cartList.innerHTML = `<div class="cart-empty-state"><h3>🛒 Giỏ hàng của bạn đang trống.</h3><p>Hãy quay lại <a href='index.html'>Trang chủ</a> để mua sắm.</p></div>`;
    cartActionsFooter.innerHTML = ``; // Xóa chân
    
    if (cartHeader) cartHeader.style.display = 'none';
    cartPageContainer.classList.add('cart-is-empty'); // THÊM DÒNG NÀY
    return;
  }
  cartPageContainer.classList.remove('cart-is-empty');
  
  if (cartHeader) cartHeader.style.display = 'flex';

  // Vẽ danh sách sản phẩm
  cartList.innerHTML = cart.map(item => {
    const subTotal = item.price * item.quantity;
    
    // So sánh với 'item.variantId' (thay vì item.id)
    const isChecked = isFirstLoad || checkedVariantIds.has(item.variantId);
    
    return `
    <div class="cart-item">
      <input type="checkbox" class="cart-item-checkbox" data-variant-id="${item.variantId}" ${isChecked ? 'checked' : ''}>

      <div class="cart-item-info">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p class="cart-item-variant">${item.variantName} - ${item.colorName}</p>
          <p style="color: var(--price-color); font-weight: bold;">${item.price.toLocaleString()} VND</p>
        </div>
      </div>

      <div class="cart-controls">
        <div class="quantity-control">
          <button onclick="updateQuantity('${item.variantId}', -1)">-</button>
          <input type="text" value="${item.quantity}" readonly>
          <button onclick="updateQuantity('${item.variantId}', 1)">+</button>
        </div>
        <p class="subtotal-price">${subTotal.toLocaleString()} VND</p>
        <button class="remove-btn" onclick="removeFromCart('${item.variantId}')">Xóa</button>
        <button class="edit-btn" onclick="openEditModal('${item.variantId}')">Sửa</button>
      </div>
      </div>
    `;
  }).join("");

  // Vẽ footer (Tổng tiền và nút Thanh toán)
  cartActionsFooter.innerHTML = `
    <div class="cart-footer-summary">
        <p>Tổng tiền:</p>
        <p class="summary-total">0 VND</p>
    </div>
    <button onclick="checkout()" class="checkout-btn">TIẾN HÀNH THANH TOÁN</button>
  `;
  
  // Gắn lại các hàm lắng nghe cho checkbox
  addCheckboxListeners();
  
  // Gọi hàm tính tổng tiền (Hàm này đã đúng)
  updateSelectedTotal();
}
function updateQuantity(productId, delta) {
  if (!isLoggedIn) {
    alert("Vui lòng ĐĂNG NHẬP để tiếp tục.");
    window.location.href = "login.html";
    return;
  }
  
  let cart = getCart();
  const item = cart.find(i => i.variantId === productId);

  if (!item) return; // Không tìm thấy item, thoát

  // === THAY ĐỔI LOGIC TỪ ĐÂY ===
  
  if (item.quantity === 1 && delta === -1) {
    // Nếu số lượng là 1 VÀ người dùng bấm TRỪ
    // Hãy gọi hàm "removeFromCart" (hàm này đã có sẵn hộp thoại confirm)
    removeFromCart(productId);
    
  } else {
    // Nếu số lượng > 1, hoặc người dùng bấm CỘNG
    // Cứ thực hiện phép tính bình thường
    item.quantity += delta;
    
    // (Không cần kiểm tra <= 0 nữa, vì trường hợp = 0 đã bị chặn ở trên)

    saveCart(cart);
    displayCart(); // Vẽ lại giỏ hàng
  }
}
function removeFromCart(productId) {
    if (!isLoggedIn) {
        alert("Vui lòng ĐĂNG NHẬP để tiếp tục.");
        window.location.href = "login.html";
        return;
    }
    
  // Thay vì confirm, chúng ta mở modal
    const modal = document.getElementById('confirm-delete-modal-overlay');
    if (!modal) return; // Thoát nếu không tìm thấy modal

    // Lấy giỏ hàng để hiển thị tên (nếu muốn)
    const cart = getCart();
    const item = cart.find(i => i.variantId === productId);
    const messageEl = document.getElementById('confirm-modal-message');

    if (item) {
        // Cập nhật tin nhắn cho cụ thể
        messageEl.innerHTML = `Bạn có chắc chắn muốn xóa <strong>"${item.name} (${item.variantName})"</strong> khỏi giỏ hàng?`;
    } else {
        // Tin nhắn dự phòng
        messageEl.textContent = "Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?";
    }

    // Lưu ID vào modal để hàm execute biết xóa cái nào
    modal.dataset.variantId = productId;
    modal.classList.remove('hidden');
}
function addCheckboxListeners() {
    const selectAll = document.getElementById('select-all-checkbox');
    const itemCheckboxes = document.querySelectorAll('.cart-item-checkbox');

    if (!selectAll) return; // Thoát nếu không phải trang giỏ hàng

    // 1. Sự kiện khi bấm "Chọn tất cả"
    selectAll.addEventListener('change', () => {
        itemCheckboxes.forEach(box => {
            box.checked = selectAll.checked;
        });
        updateSelectedTotal();
    });

    // 2. Sự kiện khi bấm checkbox con
    itemCheckboxes.forEach(box => {
        box.addEventListener('change', () => {
            if (!box.checked) {
                // Nếu 1 đứa con bị bỏ check -> bỏ check "Chọn tất cả"
                selectAll.checked = false;
            } else {
                // Nếu tất cả đứa con đều được check -> check "Chọn tất cả"
                const allChecked = Array.from(itemCheckboxes).every(b => b.checked);
                selectAll.checked = allChecked;
            }
            updateSelectedTotal(); // <--- THÊM DÒNG NÀY
        });
    });
}
function updateSelectedTotal() {
    const cart = getCart(); // Lấy giỏ hàng đầy đủ
    if (cart.length === 0) return; // Không cần làm gì nếu giỏ hàng trống

    // Lấy tất cả ID của checkbox đang được chọn
    const checkedBoxes = document.querySelectorAll('.cart-item-checkbox:checked');
    const selectedVariantIds = new Set(Array.from(checkedBoxes).map(box => box.dataset.variantId));

    let newTotal = 0;
    // Lọc giỏ hàng và tính tổng
    cart.forEach(item => {
        if (selectedVariantIds.has(String(item.variantId))) { // Chỉ cộng nếu ID có trong danh sách được chọn
            newTotal += item.price * item.quantity;
        }
    });

    // Cập nhật HTML
    const totalElement = document.querySelector('.cart-actions-footer .summary-total');
    if (totalElement) {
        totalElement.innerHTML = `${newTotal.toLocaleString()} VND`;
    }
}
function buyNowWithOptions(productId) {
    if (!isLoggedIn) {
        // Nếu chưa đăng nhập, mở modal đăng nhập
        const loginModalBtn = document.getElementById('show-login-modal');
        if (loginModalBtn) {
            loginModalBtn.click();
        } else {
            alert("Vui lòng ĐĂNG NHẬP để sử dụng chức năng Giỏ hàng.");
        }
        return;
    }

    const p = masterProductList.find(p => p.id === productId);
    if (!p) return;

    // Lấy tùy chọn đang active
    const activeOptionEl = document.querySelector('.option-btn.active');
    const activeColorEl = document.querySelector('.color-swatch.active');

    const selectedPrice = parseInt(activeOptionEl.dataset.price);
    const selectedVariantName = activeOptionEl.dataset.variantName;
    const selectedColorName = activeColorEl.dataset.colorName;
    const colorData = p.colors.find(c => c.name === selectedColorName);
    const selectedImage = colorData ? colorData.thumbnail : p.image; // Dùng ảnh thumbnail, nếu lỗi thì mới dùng ảnh mặc định

    const buyNowItem = {
        id: p.id,
        name: p.name,
        price: selectedPrice,
        image: selectedImage,
        quantity: 1,
        variantName: selectedVariantName,
        colorName: selectedColorName
    };

    localStorage.setItem('buyNowItem', JSON.stringify(buyNowItem));
    window.location.href = "cart.html?checkout=true&buyNow=true";
}
function loadBuyNowReview() {
    loadUserDataForCheckout();
    const itemJSON = localStorage.getItem('buyNowItem');
    if (!itemJSON) {
        alert("Lỗi: Không tìm thấy sản phẩm Mua Ngay. Quay về trang chủ.");
        window.location.href = 'index.html';
        return;
    }

    const item = JSON.parse(itemJSON);
    const itemListDiv = document.getElementById("review-item-list");
    const totalDiv = document.getElementById("review-total-container");
    if (!itemListDiv || !totalDiv) return;

    let total = item.price * item.quantity;
    let itemHTML = `
        <div class="review-item">
            <div class="review-item-info">
                <img src="${item.image}" alt="${item.name}" class="review-item-img">
                <div class="review-item-text">
                    ${item.name} (x${item.quantity})<br><small>${item.variantName} - ${item.colorName}</small>
                </div>
            </div>
            <span class="review-item-price">${total.toLocaleString()} VND</span>
        </div>
    `;
    let totalHTML = `
        <div class="review-item review-item-total">
            <span>Tổng cộng:</span>
            <span class="summary-total">${total.toLocaleString()} VND</span>
        </div>
    `;
    itemListDiv.innerHTML = itemHTML;
    totalDiv.innerHTML = totalHTML;
    const productId = item.id; 

    // 2. Lấy phần tử header của trang Thanh toán
    const headerEl = document.querySelector('#checkout-view .main-header');
    if (!headerEl) return;

    // 3. Tạo hàm quay lại trang chi tiết (sử dụng viewDetail(id) từ script.js)
    // Cần phải quay về index.html trước, sau đó gọi viewDetail
    const returnFunction = `window.location.href='index.html?viewDetailId=${productId}'`;

    // 4. Ghi đè HTML của Header để thay nút "Quay lại Giỏ hàng"
    headerEl.innerHTML = `
        <div class="logo">💳 <span>Xác nhận đơn hàng</span></div>
        <a href="#" onclick="${returnFunction}" class="cart-btn">← Quay lại sản phẩm</a>
    `;


}
/* Dán 2 HÀM NÀY vào cart.js, THAY THẾ cho hàm finishBuyNowOrder() CŨ */

/**
 * HÀM 1: Logic hoàn tất MUA NGAY
 * (Đây là toàn bộ nội dung của hàm finishBuyNowOrder() CŨ của bạn,
 * tôi chỉ đổi tên nó)
 */
function executeBuyNowCompletion() {
    if (!isLoggedIn) {
        window.location.href = "login.html";
        return;
    }

    const itemJSON = localStorage.getItem('buyNowItem');
    if (!itemJSON) {
        alert("Đã xảy ra lỗi. Vui lòng thử lại.");
        window.location.href = 'index.html';
        return;
    }

    const item = JSON.parse(itemJSON);
    let total = item.price * item.quantity;

    // Lấy thông tin form
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // *** SỬA NỘI DUNG HIỂN THỊ CỦA "ONLINE" ***
    const paymentText = {
        'COD': 'Thanh toán tiền mặt khi nhận hàng (COD)',
        'Transfer': 'Chuyển khoản ngân hàng',
        'Online': 'Thanh toán trực tuyến (Đã hoàn tất)' // <-- Sửa chữ này
    }[paymentMethod];
    
    let deliveryAddress = '';
                                            
    if (addressType === 'new') {
        const street = document.getElementById('street').value;
        const district = document.getElementById('district').value;
        const city = document.getElementById('city').value;
        deliveryAddress = `${street}, ${district}, ${city}`;
    } else { 
        const phoneKey = sessionStorage.getItem("loggedInUserPhone");
        const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
        const currentUser = allUsers.find(user => user.phone === phoneKey);

        if (currentUser && currentUser.address && currentUser.address.trim() !== "") {
            deliveryAddress = currentUser.address;
        } else {
            deliveryAddress = "Lỗi: Không tìm thấy địa chỉ đã lưu.";
        }
    }

    // Tạo HTML cho 1 sản phẩm
    const orderDetails = `
    <li>
      <div class="review-item-info">
          <img src="${item.image}" alt="${item.name}" class="review-item-img">
          <div class="review-item-text">
              ${item.name} (x${item.quantity})<br><small>${item.variantName} - ${item.colorName}</small>
          </div>
      </div>
      <span class="review-item-price">${total.toLocaleString()} VND</span>
    </li>
    `;
    const orderId = `ORD${Date.now() % 10000}`; // Lấy mã đơn hàng
    const orderInfo = `
    <div class="confirmation-container">
      <div class="confirmation-title-container">
          <h3 style="color: var(--success-color); font-size: 1.8em; margin: 0 0 5px 0;">
              <i class="fas fa-check-circle"></i> ĐƠN HÀNG ĐÃ ĐẶT
          </h3>
          <p style="color: var(--secondary-color); font-size: 1.1em; margin: 0;">
              Mã đơn hàng: #${orderId}
          </p>
      </div>

      <form id="checkout-form" class="confirmation-page">
        
        <div class="confirmation-columns-wrapper">

          <div class="checkout-column-main">
            
            <div class="checkout-section order-review-summary">
                <h4>Thông tin khách hàng</h4>
                <hr class="conf-hr">
                <p><strong>Họ tên:</strong> ${fullName}</p>
                <p><strong>SĐT:</strong> ${phone}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Địa chỉ giao hàng</h4>
                <hr class="conf-hr">
                <p> ${deliveryAddress}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Phương thức thanh toán</h4>
                <hr class="conf-hr">
                <p> ${paymentText}</p>
            </div>
            
            </div> <div class="checkout-column-sidebar">
            
            <div class="checkout-section summary-box">
                <h4>Sản phẩm đã đặt (1 loại)</h4>
                <hr class="conf-hr">
                <ul class="order-details-list">
                    ${orderDetails}
                </ul>
                <div class="final-total-box">
                    <span>Tổng thanh toán:</span>
                    <span class="final-total">${total.toLocaleString()} VND</span>
                </div>
            </div>

            </div> </div> <div class="confirmation-button-container-bottom">
          <button type="button" class="back-btn" onclick="window.location.href='index.html'">Tiếp tục mua sắm</button>
          <button type="button" class="cancel-order-btn" onclick="cancelOrder()">Hủy đơn hàng</button>
        </div>

      </form>
    </div>
    `;

    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!phoneKey) return;
    const buyNowItemsArray = [item];
    const orderRecord = {   
        orderId: orderId,
        date: new Date().toLocaleString(),
        total: total,
        status: 'Đang xử lý', // Trạng thái mặc định
        customerName: fullName,
        customerPhone: phone,
        deliveryAddress: deliveryAddress,
        paymentMethod: paymentText,
        items: buyNowItemsArray.map(singleItem => ({ // Lưu chi tiết sản phẩm
            name: item.name,
            variant: item.variantName + ' - ' + item.colorName,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
        }))
    };
    // 3. Lấy lịch sử đơn hàng (hoặc tạo mảng rỗng)
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '{}');

    // 4. Lấy lịch sử của người dùng này, hoặc tạo mảng rỗng
    let userOrders = orderHistory[phoneKey] || [];

    // 5. Thêm đơn hàng mới vào đầu danh sách
    userOrders.unshift(orderRecord);

    // 6. Cập nhật lại lịch sử chung và lưu vào localStorage
    orderHistory[phoneKey] = userOrders;
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // 7. LƯU Ý: Vẫn giữ dòng này để hiển thị trang xác nhận tức thì
    sessionStorage.setItem('lastOrderDetails', orderInfo);

    // 2. Ẩn form thanh toán (để modal nổi lên)
    const form = document.getElementById("checkout-form");
    if (form) form.style.display = 'none';
    
    // 3. Hiển thị modal "Đặt hàng thành công"
    const successModal = document.getElementById('order-success-modal-overlay');
    if (successModal) successModal.classList.remove('hidden');

    // 4. Xóa món hàng "Mua ngay" TẠM THỜI (Giữ nguyên dòng này)
    localStorage.removeItem('buyNowItem');
}


/**
 * HÀM 2: Hàm "Điều phối" MỚI cho MUA NGAY
 * (Hàm này sẽ được gọi khi bạn bấm "HOÀN TẤT ĐẶT HÀNG" ở luồng Mua Ngay)
 */
function finishBuyNowOrder() {
    // Lấy phương thức thanh toán đã chọn
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (paymentMethod === 'Online') {
        // --- TRƯORNG HỢP 1: THANH TOÁN TRỰC TUYẾN ---
        
        // 1. Hiện modal loading
        const loadingModal = document.getElementById('loading-modal-overlay');
        if (loadingModal) loadingModal.classList.remove('hidden');

        // 2. Giả lập thời gian chờ (3 giây)
        setTimeout(() => {
            // 3. Ẩn modal
            if (loadingModal) loadingModal.classList.add('hidden');
            
            // 4. Thực hiện logic hoàn tất MUA NGAY
            executeBuyNowCompletion(); // <-- GỌI HÀM MUA NGAY
            
        }, 3000); // 3000ms = 3 giây

    } else {
        // --- TRƯỜNG HỢP 2: COD hoặc Chuyển khoản ---
        // Thực hiện hoàn tất MUA NGAY ngay lập tức
        executeBuyNowCompletion(); // <-- GỌI HÀM MUA NGAY
    }
}
function checkout() {
    if (!isLoggedIn) {
        alert("Vui lòng ĐĂNG NHẬP để tiến hành Thanh toán.");
        window.location.href = "login.html";
        return;
    }

    // 1. Lấy tất cả ID của checkbox đang được chọn
    const checkedBoxes = document.querySelectorAll('.cart-item-checkbox:checked');
    if (checkedBoxes.length === 0) {
        alert("Bạn chưa chọn sản phẩm nào để thanh toán!");
        return;
    }
    
    // Chuyển NodeList thành mảng các ID (số nguyên)
    const selectedVariantIds = Array.from(checkedBoxes).map(box => box.dataset.variantId);

    // 2. Lấy giỏ hàng đầy đủ
    const fullCart = getCart();

    // 3. Lọc ra giỏ hàng mới chỉ chứa các sản phẩm được chọn
    const checkoutCart = fullCart.filter(item => selectedVariantIds.includes(item.variantId));

    // 4. Lưu giỏ hàng "tạm" này vào localStorage
    localStorage.setItem('checkoutCart', JSON.stringify(checkoutCart));

    // 5. Chuyển sang view thanh toán (như cũ)
    document.getElementById('cart-view').style.display = 'none';
    document.getElementById('checkout-view').style.display = 'block';
    
    // 6. Tải review
    loadCheckoutReview();
    toggleNewAddress();
}
function loadCheckoutReview() {
    loadUserDataForCheckout();
    if (!isLoggedIn) {
        // Nếu không đăng nhập, chuyển hướng người dùng đi
        window.location.href = "login.html";
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('checkoutCart'));
    const itemListDiv = document.getElementById("review-item-list");
    const totalDiv = document.getElementById("review-total-container");
    if (!itemListDiv || !totalDiv) return;

    if (cart.length === 0) {
        reviewDiv.innerHTML = `<p style="text-align: center; color: var(--primary-color);">Giỏ hàng trống. Quay lại <a href='index.html'>Trang chủ</a> để mua sắm.</p>`;
        return;
    }

    let total = 0;
    let itemsHTML = '';
    cart.forEach(item => {
        const subTotal = item.price * item.quantity;
        total += subTotal;
        itemsHTML += `
            <div class="review-item">
                <div class="review-item-info">
                    <img src="${item.image}" alt="${item.name}" class="review-item-img">
                    <div class="review-item-text">
                        ${item.name} (x${item.quantity})<br><small>${item.variantName} - ${item.colorName}</small>
                    </div>
                </div>
                <span class="review-item-price">${subTotal.toLocaleString()} VND</span>
            </div>
        `;
    });

    // Tách phần Total ra
    let totalHTML = `
        <div class="review-item review-item-total">
            <span>Tổng cộng:</span>
            <span class="summary-total">${total.toLocaleString()} VND</span>
        </div>
    `;

    // Chèn vào 2 div riêng biệt
    itemListDiv.innerHTML = itemsHTML;
    totalDiv.innerHTML = totalHTML;
}
function executeOrderCompletion() {
    if (!isLoggedIn) {
        window.location.href = "login.html";
        return;
    }

    const checkoutCart = JSON.parse(localStorage.getItem('checkoutCart'));
    if (!checkoutCart || checkoutCart.length === 0) {
        alert("Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi đặt hàng!");
        window.location.href = "index.html";
        return;
    }
    
    // Lấy thông tin form
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const addressType = document.getElementById('addressType').value;
    let deliveryAddress = '';
    if (addressType === 'new') {
        const street = document.getElementById('street').value;
        const district = document.getElementById('district').value;
        const city = document.getElementById('city').value;
        deliveryAddress = `${street}, ${district}, ${city}`;
    } else { 
        const phoneKey = sessionStorage.getItem("loggedInUserPhone");
        const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
        const currentUser = allUsers.find(user => user.phone === phoneKey);
        if (currentUser && currentUser.address && currentUser.address.trim() !== "") {
            deliveryAddress = currentUser.address;
        } else {
            deliveryAddress = "Lỗi: Không tìm thấy địa chỉ đã lưu.";
        }
    }
    
    // Lấy PTTT (Dù là gì thì cũng chỉ để hiển thị)
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // *** SỬA NỘI DUNG HIỂN THỊ CỦA "ONLINE" ***
    const paymentText = {
        'COD': 'Thanh toán tiền mặt khi nhận hàng (COD)',
        'Transfer': 'Chuyển khoản ngân hàng',
        'Online': 'Thanh toán trực tuyến (Đã hoàn tất)' // <-- Sửa chữ này
    }[paymentMethod];

    // Tính tổng tiền và chi tiết đơn
    let total = 0;
    const orderDetails = checkoutCart.map(item => {
        const subTotal = item.price * item.quantity;
        total += subTotal;
        return `
        <li>
          <div class="review-item-info">
              <img src="${item.image}" alt="${item.name}" class="review-item-img">
              <div class="review-item-text">
                  ${item.name} (x${item.quantity})<br><small>${item.variantName} - ${item.colorName}</small>
              </div>
          </div>
          <span class="review-item-price">${subTotal.toLocaleString()} VND</span>
        </li>
        `;
    }).join("");
    const orderId = `ORD${Date.now() % 10000}`; // Lấy mã đơn hàng
    // Tạo HTML trang thành công (Giữ nguyên như cũ)
    const orderInfo = `
    <div class="confirmation-container">
      <div class="confirmation-title-container">
          <h3 style="color: var(--success-color); font-size: 1.8em; margin: 0 0 5px 0;">
              <i class="fas fa-check-circle"></i> ĐƠN HÀNG ĐÃ ĐẶT
          </h3>
          <p style="color: var(--secondary-color); font-size: 1.1em; margin: 0;">
              Mã đơn hàng: #${orderId}
          </p>
      </div>

      <form id="checkout-form" class="confirmation-page">
      
        <div class="confirmation-columns-wrapper">
          
          <div class="checkout-column-main">
            
            <div class="checkout-section order-review-summary">
                <h4>Thông tin khách hàng</h4>
                <hr class="conf-hr">
                <p><strong>Họ tên:</strong> ${fullName}</p>
                <p><strong>SĐT:</strong> ${phone}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Địa chỉ giao hàng</h4>
                <hr class="conf-hr">
                <p> ${deliveryAddress}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Phương thức thanh toán</h4>
                <hr class="conf-hr">
                <p> ${paymentText}</p>
            </div>
            
            </div> <div class="checkout-column-sidebar">
            
            <div class="checkout-section summary-box">
                <h4>Sản phẩm đã đặt (${checkoutCart.length} loại)</h4>
                <hr class="conf-hr">
                <ul class="order-details-list">
                    ${orderDetails}
                </ul>
                <div class="final-total-box">
                    <span>Tổng thanh toán:</span>
                    <span class="final-total">${total.toLocaleString()} VND</span>
                </div>
            </div>

            </div> </div> <div class="confirmation-button-container-bottom">
          <button type="button" class="back-btn" onclick="window.location.href='index.html'">Tiếp tục mua sắm</button>
          <button type="button" class="cancel-order-btn" onclick="cancelOrder()">Hủy đơn hàng</button>
        </div>

      </form>
    </div>
    `;

    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!phoneKey) return;
    const orderRecord = {
        orderId: orderId,
        date: new Date().toLocaleString(),
        total: total,
        status: 'Đang xử lý', // Trạng thái mặc định
        customerName: fullName,
        customerPhone: phone,
        deliveryAddress: deliveryAddress,
        paymentMethod: paymentText,
        items: checkoutCart.map(item => ({ // Lưu chi tiết sản phẩm
            name: item.name,
            variant: item.variantName + ' - ' + item.colorName,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
        }))
    };
    // 3. Lấy lịch sử đơn hàng (hoặc tạo mảng rỗng)
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '{}');

    // 4. Lấy lịch sử của người dùng này, hoặc tạo mảng rỗng
    let userOrders = orderHistory[phoneKey] || [];

    // 5. Thêm đơn hàng mới vào đầu danh sách
    userOrders.unshift(orderRecord);

    // 6. Cập nhật lại lịch sử chung và lưu vào localStorage
    orderHistory[phoneKey] = userOrders;
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // 7. LƯU Ý: Vẫn giữ dòng này để hiển thị trang xác nhận tức thì
    sessionStorage.setItem('lastOrderDetails', orderInfo);

    // 2. Ẩn form thanh toán (để modal nổi lên)
    const form = document.getElementById("checkout-form");
    if (form) form.style.display = 'none';
    
    // 3. Hiển thị modal "Đặt hàng thành công"
    const successModal = document.getElementById('order-success-modal-overlay');
    if (successModal) successModal.classList.remove('hidden');

    // Xóa giỏ hàng
    let fullCart = getCart();
    const checkoutVariantIds = checkoutCart.map(item => item.variantId);
    fullCart = fullCart.filter(item => !checkoutVariantIds.includes(item.variantId));
    saveCart(fullCart);
    localStorage.removeItem("checkoutCart");
}


/**
 * HÀM 2: Hàm "Điều phối" MỚI (Đây là hàm thay thế cho finishOrder() cũ)
 * (Hàm này sẽ được gọi khi bạn bấm nút "HOÀN TẤT ĐẶT HÀNG")
 */
function finishOrder() {
    // Lấy phương thức thanh toán đã chọn
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (paymentMethod === 'Online') {
        // --- TRƯỜNG HỢP 1: THANH TOÁN TRỰC TUYẾN ---
        
        // 1. Hiện modal loading
        const loadingModal = document.getElementById('loading-modal-overlay');
        if (loadingModal) loadingModal.classList.remove('hidden');

        // 2. Giả lập thời gian chờ (3 giây)
        setTimeout(() => {
            // 3. Ẩn modal
            if (loadingModal) loadingModal.classList.add('hidden');
            
            // 4. Thực hiện logic hoàn tất đơn hàng
            executeOrderCompletion(); 
            
        }, 3000); // 3000ms = 3 giây

    } else {
        // --- TRƯỜNG HỢP 2: COD hoặc Chuyển khoản ---
        // Thực hiện hoàn tất đơn hàng ngay lập tức
        executeOrderCompletion();
    }
}
function toggleNewAddress() {
    const newAddress = document.getElementById('new-address-fields');
    const addressType = document.getElementById('addressType').value;

    if (addressType === 'new') {
        newAddress.style.display = 'block';
        document.querySelectorAll('#new-address-fields input').forEach(input => input.required = true);
    } else {
        newAddress.style.display = 'none';
        document.querySelectorAll('#new-address-fields input').forEach(input => input.required = false);
    }
}
document.addEventListener('DOMContentLoaded', () => {
        
        // 1. Kiểm tra URL xem có "cờ" gì không
        const urlParams = new URLSearchParams(window.location.search);
        const isCheckout = urlParams.get('checkout') === 'true';
        const isBuyNow = urlParams.get('buyNow') === 'true';

        // 2. Luôn hiển thị giỏ hàng (để tải nền)
        displayCart(); 
        const confirmBtn = document.getElementById('confirm-delete-btn');
        if (confirmBtn) {
        confirmBtn.addEventListener('click', executeRemoveFromCart);
        }

        if (isCheckout) {
            // Nếu URL có ?checkout=true
            
            if (isBuyNow) {
                // ========== 2a. LUỒNG MUA NGAY ==========
                // (URL có cả ?checkout=true VÀ ?buyNow=true)
                
                // 1. Ẩn giỏ hàng, hiện thanh toán
                document.getElementById('cart-view').style.display = 'none';
                document.getElementById('checkout-view').style.display = 'block';
                
                // 2. Tải review của 1 SẢN PHẨM TẠM
                loadBuyNowReview(); 
                
                // 3. Sửa nút "Hoàn tất" để nó gọi hàm Mua Ngay
                const form = document.getElementById("checkout-form");
                form.setAttribute("onsubmit", "event.preventDefault(); finishBuyNowOrder();");
                
            } else {
                // ========== 2b. LUỒNG GIỎ HÀNG (như cũ) ==========
                // (URL chỉ có ?checkout=true)
                
                // 1. Ẩn giỏ hàng, hiện thanh toán
                document.getElementById('cart-view').style.display = 'none';
                document.getElementById('checkout-view').style.display = 'block';
                
                // 2. Tải review của GIỎ HÀNG CHÍNH
                loadCheckoutReview();
                
                // 3. Đảm bảo nút "Hoàn tất" gọi hàm Giỏ hàng
                const form = document.getElementById("checkout-form");
                form.setAttribute("onsubmit", "event.preventDefault(); finishOrder();");
            }

            // 4. Xóa các "cờ" khỏi URL để tránh lỗi khi F5
            window.history.replaceState(null, '', 'cart.html');
        }
        // Nếu không có ?checkout=true, trang sẽ tự động hiển thị giỏ hàng (do displayCart() ở trên)
        const qrContainer = document.getElementById('qr-code-container');
        if (qrContainer) {
        // Lắng nghe sự kiện "thay đổi" trên TẤT CẢ các nút radio có tên "paymentMethod"
            document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
                radio.addEventListener('change', (event) => {
                // Nếu nút được chọn là 'Transfer'
                    if (event.target.value === 'Transfer') {
                        qrContainer.style.display = 'flex'; // Hiện QR
                    } else {
                    // Nếu là bất kỳ nút nào khác (COD, Online)
                        qrContainer.style.display = 'none';  // Ẩn QR
                    }
                });
            });
        }
    });
    // DÁN 5 HÀM NÀY VÀO CUỐI TỆP cart.js

// Hàm 1: Mở modal
function openEditModal(variantId) {
  const modal = document.getElementById('edit-modal-overlay');
  const content = document.getElementById('edit-modal-content');
  if (!modal || !content) return;

  const cart = getCart();
  const item = cart.find(i => i.variantId === variantId);
  if (!item) return;

  // Lấy dữ liệu sản phẩm gốc
  const p = masterProductList.find(prod => prod.id === item.id);
  if (!p) return;

  // 1. Tạo HTML cho Màu sắc
  let colorsHTML = `
    <div class="option-group">
      <p><b>Màu sắc:</b></p>
      <div class="color-swatch-container">
        ${p.colors.map(color => `
          <div 
            class="color-swatch ${color.name === item.colorName ? 'active' : ''}" 
            onclick="selectEditColor(this)"                                     
            data-color-name="${color.name}"
            data-color-image="${color.thumbnail}"
          >
            <img src="${color.thumbnail}" alt="${color.name}">
            <div class="color-info">
              <span class="color-name">${color.name}</span>
              <span class="color-price">${item.price.toLocaleString()} VND</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;

  // 2. Tạo HTML cho Dung lượng
  let storageHTML = `
    <div class="option-group">
      <p><b>Chọn RAM & Dung lượng:</b></p> 
      <div class="option-buttons">
        ${p.ramStorageOptions.map(option => `
          <button 
            class="option-btn ${option.name === item.variantName ? 'active' : ''}" 
            onclick="selectEditOption(this)"
            data-price="${option.price}"
            data-variant-name="${option.name}"
          >
            ${option.name}
          </button>
        `).join('')}
      </div>
    </div>`;
  
  // 3. Hiển thị modal
  content.innerHTML = colorsHTML + storageHTML;
  
  // Lưu ID cũ để biết đang sửa món nào
  modal.dataset.editingId = variantId; 
  modal.classList.remove('hidden');
}

// Hàm 2: Đóng modal
function closeEditModal() {
  const modal = document.getElementById('edit-modal-overlay');
  if (modal) modal.classList.add('hidden');
}

// Hàm 3 & 4: Helper để chọn option trong modal
function selectEditOption(buttonElement) {
  // 1. Đổi active (như cũ)
  const allButtons = buttonElement.parentElement.querySelectorAll('.option-btn');
  allButtons.forEach(btn => btn.classList.remove('active'));
  buttonElement.classList.add('active');

  // 2. Lấy giá mới từ nút vừa bấm
  const newPrice = parseInt(buttonElement.dataset.price);
  const formattedPrice = newPrice.toLocaleString() + " VND";

  // 3. Tìm đến modal cha
  const modalBox = buttonElement.closest('.edit-modal-box');
  if (modalBox) {
      // 4. Cập nhật TẤT CẢ giá tiền ở các nút MÀU SẮC
      const allColorPrices = modalBox.querySelectorAll('.color-price');
      allColorPrices.forEach(span => {
          span.textContent = formattedPrice;
      });
  }
}
function selectEditColor(swatchElement) {
  const allSwatches = swatchElement.parentElement.querySelectorAll('.color-swatch');
  allSwatches.forEach(swatch => swatch.classList.remove('active'));
  swatchElement.classList.add('active');
}

// Hàm 5: Lưu thay đổi
function saveCartEdit() {
  const modal = document.getElementById('edit-modal-overlay');
  const oldVariantId = modal.dataset.editingId;
  
  // 1. Lấy tùy chọn MỚI từ modal
  const activeOptionEl = modal.querySelector('.option-btn.active');
  const activeColorEl = modal.querySelector('.color-swatch.active');

  if (!activeOptionEl || !activeColorEl) {
    alert("Vui lòng chọn đầy đủ tùy chọn.");
    return;
  }

  const newPrice = parseInt(activeOptionEl.dataset.price);
  const newVariantName = activeOptionEl.dataset.variantName;
  const newColorName = activeColorEl.dataset.colorName;
  const newImage = activeColorEl.dataset.colorImage;

  // 2. Lấy giỏ hàng
  let cart = getCart();
  const itemIndex = cart.findIndex(i => i.variantId === oldVariantId);
  if (itemIndex === -1) return; // Lỗi

  const oldItem = cart[itemIndex];
  
  // 3. Tạo ID mới
  const newVariantId = `${oldItem.id}-${newVariantName}-${newColorName}`;

  // 4. Kiểm tra xem ID mới này có trùng với ID cũ không
  if (newVariantId === oldVariantId) {
    closeEditModal(); // Không có gì thay đổi
    return;
  }

  // 5. Kiểm tra xem ID mới có bị TRÙNG LẶP với một món HÀNG KHÁC trong giỏ không
  const existingItemIndex = cart.findIndex(i => i.variantId === newVariantId);
  
  if (existingItemIndex > -1 && existingItemIndex !== itemIndex) {
    // Bị trùng lặp! (Ví dụ: đã có "iPhone 14 Đen" trong giỏ, 
    // giờ lại sửa "iPhone 14 Tím" thành "iPhone 14 Đen")
    
    // Gộp số lượng
    cart[existingItemIndex].quantity += oldItem.quantity;
    
    // Xóa món hàng cũ (món vừa sửa)
    cart.splice(itemIndex, 1);
    
  } else {
    // Không bị trùng lặp, chỉ cần CẬP NHẬT món hàng cũ
    oldItem.variantId = newVariantId;
    oldItem.price = newPrice;
    oldItem.variantName = newVariantName;
    oldItem.colorName = newColorName;
    oldItem.image = newImage;
  }
  const checkboxToUpdate = document.querySelector(`.cart-item-checkbox[data-variant-id="${oldVariantId}"]`);
  if (checkboxToUpdate && checkboxToUpdate.checked) {
      // Nếu checkbox CŨ được tìm thấy VÀ nó đang được tick
      // => Cập nhật ID của nó thành ID MỚI
      checkboxToUpdate.dataset.variantId = newVariantId;
  }

  // 6. Lưu và tải lại
  saveCart(cart);
  displayCart();
  closeEditModal();
}

// DÁN HÀM NÀY VÀO CUỐI TỆP cart.js

function loadUserDataForCheckout() {
    // 1. Kiểm tra đăng nhập và lấy SĐT (khóa chính)
    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!isLoggedIn || !phoneKey) return; 

    // 2. Lấy toàn bộ danh sách users từ localStorage
    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const currentUser = allUsers.find(user => user.phone === phoneKey);

    if (!currentUser) return; // Không tìm thấy user

    // 3. Tự động điền tên và SĐT
    const fullNameInput = document.getElementById('fullName');
    const phoneInput = document.getElementById('phone');
    
    if (fullNameInput) fullNameInput.value = currentUser.name || '';
    if (phoneInput) phoneInput.value = currentUser.phone || '';

    // 4. Cập nhật tùy chọn địa chỉ mặc định
    const addressTypeSelect = document.getElementById('addressType');
    const defaultAddressOption = document.querySelector('#addressType option[value="default"]');
    
    if (defaultAddressOption && addressTypeSelect) {
        if (currentUser.address && currentUser.address.trim() !== "") {
            // Nếu có địa chỉ, hiển thị nó và chọn làm mặc định
            defaultAddressOption.textContent = `Địa chỉ đã lưu: ${currentUser.address}`;
            addressTypeSelect.value = 'default';
        } else {
            // Nếu không có địa chỉ, ẩn tùy chọn mặc định và buộc nhập mới
            defaultAddressOption.textContent = "Chưa có địa chỉ (Vui lòng thêm ở hồ sơ)";
            defaultAddressOption.disabled = true; // Vô hiệu hóa tùy chọn này
            addressTypeSelect.value = 'new'; // Tự động chọn "Nhập địa chỉ mới"
        }
    }
    
    // 5. Gọi toggleNewAddress để hiển thị/ẩn trường nhập địa chỉ mới
    toggleNewAddress(); 
}

function closeConfirmModal() {
  const modal = document.getElementById('confirm-delete-modal-overlay');
  if (modal) {
    modal.classList.add('hidden');
  }
}

/**
 * HÀM MỚI: Thực thi việc xóa (sau khi bấm "Xác nhận")
 */
function executeRemoveFromCart() {
  const modal = document.getElementById('confirm-delete-modal-overlay');
  if (!modal) return;

  const productId = modal.dataset.variantId; // Lấy ID đã lưu
  if (!productId) return;

  // Đây là logic từ hàm removeFromCart cũ
  let cart = getCart();
  cart = cart.filter(item => item.variantId !== productId);
  saveCart(cart);
  displayCart();
  
  // Đóng modal sau khi xong
  closeConfirmModal();
}
// Dán hàm NÀY vào CUỐI TỆP cart.js

/**
 * HÀM MỚI: Hiển thị trang xác nhận đơn hàng
 * (Được gọi sau khi modal "Thành công" hiện ra)
 */
function showOrderConfirmationPage() {
    // 1. Ẩn modal
    const modal = document.getElementById('order-success-modal-overlay');
    if (modal) modal.classList.add('hidden');

    // 2. Lấy HTML đơn hàng đã lưu
    const orderInfoHTML = sessionStorage.getItem('lastOrderDetails');
    if (!orderInfoHTML) {
        // Nếu không có gì, về trang chủ
        window.location.href = 'index.html';
        return;
    }

    // 3. Hiển thị trang (giống hệt logic cũ của bạn)
    document.getElementById("checkout-view").innerHTML = orderInfoHTML;
    document.getElementById("checkout-view").style.display = 'block';

    // 4. Xóa HTML đã lưu
    sessionStorage.removeItem('lastOrderDetails');
}
// DÁN 3 HÀM NÀY VÀO CUỐI TỆP cart.js

/**
* (SỬA LẠI: Lấy ID đơn hàng từ DOM thay vì sessionStorage)
 */
function cancelOrder() {
    // 1. Lấy Mã đơn hàng trực tiếp từ DOM (Phần tiêu đề hiển thị trên trang)
    const orderIdEl = document.querySelector('.confirmation-title-container p');
    if (!orderIdEl || !orderIdEl.textContent) {
        alert("Lỗi: Không tìm thấy Mã đơn hàng trên trang.");
        window.location.href = 'index.html'; // Đẩy về trang chủ nếu lỗi
        return;
    }
    
    // Ví dụ: "Mã đơn hàng: #ORD9999" -> Lấy ra "ORD9999"
    const orderIdMatch = orderIdEl.textContent.match(/#(\w+)/);
    if (!orderIdMatch) {
        alert("Lỗi: Không thể trích xuất ID đơn hàng từ tiêu đề.");
        return;
    }
    const orderId = orderIdMatch[1]; // Mã đơn hàng (ví dụ: ORD9999)

    // 2. Chuyển sang gọi hàm xử lý Modal chung
    cancelHistoryOrder(orderId);
    
    // 3. Đảm bảo nút "Xác nhận Hủy" (trong modal) gọi đúng hàm xóa lịch sử
    const executeBtn = document.getElementById('execute-cancel-btn');
    if (executeBtn) {
        // Gán cờ TRUE để sau khi xóa sẽ chuyển về trang chủ (chỉ áp dụng cho luồng này)
        executeBtn.setAttribute("onclick", "executeRemoveOrderFromHistory(true)"); 
    }
}

/**
 * Hàm 2: Đóng modal "Xác nhận Hủy đơn"
 */
function closeCancelOrderModal() {
  const modal = document.getElementById('confirm-cancel-order-modal-overlay');
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Tệp: cart.js (Hàm displayOrderHistory)

function displayOrderHistory() {
    const historyListEl = document.getElementById("order-history-list");
    if (!historyListEl) return;

    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!phoneKey) {
        historyListEl.innerHTML = "<p style='text-align:center;'>Vui lòng đăng nhập để xem lịch sử.</p>";
        return;
    }

    const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '{}');
    const userOrders = orderHistory[phoneKey] || [];

    if (userOrders.length === 0) {
        historyListEl.innerHTML = "<p style='text-align:center; color:#6c757d;'>Bạn chưa có đơn hàng nào.</p>";
        return;
    }

    historyListEl.innerHTML = userOrders.map(order => {
        const itemsList = order.items.map(item => {
            // === LOGIC MỚI: XỬ LÝ LỖI ẢNH CŨ ===
            // Dùng ảnh đã lưu. Nếu không có (do đơn hàng cũ), dùng ảnh mặc định (img/default.jpg)
            const itemImage = item.image || 'img/ip14tim.jpg'; // Dùng 1 ảnh mặc định của iPhone 14
            // ======================================
            
            return `
            <div class="history-item">
                <img src="${itemImage}" alt="${item.name}" class="history-item-img">
                <div class="history-item-details">
                    <strong>${item.name} (x${item.quantity})</strong>
                    <small>${item.variant}</small>
                </div>
            </div>
            `;
        }).join('');

        return `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">Mã đơn: #${order.orderId}</span>
                <span class="order-date">${order.date}</span>
            </div>
            <div class="order-status ${order.status.toLowerCase().replace(' ', '-')}">
               TRẠNG THÁI: ${order.status}
            </div>
            
            <div class="order-body">
                ${itemsList}
            </div>

            <div class="order-footer">
                <span class="order-total">
                    Tổng tiền: <strong style="color:var(--price-color)">${order.total.toLocaleString()} VND</strong>
                </span>
                <button class="view-detail-btn" onclick="viewOrderDetails('${order.orderId}')">
                    Xem chi tiết
                </button>
            </div>
        </div>
        `;
    }).join('');
}

function goBackToProfile() {
    const historyPage = document.getElementById("history-page-content");
    if (historyPage) historyPage.style.display = "none";
    
    // Hàm này sẽ được gọi từ script.js (vì nó điều hướng đến trang Profile)
    if (typeof viewProfile === "function") {
        viewProfile(); 
    }
}

// Hàm xem chi tiết (chưa cần triển khai, chỉ cần để đó)
// Tệp: cart.js (THAY THẾ TOÀN BỘ HÀM viewOrderDetails)

/**
 * HÀM MỚI: Xử lý khi bấm nút "Xem chi tiết" trong Lịch sử đơn hàng.
 */
function viewOrderDetails(orderId) {
    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!phoneKey) {
        alert("Vui lòng đăng nhập để xem chi tiết.");
        return;
    }

    const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '{}');
    const userOrders = orderHistory[phoneKey] || [];
    
    // 1. Tìm bản ghi đơn hàng
    const orderRecord = userOrders.find(order => order.orderId === orderId);

    if (!orderRecord) {
        alert("Không tìm thấy đơn hàng này.");
        return;
    }
    displayOrderDetailsOnHistoryPage(orderRecord);
}
// Tệp: cart.js (DÁN HÀM NÀY VÀO CUỐI TỆP)

/**
 * HÀM MỚI: Quay lại trang lịch sử đơn hàng
 * (Được gọi từ nút "Quay lại Lịch sử" trên trang chi tiết đơn hàng)
 */
function goBackToHistory() {
    const historyDetails = document.getElementById("history-details-container");
    const historyPage = document.getElementById("history-page-content");
    
    // 1. Ẩn trang Chi tiết
    if (historyDetails) historyDetails.style.display = 'none';

    // 2. Hiện lại trang Lịch sử
    if (historyPage) {
        historyPage.style.display = 'block';
        
        // Cần phải reload lại dữ liệu lịch sử
        if (typeof displayOrderHistory === "function") {
             displayOrderHistory(); 
        }
    } else {
        // Dự phòng: Quay về trang chủ
        window.location.href = 'index.html'; 
    }
}
// Tệp: cart.js (DÁN HÀM NÀY VÀO CUỐI TỆP)


/**
 * Hàm MỚI: Xử lý việc hủy đơn hàng từ trang Lịch sử.
 * (Mở modal xác nhận)
 * @param {string} orderId - ID của đơn hàng cần hủy.
 */
function cancelHistoryOrder(orderId) {
    const modal = document.getElementById('confirm-cancel-order-modal-overlay');
    const executeBtn = document.getElementById('execute-cancel-btn');
    const title = document.getElementById('confirm-cancel-title');
    const message = document.getElementById('confirm-cancel-message');

    if (!modal || !executeBtn) {
        alert("Lỗi hệ thống: Không tìm thấy modal xác nhận.");
        return;
    }
    
    // 1. Cập nhật nội dung modal
    title.textContent = `Xác nhận Hủy đơn #${orderId}`;
    message.innerHTML = `Bạn có chắc chắn muốn hủy đơn hàng này không?`;
    
    // 2. Lưu ID đơn hàng vào nút Xác nhận để hàm execute sử dụng
    executeBtn.dataset.orderId = orderId;

    // 3. Thay đổi chức năng của nút Xác nhận (chuyển sang gọi hàm xóa lịch sử)
    // GỌI HÀM XÓA CHUNG MÀ KHÔNG CÓ CỜ 'TRUE'
    executeBtn.setAttribute("onclick", "executeRemoveOrderFromHistory()"); 
    
    // 4. Hiển thị modal
    modal.classList.remove('hidden');
}

/**
* Hàm 3: Thực thi việc xóa đơn hàng khỏi lịch sử (CẬP NHẬT)
 * @param {boolean} isImmediateCancel - True nếu được gọi ngay sau khi đặt hàng (cần chuyển trang).
 */
function executeRemoveOrderFromHistory(isImmediateCancel = false) {
    const executeBtn = document.getElementById('execute-cancel-btn');
    const orderIdToRemove = executeBtn.dataset.orderId;
    
    if (!orderIdToRemove) {
        alert("Lỗi: Không tìm thấy ID đơn hàng.");
        return;
    }

    const phoneKey = sessionStorage.getItem("loggedInUserPhone");
    if (!phoneKey) return;

    let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '{}');
    let userOrders = orderHistory[phoneKey] || [];
    
    // Lọc ra đơn hàng cần xóa
    userOrders = userOrders.filter(order => order.orderId !== orderIdToRemove);
    
    // Cập nhật và lưu lại lịch sử
    orderHistory[phoneKey] = userOrders;
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // Đóng modal
    closeCancelOrderModal();
    // === THÊM DÒNG NÀY: Ẩn Modal "Đặt hàng thành công" (Nếu nó đang hiện) ===
    const initialSuccessModal = document.getElementById('order-success-modal-overlay');
    if (initialSuccessModal) initialSuccessModal.classList.add('hidden');
    // ========================================================================
    // THÔNG BÁO VÀ CHUYỂN HƯỚNG
    if (typeof showGlobalToast === "function") {
         showGlobalToast(
            "Đã Hủy",
            `Đơn hàng #${orderIdToRemove} đã được hủy.`,
            "success",
            true
         );
    }
    
    // QUAN TRỌNG: Nếu là Hủy tức thời (từ trang xác nhận), chuyển về trang chủ
    setTimeout(() => {
        // Ẩn modal thông báo trước khi chuyển trang (nếu nó vẫn hiện)
        const toastModal = document.getElementById("success-modal-overlay");
        if (toastModal) toastModal.classList.add('hidden');
        
        if (isImmediateCancel) {
            // Trường hợp Hủy tức thời (TRANG ĐƠN HÀNG ĐÃ ĐẶT) -> về Trang chủ
            sessionStorage.removeItem('lastOrderDetails');
            window.location.href = 'index.html'; 
        } else {
            // Trường hợp Hủy từ Chi tiết Lịch sử -> Quay lại trang Lịch sử (Đã hoạt động tốt)
            goBackToHistory(); 
        }
    }, 2000); // 1500ms = 1.5 giây
}
// Tệp: cart.js (DÁN HÀM NÀY VÀO CUỐI TỆP)

/**
 * HÀM MỚI: Hiển thị chi tiết đơn hàng TRỰC TIẾP trên trang index.html
 * (Khi người dùng đang xem Lịch sử)
 */
function displayOrderDetailsOnHistoryPage(orderRecord) {
    // 1. Dùng logic tạo HTML trang xác nhận (như đã có)
    let total = orderRecord.total;
    const orderDetails = orderRecord.items.map(item => {
        const subTotal = item.price * item.quantity;
        const variantDisplay = item.variant;
        return `
        <li>
          <div class="review-item-info">
              <img src="${item.image}" alt="${item.name}" class="review-item-img"> 
              <div class="review-item-text">
                  ${item.name} (x${item.quantity})<br>
                  <small>${variantDisplay}</small>
              </div>
          </div>
          <span class="review-item-price">${subTotal.toLocaleString()} VND</span>
        </li>
        `;
    }).join("");
    
    // 2. Lắp vào khung HTML trang Xác nhận (SỬ DỤNG CẤU TRÚC BẠN MUỐN)
    const orderInfoHTML = `
    <div class="confirmation-container">
      <div class="confirmation-title-container">
          <h3 style="color: var(--primary-color); font-size: 1.8em; margin: 0 0 5px 0;">
              <i class="fas fa-file-invoice"></i> CHI TIẾT ĐƠN HÀNG
          </h3>
          <p style="color: var(--secondary-color); font-size: 1.1em; margin: 0;">
              Mã đơn hàng: #${orderRecord.orderId}
          </p>
          <p style="color: var(--secondary-color); font-size: 0.9em; margin: 5px 0 0 0;">
              Đặt ngày: ${orderRecord.date} | Trạng thái: ${orderRecord.status}
          </p>
      </div>

      <form id="checkout-form" class="confirmation-page">
        
        <div class="confirmation-columns-wrapper">

          <div class="checkout-column-main">
            
            <div class="checkout-section order-review-summary">
                <h4>Thông tin khách hàng</h4>
                <hr class="conf-hr">
                <p><strong>Họ tên:</strong> ${orderRecord.customerName}</p>
                <p><strong>SĐT:</strong> ${orderRecord.customerPhone || 'Chưa lưu (Đơn hàng cũ)'}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Địa chỉ giao hàng</h4>
                <hr class="conf-hr">
                <p> ${orderRecord.deliveryAddress}</p>
            </div>
            <div class="checkout-section order-review-summary">
                <h4>Phương thức thanh toán</h4>
                <hr class="conf-hr">
                <p> ${orderRecord.paymentMethod}</p>
            </div>
            
            </div> <div class="checkout-column-sidebar">
            
            <div class="checkout-section summary-box">
                <h4>Sản phẩm đã đặt (${orderRecord.items.length} loại)</h4>
                <hr class="conf-hr">
                <ul class="order-details-list">
                    ${orderDetails}
                </ul>
                <div class="final-total-box">
                    <span>Tổng thanh toán:</span>
                    <span class="final-total">${total.toLocaleString()} VND</span>
                </div>
            </div>

            </div> </div> <div class="confirmation-button-container-bottom">
            <button type="button" class="back-btn" onclick="goBackToHistory()">Quay lại Lịch sử</button>
            <button 
                type="button" 
                class="cancel-order-btn" 
                onclick="cancelHistoryOrder('${orderRecord.orderId}')"
                >
                Hủy đơn hàng
            </button>
          </div>

      </form>
    </div>
    `;
    
    // 3. ẨN trang Lịch sử
    const historyPage = document.getElementById("history-page-content");
    if (historyPage) {
        historyPage.style.display = "none";
    }

    // 4. HIỆN container Chi tiết 
    const container = document.getElementById("history-details-container");
    if (container) {
         container.innerHTML = orderInfoHTML;
         container.style.display = 'block';
    }
}