// user-manager.js
// Quản lý người dùng: danh sách, reset mật khẩu, khóa/mở khóa

export function initializeUserManager() {
  renderUserList();
  window.resetUserPassword = resetUserPassword;
  window.toggleUserLock = toggleUserLock;
}

function renderUserList() {
  const tbody = document.querySelector("#userListTable tbody");
  if (!tbody) return;

  let users = [];
  try {
    users = JSON.parse(localStorage.getItem("users") || "[]");
  } catch (e) {
    console.error("Lỗi đọc users từ localStorage:", e);
    users = [];
  }

  tbody.innerHTML = "";
  if (!users || users.length === 0) {
    tbody.innerHTML = "<tr><td colspan='5'>Chưa có người dùng nào</td></tr>";
    return;
  }

  users.forEach((u) => {
    const locked = u.locked ? "Đã khóa" : "Hoạt động";
    const lockBtnText = u.locked ? "Mở khóa" : "Khóa";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.phone || "—"}</td>
      <td>${u.name || u.username || "—"}</td>
      <td>${u.email || "—"}</td>
      <td>${locked}</td>
      <td>
        <button class="btn btn-sm" onclick="resetUserPassword('${
          u.phone
        }')">Reset mật khẩu</button>
        <button class="btn btn-sm" onclick="toggleUserLock('${
          u.phone
        }')">${lockBtnText}</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function resetUserPassword(phone) {
  if (
    !confirm("Xác nhận reset mật khẩu cho " + phone + " về mặc định (123456)?")
  )
    return;
  let users = [];
  try {
    users = JSON.parse(localStorage.getItem("users") || "[]");
  } catch (e) {
    console.error(e);
    alert("Lỗi khi đọc users.");
    return;
  }

  const idx = users.findIndex((u) => String(u.phone) === String(phone));
  if (idx === -1) {
    alert("Không tìm thấy người dùng.");
    return;
  }

  users[idx].password = "123456";
  try {
    localStorage.setItem("users", JSON.stringify(users));
    alert('Đã reset mật khẩu về "123456" cho ' + phone);
    renderUserList();
  } catch (e) {
    console.error(e);
    alert("Lỗi khi lưu users.");
  }
}

function toggleUserLock(phone) {
  let users = [];
  try {
    users = JSON.parse(localStorage.getItem("users") || "[]");
  } catch (e) {
    console.error(e);
    alert("Lỗi khi đọc users.");
    return;
  }

  const idx = users.findIndex((u) => String(u.phone) === String(phone));
  if (idx === -1) {
    alert("Không tìm thấy người dùng.");
    return;
  }

  users[idx].locked = !users[idx].locked;
  try {
    localStorage.setItem("users", JSON.stringify(users));
    alert(
      users[idx].locked
        ? "Đã khóa tài khoản " + phone
        : "Đã mở khóa tài khoản " + phone
    );
    renderUserList();
  } catch (e) {
    console.error(e);
    alert("Lỗi khi lưu users.");
  }
}

// expose for debugging
window.initializeUserManager = initializeUserManager;
