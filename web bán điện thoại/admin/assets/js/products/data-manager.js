// data-manager.js

// Khóa lưu trữ cho Local Storage
const STORAGE_KEY_PRODUCTS = "admin_products";
const STORAGE_KEY_TYPES = "productTypesData";
// Resolve the sample data module/file relative to this module. Using import.meta.url
// ensures the correct URL even when the page is served from a sub-path.
const INITIAL_DATA_FILE = new URL(
  "../../../../data/products.json",
  import.meta.url
).href;
// Use a relative module specifier for dynamic import (resolved relative to this module)
const INITIAL_DATA_MODULE_SPEC = "../../../../data/products.js";

// Các thương hiệu mặc định
const DEFAULT_BRANDS = ["Apple", "Samsung", "Xiaomi"];

// --- Logic Sản phẩm ---

function _updateLocalStorageProducts(products) {
  try {
    // Lưu vào key admin (riêng cho admin)
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    // Lưu vào key chung "products" (để user/frontend có thể lấy)
    localStorage.setItem("products", JSON.stringify(products));
    console.log("✓ Sản phẩm đã được lưu vào cả admin_products và products");
  } catch (e) {
    console.error("Lỗi khi ghi dữ liệu sản phẩm vào Local Storage:", e);
  }
}

function _getProductsSync() {
  try {
    // Prefer admin-specific products storage, but fallback to the public 'products' key
    const productsJson = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (productsJson) return JSON.parse(productsJson);

    const publicProductsJson = localStorage.getItem("products");
    return publicProductsJson ? JSON.parse(publicProductsJson) : [];
  } catch (e) {
    console.error("Lỗi khi đọc dữ liệu sản phẩm từ Local Storage:", e);
    return [];
  }
}

export function getProducts() {
  return _getProductsSync();
}

export function saveProduct(productData) {
  let products = getProducts();
  const productToSave = { ...productData };

  // Đảm bảo dữ liệu cần thiết
  productToSave.colors = productToSave.colors || [];
  productToSave.specs = productToSave.specs || [];
  productToSave.ramStorageOptions = productToSave.ramStorageOptions || [
    { name: `Default`, price: productToSave.price },
  ];

  if (productToSave.id) {
    const index = products.findIndex(
      (p) => String(p.id) === String(productToSave.id)
    );
    if (index !== -1) {
      // Giữ lại các dữ liệu cũ nếu không có dữ liệu mới
      const existingProduct = products[index];
      productToSave.colors =
        productToSave.colors.length > 0
          ? productToSave.colors
          : existingProduct.colors || [];
      productToSave.specs =
        productToSave.specs.length > 0
          ? productToSave.specs
          : existingProduct.specs || [];
      productToSave.ramStorageOptions =
        productToSave.ramStorageOptions.length > 0
          ? productToSave.ramStorageOptions
          : existingProduct.ramStorageOptions || [
              { name: `Default`, price: productToSave.price },
            ];

      products[index] = productToSave;
    } else {
      console.warn("Không tìm thấy sản phẩm để cập nhật, sẽ thêm mới.");
      productToSave.id = Date.now();
      products.push(productToSave);
    }
  } else {
    productToSave.id = Date.now();
    products.push(productToSave);
  }

  _updateLocalStorageProducts(products);
  return productToSave;
}

export function deleteProduct(productId) {
  let products = getProducts();
  const initialLength = products.length;

  // Normalize comparison as strings to avoid mismatches between number/string IDs
  products = products.filter((p) => String(p.id) !== String(productId));

  if (products.length < initialLength) {
    _updateLocalStorageProducts(products);
    console.log(`Đã xóa sản phẩm ID: ${productId}`);
    return true;
  }
  console.warn(`Không tìm thấy sản phẩm với ID: ${productId} để xóa.`);
  return false;
}

// Set hidden flag for all products in a given type/category
export function setProductsVisibilityByType(typeId, hide) {
  let products = _getProductsSync();
  let count = 0;
  products = products.map((p) => {
    if (String(p.category) === String(typeId)) {
      const wasHidden = !!p.hidden;
      if (wasHidden !== !!hide) {
        count++;
        return { ...p, hidden: !!hide };
      }
      return p;
    }
    return p;
  });
  if (count > 0) {
    _updateLocalStorageProducts(products);
    console.log(
      `Đã cập nhật trạng thái ẩn/hiện cho ${count} sản phẩm thuộc loại ${typeId}`
    );
  }
  return count;
}

