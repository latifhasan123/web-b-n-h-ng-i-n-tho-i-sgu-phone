import {
  getProducts,
  saveProduct,
  getProductTypes,
  saveProductType,
} from "./data-manager.js";
// Khi import xong, cần cập nhật giao diện tồn kho
import {
  renderInventoryTable,
  checkLowStockProducts,
  updateProductAndTypeDropdowns,
} from "./inventory-manager.js";

// Quản lý trạng thái phiếu nhập
let imports = [];
let nextImportId = 1;
let editingImportId = null; // Lưu ID phiếu đang edit (nếu có)

export function initializeImportManager() {
  const savedImports = localStorage.getItem("imports");
  if (savedImports) {
    imports = JSON.parse(savedImports);
    nextImportId =
      Math.max(...imports.map((imp) => parseInt(imp.id.split("-")[1]))) + 1;
  }

  setupEventListeners();
  updateProductDropdowns();
  renderImportList();
}

function setupEventListeners() {
  const importForm = document.getElementById("importForm");
  const addProductButton = document.getElementById("addProductToImport");

  if (importForm) {
    importForm.addEventListener("submit", handleImportSubmit);
  }

  if (addProductButton) {
    addProductButton.addEventListener("click", addProductToImportForm);
  }
}

function addProductToImportForm() {
  const importProducts = document.getElementById("importProducts");
  const productCount = importProducts.children.length + 1;

  const productItem = document.createElement("div");
  productItem.className = "import-product-item";
  productItem.innerHTML = `
        <h3>Sản phẩm #${productCount}</h3>
        <div class="form-group">
            <label>Sản phẩm:</label>
            <select class="product-select" required>
                <option value="">-- Chọn Sản phẩm --</option>
            </select>
        </div>
        <div class="form-group">
            <label>Số lượng:</label>
            <input type="number" class="quantity-input" required min="1" />
        </div>
        <div class="form-group">
            <label>Giá nhập (VNĐ):</label>
            <input type="number" class="price-input" required min="0" />
        </div>
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">
            Xóa sản phẩm
        </button>
    `;

  importProducts.appendChild(productItem);
  updateProductDropdowns();
}

async function updateProductDropdowns() {
  // Use the products from data-manager instead of localStorage
  const products = getProducts();
  const productSelects = document.querySelectorAll(".product-select");

  productSelects.forEach((select) => {
    // Lưu giá trị hiện tại
    const currentValue = select.value;

    // Xóa tất cả options trừ option đầu tiên
    while (select.options.length > 1) {
      select.remove(1);
    }

    // Thêm các options mới
    products.forEach((product) => {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = product.productName; // Changed from name to productName
      select.appendChild(option);
    });

    // Khôi phục giá trị đã chọn nếu có
    if (currentValue) {
      select.value = currentValue;
    }
  });
}

async function handleImportSubmit(event) {
  event.preventDefault();

  const importDate = document.getElementById("importDate").value;
  const productItems = document.querySelectorAll(".import-product-item");

  const importProducts = [];
  let totalValue = 0;

  productItems.forEach((item) => {
    const productId = item.querySelector(".product-select").value;
    const quantity = parseInt(item.querySelector(".quantity-input").value);
    const price = parseFloat(item.querySelector(".price-input").value);

    importProducts.push({
      productId,
      quantity,
      price,
    });

    totalValue += quantity * price;
  });

  // Kiểm tra: đang edit hay tạo mới?
  if (editingImportId) {
    // ===== EDIT MODE: Cập nhật phiếu cũ =====
    const importIndex = imports.findIndex((imp) => imp.id === editingImportId);
    if (importIndex === -1) {
      alert("Không tìm thấy phiếu nhập để cập nhật!");
      return;
    }

    const oldImport = imports[importIndex];

    // Cộng lại kho (trừ hàng cũ đi)
    revertInventory(oldImport);

    // Cập nhật phiếu
    imports[importIndex] = {
      id: editingImportId,
      date: importDate,
      products: importProducts,
      totalValue,
      totalProducts: importProducts.length,
      status: oldImport.status, // Giữ status cũ
    };

    editingImportId = null; // Reset
  } else {
    // ===== CREATE MODE: Tạo phiếu mới =====
    const newImport = {
      id: `IMP-${nextImportId}`,
      date: importDate,
      products: importProducts,
      totalValue,
      totalProducts: importProducts.length,
      status: "pending",
    };

    imports.push(newImport);
    nextImportId++;
  }

  // Save to localStorage
  localStorage.setItem("imports", JSON.stringify(imports));

  // Update inventory + auto-calculate product sale prices
  const importToProcess = editingImportId
    ? imports.find((imp) => imp.id === editingImportId)
    : imports[imports.length - 1];

  updateInventory(importToProcess);
  await updateProductPrices(importToProcess);

  // Notify inventory manager to re-render without reload and sync hidden state
  try {
    import("./inventory-manager.js")
      .then((m) => {
        if (m && m.syncProductHiddenState) m.syncProductHiddenState();
        if (m && m.renderInventoryTable) m.renderInventoryTable();
        if (m && m.checkLowStockProducts) m.checkLowStockProducts();
        if (m && m.updateProductAndTypeDropdowns)
          m.updateProductAndTypeDropdowns();
      })
      .catch((err) => {
        console.warn("Không thể cập nhật UI tồn kho ngay lập tức:", err);
      });
  } catch (e) {
    console.warn("Không thể cập nhật UI tồn kho ngay lập tức:", e);
  }

  // Reset form and refresh display
  resetImportForm();
  renderImportList();
}

