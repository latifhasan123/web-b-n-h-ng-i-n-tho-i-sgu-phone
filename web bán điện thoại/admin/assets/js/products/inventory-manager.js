import { getProducts, getProductTypes, saveProduct } from "./data-manager.js";

const LOW_STOCK_THRESHOLD = 5; // Ngưỡng cảnh báo sắp hết hàng

export function initializeInventoryManager() {
  // Load initial data
  loadInventoryData();
  updateProductAndTypeDropdowns();
  setupEventListeners();
  checkLowStockProducts();
}

function setupEventListeners() {
  const searchProduct = document.getElementById("searchProduct");
  const searchType = document.getElementById("searchType");
  const searchDate = document.getElementById("searchDate");

  if (searchProduct) {
    searchProduct.addEventListener("change", () => {
      renderInventoryTable();
    });
  }

  if (searchType) {
    searchType.addEventListener("change", () => {
      renderInventoryTable();
      updateProductDropdownByType(searchType.value);
    });
  }

  if (searchDate) {
    searchDate.addEventListener("change", () => {
      renderInventoryTable();
    });
  }
}

async function updateProductAndTypeDropdowns() {
  const products = getProducts();
  const types = getProductTypes();

  // Update type dropdown
  const typeSelect = document.getElementById("searchType");
  if (typeSelect) {
    typeSelect.innerHTML = '<option value="">-- Tất cả Loại --</option>';
    types.forEach((type) => {
      const option = document.createElement("option");
      option.value = type.id;
      option.textContent = type.name;
      typeSelect.appendChild(option);
    });
  }

  // Update product dropdown
  const productSelect = document.getElementById("searchProduct");
  if (productSelect) {
    productSelect.innerHTML = '<option value="">-- Tất cả Sản phẩm --</option>';
    products.forEach((product) => {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = product.productName;
      productSelect.appendChild(option);
    });
  }
}

function updateProductDropdownByType(typeId) {
  const products = getProducts();
  const productSelect = document.getElementById("searchProduct");

  if (productSelect) {
    productSelect.innerHTML = '<option value="">-- Tất cả Sản phẩm --</option>';

    const filteredProducts = typeId
      ? products.filter((p) => p.category === typeId)
      : products;

    filteredProducts.forEach((product) => {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = product.productName;
      productSelect.appendChild(option);
    });
  }
}

function loadInventoryData() {
  let inventory = JSON.parse(localStorage.getItem("inventory")) || {};
  const products = getProducts();

  // Ensure all products have inventory entries
  products.forEach((product) => {
    if (!inventory[product.id]) {
      inventory[product.id] = {
        inStock: 0,
        imports: 0,
        exports: 0,
      };
    }
  });

  localStorage.setItem("inventory", JSON.stringify(inventory));
  // After ensuring inventory exists, sync product hidden state and render
  syncProductHiddenState();
  renderInventoryTable();
}

// Ẩn/hiện sản phẩm tự động dựa trên inventory.inStock
export function syncProductHiddenState() {
  try {
    const inventory = JSON.parse(localStorage.getItem("inventory")) || {};
    const products = getProducts();
    let changed = false;

    products.forEach((product) => {
      const pid = String(product.id);

      // Robust lookup: try direct keys, numeric keys, and search keys
      let inv = inventory[pid] || inventory[product.id] || null;
      if (!inv) {
        // try find a matching key (coerce types)
        for (const k of Object.keys(inventory)) {
          if (
            String(k) === String(product.id) ||
            Number(k) === Number(product.id)
          ) {
            inv = inventory[k];
            break;
          }
        }
      }

      const inStock = inv ? Number(inv.inStock || 0) : 0;

      // If stock is zero or negative => hide product; if >0 => unhide
      const shouldHide = inStock <= 0;
      if (shouldHide && !product.hidden) {
        console.log(
          `Auto-hiding product id=${product.id} name=${
            product.productName || product.name
          } because inStock=${inStock}`
        );
        product.hidden = true;
        saveProduct(product);
        changed = true;
      } else if (!shouldHide && product.hidden) {
        console.log(
          `Auto-unhiding product id=${product.id} name=${
            product.productName || product.name
          } because inStock=${inStock}`
        );
        product.hidden = false;
        saveProduct(product);
        changed = true;
      }
    });

    if (changed) {
      // try to refresh product list UI if available
      import("./product-manager.js")
        .then((m) => {
          if (m && m.renderProducts) m.renderProducts();
        })
        .catch(() => {});
    }
  } catch (e) {
    console.error("Lỗi khi đồng bộ trạng thái ẩn/hiện sản phẩm:", e);
  }
}

function renderInventoryTable() {
  const inventory = JSON.parse(localStorage.getItem("inventory")) || {};
  const products = getProducts();
  const types = getProductTypes();

  const searchProduct = document.getElementById("searchProduct").value;
  const searchType = document.getElementById("searchType").value;
  const searchDate = document.getElementById("searchDate").value;

  const tbody = document.querySelector("#inventoryTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  let filteredProducts = products;

  // Filter by type
  if (searchType) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === searchType
    );
  }

  // Filter by product
  if (searchProduct) {
    // searchProduct comes from a select and is a string; product.id is a number
    const pid = parseInt(searchProduct, 10);
    filteredProducts = filteredProducts.filter((p) => p.id === pid);
  }

  filteredProducts.forEach((product) => {
    const inventoryData = inventory[product.id] || {
      inStock: 0,
      imports: 0,
      exports: 0,
    };

    const type = types.find((t) => t.id === product.category);
    const tr = document.createElement("tr");

    // Highlight low stock
    if (inventoryData.inStock <= LOW_STOCK_THRESHOLD) {
      tr.classList.add("low-stock");
    }

    tr.innerHTML = `
            <td>${product.id}</td>
            <td>${product.productName}</td>
            <td>${type ? type.name : "N/A"}</td>
            <td>${
              inventoryData.inStock -
              inventoryData.imports +
              inventoryData.exports
            }</td>
            <td>${inventoryData.imports}</td>
            <td>${inventoryData.exports}</td>
            <td>${inventoryData.inStock}</td>
        `;
    tbody.appendChild(tr);
  });
}

function checkLowStockProducts() {
  const inventory = JSON.parse(localStorage.getItem("inventory")) || {};
  const products = getProducts();
  const lowStockList = document.getElementById("lowStockList");

  if (!lowStockList) return;

  const lowStockProducts = products.filter((product) => {
    const inventoryData = inventory[product.id];
    return inventoryData && inventoryData.inStock <= LOW_STOCK_THRESHOLD;
  });

  if (lowStockProducts.length === 0) {
    lowStockList.innerHTML = "<p>Không có sản phẩm nào sắp hết hàng.</p>";
    return;
  }

  lowStockList.innerHTML = `
        <ul>
            ${lowStockProducts
              .map(
                (product) => `
                <li>
                    ${product.productName} - Còn ${
                  (inventory[product.id] || {}).inStock || 0
                } sản phẩm
                </li>
            `
              )
              .join("")}
        </ul>
    `;
}

export function searchInventory() {
  renderInventoryTable();
  checkLowStockProducts();
}

// Export other functions that need to be accessible from outside
export {
  renderInventoryTable,
  checkLowStockProducts,
  updateProductAndTypeDropdowns,
};
