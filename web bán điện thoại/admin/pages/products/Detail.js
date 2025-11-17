import {
  getProducts,
  saveProduct,
} from "../../assets/js/products/data-manager.js";

// ---- Format tiền ----
function formatPrice(price) {
  return (price || 0).toLocaleString("vi-VN") + " đ";
}

// ---- Lưu reference để tương tác sau ----
let currentOrder = null;
let currentOrderAllUsersObj = null;

// ---- Load ảnh an toàn ----
function resolveImagePath(p) {
  if (!p) return "../data/img/noimg.png";
  if (typeof p === "string") return p;
  return "../data/img/noimg.png";
}

// ===============================
//     HIỂN THỊ CHI TIẾT ĐƠN
// ===============================
export function showOrderDetail(orderId) {
  console.log(">> Load chi tiết đơn:", orderId);

  // 1) Lấy orderHistory
  const raw = localStorage.getItem("orderHistory");
  if (!raw) {
    alert("Chưa có đơn hàng nào!");
    return;
  }

  let allOrders = [];
  let allUsersObj = {};

  try {
    allUsersObj = JSON.parse(raw);
    for (const phone in allUsersObj) {
      if (Array.isArray(allUsersObj[phone])) {
        allOrders = allOrders.concat(allUsersObj[phone]);
      }
    }
  } catch (e) {
    console.error("Lỗi đọc orderHistory:", e);
    return;
  }

  // 2) Tìm đơn theo orderId
  const order =
    allOrders.find((o) => o.orderId == orderId || o.id == orderId) || null;

  if (!order) {
    alert("Không tìm thấy đơn hàng!");
    return;
  }

  // Lưu reference để hoàn thành đơn sau này
  currentOrder = order;
  currentOrderAllUsersObj = allUsersObj;

  // 3) Lấy element
  const infoBox = document.getElementById("orderInfo");
  const tableBody = document.querySelector("#productTable tbody");
  const detailSection = document.getElementById("orderDetailContent");
  const orderSection = document.getElementById("manageOrdersContent");

  if (!infoBox || !tableBody) return;

  // 4) Reset hiển thị
  infoBox.innerHTML = "";
  tableBody.innerHTML = "";

  // ===============================
  //   HIỂN THỊ THÔNG TIN CHUNG
  // ===============================
  infoBox.innerHTML = `
        <div><b>Mã đơn:</b> ${order.orderId || order.id}</div>
        <div><b>Khách hàng:</b> ${
          order.customerName || order.customer || "Không rõ"
        }</div>
        <div><b>Ngày đặt:</b> ${order.date}</div>
        <div><b>Tình trạng:</b> ${order.status}</div>
    `;

  // ===============================
  //      GOM SẢN PHẨM (2 LOẠI)
  // ===============================
  let productList = [];
  let total = 0;

  // ---- LOẠI 1: dữ liệu từ admin (order.products) ----
  if (Array.isArray(order.products)) {
    const products = getProducts();

    const mapped = order.products
      .map((item) => {
        const p = products.find((x) => x.id == item.productId);
        if (!p) return null;

        const itemTotal = p.price * item.quantity;
        total += itemTotal;

        return {
          name: p.name,
          quantity: item.quantity,
          price: p.price,
          variant: p.specs?.join(", "),
          image: p.image,
          description: p.description,
        };
      })
      .filter(Boolean);

    productList = productList.concat(mapped);
  }

  // ---- LOẠI 2: dữ liệu từ user checkout (order.items) ----
  if (Array.isArray(order.items)) {
    const mapped = order.items.map((i) => {
      const itemTotal = i.price * i.quantity;
      total += itemTotal;

      return {
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        variant: i.variant || "",
        image: i.image,
        description: "",
      };
    });

    productList = productList.concat(mapped);
  }

  // ===============================
  //       RENDER BẢNG SẢN PHẨM
  // ===============================
  if (productList.length === 0) {
    const totalPrice = order.total || order.totalPrice || 0;

    tableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    Không có sản phẩm<br>
                    <b>Tổng tiền đơn hàng:</b> ${formatPrice(totalPrice)}
                </td>
            </tr>
        `;

    total = totalPrice; // Giữ nguyên
  } else {
    productList.forEach((item) => {
      const row = `
                <tr>
                    <td><img src="${resolveImagePath(
                      item.image
                    )}" width="60"></td>
                    <td>${item.name}</td>
                    <td>${item.quantity}</td>
                    <td>${formatPrice(item.price * item.quantity)}</td>
                    <td>
                        <b>Phiên bản:</b> ${item.variant || "Không có"}<br>
                    </td>
                </tr>
            `;
      tableBody.innerHTML += row;
    });
  }

  // Tổng tiền
  infoBox.innerHTML += `<div><b>Tổng tiền:</b> ${formatPrice(total)}</div>`;

  // ===============================
  //   NÚT HÀNH ĐỘNG (hoàn thành, quay lại)
  // ===============================
  let actionBtn = "";
  if (order.status !== "Đã giao" && order.status !== "Đã hủy") {
    actionBtn = `<button id="completeOrderBtn" class="btn btn-primary" style="margin-right: 10px;">✓ Hoàn thành đơn hàng</button>`;
  }

  infoBox.innerHTML += actionBtn;

  // ===============================
  //      CHUYỂN TAB HIỂN THỊ
  // ===============================
  if (orderSection && detailSection) {
    orderSection.classList.remove("active");
    detailSection.classList.add("active");
  }

  // Nút quay lại
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.onclick = () => {
      detailSection.classList.remove("active");
      orderSection.classList.add("active");
    };
  }

  // Gắn event cho nút hoàn thành
  const completeBtn = document.getElementById("completeOrderBtn");
  if (completeBtn) {
    completeBtn.onclick = () => completeOrderHandler();
  }
}

// Để inline onclick gọi được
window.showOrderDetail = showOrderDetail;

// ===============================
//   HOÀN THÀNH ĐƠN HÀNG
// ===============================
function completeOrderHandler() {
  if (!currentOrder || !currentOrderAllUsersObj) {
    alert("Lỗi: Không tìm thấy thông tin đơn hàng!");
    return;
  }

  // Kiểm tra tồn kho trước khi hoàn thành
  const products = getProducts();
  const inventory = JSON.parse(localStorage.getItem("inventory")) || {};

  // Gom danh sách sản phẩm từ đơn hàng
  let orderItems = [];

  // Từ order.products (dạng admin)
  if (Array.isArray(currentOrder.products)) {
    currentOrder.products.forEach((item) => {
      const p = products.find((x) => x.id == item.productId);
      if (p) {
        orderItems.push({
          productId: item.productId,
          quantity: item.quantity,
          name: p.name || p.productName || "Không rõ",
        });
      }
    });
  }

  // Từ order.items (dạng user checkout)
  if (Array.isArray(currentOrder.items)) {
    currentOrder.items.forEach((item) => {
      const itemProductId = item.id || item.productId;
      console.log(">> Item từ order.items:", {
        name: item.name,
        id: item.id,
        productId: item.productId,
        resolved: itemProductId,
      });
      orderItems.push({
        productId: itemProductId,
        quantity: item.quantity,
        name: item.name,
      });
    });
  }

  console.log(">> orderItems cần kiểm tra:", orderItems);
  console.log(">> Inventory keys:", Object.keys(inventory));

  // Kiểm tra tồn kho có đủ không
  let insufficientStock = [];
  orderItems.forEach((item) => {
    // Thử lookup với string và number
    let inv =
      inventory[String(item.productId)] || inventory[Number(item.productId)];

    // Nếu vẫn không tìm được, tìm kiếm trong tất cả key
    if (!inv) {
      for (const key in inventory) {
        if (
          String(key) === String(item.productId) ||
          Number(key) === Number(item.productId)
        ) {
          inv = inventory[key];
          console.log(
            `>> Tìm thấy inventory bằng cách search: key=${key}, inv=`,
            inv
          );
          break;
        }
      }
    }

    const inStock = inv ? Number(inv.inStock || 0) : 0;
    console.log(
      `>> Kiểm tra ${item.name} (productId=${item.productId}): inStock=${inStock}, cần=${item.quantity}`
    );

    if (inStock < item.quantity) {
      insufficientStock.push({
        name: item.name,
        need: item.quantity,
        have: inStock,
      });
    }
  });

  if (insufficientStock.length > 0) {
    let msg = "❌ Tồn kho không đủ để hoàn thành đơn hàng:\n\n";
    insufficientStock.forEach((item) => {
      msg += `• ${item.name}: cần ${item.need}, hiện có ${item.have}\n`;
    });
    alert(msg);
    return;
  }

  // Nếu tồn kho đủ, trừ inventory
  orderItems.forEach((item) => {
    // Tìm key inventory đúng
    let invKey = String(item.productId);
    if (!inventory[invKey] && !inventory[Number(item.productId)]) {
      // Thử search
      for (const key in inventory) {
        if (String(key) === String(item.productId)) {
          invKey = key;
          break;
        }
      }
    } else if (inventory[Number(item.productId)]) {
      invKey = Number(item.productId);
    }

    // Nếu vẫn không tồn tại, tạo mới
    if (!inventory[invKey]) {
      inventory[invKey] = {
        inStock: 0,
        imports: 0,
        exports: 0,
      };
    }

    console.log(
      `>> Trừ inventory cho ${item.name}: key=${invKey}, trừ=${item.quantity}`
    );
    inventory[invKey].exports += item.quantity;
    inventory[invKey].inStock -= item.quantity;
  });

  // Lưu inventory đã cập nhật
  localStorage.setItem("inventory", JSON.stringify(inventory));

  // Cập nhật trạng thái đơn hàng
  currentOrder.status = "Đã giao";
  currentOrder.completedAt = new Date().toISOString();

  // Lưu lại orderHistory
  localStorage.setItem("orderHistory", JSON.stringify(currentOrderAllUsersObj));

  alert("✓ Đơn hàng đã được hoàn thành và tồn kho đã cập nhật!");

  // Refresh UI
  showOrderDetail(currentOrder.orderId || currentOrder.id);

  // Cập nhật giao diện tồn kho nếu có
  try {
    import("../../assets/js/products/inventory-manager.js")
      .then((m) => {
        if (m && m.syncProductHiddenState) m.syncProductHiddenState();
        if (m && m.renderInventoryTable) m.renderInventoryTable();
        if (m && m.checkLowStockProducts) m.checkLowStockProducts();
      })
      .catch(() => {});
  } catch (e) {
    console.warn("Không thể cập nhật giao diện tồn kho:", e);
  }
}