function updateInventory(importData) {
  let inventory = JSON.parse(localStorage.getItem("inventory")) || {};

  importData.products.forEach((product) => {
    if (!inventory[product.productId]) {
      inventory[product.productId] = {
        inStock: 0,
        imports: 0,
        exports: 0,
      };
    }

    inventory[product.productId].imports += product.quantity;
    inventory[product.productId].inStock += product.quantity;
  });

  localStorage.setItem("inventory", JSON.stringify(inventory));
}

/**
 * Trừ số lượng cũ khỏi inventory khi edit
 * Dùng khi cập nhật phiếu nhập để "hoàn tác" hàng nhập cũ
 */
function revertInventory(importData) {
  let inventory = JSON.parse(localStorage.getItem("inventory")) || {};

  importData.products.forEach((product) => {
    if (!inventory[product.productId]) {
      inventory[product.productId] = {
        inStock: 0,
        imports: 0,
        exports: 0,
      };
    }

    // Trừ đi số lượng cũ
    inventory[product.productId].imports -= product.quantity;
    inventory[product.productId].inStock -= product.quantity;

    // Đảm bảo không âm
    if (inventory[product.productId].inStock < 0) {
      inventory[product.productId].inStock = 0;
    }
    if (inventory[product.productId].imports < 0) {
      inventory[product.productId].imports = 0;
    }
  });

  localStorage.setItem("inventory", JSON.stringify(inventory));
}

/**
 * Tự động tính giá bán từ giá nhập dựa trên tỉ lệ lợi nhuận
 * Công thức: giá bán = giá nhập (đơn vị) × (1 + tỉ lệ lợi nhuận%)
 *
 * LƯU Ý: importItem.price là giá đơn vị (giá/1 cái), không phải tổng giá trị
 */
async function updateProductPrices(importData) {
  const products = getProducts();
  const types = getProductTypes();

  importData.products.forEach((importItem) => {
    const product = products.find(
      (p) => String(p.id) === String(importItem.productId)
    );
    if (!product) return;

    // Nếu sản phẩm đã có giá bán, không ghi đè
    if (product.price && product.price > 0) {
      console.log(
        `>> Sản phẩm "${product.name}" đã có giá bán, bỏ qua auto-calculate`
      );
      return;
    }

    // Lấy tỉ lệ lợi nhuận từ sản phẩm hoặc loại sản phẩm
    let profitPercent = product.profitPercent;
    if (profitPercent == null) {
      const type = types.find((t) => String(t.id) === String(product.category));
      profitPercent = type ? type.profitPercent : 0;
    }
    profitPercent = profitPercent || 0;

    // Tính giá bán từ giá nhập (đơn vị)
    // importItem.price là giá đơn vị: giá nhập (VNĐ) cho 1 cái
    const unitPrice = importItem.price; // Giá nhập đơn vị
    const salePrice = Math.round(unitPrice * (1 + profitPercent / 100));

    console.log(`>> Auto-calc giá bán: ${product.name}`);
    console.log(
      `   Giá nhập/đơn vị: ${unitPrice.toLocaleString()}, % lợi nhuận: ${profitPercent}%, Giá bán: ${salePrice.toLocaleString()}`
    );

    product.price = salePrice;
    product.costPrice = unitPrice; // Lưu giá vốn (đơn vị) cho tính lợi nhuận sau
    saveProduct(product);
  });
}

