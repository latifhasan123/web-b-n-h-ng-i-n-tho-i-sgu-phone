// type-manager.js
import {
  getProductTypes,
  saveProductType,
  deleteProductType,
  generateTypeId,
  getProducts,
} from "./data-manager.js";

// Biến trạng thái
let currentEditingTypeId = null;
let typeForm;
let typeNameInput;
let typeDescriptionTextarea;
let typeActionText;
// Tham chiếu đến dropdown Danh mục trong form Sản phẩm (product-manager)
let productListCategorySelect;

export function initializeTypeManager() {
  typeForm = document.getElementById("typeForm");
  typeNameInput = document.getElementById("typeName");
  typeDescriptionTextarea = document.getElementById("typeDescription");
  typeActionText = document.getElementById("typeActionText");
  productListCategorySelect = document.getElementById("category");

  if (typeForm) {
    typeForm.addEventListener("submit", handleTypeSubmit);
  }

  // Expose functions globally for HTML onclick events
  window.editType = editType;
  window.handleDeleteType = handleDeleteType;
  window.resetTypeForm = resetTypeForm;
  window.toggleTypeVisibility = toggleTypeVisibility;
}

// Hàm cập nhật dropdown Danh mục trong form Sản phẩm (Yêu cầu 4)
export function updateProductCategoryDropdown() {
  if (!productListCategorySelect) return;

  // Lấy dữ liệu loại mới nhất
  const types = getProductTypes();

  // Xóa tất cả các option cũ
  productListCategorySelect.innerHTML =
    '<option value="">-- Chọn Danh mục --</option>';

  // Thêm các loại sản phẩm mới
  types.forEach((type) => {
    const option = document.createElement("option");
    option.value = type.id;
    option.textContent = type.name;
    productListCategorySelect.appendChild(option);
  });
}

// 1. Hiển thị danh sách Loại Sản phẩm
export function renderTypeList() {
  const types = getProductTypes();
  const products = getProducts(); // Lấy sản phẩm để đếm
  const tableBody = document.querySelector("#typeListTable tbody");
  const noTypesMessage = document.getElementById("no-types-message");

  if (!tableBody) return;

  tableBody.innerHTML = "";

  if (types.length === 0) {
    noTypesMessage && noTypesMessage.classList.remove("hidden");
    return;
  }

  noTypesMessage && noTypesMessage.classList.add("hidden");

  types.forEach((type) => {
    const row = document.createElement("tr");
    // Đếm số lượng sản phẩm thuộc loại này (so sánh ID theo chuỗi để tránh number/string mismatch)
    const productCount = products.filter((p) => String(p.category) === String(type.id)).length;
    const hiddenCount = products.filter(
      (p) => String(p.category) === String(type.id) && p.hidden
    ).length;
    const visibleCount = productCount - hiddenCount;
    const toggleText = visibleCount > 0 ? "Ẩn tất cả" : "Hiện tất cả";
    const toggleAction = visibleCount > 0 ? "hide" : "show";

    row.innerHTML = `
            <td>${type.id}</td>
            <td>${type.name}</td>
            <td>${type.description || "N/A"}</td>
            <td>${productCount}</td>
            <td>
                <button onclick="editType('${
                  type.id
                }')" class="btn btn-primary btn-sm">Sửa</button>
                <button onclick="handleDeleteType('${type.id}', '${
      type.name
    }', ${productCount})" class="btn btn-secondary btn-sm">Xóa</button>
                <button onclick="toggleTypeVisibility('${
                  type.id
                }', '${toggleAction}')" class="btn btn-sm btn-warning">${toggleText}</button>
            </td>
        `;
    tableBody.appendChild(row);
  });

  // Sau khi render list, cập nhật dropdown sản phẩm
  updateProductCategoryDropdown();
}

// 2. Xử lý Thêm/Cập nhật Loại Sản phẩm
function handleTypeSubmit(event) {
  event.preventDefault();
  const name = typeNameInput.value.trim();
  const description = typeDescriptionTextarea.value.trim();

  if (!name) return;

  let typeToSave = {};

  if (currentEditingTypeId) {
    // Logic Sửa: chỉ cập nhật tên và mô tả
    typeToSave = {
      id: currentEditingTypeId,
      name: name,
      description: description,
    };
  } else {
    // Logic Thêm: tạo ID mới
    const newId = generateTypeId(name);
    const isDuplicate = getProductTypes().some((t) => t.id === newId);
    if (isDuplicate) {
      alert(
        "Tên loại sản phẩm này (hoặc tên tương đương) đã tồn tại. Vui lòng chọn tên khác."
      );
      return;
    }

    typeToSave = {
      id: newId,
      name: name,
      description: description,
    };
  }

  saveProductType(typeToSave);
  renderTypeList();
  resetTypeForm();
  alert("Lưu loại sản phẩm thành công!");
}

// 3. Chuẩn bị form để sửa
export function editType(id) {
  const type = getProductTypes().find((t) => t.id === id);
  if (type) {
    currentEditingTypeId = id;
    typeNameInput.value = type.name;
    typeDescriptionTextarea.value = type.description;
    typeActionText.textContent = "Cập nhật Loại";
  }
  typeForm.scrollIntoView({ behavior: "smooth" });
}

// 4. Xóa/Ẩn Loại Sản phẩm
export function handleDeleteType(id, name, productCount) {
  if (productCount > 0) {
    alert(
      `Không thể xóa loại "${name}" vì đang có ${productCount} sản phẩm thuộc loại này. Vui lòng xóa hoặc chuyển sản phẩm sang loại khác trước.`
    );
    return;
  }

  if (confirm(`Bạn có chắc chắn muốn XÓA VĨNH VIỄN loại sản phẩm: ${name}?`)) {
    if (deleteProductType(id)) {
      renderTypeList();
      alert("Đã xóa loại sản phẩm.");
    } else {
      alert("Lỗi: Không tìm thấy loại sản phẩm để xóa.");
    }
  }
}

// 4.5 Toggle ẩn/hiện sản phẩm theo loại
export async function toggleTypeVisibility(id, action) {
  // action: 'hide' or 'show'
  const hide = action === "hide";
  try {
    const dm = await import("./data-manager.js");
    const count = dm.setProductsVisibilityByType(id, hide);
    renderTypeList();
    // Refresh product list by dynamic import to avoid circular dependency
    import("./product-manager.js").then((m) => {
      if (m && m.renderProducts) m.renderProducts();
    });
    alert(
      `${hide ? "Đã ẩn" : "Đã hiển thị"} ${count} sản phẩm thuộc loại này.`
    );
  } catch (err) {
    console.error("Lỗi khi thay đổi trạng thái ẩn/hiện:", err);
    alert("Có lỗi xảy ra khi thay đổi trạng thái ẩn/hiện sản phẩm.");
  }
}

// 5. Reset form
export function resetTypeForm() {
  currentEditingTypeId = null;
  if (typeForm) typeForm.reset();
  if (typeActionText) typeActionText.textContent = "Thêm Loại";
}
