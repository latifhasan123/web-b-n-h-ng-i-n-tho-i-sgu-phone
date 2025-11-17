// product-manager.js
import { Product } from "./product.js";
import {
  initializeData,
  saveProduct,
  getProducts,
  deleteProduct,
  getProductTypes,
} from "./data-manager.js";
// IMPORT MỚI: Dùng để cập nhật dropdown Danh mục
import { updateProductCategoryDropdown } from "./type-manager.js";

// CSS cho sản phẩm ẩn
const style = document.createElement("style");
style.textContent = `
  .hidden-product {
    opacity: 0.6;
    background-color: #f8f9fa;
  }
  .hidden-badge {
    background: #dc3545;
    color: white;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.8em;
    margin-left: 8px;
  }
`;
document.head.appendChild(style);

let productForm;
let productListTableBody;
let nameInput;
let brandSelect;
let priceInput;
let descriptionTextarea;
let imageInput;
let specsTextarea;
let currentImageElement;
let colorsContainer;
let ramOptionsContainer;
let editingProductId = null;

// Helper: normalize image path so it resolves from index.html
function normalizeImagePath(p) {
  // Return empty string for null/undefined/non-string values
  if (!p) return "";

  // Handle File objects
  if (p instanceof File) {
    // Create an object URL so previews render immediately in the admin UI
    try {
      return URL.createObjectURL(p);
    } catch (e) {
      return p.name || "";
    }
  }

  // Handle strings
  if (typeof p !== "string") return "";

  p = p.trim();
  if (!p) return "";

  // already absolute or assets prefixed
  if (p.startsWith("/") || p.startsWith("assets/")) return p;

  if (p.startsWith("img/")) return `../data/${p}`;

  // If product entries already use ../data/img/ or ../data/..., return as-is
  if (p.startsWith("../data/")) return p;

  // If it's a data URL or external URL, return as is
  if (p.startsWith("data:") || p.startsWith("http")) return p;

  return p;
}

export function initializeProductManager() {
  productForm = document.getElementById("productForm");
  productListTableBody = document.querySelector("#productListTable tbody");
  nameInput = document.getElementById("name");
  brandSelect = document.getElementById("brand");
  priceInput = document.getElementById("price");
  descriptionTextarea = document.getElementById("description");
  imageInput = document.getElementById("image");
  specsTextarea = document.getElementById("specs");
  currentImageElement = document.getElementById("currentImage");
  colorsContainer = document.getElementById("colorsContainer");
  ramOptionsContainer = document.getElementById("ramOptionsContainer");

  if (productForm) {
    productForm.addEventListener("submit", handleFormSubmit);
  }
  if (imageInput) {
    imageInput.addEventListener("change", handleImagePreview);
  }

  // Expose global functions for HTML onclick
  window.toggleProductVisibility = toggleProductVisibility;
  const cancelButton = document.getElementById("cancelButton");
  if (cancelButton) {
    cancelButton.addEventListener("click", resetForm);
  }

  // Thêm event listeners cho các nút thêm màu và RAM options
  const addColorBtn = document.getElementById("addColorBtn");
  const addRamOptionBtn = document.getElementById("addRamOptionBtn");

  if (addColorBtn) {
    addColorBtn.addEventListener("click", () => {
      addColorInput();
    });
  }

  if (addRamOptionBtn) {
    addRamOptionBtn.addEventListener("click", () => {
      addRamOptionInput();
    });
  }

  // Populate brand select
  const brands = ["Apple", "Samsung", "Xiaomi"];
  if (brandSelect) {
    brands.forEach((brand) => {
      const option = document.createElement("option");
      option.value = brand;
      option.textContent = brand;
      brandSelect.appendChild(option);
    });
  }

  // Populate category select
  const categorySelect = document.getElementById("category");
  if (categorySelect) {
    const types = getProductTypes();
    types.forEach((type) => {
      const option = document.createElement("option");
      option.value = type.id;
      option.textContent = type.name;
      categorySelect.appendChild(option);
    });
  }

  renderProducts();
}