export function renderImportList() {
  const tbody = document.querySelector("#importListTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  imports.forEach((imp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${imp.id}</td>
            <td>${imp.date}</td>
            <td>${imp.totalProducts}</td>
            <td>${imp.totalValue.toLocaleString("vi-VN")} VNĐ</td>
            <td>${
              imp.status === "pending" ? "Chờ hoàn thành" : "Đã hoàn thành"
            }</td>
            <td>
                ${
                  imp.status === "pending"
                    ? `
                    <button onclick="editImport('${imp.id}')" class="btn btn-sm btn-edit">Sửa</button>
                    <button onclick="completeImport('${imp.id}')" class="btn btn-sm btn-primary">Hoàn thành</button>
                `
                    : ""
                }
                <button onclick="viewImportDetail('${
                  imp.id
                }')" class="btn btn-sm btn-secondary">Chi tiết</button>
            </td>
        `;
    tbody.appendChild(tr);
  });
}

export function resetImportForm() {
  // Reset editing flag
  editingImportId = null;

  const form = document.getElementById("importForm");
  if (form) {
    form.reset();
    const importProducts = document.getElementById("importProducts");
    importProducts.innerHTML = `
            <div class="import-product-item">
                <h3>Sản phẩm #1</h3>
                <div class="form-group">
                    <label>Sản phẩm:</label>
                    <select class="product-select" required>
                        <option value="">-- Chọn Sản phẩm --</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Số lượng:</label>
                    <input type="number" class="quantity-input" required min="1" />
                </div>
                <div class="form-group">
                    <label>Giá nhập (VNĐ):</label>
                    <input type="number" class="price-input" required min="0" />
                </div>
            </div>
        `;
    updateProductDropdowns();

    // Reset button text
    const submitBtn = document.querySelector(
      "#importForm button[type='submit']"
    );
    if (submitBtn) {
      submitBtn.textContent = "💾 Lưu Phiếu Nhập";
    }
  }
}

export function editImport(importId) {
  const importData = imports.find((imp) => imp.id === importId);
  if (!importData || importData.status !== "pending") return;

  // Set flag để biết đang edit
  editingImportId = importId;

  // Populate form with import data
  document.getElementById("importDate").value = importData.date;

  const importProducts = document.getElementById("importProducts");
  importProducts.innerHTML = "";

  importData.products.forEach((product, index) => {
    const productItem = document.createElement("div");
    productItem.className = "import-product-item";
    productItem.innerHTML = `
            <h3>Sản phẩm #${index + 1}</h3>
            <div class="form-group">
                <label>Sản phẩm:</label>
                <select class="product-select" required>
                    <option value="">-- Chọn Sản phẩm --</option>
                </select>
            </div>
            <div class="form-group">
                <label>Số lượng:</label>
                <input type="number" class="quantity-input" required min="1" value="${
                  product.quantity
                }" />
            </div>
            <div class="form-group">
                <label>Giá nhập (VNĐ):</label>
                <input type="number" class="price-input" required min="0" value="${
                  product.price
                }" />
            </div>
        `;
    importProducts.appendChild(productItem);
  });

  updateProductDropdowns();

  // Set selected products
  const productSelects = document.querySelectorAll(".product-select");
  importData.products.forEach((product, index) => {
    if (productSelects[index]) {
      productSelects[index].value = product.productId;
    }
  });

  // Update button text to indicate edit mode
  const submitBtn = document.querySelector("#importForm button[type='submit']");
  if (submitBtn) {
    submitBtn.textContent = "💾 Cập nhật Phiếu Nhập";
  }
}

export function completeImport(importId) {
  const importIndex = imports.findIndex((imp) => imp.id === importId);
  if (importIndex === -1) return;

  if (
    confirm(
      "Bạn có chắc chắn muốn hoàn thành phiếu nhập này? Sau khi hoàn thành sẽ không thể chỉnh sửa."
    )
  ) {
    imports[importIndex].status = "completed";
    localStorage.setItem("imports", JSON.stringify(imports));
    renderImportList();
    try {
      // Refresh inventory UI in case anything should change on completion
      renderInventoryTable();
      checkLowStockProducts();
      updateProductAndTypeDropdowns();
    } catch (e) {
      console.warn(
        "Không thể cập nhật UI tồn kho sau khi hoàn thành phiếu:",
        e
      );
    }
  }
}

export function searchImports() {
  const startDate = document.getElementById("searchStartDate").value;
  const endDate = document.getElementById("searchEndDate").value;

  const filteredImports = imports.filter((imp) => {
    if (!startDate && !endDate) return true;
    if (!startDate) return imp.date <= endDate;
    if (!endDate) return imp.date >= startDate;
    return imp.date >= startDate && imp.date <= endDate;
  });

  const tbody = document.querySelector("#importListTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  filteredImports.forEach((imp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${imp.id}</td>
            <td>${imp.date}</td>
            <td>${imp.totalProducts}</td>
            <td>${imp.totalValue.toLocaleString("vi-VN")} VNĐ</td>
            <td>${
              imp.status === "pending" ? "Chờ hoàn thành" : "Đã hoàn thành"
            }</td>
            <td>
                ${
                  imp.status === "pending"
                    ? `
                    <button onclick="editImport('${imp.id}')" class="btn btn-sm btn-edit">Sửa</button>
                    <button onclick="completeImport('${imp.id}')" class="btn btn-sm btn-primary">Hoàn thành</button>
                `
                    : ""
                }
                <button onclick="viewImportDetail('${
                  imp.id
                }')" class="btn btn-sm btn-secondary">Chi tiết</button>
            </td>
        `;
    tbody.appendChild(tr);
  });
}