// Toggle visibility for a single product
export function toggleProductVisibility(productId) {
  let products = _getProductsSync();
  // Use string comparison to handle IDs stored as numbers or strings
  const index = products.findIndex((p) => String(p.id) === String(productId));
  if (index === -1) {
    console.warn(
      `Không tìm thấy sản phẩm ID ${productId} để thay đổi trạng thái.`
    );
    return false;
  }

  // Toggle the hidden flag
  products[index] = {
    ...products[index],
    hidden: !products[index].hidden,
  };

  _updateLocalStorageProducts(products);
  console.log(
    `Đã ${products[index].hidden ? "ẩn" : "hiển thị"} sản phẩm ID: ${productId}`
  );
  return true;
}

// --- Logic Loại Sản phẩm (MỚI) ---

function _updateLocalStorageTypes(types) {
  try {
    localStorage.setItem(STORAGE_KEY_TYPES, JSON.stringify(types));
  } catch (e) {
    console.error("Lỗi khi ghi dữ liệu loại sản phẩm vào Local Storage:", e);
  }
}

function _getTypesSync() {
  try {
    const typesJson = localStorage.getItem(STORAGE_KEY_TYPES);
    return typesJson ? JSON.parse(typesJson) : [];
  } catch (e) {
    console.error("Lỗi khi đọc dữ liệu loại sản phẩm từ Local Storage:", e);
    return [];
  }
}

export function getProductTypes() {
  return _getTypesSync();
}

export function saveProductType(typeData) {
  let types = getProductTypes();
  const typeToSave = { ...typeData };

  if (typeToSave.id) {
    const index = types.findIndex((t) => t.id === typeToSave.id);
    if (index !== -1) {
      types[index] = typeToSave;
    } else {
      types.push(typeToSave);
    }
  } else {
    typeToSave.id = generateTypeId(typeToSave.name || Date.now().toString());
    types.push(typeToSave);
  }

  _updateLocalStorageTypes(types);
  return typeToSave;
}

export function deleteProductType(typeId) {
  let types = getProductTypes();
  const initialLength = types.length;

  types = types.filter((t) => t.id !== typeId);

  if (types.length < initialLength) {
    _updateLocalStorageTypes(types);
    return true;
  }
  return false;
}