function handleImagePreview(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      currentImageElement.src = e.target.result;
      currentImageElement.style.display = "block";
      document.getElementById("imagePreview").style.display = "block";
    };
    reader.readAsDataURL(file);
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();

  try {
    const formData = new FormData(productForm);
    let product;

    if (editingProductId) {
      const existingProduct = getProducts().find(
        (p) => String(p.id) === String(editingProductId)
      );
      if (!existingProduct) {
        throw new Error("Không tìm thấy sản phẩm để cập nhật");
      }

      product = await Product.fromFormData(formData);
      product.id = editingProductId;

      // Giữ lại các giá trị cũ nếu không có dữ liệu mới
      if (product.image === undefined) {
        // undefined nghĩa là không có file mới
        product.image = existingProduct.image;
      }
      if (!product.name) {
        product.name = existingProduct.name;
      }
      if (!product.brand) {
        product.brand = existingProduct.brand;
      }
      if (!product.price && product.price !== 0) {
        product.price = existingProduct.price;
      }
      if (!product.description) {
        product.description = existingProduct.description;
      }
      if (!product.specs || product.specs.length === 0) {
        product.specs = existingProduct.specs || [];
      }

      // Xử lý màu sắc: giữ lại ảnh cũ cho các màu không có file mới
      if (product.colors && product.colors.length > 0) {
        product.colors = product.colors.map((newColor, index) => {
          const oldColor = (existingProduct.colors || [])[index];
          if (!oldColor) return newColor;

          return {
            name: newColor.name || oldColor.name,
            thumbnail:
              newColor.thumbnail === undefined
                ? oldColor.thumbnail // giữ ảnh cũ
                : newColor.thumbnail, // dùng ảnh mới
            bigImage: oldColor.bigImage,
          };
        });
      } else {
        product.colors = existingProduct.colors || [];
      }

      if (
        !product.ramStorageOptions ||
        product.ramStorageOptions.length === 0
      ) {
        product.ramStorageOptions = existingProduct.ramStorageOptions || [];
      }
    } else {
      product = await Product.fromFormData(formData);
    }

    // Convert any File objects (uploaded images) to base64 strings before saving
    if (product.image instanceof File) {
      try {
        product.image = await Product.fileToBase64(product.image);
      } catch (err) {
        console.error("Lỗi khi chuyển ảnh chính sang base64:", err);
      }
    }

    if (Array.isArray(product.colors)) {
      for (let i = 0; i < product.colors.length; i++) {
        const c = product.colors[i];
        if (c && c.thumbnail instanceof File) {
          try {
            c.thumbnail = await Product.fileToBase64(c.thumbnail);
          } catch (err) {
            console.error("Lỗi khi chuyển thumbnail sang base64:", err);
          }
        }
      }
    }

    // ===== LƯU category từ form =====
    const categorySelect = document.getElementById("category");
    if (categorySelect && categorySelect.value) {
      product.category = categorySelect.value;

      // ===== AUTO-SET profitPercent từ loại sản phẩm =====
      if (!product.profitPercent) {
        const types = getProductTypes();
        const typeObj = types.find(
          (t) => String(t.id) === String(product.category)
        );
        if (typeObj && typeObj.profitPercent != null) {
          product.profitPercent = typeObj.profitPercent;
          console.log(
            `>> Auto-set profitPercent cho "${product.name}": ${product.profitPercent}% (từ loại "${typeObj.name}")`
          );
        }
      }
    }

    saveProduct(product);
    resetForm();
    renderProducts();
    alert("Sản phẩm đã được lưu thành công!");
  } catch (error) {
    console.error("Lỗi khi lưu sản phẩm:", error);
    alert("Có lỗi xảy ra khi lưu sản phẩm. Vui lòng thử lại.");
  }
}

