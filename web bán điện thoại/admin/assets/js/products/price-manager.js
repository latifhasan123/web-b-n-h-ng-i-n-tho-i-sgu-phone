import {
  getProductTypes,
  saveProductType,
  getProducts,
  saveProduct,
} from "./data-manager.js";

export function initializePriceManager() {
  renderTypeTable();
  renderProductTable();
  updateProfitSummary();
  const saveBtn = document.getElementById("saveAll");
  if (saveBtn) saveBtn.onclick = saveAll;
  // Expose for debugging
  window.recalculatePrices = recalcAllPrices;
}

function renderTypeTable() {
  const tbody = document.querySelector("#brandTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  const types = getProductTypes();
  types.forEach((t) => {
    const percent = t.profitPercent != null ? t.profitPercent : "";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${t.name}</td>
      <td><input type="number" class="type-profit" data-type-id="${t.id}" value="${percent}" min="0" step="0.1"></td>
      <td class="type-revenue">—</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderProductTable() {
  const tbody = document.querySelector("#priceProductTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  const products = getProducts();
  const types = getProductTypes();

  products.forEach((p) => {
    const typeObj = types.find((t) => String(t.id) === String(p.category)) || {
      name: p.category,
    };

    const cost = p.costPrice != null ? p.costPrice : "";
    const salePrice = p.price || 0;

    // Tính lợi nhuận thực tế (nếu có giá vốn)
    let profit = 0;
    let profitPercent = 0;
    if (cost && salePrice > 0) {
      profit = salePrice - cost;
      profitPercent = Math.round(((salePrice - cost) / cost) * 100 * 10) / 10;
    }

    const profitInput =
      p.profitPercent != null
        ? p.profitPercent
        : typeObj.profitPercent != null
        ? typeObj.profitPercent
        : "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${typeObj.name || "—"}</td>
      <td><input type="number" class="product-cost" data-product-id="${
        p.id
      }" value="${cost}" min="0"></td>
      <td><input type="number" class="product-profit" data-product-id="${
        p.id
      }" value="${profitInput}" min="0" step="0.1"></td>
      <td class="product-sale">${salePrice.toLocaleString() || "—"} đ</td>
      <td class="product-profit-display">
        <small>${
          cost ? `${profitPercent}% (${profit.toLocaleString()} đ)` : "—"
        }</small>
      </td>
    `;

    tbody.appendChild(tr);
  });

  // Attach input listeners to recalc sale price
  document
    .querySelectorAll(".product-cost, .product-profit, .type-profit")
    .forEach((el) => {
      el.addEventListener("input", () => {
        recalcAllPrices();
      });
    });
}

function computeSalePrice(cost, profitPercent, fallbackPrice) {
  const c = Number(cost);
  const p = Number(profitPercent);
  if (!isFinite(c) || c === 0 || isNaN(c))
    return (fallbackPrice || 0).toLocaleString() + " đ";
  if (!isFinite(p) || isNaN(p))
    return (fallbackPrice || 0).toLocaleString() + " đ";
  const sale = Math.round(c * (1 + p / 100));
  return sale.toLocaleString() + " đ";
}

function recalcAllPrices() {
  const products = getProducts();
  const types = getProductTypes();

  // build type lookup of profit input values
  const typeProfitInputs = document.querySelectorAll(".type-profit");
  const typeProfitMap = {};
  typeProfitInputs.forEach((inp) => {
    const id = inp.dataset.typeId;
    const val = Number(inp.value);
    if (!isNaN(val)) typeProfitMap[id] = val;
  });

  // For each product row, compute sale price and update DOM
  document.querySelectorAll("#priceProductTable tbody tr").forEach((tr) => {
    const costInput = tr.querySelector(".product-cost");
    const profitInput = tr.querySelector(".product-profit");
    const pid = costInput.dataset.productId;
    const cost = Number(costInput.value);
    const profit = Number(profitInput.value);

    // if product profit empty, try type
    const prod = products.find((p) => String(p.id) === String(pid));
    const typeId = prod ? prod.category : null;
    const appliedProfit = !isNaN(profit)
      ? profit
      : typeProfitMap[typeId] != null
      ? typeProfitMap[typeId]
      : prod && prod.profitPercent != null
      ? prod.profitPercent
      : 0;

    const saleText = computeSalePrice(
      cost,
      appliedProfit,
      prod ? prod.price : 0
    );
    const saleCell = tr.querySelector(".product-sale");
    if (saleCell) saleCell.textContent = saleText;
  });
}

function saveAll() {
  // Save type profit percents
  const types = getProductTypes();
  document.querySelectorAll(".type-profit").forEach((inp) => {
    const id = inp.dataset.typeId;
    const val = Number(inp.value);
    const type = types.find((t) => String(t.id) === String(id));
    if (type) {
      type.profitPercent = !isNaN(val) ? val : null;
      saveProductType(type);
    }
  });

  // Save per-product cost/profit
  document.querySelectorAll(".product-cost").forEach((costInp) => {
    const pid = costInp.dataset.productId;
    const profitInp = document.querySelector(
      `.product-profit[data-product-id="${pid}"]`
    );
    const cost = Number(costInp.value);
    const profit = profitInp ? Number(profitInp.value) : null;

    const products = getProducts();
    const prod = products.find((p) => String(p.id) === String(pid));
    if (prod) {
      if (!isNaN(cost)) prod.costPrice = cost;
      else delete prod.costPrice;
      if (!isNaN(profit)) prod.profitPercent = profit;
      else delete prod.profitPercent;
      saveProduct(prod);
    }
  });

  alert("Đã lưu thông tin giá vốn và tỷ lệ lợi nhuận.");
  // refresh view
  renderTypeTable();
  renderProductTable();
}

/**
 * Cập nhật tóm tắt lợi nhuận
 * Hiển thị tổng lợi nhuận, số đơn hàng hoàn tất, sản phẩm sắp hết
 */
function updateProfitSummary() {
  const products = getProducts();
  const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || {};

  // Tính tổng lợi nhuận từ tất cả sản phẩm đã bán
  let totalProfit = 0;
  let totalOrders = 0;
  let completedOrders = 0;

  for (const phone in orderHistory) {
    if (Array.isArray(orderHistory[phone])) {
      const userOrders = orderHistory[phone];
      totalOrders += userOrders.length;

      userOrders.forEach((order) => {
        if (order.status === "Đã giao") {
          completedOrders++;
        }

        // Tính lợi nhuận từ đơn hàng
        if (Array.isArray(order.items)) {
          order.items.forEach((item) => {
            const product = products.find(
              (p) =>
                String(p.id) === String(item.id) ||
                String(p.id) === String(item.productId)
            );

            if (product && product.costPrice) {
              const itemProfit =
                (item.price - product.costPrice) * item.quantity;
              totalProfit += itemProfit;
            }
          });
        }
      });
    }
  }

  // Cập nhật DOM
  const totalRevenueEl = document.getElementById("totalRevenue");
  const totalOrdersEl = document.getElementById("totalOrders");
  const lowStockEl = document.getElementById("lowStock");

  if (totalRevenueEl) {
    totalRevenueEl.textContent = totalProfit.toLocaleString("vi-VN") + " đ";
  }
  if (totalOrdersEl) {
    totalOrdersEl.textContent = completedOrders;
  }

  // Tính sản phẩm sắp hết
  const inventory = JSON.parse(localStorage.getItem("inventory")) || {};
  let lowStockCount = 0;
  products.forEach((p) => {
    const inv = inventory[p.id] || inventory[String(p.id)];
    if (inv && inv.inStock <= 5) {
      lowStockCount++;
    }
  });

  if (lowStockEl) {
    lowStockEl.textContent = lowStockCount;
  }
}

// expose for debugging
window.initializePriceManager = initializePriceManager;