export function generateTypeId(name) {
  // Tạo ID đơn giản từ tên (chữ in hoa, bỏ ký tự không phải chữ/số)
  return name.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// --- Logic Khởi tạo (CẬP NHẬT) ---

export async function initializeData() {
  // 1. Khởi tạo Loại Sản phẩm (Brands)
  let productTypes = _getTypesSync();
  if (productTypes.length === 0) {
    console.log("Local Storage loại sản phẩm trống. Đang tạo dữ liệu mẫu...");
    productTypes = DEFAULT_BRANDS.map((brand) => ({
      id: generateTypeId(brand),
      name: brand,
      description: `Thương hiệu ${brand}`,
    }));
    _updateLocalStorageTypes(productTypes);
    console.log("Đã lưu dữ liệu thương hiệu mẫu thành công!");
  }

  // 2. Khởi tạo Sản phẩm
  const products = _getProductsSync();
  if (products.length === 0) {
    console.log(
      "Local Storage sản phẩm trống. Đang tải dữ liệu mẫu từ module products.js..."
    );
    // 1) Try to import the products.js module (preferred)
    try {
      console.log(
        "Importing sample module specifier:",
        INITIAL_DATA_MODULE_SPEC
      );
      const sampleModule = await import(INITIAL_DATA_MODULE_SPEC);
      const sampleDataRaw = sampleModule.products || sampleModule.default || [];
      console.log(
        "Loaded module, sampleDataRaw type:",
        typeof sampleDataRaw,
        Array.isArray(sampleDataRaw) ? sampleDataRaw.length : sampleDataRaw
      );

      // Ensure brands/types are created
      productTypes = ensureTypesForBrands(sampleDataRaw, productTypes);

      _updateLocalStorageProducts(sampleDataRaw);
      console.log(
        "Đã tải và lưu dữ liệu sản phẩm mẫu từ products.js thành công!"
      );
    } catch (modErr) {
      console.warn(
        "Không thể import products.js (will fallback to JSON).",
        modErr
      );

      // 2) Fallback: try to fetch the JSON file
      try {
        console.log(
          "Fetching sample data from (fallback JSON):",
          INITIAL_DATA_FILE
        );
        console.log(
          "INITIAL_DATA_FILE typeof:",
          typeof INITIAL_DATA_FILE,
          INITIAL_DATA_FILE
        );
        const response = await fetch(INITIAL_DATA_FILE);
        if (!response.ok)
          throw new Error(
            `Network response was not ok (status ${response.status})`
          );
        const sampleDataRaw = await response.json();

        productTypes = ensureTypesForBrands(sampleDataRaw, productTypes);
        _updateLocalStorageProducts(sampleDataRaw);
        console.log("Đã tải và lưu dữ liệu sản phẩm mẫu từ JSON thành công!");
      } catch (fetchErr) {
        console.error("Lỗi khi tải dữ liệu mẫu từ JSON:", fetchErr);

        // 3) Final fallback: embedded sample
        try {
          console.warn(
            "Sử dụng dữ liệu mẫu fallback (embedded) do tất cả phương thức tải đều lỗi."
          );
          const fallbackData = [
            {
              id: 1678888000001,
              name: "iPhone 15 Pro Max",
              brand: "Apple",
              price: 32000000,
              image: "assets/images/iphone-15-pro-max.png",
              description:
                "Chip A17 Pro mạnh mẽ, vỏ Titan, hệ thống camera tiên tiến.",
              specs: ["Màn hình: OLED 6.7 inch", "Chip: A17 Pro", "RAM: 8GB"],
              colors: [
                {
                  name: "Titan Tự Nhiên",
                  thumbnail: "assets/images/ip15-titan.png",
                  bigImage: "assets/images/ip15-titan.png",
                },
              ],
              ramStorageOptions: [{ name: "8GB/256GB", price: 32000000 }],
            },
          ];

          productTypes = ensureTypesForBrands(fallbackData, productTypes);
          _updateLocalStorageProducts(fallbackData);
          console.log(
            "Đã lưu dữ liệu sản phẩm mẫu (fallback embedded) vào Local Storage."
          );
        } catch (innerErr) {
          console.error("Lỗi khi lưu dữ liệu fallback:", innerErr);
        }
      }
    }
  }
}

// Helper: normalize category field of products to match available types.
function normalizeProductCategories(productsArray, typesArray) {
  if (!Array.isArray(productsArray)) return productsArray;

  return productsArray.map((p) => {
    const copy = { ...p };
    // Support alternate schema: map name->productName, image->productImage
    if (!copy.productName && copy.name) copy.productName = copy.name;
    if (!copy.productImage && copy.image) copy.productImage = copy.image;

    // Allow brands (external files) to be used as category when category missing
    const rawCat = copy.category || copy.brand || "";
    const candidateId = String(rawCat)
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");

    // If a type with candidateId exists, use it
    const byId = typesArray.find((t) => t.id === candidateId);
    if (byId) {
      copy.category = byId.id;
      return copy;
    }

    // Otherwise try to match by type name (case-insensitive)
    const byName = typesArray.find(
      (t) =>
        t.name && String(t.name).toLowerCase() === String(rawCat).toLowerCase()
    );
    if (byName) {
      copy.category = byName.id;
      return copy;
    }

    // Fallback: store normalized candidateId (uppercase cleaned)
    copy.category = candidateId;
    return copy;
  });
}

// Ensure types array contains types for any brands found in incoming product lists.
function ensureTypesForBrands(productsArray, typesArray) {
  if (!Array.isArray(productsArray)) return typesArray;
  const brandSet = new Set();
  productsArray.forEach((p) => {
    if (p && p.brand) brandSet.add(String(p.brand).trim());
  });

  let mutated = false;
  brandSet.forEach((brand) => {
    const id = generateTypeId(brand);
    if (!typesArray.find((t) => t.id === id)) {
      typesArray.push({ id, name: brand, description: `Thương hiệu ${brand}` });
      mutated = true;
    }
  });

  if (mutated) {
    _updateLocalStorageTypes(typesArray);
    console.log(
      "Đã thêm loại (brand) mới từ dữ liệu sản phẩm:",
      Array.from(brandSet)
    );
  }

  return typesArray;
}

// Migrate existing products in localStorage so their category ids align
// with known product types.
function migrateStoredProductCategories() {
  const types = _getTypesSync();
  if (!types || types.length === 0) return;

  const current = _getProductsSync();
  if (!current || current.length === 0) return;

  const normalized = normalizeProductCategories(current, types);

  // Detect change
  const changed = JSON.stringify(normalized) !== JSON.stringify(current);
  if (changed) {
    _updateLocalStorageProducts(normalized);
    console.log(
      "Đã migrate category của sản phẩm trong Local Storage để match types."
    );
  }
}

// Always attempt to migrate stored product categories to match available types
// NOTE: migration will be called from initializeData after types are ensured.
migrateStoredProductCategories();