export function renderProducts() {
  // Show all products but style hidden ones differently
  const products = getProducts();
  const noProductsMessage = document.getElementById("no-products-message");

  if (!productListTableBody) return;

  productListTableBody.innerHTML = "";

  if (products.length === 0) {
    noProductsMessage && noProductsMessage.classList.remove("hidden");
    return;
  }

  noProductsMessage && noProductsMessage.classList.add("hidden");

  products.forEach((product) => {
    const row = document.createElement("tr");

    // Ensure backward compatibility with old data structure
    const displayName = product.name || product.productName;
    const displayImage = product.image || product.productImage;
    const displayBrand =
      product.brand || (product.category ? "Không xác định" : "");

    // Ensure arrays exist
    product.ramStorageOptions = product.ramStorageOptions || [
      { name: "Mặc định", price: product.price },
    ];
    product.colors = product.colors || [];
    product.specs = product.specs || [];

    const basePrice = product.price.toLocaleString("vi-VN");
    const maxPrice = Math.max(
      ...product.ramStorageOptions.map((opt) => opt.price)
    ).toLocaleString("vi-VN");
    const priceDisplay =
      basePrice === maxPrice
        ? `${basePrice} VNĐ`
        : `${basePrice} - ${maxPrice} VNĐ`;

    // Add hidden class to the row if product is hidden
    if (product.hidden) {
      row.classList.add("hidden-product");
    }

    row.innerHTML = `
      <td>${product.id}</td>
      <td>${displayName}${
      product.hidden ? ' <span class="hidden-badge">(Đã ẩn)</span>' : ""
    }</td>
      <td>${displayBrand}</td>
      <td>${priceDisplay}</td>
      <td>
        <div class="product-colors">
          ${product.colors
            .map(
              (color) => `
            <img src="${normalizeImagePath(color.thumbnail)}" 
                alt="${color.name}" 
                title="${color.name}"
                class="color-thumbnail">
          `
            )
            .join("")}
        </div>
      </td>
      <td>
        ${product.ramStorageOptions
          .map(
            (opt) => `
          <div>${opt.name}</div>
        `
          )
          .join("")}
      </td>
      <td>
        <img src="${normalizeImagePath(
          displayImage
        )}" alt="${displayName}" class="product-image">
      </td>
      <td>
        <button onclick="editProduct(${
          product.id
        })" class="btn btn-primary btn-sm">Sửa</button>
        <button onclick="deleteProduct(${
          product.id
        }, '${displayName}')" class="btn btn-secondary btn-sm">Xóa</button>
        <button onclick="toggleProductVisibility(${
          product.id
        }, '${displayName}')" class="btn btn-warning btn-sm">
          ${product.hidden ? "Hiện" : "Ẩn"}
        </button>
      </td>
    `;
    productListTableBody.appendChild(row);
  });
}

function resetForm() {
  editingProductId = null;
  if (productForm) productForm.reset();
  if (currentImageElement) {
    currentImageElement.style.display = "none";
    currentImageElement.src = "";
  }

  // Reset colors container
  if (colorsContainer) {
    colorsContainer.innerHTML = `
      <div class="color-item">
        <input type="text" name="colorName" placeholder="Tên màu" required>
        <input type="file" name="colorThumbnail" accept="image/*" required>
        <button type="button" class="btn btn-danger btn-sm remove-color">Xóa</button>
      </div>
    `;
  }

  // Reset RAM options container
  if (ramOptionsContainer) {
    ramOptionsContainer.innerHTML = `
      <div class="ram-option-item">
        <input type="text" name="ramOption" placeholder="VD: 8GB/256GB" required>
        <input type="number" name="ramPrice" placeholder="Giá" required min="0">
        <button type="button" class="btn btn-danger btn-sm remove-ram-option">Xóa</button>
      </div>
    `;
  }
}

// Hàm thêm input cho màu sắc mới
function addColorInput() {
  if (!colorsContainer) return;

  const colorItem = document.createElement("div");
  colorItem.className = "color-item";
  colorItem.innerHTML = `
    <input type="text" name="colorName" placeholder="Tên màu" required>
    <input type="file" name="colorThumbnail" accept="image/*" required>
    <button type="button" class="btn btn-danger btn-sm remove-color">Xóa</button>
  `;

  colorItem.querySelector(".remove-color").addEventListener("click", () => {
    colorItem.remove();
  });

  colorsContainer.appendChild(colorItem);
}

// Hàm thêm input cho tùy chọn RAM/Bộ nhớ mới
function addRamOptionInput() {
  if (!ramOptionsContainer) return;

  const ramOptionItem = document.createElement("div");
  ramOptionItem.className = "ram-option-item";
  ramOptionItem.innerHTML = `
    <input type="text" name="ramOption" placeholder="VD: 8GB/256GB" required>
    <input type="number" name="ramPrice" placeholder="Giá" required min="0">
    <button type="button" class="btn btn-danger btn-sm remove-ram-option">Xóa</button>
  `;

  ramOptionItem
    .querySelector(".remove-ram-option")
    .addEventListener("click", () => {
      ramOptionItem.remove();
    });

  ramOptionsContainer.appendChild(ramOptionItem);
}

