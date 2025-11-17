import { getProducts } from "./products/data-manager.js";
function calcOrderTotal(order) {
  // Nếu không có order → trả 0
  if (!order) return 0;

  const products = getProducts();

  // Nếu có order.products → ưu tiên dùng (lỡ sau này bạn chuyển format)
  if (Array.isArray(order.products)) {
    return order.products.reduce((sum, item) => {
      const product = products.find((p) => p.id == item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  // Nếu không có products nhưng có items → dùng dữ liệu user hiện tại
  if (Array.isArray(order.items)) {
    return order.items.reduce((sum, item) => {
      const quantity = item.quantity || 1;
      const price = item.price || 0;
      return sum + price * quantity;
    }, 0);
  }

  return 0;
}


function formatCurrency(amount) {
  try {
    return amount.toLocaleString("vi-VN") + " VNĐ";
  } catch (e) {
    return amount + " VNĐ";
  }
}

export async function renderOverview(options = {}) {
  const LOW_STOCK_THRESHOLD =
    typeof options.lowStockThreshold === "number"
      ? options.lowStockThreshold
      : 5;
  const NEW_ORDER_STATUS = options.newOrderStatus || "Đang xử lý";

  const products = getProducts();

  const inventory = JSON.parse(localStorage.getItem("inventory")) || {};

  const lowStockCount = products.filter((p) => {
    const inv = inventory[p.id];
    return (
      inv &&
      typeof inv.inStock === "number" &&
      inv.inStock <= LOW_STOCK_THRESHOLD
    );
  }).length;

let orders = [];
const raw = localStorage.getItem("orderHistory");
if (raw) {
  const all = JSON.parse(raw);
  for (const phone in all) {
    if (Array.isArray(all[phone])) orders = orders.concat(all[phone]);
  }
}

  const newOrdersCount = orders.filter(
    (o) => o.status === NEW_ORDER_STATUS
  ).length;

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const monthPrefix = `${yyyy}-${mm}`;

const monthlyRevenue = orders
  .filter((o) => {
    if (!o.date) return false;

    const d = new Date(o.date);
    return (
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear() &&
      o.status !== "Đã hủy"
    );
  })
  .reduce((sum, o) => sum + calcOrderTotal(o), 0);

  const revEl = document.getElementById("overviewRevenue");
  const newOrdersEl = document.getElementById("overviewNewOrders");
  const lowStockEl = document.getElementById("overviewLowStock");

  if (revEl) revEl.textContent = formatCurrency(monthlyRevenue);
  if (newOrdersEl) newOrdersEl.textContent = newOrdersCount;
  if (lowStockEl) lowStockEl.textContent = lowStockCount;
}
