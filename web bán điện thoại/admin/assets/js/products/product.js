// product.js
export class Product {
  constructor(
    id = null,
    name = "",
    brand = "",
    price = 0,
    image = "",
    description = "",
    specs = [],
    colors = [],
    ramStorageOptions = []
  ) {
    this.id = id || Date.now();
    this.name = name;
    this.brand = brand;
    this.price = price;
    this.image = image;
    this.description = description;
    this.specs = specs;
    this.colors = colors;
    this.ramStorageOptions = ramStorageOptions;
  }

  static async fromFormData(formData) {
    // Xử lý hình ảnh chính - chỉ lưu file nếu có file mới
    const mainFile = formData.get("image");
    let mainImage =
      mainFile instanceof File && mainFile.size > 0
        ? mainFile // Giữ nguyên File object, sẽ được xử lý bởi normalizeImagePath
        : undefined; // undefined để biết là không có file mới

    // Xử lý specs dạng mảng
    const specs = formData
      .get("specs")
      .split("\n")
      .filter((spec) => spec.trim() !== "");

    // Xử lý colors
    const colorNames = formData.getAll("colorName");
    const colorThumbnails = formData.getAll("colorThumbnail");

    const colors = colorNames.map((name, index) => {
      const thumbnailFile = colorThumbnails[index];
      return {
        name: name,
        // Giữ nguyên thumbnail cũ nếu không có file mới
        thumbnail:
          thumbnailFile instanceof File && thumbnailFile.size > 0
            ? thumbnailFile // file mới sẽ được xử lý bởi normalizeImagePath
            : undefined, // undefined để biết là giữ ảnh cũ
        bigImage: undefined, // để giữ nguyên bigImage cũ
      };
    });

    // Xử lý RAM/Storage options
    const ramOptions = formData.getAll("ramOption");
    const ramPrices = formData.getAll("ramPrice");
    const ramStorageOptions = ramOptions.map((option, index) => ({
      name: option,
      price: parseFloat(ramPrices[index]),
    }));

    return new Product(
      null,
      formData.get("name"),
      formData.get("brand"),
      parseFloat(formData.get("price")),
      mainImage,
      formData.get("description"),
      specs,
      colors,
      ramStorageOptions
    );
  }

  static fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}