export function editProduct(productId) {
  const product = getProducts().find((p) => String(p.id) === String(productId));
  if (!product) return;

  // Handle both old and new data structure
  const displayName = product.name || product.productName;
  const displayImage = product.image || product.productImage;
  const displayBrand =
    product.brand || (product.category ? "Không xác định" : "");

  editingProductId = product.id;
  if (nameInput) nameInput.value = displayName;
  if (brandSelect) brandSelect.value = displayBrand;

  // Set category
  const categorySelect = document.getElementById("category");
  if (categorySelect && product.category) {
    categorySelect.value = product.category;
  }

  if (priceInput) priceInput.value = product.price;
  if (descriptionTextarea) descriptionTextarea.value = product.description;
  if (specsTextarea) specsTextarea.value = (product.specs || []).join("\n");

  // Display existing image
  if (displayImage && currentImageElement) {
    currentImageElement.src = normalizeImagePath(displayImage);
    currentImageElement.style.display = "block";
    const imagePreview = document.getElementById("imagePreview");
    if (imagePreview) imagePreview.style.display = "block";
  }

  // Reset and populate color inputs
  if (colorsContainer) {
    colorsContainer.innerHTML = "";
    const colors = product.colors || [];
    if (colors.length === 0) {
      // Add default empty color input if no colors exist
      const colorItem = document.createElement("div");
      colorItem.className = "color-item";
      colorItem.innerHTML = `
        <input type="text" name="colorName" placeholder="Tên màu" required>
        <input type="file" name="colorThumbnail" accept="image/*" required>
        <button type="button" class="btn btn-danger btn-sm remove-color">Xóa</button>
      `;
      colorItem.querySelector(".remove-color").addEventListener("click", () => {
        colorItem.remove();
      });
      colorsContainer.appendChild(colorItem);
    } else {
      colors.forEach((color) => {
        const colorItem = document.createElement("div");
        colorItem.className = "color-item";
        colorItem.innerHTML = `
          <input type="text" name="colorName" value="${
            color.name
          }" placeholder="Tên màu" required>
          <input type="file" name="colorThumbnail" accept="image/*">
          <img src="${normalizeImagePath(color.thumbnail)}" alt="${
          color.name
        }" style="width: 30px; height: 30px; margin-right: 10px;">
          <button type="button" class="btn btn-danger btn-sm remove-color">Xóa</button>
        `;
        colorItem
          .querySelector(".remove-color")
          .addEventListener("click", () => {
            colorItem.remove();
          });
        colorsContainer.appendChild(colorItem);
      });
    }
  }

  // Reset and populate RAM options
  if (ramOptionsContainer) {
    ramOptionsContainer.innerHTML = "";
    const ramOptions = product.ramStorageOptions || [
      { name: "Mặc định", price: product.price },
    ];
    ramOptions.forEach((option) => {
      const ramOptionItem = document.createElement("div");
      ramOptionItem.className = "ram-option-item";
      ramOptionItem.innerHTML = `
        <input type="text" name="ramOption" value="${option.name}" placeholder="VD: 8GB/256GB" required>
        <input type="number" name="ramPrice" value="${option.price}" placeholder="Giá" required min="0">
        <button type="button" class="btn btn-danger btn-sm remove-ram-option">Xóa</button>
      `;
      ramOptionItem
        .querySelector(".remove-ram-option")
        .addEventListener("click", () => {
          ramOptionItem.remove();
        });
      ramOptionsContainer.appendChild(ramOptionItem);
    });
  }

  productForm && productForm.scrollIntoView({ behavior: "smooth" });
}

export function handleDelete(productId, productName) {
  if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${productName}"?`)) {
    if (deleteProduct(productId)) {
      renderProducts();
      alert("Đã xóa sản phẩm thành công!");
    } else {
      alert("Có lỗi xảy ra khi xóa sản phẩm.");
    }
  }
}

export async function toggleProductVisibility(productId, productName) {
  try {
    const dm = await import("./data-manager.js");
    if (dm.toggleProductVisibility(productId)) {
      renderProducts();
    } else {
      alert("Có lỗi xảy ra khi thay đổi trạng thái ẩn/hiện sản phẩm.");
    }
  } catch (err) {
    console.error("Lỗi khi thay đổi trạng thái ẩn/hiện:", err);
    alert("Có lỗi xảy ra khi thay đổi trạng thái ẩn/hiện sản phẩm.");
  }
}
