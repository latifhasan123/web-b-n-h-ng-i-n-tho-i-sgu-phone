let masterProductList = [];
let filteredProducts = [];
const itemsPerPage = 8;
let currentPage = 1;
const isLoggedIn = !!sessionStorage.getItem("loggedInUserName");

let mainPage, detailPage, productDetailEl, profilePage;
let toastModal, toastIcon, toastTitle, toastMessage, toastOkBtn;

let authModal,
  authCloseBtn,
  showLoginModalBtn,
  showRegisterModalBtn,
  authWrapper;

document.addEventListener("DOMContentLoaded", function () {
  mainPage = document.getElementById("main-page-content");
  detailPage = document.getElementById("detail-page-content");
  productDetailEl = document.getElementById("product-detail");
  profilePage = document.getElementById("profile-page-content");

  toastModal = document.getElementById("success-modal-overlay");
  toastIcon = document.getElementById("modal-icon");
  toastTitle = document.getElementById("modal-title");
  toastMessage = document.getElementById("modal-message");
  toastOkBtn = document.getElementById("modal-ok-btn");

  masterProductList = loadProductsFromStorage();
  filteredProducts = masterProductList;

  setupAuthSystem();

  setupSearchListeners();

  if (toastOkBtn) {
    toastOkBtn.addEventListener("click", function () {
      toastModal.classList.add("hidden");
    });
  }
  const urlParams = new URLSearchParams(window.location.search);
    const viewDetailId = urlParams.get('viewDetailId');

    if (viewDetailId) {
        // Xóa tham số khỏi URL để F5 không gây lỗi
        window.history.replaceState(null, '', 'index.html'); 
        
        // Gọi hàm xem chi tiết (được định nghĩa trong script.js)
        viewDetail(viewDetailId);
    }
   displayProducts();

   setupAuthModalToggles();
});


function setupAuthModalToggles() {
  authModal = document.getElementById("auth-modal-overlay");
  authCloseBtn = document.getElementById("auth-modal-close-btn");
  showLoginModalBtn = document.getElementById("show-login-modal");
  showRegisterModalBtn = document.getElementById("show-register-modal");
  authWrapper = document.querySelector(
    "#auth-modal-overlay .login-page-wrapper"
  );
  if (showLoginModalBtn) {
    showLoginModalBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (authModal) authModal.classList.remove("hidden");
      if (authWrapper) authWrapper.classList.remove("register-active");
      const loginForm = document.getElementById("login-form");
      const registerForm = document.getElementById("register-form");
      if (loginForm) loginForm.classList.remove("hidden");
      if (registerForm) registerForm.classList.add("hidden");
    });
  }

  if (showRegisterModalBtn) {
    showRegisterModalBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (authModal) authModal.classList.remove("hidden");
      if (authWrapper) authWrapper.classList.add("register-active");
      const loginForm = document.getElementById("login-form");
      const registerForm = document.getElementById("register-form");
      if (loginForm) loginForm.classList.add("hidden");
      if (registerForm) registerForm.classList.remove("hidden");
    });
  }

   if (authCloseBtn) {
    authCloseBtn.addEventListener("click", function () {
      if (authModal) authModal.classList.add("hidden");
    });
  }
   if (authModal) {
    authModal.addEventListener("click", function (e) {
       if (e.target === authModal) {
        authModal.classList.add("hidden");
      }
    });
  }
}

 

