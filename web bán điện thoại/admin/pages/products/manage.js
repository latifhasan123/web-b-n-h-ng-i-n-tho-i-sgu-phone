import { getProducts } from "../../assets/js/products/data-manager.js";

let orders = []; // Lưu toàn bộ đơn hàng sau khi load
let allUsersOrdersObj = {}; // lưu object gốc {phone: [orders...]}

// ===== Hàm phụ =====

// Định dạng tiền tệ
function formatPrice(price) {
  return price ? price.toLocaleString() + " đ" : "—";
}

// Tính tổng tiền từ danh sách sản phẩm trong đơn
function calcTotal(order) {
  const products = getProducts();
  return (
    order.products?.reduce((sum, item) => {
      const product = products.find((p) => p.id == item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0) || 0
  );
}

// ===== Hiển thị danh sách đơn hàng =====
function disOrders(list) {
  const tbody = document.querySelector("#order tbody");
  tbody.innerHTML = "";

  if (!list || list.length === 0) {
    tbody.innerHTML = "<tr><td colspan='6'>Không có đơn hàng nào</td></tr>";
    return;
  }

  for (let o of list) {
    // Action buttons: xem chi tiết + chấp nhận (nếu là đơn mới)
    const viewLink = `<a href="#" onclick="showOrderDetail('${
      o.id || o.orderId
    }');return false;">Xem</a>`;
    const acceptBtn =
      o.status === "Mới đặt" || o.status === "Mới"
        ? `<button class=\"btn btn-sm\" onclick=\"acceptOrder('${
            o.id || o.orderId
          }')\">Chấp nhận</button>`
        : "";

    const row = `
      <tr>
        <td>${o.id || o.orderId || "—"}</td>
        <td>${o.customer || o.customerName || "Không rõ"}</td>
        <td>${o.date || "—"}</td>
        <td>${o.status || "—"}</td>
        <td>${formatPrice(calcTotal(o) || o.total || 0)}</td>
        <td>${viewLink} ${acceptBtn}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  }
}

// ===== Đọc dữ liệu từ localStorage =====
export function loadOrders() {
  const data = localStorage.getItem("orderHistory");
  if (!data) {
    console.warn("Chưa có dữ liệu đơn hàng trong localStorage!");
    orders = [];
    return;
  }

  try {
    const parsed = JSON.parse(data);
    allUsersOrdersObj = parsed || {};
    orders = [];

    // Gom tất cả đơn của từng user
    for (const phone in allUsersOrdersObj) {
      if (Array.isArray(allUsersOrdersObj[phone])) {
        orders = orders.concat(allUsersOrdersObj[phone]);
      }
    }

    console.log("Đã load", orders.length, "đơn hàng vào bộ nhớ.");
  } catch (e) {
    console.error("Lỗi khi đọc dữ liệu:", e);
    orders = [];
    allUsersOrdersObj = {};
  }
}

// Cập nhật trạng thái đơn hàng và lưu về localStorage
export function acceptOrder(orderId) {
  if (!allUsersOrdersObj || Object.keys(allUsersOrdersObj).length === 0) {
    loadOrders();
  }

  let found = false;
  for (const phone in allUsersOrdersObj) {
    const arr = allUsersOrdersObj[phone];
    for (let i = 0; i < arr.length; i++) {
      const o = arr[i];
      if (
        (o.orderId && String(o.orderId) === String(orderId)) ||
        (o.id && String(o.id) === String(orderId))
      ) {
        // Cập nhật trạng thái
        o.status = "Đang xử lý";
        // Lưu
        try {
          localStorage.setItem(
            "orderHistory",
            JSON.stringify(allUsersOrdersObj)
          );
          found = true;
        } catch (e) {
          console.error("Lỗi khi lưu trạng thái đơn:", e);
        }
        break;
      }
    }
    if (found) break;
  }

  if (found) {
    // reload orders and re-render
    loadOrders();
    disOrders(orders);
    alert("Đã chấp nhận đơn hàng và chuyển trạng thái sang 'Đang xử lý'.");
  } else {
    alert("Không tìm thấy đơn hàng để chấp nhận.");
  }
}

// ===== Lọc theo ngày & tình trạng =====
document.getElementById("search").addEventListener("click", () => {
  if (orders.length === 0) {
    loadOrders(); // Nếu chưa load thì load trước
  }

  const from = document.getElementById("fromDate").value;
  const to = document.getElementById("toDate").value;
  const status = document.getElementById("all").value;

  const result = orders.filter((o) => {
    if (status && status !== "Tất cả" && o.status !== status) return false;
    if (from && new Date(o.date) < new Date(from)) return false;
    if (to && new Date(o.date) > new Date(to)) return false;
    return true;
  });

  disOrders(result);
});

// Không tự hiển thị khi load trang
window.loadOrders = loadOrders;
// Expose acceptOrder to global for inline onclick handlers
window.acceptOrder = acceptOrder;