function loadProductsFromStorage() {
  const productsFromStorage = localStorage.getItem("products");
  const defaultProducts = typeof products !== "undefined" ? products : [];
  if (productsFromStorage) {
    console.log("Tải sản phẩm từ localStorage.");
    return JSON.parse(productsFromStorage);
  } else if (defaultProducts.length > 0) {  
    console.log(
      "Khởi tạo lần đầu: Lưu sản phẩm từ products.js vào localStorage..."
    );
    localStorage.setItem("products", JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  console.error("Không thể tải danh sách sản phẩm!");
  return [];
}

function saveProductsToStorage() {
  localStorage.setItem("products", JSON.stringify(masterProductList));
  console.log("Đã lưu danh sách sản phẩm mới vào localStorage.");
}



window.showGlobalToast = (title, message, iconClass = "success", hideOkBtn = false) => {
  if (toastModal && toastTitle && toastMessage && toastIcon && toastOkBtn) {
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toastIcon.className = "fas modal-icon"; 
    if (iconClass === "success") {
      toastIcon.classList.add("fa-check-circle");
      toastIcon.style.color = "#28a745";
    } else if (iconClass === "warning") {
      toastIcon.classList.add("fa-exclamation-circle");
      toastIcon.style.color = "#ffc107";
    }
    
    // === LOGIC MỚI: ẨN NÚT OK NẾU CẦN ===
    if (hideOkBtn) {
        toastOkBtn.style.display = 'none';
    } else {
        toastOkBtn.style.display = 'inline-block'; // Hiện lại cho các trường hợp khác
    }
    // ===================================

    toastModal.classList.remove("hidden");
  }
};

function displayProducts() {
  const productListEl = document.getElementById("product-list");
  const paginationEl = document.getElementById("pagination");

  if (!productListEl) return;

  if (filteredProducts.length === 0) {
    productListEl.innerHTML = `
      <p class="no-products-found">
        😢 Rất tiếc, không tìm thấy sản phẩm nào phù hợp với tiêu chí của bạn.
      </p>
    `;
    if (paginationEl) paginationEl.innerHTML = "";
  } else {
    const start = (currentPage - 1) * itemsPerPage;
    const pageProducts = filteredProducts.slice(start, start + itemsPerPage);

    productListEl.innerHTML = pageProducts
      .map(
        (p) => `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.brand}</p> 
        <p>${p.price.toLocaleString()} VND</p>
        <div class="product-button">
          <button class="btn-detail" onclick="viewDetail(${p.id})">Xem chi tiết</button>
          <button class="btn-add-cart" onclick="addToCart(${p.id})">Thêm vào giỏ</button>
        </div>
      </div>
    `
      )
      .join("");

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (paginationEl) {
      paginationEl.innerHTML = Array.from(
        { length: totalPages },
        (_, i) => `
        <button onclick="goToPage(${i + 1})" ${
          i + 1 === currentPage ? 'style="font-weight:bold"' : ""
        }>${i + 1}</button>
      `
      ).join("");
    }
  }
}

function displayProductDetail(productId) {
  const p = masterProductList.find((x) => x.id == productId);

  if (!p) {
    if (productDetailEl)
      productDetailEl.innerHTML = `<h2>Sản phẩm không tồn tại!</h2>`;
    return;
  }

  const defaultBigImage = p.colors[0]?.bigImage || p.image;
  const defaultPrice = p.ramStorageOptions[0]?.price || p.price;

  let colorsHTML = "";
  if (p.colors && p.colors.length > 0) {
    colorsHTML = `
      <div class="option-group">
        <p><b>Màu sắc:</b></p>
        <div class="color-swatch-container">
          ${p.colors
            .map(
              (color, index) => `
            <div 
              class="color-swatch ${index === 0 ? "active" : ""}" 
              onclick="selectColor(this, '${color.bigImage}')"
              data-color-name="${color.name}"
            >
              <img src="${color.thumbnail}" alt="${color.name}">
              <div class="color-info">
                <span class="color-name">${color.name}</span>
                <span class="color-price">${defaultPrice.toLocaleString()} VND</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }


  let storageHTML = "";
  if (p.ramStorageOptions && p.ramStorageOptions.length > 0) {
    storageHTML = `
      <div class="option-group">
        <p><b>Chọn RAM & Dung lượng:</b></p> 
        <div class="option-buttons">
          ${p.ramStorageOptions
            .map(
              (option, index) => `
            <button 
              class="option-btn ${index === 0 ? "active" : ""}" 
              onclick="selectOption(this)"
              data-price="${option.price}"
              data-variant-name="${option.name}"
            >
              ${option.name}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  if (productDetailEl) {
    productDetailEl.innerHTML = `
      <div class="detail-container">
        <img src="${defaultBigImage}" alt="${p.name}" class="detail-img">
        <div class="detail-info">
          <h2>${p.name}</h2>
          <p><b>Hãng:</b> ${p.brand}</p>
          <p><b>Giá:</b> <span id="product-price-display">${defaultPrice.toLocaleString()}</span> VND</p>
          ${colorsHTML}
          ${storageHTML} 
          <p><b>Tình trạng:</b> Còn hàng</p>
          <div class="btn-group">
            <button class="buy-now" onclick="buyNowWithOptions(${productId})">Mua ngay</button>
            <button class="add-cart" onclick="addToCartWithOptions(${productId})">Thêm vào giỏ hàng</button>
          </div>
        </div>
      </div>
      <div class="product-extra">
        <div class="info-section">
          <h3>📋 Thông tin sản phẩm</h3>
          <p>${p.description}</p>
        </div>
        <div class="spec-section">
          <h3>⚙️ Thông số kỹ thuật</h3>
          <ul>
            ${p.specs.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }
}

 
function setupAuthSystem() {
  const userName = sessionStorage.getItem("loggedInUserName");
  const authLinks = document.getElementById("auth-links");
  const userInfo = document.getElementById("user-info");
  const userNameSpan = document.getElementById("user-name");
  const logoutLink = document.getElementById("logout-link");

  const editProfileBtn = document.getElementById("edit-profile-btn");
  const saveProfileBtn = document.getElementById("save-profile-btn");

  if (userName) {
    if (authLinks) authLinks.style.display = "none";
    if (userInfo) userInfo.style.display = "inline-flex";
    if (userNameSpan) userNameSpan.textContent = userName;

    userInfo.addEventListener("click", function (e) {
      if (e.target.id !== "logout-link" && e.target !== logoutLink) {
        e.preventDefault();
        viewProfile();
      }
    });

    if (logoutLink) {
      logoutLink.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        sessionStorage.removeItem("loggedInUserName");
        sessionStorage.removeItem("loggedInUserPhone");
        window.location.reload();
      });
    }
  }

  if (editProfileBtn) {
    editProfileBtn.addEventListener("click", function () {
      toggleProfileEdit(true);
    });
  }

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", function () {
      saveProfile();
    });
  }
}

function setupSearchListeners() {
  const searchNameInput = document.getElementById("searchName");
  const clearSearchNameBtn = document.getElementById("clearSearchName");

  if (searchNameInput) {
    searchNameInput.addEventListener("input", function () {
      if (searchNameInput.value.length > 0) {
        clearSearchNameBtn.style.display = "block";
      } else {
        clearSearchNameBtn.style.display = "none";
      }
    });
  }

  if (clearSearchNameBtn) {
    clearSearchNameBtn.addEventListener("click", function () {
      searchNameInput.value = "";
      clearSearchNameBtn.style.display = "none";
      if (typeof searchProducts === "function") {
        searchProducts();
      }
      searchNameInput.focus();
    });
  }
}

function goToPage(page) {
  currentPage = page;
  displayProducts();
}

function searchProducts() {
  const name = document.getElementById("searchName").value.toLowerCase();
  const brand = document.getElementById("searchBrand").value;
  const min = document.getElementById("minPrice").value;
  const max = document.getElementById("maxPrice").value;

  filteredProducts = masterProductList.filter(
    (p) =>
      p.name.toLowerCase().includes(name) &&
      (brand === "" || p.brand === brand) &&
      (min === "" || p.price >= min) &&
      (max === "" || p.price <= max)
  );
  currentPage = 1;
  displayProducts();
}

function clearSearchFilters() {
  document.getElementById("searchName").value = "";
  document.getElementById("searchBrand").value = "";
  document.getElementById("minPrice").value = "";
  document.getElementById("maxPrice").value = "";

  const clearSearchNameBtn = document.getElementById("clearSearchName");
  if (clearSearchNameBtn) clearSearchNameBtn.style.display = "none";

  searchProducts();
}

function selectOption(buttonElement) {
  const buttonContainer = buttonElement.parentElement;
  const allButtonsInGroup = buttonContainer.querySelectorAll(".option-btn");
  allButtonsInGroup.forEach((btn) => btn.classList.remove("active"));
  buttonElement.classList.add("active");

  const newPrice = buttonElement.dataset.price;
  const priceDisplay = document.getElementById("product-price-display");

  if (priceDisplay && newPrice) {
    priceDisplay.textContent = parseInt(newPrice).toLocaleString();

    const detailContainer = buttonElement.closest(".product-detail");
    if (detailContainer) {
      const allColorPrices = detailContainer.querySelectorAll(".color-price");
      allColorPrices.forEach((span) => {
        span.textContent = parseInt(newPrice).toLocaleString() + " VND";
      });
    }
  }
}

function selectColor(swatchElement, newImageSrc) {
  const swatchContainer = swatchElement.parentElement;
  const allSwatches = swatchContainer.querySelectorAll(".color-swatch");
  allSwatches.forEach((swatch) => swatch.classList.remove("active"));
  swatchElement.classList.add("active");

  const detailContainer = swatchElement.closest(".product-detail");
  if (detailContainer) {
    const mainImage = detailContainer.querySelector(".detail-img");
    if (mainImage) {
      mainImage.src = newImageSrc;
    }
  }
}
 

function viewDetail(id) {
  displayProductDetail(id);
  if (mainPage) mainPage.style.display = "none";
  if (profilePage) profilePage.style.display = "none";
  if (detailPage) detailPage.style.display = "block";
  window.scrollTo(0, 0);
}

function goBackToList() {
  if (detailPage) detailPage.style.display = "none";
  if (profilePage) profilePage.style.display = "none";
  if (mainPage) mainPage.style.display = "block";
}

function viewProfile() {
  if (mainPage) mainPage.style.display = "none";
  if (detailPage) detailPage.style.display = "none";

  const phoneKey = sessionStorage.getItem("loggedInUserPhone");
  const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
  const userData = allUsers.find((user) => user.phone === phoneKey);

  if (userData) {
    document.getElementById("profile-name").textContent = userData.name;
    document.getElementById("profile-username").textContent = userData.username;
    document.getElementById("profile-phone").textContent = userData.phone;
    document.getElementById("profile-email").textContent =
      userData.email || "Chưa cập nhật";
    document.getElementById("profile-address").textContent =
      userData.address || "Chưa cập nhật";
  }
    const profileContainer = document.querySelector(".profile-container");
    if (profileContainer) {
        
        // Xóa nút cũ nếu có
        const oldHistoryBtn = document.querySelector('.profile-history-btn');
        if(oldHistoryBtn) oldHistoryBtn.remove();
        
        const historyBtn = document.createElement('button');
        historyBtn.textContent = 'Lịch Sử Đơn Hàng';
        historyBtn.className = 'profile-history-btn profile-edit-btn'; // Dùng lại style của edit-btn
        historyBtn.style.marginTop = '20px';
        historyBtn.style.position = 'static'; // Bỏ position absolute
        historyBtn.style.display = 'block'; // Cho nó chiếm 1 dòng
        historyBtn.style.marginLeft = 'auto'; // Căn phải
        historyBtn.onclick = viewOrderHistory; // GỌI HÀM MỚI
        
        profileContainer.appendChild(historyBtn);
    }
  toggleProfileEdit(false);

  if (profilePage) profilePage.style.display = "block";
  window.scrollTo(0, 0);
}

function toggleProfileEdit(isEditing) {
  const nameSpan = document.getElementById("profile-name");
  const nameInput = document.getElementById("profile-name-input");
  const emailSpan = document.getElementById("profile-email");
  const emailInput = document.getElementById("profile-email-input");
  const addressSpan = document.getElementById("profile-address");
  const addressInput = document.getElementById("profile-address-input");
  const editBtn = document.getElementById("edit-profile-btn");
  const saveBtn = document.getElementById("save-profile-btn");

  if (isEditing) {
    nameSpan.style.display = "none";
    emailSpan.style.display = "none";
    addressSpan.style.display = "none";

    nameInput.style.display = "inline-block";
    emailInput.style.display = "inline-block";
    addressInput.style.display = "inline-block";

    nameInput.value = nameSpan.textContent;
    emailInput.value =
      emailSpan.textContent === "Chưa cập nhật" ? "" : emailSpan.textContent;
    addressInput.value =
      addressSpan.textContent === "Chưa cập nhật"
        ? ""
        : addressSpan.textContent;

    editBtn.style.display = "none";
    saveBtn.style.display = "block";
  } else {
    nameSpan.style.display = "inline-block";
    emailSpan.style.display = "inline-block";
    addressSpan.style.display = "inline-block";

    nameInput.style.display = "none";
    emailInput.style.display = "none";
    addressInput.style.display = "none";

    editBtn.style.display = "block";
    saveBtn.style.display = "none";
  }
}

function saveProfile() {
  const phoneKey = sessionStorage.getItem("loggedInUserPhone");
  const newName = document.getElementById("profile-name-input").value.trim();
  const newEmail = document.getElementById("profile-email-input").value.trim();
  const newAddress = document
    .getElementById("profile-address-input")
    .value.trim();

  let allUsers = JSON.parse(localStorage.getItem("users") || "[]");
  const userIndex = allUsers.findIndex((user) => user.phone === phoneKey);

  if (userIndex > -1) {
    allUsers[userIndex].name = newName;
    allUsers[userIndex].email = newEmail;
    allUsers[userIndex].address = newAddress;

    localStorage.setItem("users", JSON.stringify(allUsers));
    sessionStorage.setItem("loggedInUserName", newName);

    document.getElementById("profile-name").textContent = newName;
    document.getElementById("profile-email").textContent =
      newEmail || "Chưa cập nhật";
    document.getElementById("profile-address").textContent =
      newAddress || "Chưa cập nhật";
    document.getElementById("user-name").textContent = newName;

    toggleProfileEdit(false);
    showGlobalToast(
      "Cập nhật thành công!",
      "Thông tin hồ sơ của bạn đã được lưu lại.",
      "success"
    );
  } else {
    alert("Lỗi: Không tìm thấy người dùng để cập nhật.");
  }
}
function viewOrderHistory() {
    // Ẩn các trang khác
    if (mainPage) mainPage.style.display = "none";
    if (detailPage) detailPage.style.display = "none";
    if (profilePage) profilePage.style.display = "none";
    
    // Hiện trang Lịch sử
    const historyPage = document.getElementById("history-page-content");
    if (historyPage) historyPage.style.display = "block";
    
    // Gọi hàm từ cart.js để tải dữ liệu
    if (typeof displayOrderHistory === "function") {
        displayOrderHistory(); 
    }
}
