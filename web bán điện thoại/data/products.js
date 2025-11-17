export const products = [
  // Apple (10 sản phẩm)
  {
    id: 1,
    name: "iPhone 14",
    brand: "Apple",
    price: 20000000,
    image: "../data/img/ip14tim.jpg",
    description:
      "iPhone 14 với chip A15 Bionic mạnh mẽ, hệ thống camera kép 12MP đột phá cho ảnh thiếu sáng ấn tượng. Màn hình Super Retina XDR 6.1 inch siêu nét và tính năng Phát Hiện Va Chạm an toàn.",
    specs: [
      "Màn hình: Super Retina XDR OLED 6.1 inch",
      "Chip: Apple A15 Bionic",
      "RAM: 6GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 3279 mAh, sạc nhanh 20W",
    ],
    colors: [
      {
        name: "Tím Nhạt",
        thumbnail: "../data/img/ip14tim.jpg",
        bigImage: "../data/img/ip14tim.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/ip14den.jpg",
        bigImage: "../data/img/ip14den.jpg",
      },
      {
        name: "Trắng",
        thumbnail: "../data/img/ip14trang.jpg",
        bigImage: "../data/img/ip14trang.jpg",
      },
      {
        name: "Đỏ",
        thumbnail: "../data/img/ip14do.jpg",
        bigImage: "../data/img/ip14do.jpg",
      },
      {
        name: "Xanh",
        thumbnail: "../data/img/ip14xanh.jpg",
        bigImage: "../data/img/ip14xanh.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "6GB/128GB", price: 20000000 },
      { name: "6GB/256GB", price: 21500000 },
      { name: "6GB/512GB", price: 23000000 },
    ],
  },
  {
    id: 2,
    name: "iPhone 14 Pro",
    brand: "Apple",
    price: 27000000,
    image: "../data/img/14proden.jpg",
    description:
      "Trải nghiệm Dynamic Island hoàn toàn mới trên iPhone 14 Pro. Chip A16 Bionic siêu tốc, camera chính 48MP lần đầu tiên xuất hiện, và màn hình ProMotion 120Hz Always-On.",
    specs: [
      "Màn hình: LTPO Super Retina XDR OLED 6.1 inch, 120Hz",
      "Chip: Apple A16 Bionic",
      "RAM: 6GB",
      "Camera sau: 48MP (chính) + 12MP (tele) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Tính năng: Dynamic Island, Always-On Display",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/14proden.jpg",
        bigImage: "../data/img/14proden.jpg",
      },
      {
        name: "Bạc",
        thumbnail: "../data/img/14probac.jpg",
        bigImage: "../data/img/14probac.jpg",
      },
      {
        name: "Tím Đậm",
        thumbnail: "../data/img/14protim.jpg",
        bigImage: "../data/img/14protim.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "6GB/256GB", price: 27000000 },
      { name: "6GB/512GB", price: 30000000 },
      { name: "6GB/1TB", price: 33500000 },
    ],
  },
  {
    id: 3,
    name: "iPhone 13",
    brand: "Apple",
    price: 17000000,
    image: "../data/img/13hong.jpg",
    description:
      "Hiệu năng vượt trội với chip A15 Bionic. Camera kép xếp chéo 12MP hỗ trợ Chế độ Điện ảnh (Cinematic Mode) độc đáo. Màn hình Super Retina XDR sáng hơn và tiết kiệm pin hơn.",
    specs: [
      "Màn hình: Super Retina XDR OLED 6.1 inch",
      "Chip: Apple A15 Bionic",
      "RAM: 4GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 3240 mAh",
    ],
    colors: [
      {
        name: "Hồng",
        thumbnail: "../data/img/13hong.jpg",
        bigImage: "../data/img/13hong.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/13den.jpg",
        bigImage: "../data/img/13den.jpg",
      },
      {
        name: "Trắng",
        thumbnail: "../data/img/13trang.jpg",
        bigImage: "../data/img/13trang.jpg",
      },
      {
        name: "Xanh Lá",
        thumbnail: "../data/img/13xanhla.jpg",
        bigImage: "../data/img/13xanhla.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/128GB", price: 17000000 },
      { name: "4GB/256GB", price: 18500000 },
    ],
  },
  {
    id: 4,
    name: "iPhone SE 2022",
    brand: "Apple",
    price: 12000000,
    image: "../data/img/ipseden.jpg",
    description:
      "Sức mạnh đáng kinh ngạc trong một thiết kế nhỏ gọn. Trang bị chip A15 Bionic (giống iPhone 13), hỗ trợ 5G và camera 12MP thông minh với Smart HDR 4. Nút Home Touch ID quen thuộc.",
    specs: [
      "Màn hình: Retina IPS LCD 4.7 inch",
      "Chip: Apple A15 Bionic",
      "RAM: 4GB",
      "Camera sau: 12MP",
      "Camera trước: 7MP",
      "Tính năng: 5G, Touch ID",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/ipseden.jpg",
        bigImage: "../data/img/ipseden.jpg",
      },
      {
        name: "Trắng",
        thumbnail: "../data/img/ipsetrang.jpg",
        bigImage: "../data/img/ipsetrang.jpg",
      },
      {
        name: "Đỏ",
        thumbnail: "../data/img/ipsedo.jpg",
        bigImage: "../data/img/ipsedo.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/64GB", price: 12000000 },
      { name: "4GB/128GB", price: 13000000 },
    ],
  },
  {
    id: 5,
    name: "iPhone 12",
    brand: "Apple",
    price: 15000000,
    image: "../data/img/ip12tim.jpg",
    description:
      "Thiết kế khung viền vuông vức hoài cổ. Màn hình Super Retina XDR OLED tuyệt đẹp. Chip A14 Bionic và hỗ trợ 5G đầu tiên, cùng hệ thống camera kép chụp đêm ấn tượng.",
    specs: [
      "Màn hình: Super Retina XDR OLED 6.1 inch",
      "Chip: Apple A14 Bionic",
      "RAM: 4GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 2815 mAh",
    ],
    colors: [
      {
        name: "Tím",
        thumbnail: "../data/img/ip12tim.jpg",
        bigImage: "../data/img/ip12tim.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/ip12den.jpg",
        bigImage: "../data/img/ip12den.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/64GB", price: 14500000 },
      { name: "4GB/128GB", price: 15500000 },
      { name: "4GB/256GB", price: 16500000 },
    ],
  },
  {
    id: 16,
    name: "iPhone 14 Plus",
    brand: "Apple",
    price: 22000000,
    image: "../data/img/14plustim.jpg",
    description:
      "Thời lượng pin tốt nhất từ trước đến nay trên iPhone. Màn hình Super Retina XDR 6.7 inch siêu lớn. Chip A15 Bionic và camera 12MP cải tiến, cho bạn trải nghiệm xem phim và chơi game bất tận.",
    specs: [
      "Màn hình: Super Retina XDR OLED 6.7 inch",
      "Chip: Apple A15 Bionic",
      "RAM: 6GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 4323 mAh",
    ],
    colors: [
      {
        name: "Tím",
        thumbnail: "../data/img/14plustim.jpg",
        bigImage: "../data/img/14plustim.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/14plusden.jpg",
        bigImage: "../data/img/14plusden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "6GB/128GB", price: 22000000 },
      { name: "6GB/256GB", price: 23500000 },
      { name: "6GB/512GB", price: 25000000 },
    ],
  },
  {
    id: 17,
    name: "iPhone 13 mini",
    brand: "Apple",
    price: 16000000,
    image: "../data/img/13minihong.jpg",
    description:
      "Sức mạnh của iPhone 13 trong một thân hình nhỏ gọn hoàn hảo. Màn hình Super Retina XDR 5.4 inch. Chip A15 Bionic, camera kép 12MP và Chế độ Điện ảnh.",
    specs: [
      "Màn hình: Super Retina XDR OLED 5.4 inch",
      "Chip: Apple A15 Bionic",
      "RAM: 4GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 2438 mAh",
    ],
    colors: [
      {
        name: "Hồng",
        thumbnail: "../data/img/13minihong.jpg",
        bigImage: "../data/img/13minihong.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/13miniden.jpg",
        bigImage: "../data/img/13miniden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/128GB", price: 16000000 },
      { name: "4GB/256GB", price: 17500000 },
    ],
  },
  {
    id: 18,
    name: "iPhone 12 Pro Max",
    brand: "Apple",
    price: 19000000,
    image: "../data/img/12promaxvang.jpg",
    description:
      "Hệ thống camera Pro 12MP đỉnh cao với cảm biến LiDAR. Màn hình Super Retina XDR 6.7 inch. Chip A14 Bionic, hỗ trợ 5G và thiết kế thép không gỉ sang trọng.",
    specs: [
      "Màn hình: Super Retina XDR OLED 6.7 inch",
      "Chip: Apple A14 Bionic",
      "RAM: 6GB",
      "Camera sau: 12MP (chính) + 12MP (tele) + 12MP (siêu rộng) + Cảm biến LiDAR",
      "Camera trước: 12MP",
      "Pin: 3687 mAh",
    ],
    colors: [
      {
        name: "Vàng Gold",
        thumbnail: "../data/img/12promaxvang.jpg",
        bigImage: "../data/img/12promaxvang.jpg",
      },
      {
        name: "Bạc",
        thumbnail: "../data/img/12promaxbac.jpg",
        bigImage: "../data/img/12promaxbac.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "6GB/128GB", price: 19000000 },
      { name: "6GB/256GB", price: 20500000 },
      { name: "6GB/512GB", price: 22000000 },
    ],
  },
  {
    id: 19,
    name: "iPhone 11",
    brand: "Apple",
    price: 11000000,
    image: "../data/img/11tim.jpg",
    description:
      "Mẫu iPhone quốc dân với giá cả phải chăng. Chip A13 Bionic vẫn mượt mà. Camera kép 12MP với chế độ Chân dung và Ban đêm xuất sắc. Màn hình Liquid Retina 6.1 inch.",
    specs: [
      "Màn hình: Liquid Retina IPS LCD 6.1 inch",
      "Chip: Apple A13 Bionic",
      "RAM: 4GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Pin: 3110 mAh",
    ],
    colors: [
      {
        name: "Tím",
        thumbnail: "../data/img/11tim.jpg",
        bigImage: "../data/img/11tim.jpg",
      },
      {
        name: "Vàng",
        thumbnail: "../data/img/11vang.jpg",
        bigImage: "../data/img/11vang.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/64GB", price: 11000000 },
      { name: "4GB/128GB", price: 12000000 },
    ],
  },
  {
    id: 20,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 34000000,
    image: "../data/img/15promaxtitan.jpg",
    description:
      "Tuyệt tác từ Titan. Chip A17 Pro với hiệu năng đồ họa vô song. Camera 48MP và zoom quang 5x. Nút Tác vụ (Action Button) mới và cổng sạc USB-C lần đầu tiên xuất hiện.",
    specs: [
      "Màn hình: LTPO Super Retina XDR OLED 6.7 inch, 120Hz",
      "Chip: Apple A17 Pro",
      "RAM: 8GB",
      "Camera sau: 48MP (chính) + 12MP (tele 5x) + 12MP (siêu rộng)",
      "Camera trước: 12MP",
      "Tính năng: Dynamic Island, Khung Titan, Nút Tác Vụ, USB-C",
    ],
    colors: [
      {
        name: "Titan Tự Nhiên",
        thumbnail: "../data/img/15promaxtitan.jpg",
        bigImage: "../data/img/15promaxtitan.jpg",
      },
      {
        name: "Titan Đen",
        thumbnail: "../data/img/15promaxden.jpg",
        bigImage: "../data/img/15promaxden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 34000000 },
      { name: "8GB/512GB", price: 37000000 },
      { name: "8GB/1TB", price: 40000000 },
    ],
  },

  // Samsung (10 sản phẩm)
  {
    id: 6,
    name: "Galaxy S24",
    brand: "Samsung",
    price: 23000000,
    image: "../data/img/s24tim.jpg",
    description:
      "Mở đầu kỷ nguyên Galaxy AI. Trải nghiệm Khoanh vùng tìm kiếm (Circle to Search), trợ lý phiên dịch trực tiếp và camera 50MP Pro-grade. Khung viền Armor Aluminum cứng cáp.",
    specs: [
      "Màn hình: Dynamic AMOLED 2X 6.2 inch, 120Hz",
      "Chip: Exynos 2400 (hoặc Snapdragon 8 Gen 3 for Galaxy)",
      "RAM: 8GB",
      "Camera sau: 50MP (chính) + 10MP (tele 3x) + 12MP (siêu rộng)",
      "Tính năng: Galaxy AI",
      "Pin: 4000 mAh",
    ],
    colors: [
      {
        name: "Tím",
        thumbnail: "../data/img/s24tim.jpg",
        bigImage: "../data/img/s24tim.jpg",
      },
      {
        name: "Vàng",
        thumbnail: "../data/img/s24vang.jpg",
        bigImage: "../data/img/s24vang.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/s24den.jpg",
        bigImage: "../data/img/s24den.jpg",
      },
      {
        name: "Xám",
        thumbnail: "../data/img/s24xam.jpg",
        bigImage: "../data/img/s24xam.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 23000000 },
      { name: "8GB/512GB", price: 24500000 },
    ],
  },
  {
    id: 7,
    name: "Galaxy A55",
    brand: "Samsung",
    price: 10000000,
    image: "../data/img/a55xanh.jpg",
    description:
      "Thiết kế cao cấp với khung viền kim loại và mặt lưng kính. Camera 50MP OIS chụp đêm rõ nét. Chip Exynos 1480 mạnh mẽ và màn hình Super AMOLED 120Hz mượt mà.",
    specs: [
      "Màn hình: Super AMOLED 6.6 inch, 120Hz",
      "Chip: Exynos 1480",
      "RAM: 8GB",
      "Camera sau: 50MP (chính) + 12MP (siêu rộng) + 5MP (macro)",
      "Camera trước: 32MP",
      "Pin: 5000 mAh, sạc nhanh 25W",
    ],
    colors: [
      {
        name: "Xanh",
        thumbnail: "../data/img/a55xanh.jpg",
        bigImage: "../data/img/a55xanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/a55den.jpg",
        bigImage: "../data/img/a55den.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/128GB", price: 10000000 },
      { name: "8GB/256GB", price: 10990000 },
    ],
  },
  {
    id: 8,
    name: "Galaxy S23 Ultra",
    brand: "Samsung",
    price: 30000000,
    image: "../data/img/23ultraxanhreu.jpg",
    description:
      "Siêu phẩm 'Mắt Thần Bóng Đêm' với camera 200MP. Chip Snapdragon 8 Gen 2 for Galaxy tối ưu cho hiệu năng. Tích hợp bút S Pen cho công việc và sáng tạo. Thiết kế vuông vức, sang trọng.",
    specs: [
      "Màn hình: Dynamic AMOLED 2X 6.8 inch, 120Hz",
      "Chip: Snapdragon 8 Gen 2 for Galaxy",
      "RAM: 8GB/12GB",
      "Camera sau: 200MP (chính) + 10MP (tele 10x) + 10MP (tele 3x) + 12MP (siêu rộng)",
      "Tính năng: Tích hợp S Pen",
      "Pin: 5000 mAh",
    ],
    colors: [
      {
        name: "Xanh Rêu",
        thumbnail: "../data/img/23ultraxanhreu.jpg",
        bigImage: "../data/img/23ultraxanhreu.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/23ultraden.jpg",
        bigImage: "../data/img/23ultraden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 30000000 },
      { name: "12GB/512GB", price: 32500000 },
    ],
  },
  {
    id: 9,
    name: "Galaxy Z Flip 5",
    brand: "Samsung",
    price: 28000000,
    image: "../data/img/zflip5xanh.jpg",
    description:
      "Linh hoạt biến hóa với màn hình ngoài Flex Window 3.4 inch lớn nhất. Gập không kẽ hở với bản lề Flex mới. Chip Snapdragon 8 Gen 2 for Galaxy mạnh mẽ.",
    specs: [
      "Màn hình chính: Dynamic AMOLED 2X 6.7 inch, 120Hz",
      "Màn hình phụ: Super AMOLED 3.4 inch (Flex Window)",
      "Chip: Snapdragon 8 Gen 2 for Galaxy",
      "RAM: 8GB",
      "Camera sau: 12MP (chính) + 12MP (siêu rộng)",
      "Pin: 3700 mAh",
    ],
    colors: [
      {
        name: "Xanh Mint",
        thumbnail: "../data/img/zflip5xanh.jpg",
        bigImage: "../data/img/zflip5xanh.jpg",
      },
      {
        name: "Tím",
        thumbnail: "../data/img/zflip5tim.jpg",
        bigImage: "../data/img/zflip5tim.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 28000000 },
      { name: "8GB/512GB", price: 29990000 },
    ],
  },
  {
    id: 10,
    name: "Galaxy M14",
    brand: "Samsung",
    price: 5000000,
    image: "../data/img/m14xanh.jpg",
    description:
      "Mãnh thú pin 6000mAh. Tận hưởng giải trí không giới hạn với màn hình 6.6 inch Full HD+ sắc nét, tần số quét 90Hz mượt mà. Camera 50MP chụp ảnh chi tiết.",
    specs: [
      "Màn hình: PLS LCD 6.6 inch, 90Hz",
      "Chip: Exynos 1330",
      "RAM: 4GB",
      "Camera sau: 50MP (chính) + 2MP (macro) + 2MP (xóa phông)",
      "Camera trước: 13MP",
      "Pin: 6000 mAh, sạc nhanh 15W",
    ],
    colors: [
      {
        name: "Xanh",
        thumbnail: "../data/img/m14xanh.jpg",
        bigImage: "../data/img/m14xanh.jpg",
      },
      {
        name: "Bạc",
        thumbnail: "../data/img/m14bac.jpg",
        bigImage: "../data/img/m14bac.jpg",
      },
    ],
    ramStorageOptions: [{ name: "4GB/64GB", price: 5000000 }],
  },
  {
    id: 21,
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    price: 33000000,
    image: "../data/img/24ultraxam.jpg",
    description:
      "Tuyệt tác công nghệ với khung viền Titan lần đầu xuất hiện. Tích hợp bút S Pen và bộ xử lý Galaxy AI mạnh mẽ. Camera 200MP và zoom quang 5x 50MP đỉnh cao.",
    specs: [
      "Màn hình: Dynamic AMOLED 2X 6.8 inch, 120Hz",
      "Chip: Snapdragon 8 Gen 3 for Galaxy",
      "RAM: 12GB",
      "Camera sau: 200MP (chính) + 50MP (tele 5x) + 10MP (tele 3x) + 12MP (siêu rộng)",
      "Tính năng: Galaxy AI, Tích hợp S Pen, Khung Titan",
      "Pin: 5000 mAh",
    ],
    colors: [
      {
        name: "Xám Titan",
        thumbnail: "../data/img/24ultraxam.jpg",
        bigImage: "../data/img/24ultraxam.jpg",
      },
      {
        name: "Đen Titan",
        thumbnail: "../data/img/24ultraden.jpg",
        bigImage: "../data/img/24ultraden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "12GB/256GB", price: 33000000 },
      { name: "12GB/512GB", price: 36000000 },
      { name: "12GB/1TB", price: 39000000 },
    ],
  },
  {
    id: 22,
    name: "Galaxy Z Fold 5",
    brand: "Samsung",
    price: 40000000,
    image: "../data/img/zfold5xanh.jpg",
    description:
      "Trải nghiệm đa nhiệm như PC trên màn hình gập 7.6 inch. Gập không kẽ hở với bản lề Flex mới. Chip Snapdragon 8 Gen 2 for Galaxy và hỗ trợ bút S Pen Fold Edition.",
    specs: [
      "Màn hình chính: Dynamic AMOLED 2X 7.6 inch, 120Hz",
      "Màn hình phụ: Dynamic AMOLED 2X 6.2 inch, 120Hz",
      "Chip: Snapdragon 8 Gen 2 for Galaxy",
      "RAM: 12GB",
      "Camera sau: 50MP (chính) + 10MP (tele 3x) + 12MP (siêu rộng)",
      "Pin: 4400 mAh",
    ],
    colors: [
      {
        name: "Xanh Icy",
        thumbnail: "../data/img/zfold5xanh.jpg",
        bigImage: "../data/img/zfold5xanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/zfold5den.jpg",
        bigImage: "../data/img/zfold5den.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "12GB/256GB", price: 40000000 },
      { name: "12GB/512GB", price: 42990000 },
    ],
  },
  {
    id: 23,
    name: "Galaxy A35",
    brand: "Samsung",
    price: 8000000,
    image: "../data/img/a35xanh.jpg",
    description:
      "Thiết kế trẻ trung với mặt lưng kính bóng bẩy. Màn hình Super AMOLED 6.6 inch 120Hz. Camera 50MP OIS chống rung quang học. Chip Exynos 1380 ổn định.",
    specs: [
      "Màn hình: Super AMOLED 6.6 inch, 120Hz",
      "Chip: Exynos 1380",
      "RAM: 8GB",
      "Camera sau: 50MP (chính) + 8MP (siêu rộng) + 5MP (macro)",
      "Camera trước: 13MP",
      "Pin: 5000 mAh, sạc nhanh 25W",
    ],
    colors: [
      {
        name: "Xanh",
        thumbnail: "../data/img/a35xanh.jpg",
        bigImage: "../data/img/a35xanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/a35den.jpg",
        bigImage: "../data/img/a35den.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/128GB", price: 8000000 },
      { name: "8GB/256GB", price: 8990000 },
    ],
  },
  {
    id: 24,
    name: "Galaxy S23 FE",
    brand: "Samsung",
    price: 15000000,
    image: "../data/img/s23fexanh.jpg",
    description:
      "Fan Edition (FE) với tinh hoa của dòng S23. Camera 50MP cao cấp, chip Exynos 2200 mạnh mẽ. Thiết kế quen thuộc, bền bỉ và nhiều màu sắc trẻ trung.",
    specs: [
      "Màn hình: Dynamic AMOLED 2X 6.4 inch, 120Hz",
      "Chip: Exynos 2200",
      "RAM: 8GB",
      "Camera sau: 50MP (chính) + 8MP (tele 3x) + 12MP (siêu rộng)",
      "Camera trước: 10MP",
      "Pin: 4500 mAh, sạc nhanh 25W",
    ],
    colors: [
      {
        name: "Xanh",
        thumbnail: "../data/img/s23fexanh.jpg",
        bigImage: "../data/img/s23fexanh.jpg",
      },
      {
        name: "Tím",
        thumbnail: "../data/img/s23fetim.jpg",
        bigImage: "../data/img/s23fetim.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/128GB", price: 15000000 },
      { name: "8GB/256GB", price: 16500000 },
    ],
  },
  {
    id: 25,
    name: "Galaxy M34",
    brand: "Samsung",
    price: 7000000,
    image: "../data/img/m34xanh.jpg",
    description:
      "Pin 6000mAh siêu khủng. Màn hình Super AMOLED 6.5 inch 120Hz mượt mà. Camera 50MP OIS chống rung quang học, một nâng cấp đáng giá trong phân khúc.",
    specs: [
      "Màn hình: Super AMOLED 6.5 inch, 120Hz",
      "Chip: Exynos 1280",
      "RAM: 8GB",
      "Camera sau: 50MP (chính) + 8MP (siêu rộng) + 2MP (macro)",
      "Camera trước: 13MP",
      "Pin: 6000 mAh, sạc nhanh 25W",
    ],
    colors: [
      {
        name: "Xanh Đậm",
        thumbnail: "../data/img/m34xanh.jpg",
        bigImage: "../data/img/m34xanh.jpg",
      },
      {
        name: "Bạc",
        thumbnail: "../data/img/m34bac.jpg",
        bigImage: "../data/img/m34bac.jpg",
      },
    ],
    ramStorageOptions: [{ name: "8GB/128GB", price: 7000000 }],
  },

  // Xiaomi (10 sản phẩm)
  {
    id: 11,
    name: "Xiaomi 14",
    brand: "Xiaomi",
    price: 15000000,
    image: "../data/img/xiaomi14den.jpg",
    description:
      "Đỉnh cao thiết kế nhỏ gọn, hợp tác cùng Leica. Cụm camera Summilux danh tiếng mang lại chất lượng ảnh quang học vượt trội. Màn hình CrystalRes AMOLED 1.5K 120Hz.",
    specs: [
      "Màn hình: LTPO AMOLED 6.36 inch, 120Hz, 1.5K",
      "Chip: Snapdragon 8 Gen 3",
      "RAM: 12GB",
      "Camera sau: 50MP (chính Leica) + 50MP (tele Leica) + 50MP (siêu rộng Leica)",
      "Pin: 4610 mAh, sạc nhanh 90W",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/xiaomi14den.jpg",
        bigImage: "../data/img/xiaomi14den.jpg",
      },
      {
        name: "Trắng",
        thumbnail: "../data/img/xiaomi14trang.jpg",
        bigImage: "../data/img/xiaomi14trang.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "12GB/256GB", price: 15000000 },
      { name: "12GB/512GB", price: 16500000 },
    ],
  },
  {
    id: 12,
    name: "Redmi Note 13",
    brand: "Xiaomi",
    price: 7000000,
    image: "../data/img/redmi13den.jpg",
    description:
      "Thiết kế viền màn hình siêu mỏng, tần số quét 120Hz mượt mà. Camera 108MP siêu nét. Hiệu năng ổn định với chip Dimensity 6080 (hoặc Helio G99 tùy phiên bản).",
    specs: [
      "Màn hình: AMOLED 6.67 inch, 120Hz",
      "Chip: Helio G99 (4G) / Dimensity 6080 (5G)",
      "RAM: 8GB",
      "Camera sau: 108MP (chính) + 8MP (siêu rộng) + 2MP (macro)",
      "Pin: 5000 mAh, sạc nhanh 33W",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/redmi13den.jpg",
        bigImage: "../data/img/redmi13den.jpg",
      },
      {
        name: "Xanh",
        thumbnail: "../data/img/redmi13xanh.jpg",
        bigImage: "../data/img/redmi13xanh.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/128GB", price: 7000000 },
      { name: "8GB/256GB", price: 7800000 },
    ],
  },
  {
    id: 13,
    name: "Xiaomi 13 Ultra",
    brand: "Xiaomi",
    price: 23000000,
    image: "../data/img/xiaomi13ultraxanh.jpg",
    description:
      "Tuyệt tác camera hợp tác cùng Leica với 4 camera 50MP và ống kính Summicron. Cảm biến 1 inch IMX989. Chip Snapdragon 8 Gen 2. Màn hình 2K+ 120Hz siêu sáng.",
    specs: [
      "Màn hình: LTPO AMOLED 6.73 inch, 120Hz, 2K+",
      "Chip: Snapdragon 8 Gen 2",
      "RAM: 12GB",
      "Camera sau: 50MP (chính 1 inch) + 50MP (tele 3.2x) + 50MP (tele 5x) + 50MP (siêu rộng)",
      "Pin: 5000 mAh, sạc nhanh 90W",
    ],
    colors: [
      {
        name: "Xanh Olive",
        thumbnail: "../data/img/xiaomi13ultraxanh.jpg",
        bigImage: "../data/img/xiaomi13ultraxanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/xiaomi13ultraden.jpg",
        bigImage: "../data/img/xiaomi13ultraden.jpg",
      },
    ],
    ramStorageOptions: [{ name: "12GB/512GB", price: 23000000 }],
  },
  {
    id: 14,
    name: "Poco F5",
    brand: "Xiaomi",
    price: 9000000,
    image: "../data/img/pocof5den.jpg",
    description:
      "Quái vật hiệu năng tầm trung với chip Snapdragon 7+ Gen 2 cực mạnh. Màn hình 12-bit AMOLED 120Hz viền mỏng. Camera 64MP OIS và sạc nhanh 67W.",
    specs: [
      "Màn hình: AMOLED 6.67 inch, 120Hz",
      "Chip: Snapdragon 7+ Gen 2",
      "RAM: 8GB/12GB",
      "Camera sau: 64MP (chính) + 8MP (siêu rộng) + 2MP (macro)",
      "Pin: 5000 mAh, sạc nhanh 67W",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/pocof5den.jpg",
        bigImage: "../data/img/pocof5den.jpg",
      },
      {
        name: "Xanh",
        thumbnail: "../data/img/pocof5xanh.jpg",
        bigImage: "../data/img/pocof5xanh.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 9000000 },
      { name: "12GB/256GB", price: 9800000 },
    ],
  },
  {
    id: 15,
    name: "Redmi 12C",
    brand: "Xiaomi",
    price: 3500000,
    image: "../data/img/redmi12cden.jpg",
    description:
      "Lựa chọn giá rẻ với hiệu năng tốt. Chip MediaTek Helio G85 tối ưu cho tác vụ cơ bản. Màn hình lớn 6.71 inch và pin 5000mAh bền bỉ.",
    specs: [
      "Màn hình: IPS LCD 6.71 inch",
      "Chip: MediaTek Helio G85",
      "RAM: 4GB",
      "Camera sau: 50MP (chính)",
      "Camera trước: 5MP",
      "Pin: 5000 mAh",
    ],
    colors: [
      {
        name: "Đen",
        thumbnail: "../data/img/redmi12cden.jpg",
        bigImage: "../data/img/redmi12cden.jpg",
      },
      {
        name: "Xanh",
        thumbnail: "../data/img/redmi12cxanh.jpg",
        bigImage: "../data/img/redmi12cxanh.jpg",
      },
    ],
    ramStorageOptions: [{ name: "4GB/64GB", price: 3500000 }],
  },
  {
    id: 26,
    name: "Xiaomi 14 Pro",
    brand: "Xiaomi",
    price: 19000000,
    image: "../data/img/xiaomi14protitan.jpg",
    description:
      "Bản Pro cao cấp với khung viền Titan. Màn hình 2K AMOLED 120Hz siêu nét. Chip Snapdragon 8 Gen 3 và hệ thống camera Leica Summilux với khẩu độ thay đổi được.",
    specs: [
      "Màn hình: LTPO AMOLED 6.73 inch, 120Hz, 2K+",
      "Chip: Snapdragon 8 Gen 3",
      "RAM: 12GB/16GB",
      "Camera sau: 50MP (chính, khẩu độ thay đổi) + 50MP (tele) + 50MP (siêu rộng)",
      "Pin: 4880 mAh, sạc nhanh 120W",
    ],
    colors: [
      {
        name: "Titan",
        thumbnail: "../data/img/xiaomi14protitan.jpg",
        bigImage: "../data/img/xiaomi14protitan.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/xiaomi14proden.jpg",
        bigImage: "../data/img/xiaomi14proden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "12GB/256GB", price: 19000000 },
      { name: "16GB/512GB", price: 21000000 },
    ],
  },
  {
    id: 27,
    name: "Redmi Note 13 Pro",
    brand: "Xiaomi",
    price: 9000000,
    image: "../data/img/redminote13protim.jpg",
    description:
      "Camera 200MP siêu phân giải OIS trong phân khúc tầm trung. Màn hình AMOLED 1.5K 120Hz. Chip Snapdragon 7s Gen 2 mạnh mẽ và sạc nhanh 67W.",
    specs: [
      "Màn hình: AMOLED 6.67 inch, 120Hz, 1.5K",
      "Chip: Snapdragon 7s Gen 2",
      "RAM: 8GB/12GB",
      "Camera sau: 200MP (chính) + 8MP (siêu rộng) + 2MP (macro)",
      "Pin: 5100 mAh, sạc nhanh 67W",
    ],
    colors: [
      {
        name: "Tím",
        thumbnail: "../data/img/redminote13protim.jpg",
        bigImage: "../data/img/redminote13protim.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/redminote13proden.jpg",
        bigImage: "../data/img/redminote13proden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 9000000 },
      { name: "12GB/512GB", price: 10500000 },
    ],
  },
  {
    id: 28,
    name: "Poco X6 Pro",
    brand: "Xiaomi",
    price: 10000000,
    image: "../data/img/pocox6provang.jpg",
    description:
      "Vua hiệu năng gaming tầm trung. Chip Dimensity 8300-Ultra siêu mạnh. Màn hình CrystalRes Flow AMOLED 120Hz và sạc nhanh 67W cho trải nghiệm chơi game mượt mà.",
    specs: [
      "Màn hình: Flow AMOLED 6.67 inch, 120Hz, 1.5K",
      "Chip: MediaTek Dimensity 8300-Ultra",
      "RAM: 8GB/12GB",
      "Camera sau: 64MP (chính) + 8MP (siêu rộng) + 2MP (macro)",
      "Pin: 5000 mAh, sạc nhanh 67W",
    ],
    colors: [
      {
        name: "Vàng",
        thumbnail: "../data/img/pocox6provang.jpg",
        bigImage: "../data/img/pocox6provang.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/pocox6proden.jpg",
        bigImage: "../data/img/pocox6proden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 10000000 },
      { name: "12GB/512GB", price: 11200000 },
    ],
  },
  {
    id: 29,
    name: "Xiaomi 13T",
    brand: "Xiaomi",
    price: 12000000,
    image: "../data/img/xiaomi13txanh.jpg",
    description:
      "Trải nghiệm camera Leica trong tầm giá dễ tiếp cận. Chip Dimensity 8200-Ultra. Màn hình 144Hz CrystalRes AMOLED. Kháng nước IP68 bền bỉ.",
    specs: [
      "Màn hình: AMOLED 6.67 inch, 144Hz",
      "Chip: MediaTek Dimensity 8200-Ultra",
      "RAM: 8GB/12GB",
      "Camera sau: 50MP (chính Leica) + 50MP (tele) + 12MP (siêu rộng)",
      "Pin: 5000 mAh, sạc nhanh 67W",
    ],
    colors: [
      {
        name: "Xanh Lá",
        thumbnail: "../data/img/xiaomi13txanh.jpg",
        bigImage: "../data/img/xiaomi13txanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/xiaomi13tden.jpg",
        bigImage: "../data/img/xiaomi13tden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "8GB/256GB", price: 12000000 },
      { name: "12GB/256GB", price: 12990000 },
    ],
  },
  {
    id: 30,
    name: "Redmi 13C",
    brand: "Xiaomi",
    price: 4000000,
    image: "../data/img/redmi13cxanh.jpg",
    description:
      "Nâng cấp nhẹ so với 12C. Màn hình LCD 6.74 inch với tần số quét 90Hz mượt mà hơn. Camera 50MP. Chip Helio G85 và pin 5000mAh.",
    specs: [
      "Màn hình: IPS LCD 6.74 inch, 90Hz",
      "Chip: MediaTek Helio G85",
      "RAM: 4GB/6GB",
      "Camera sau: 50MP (chính) + 2MP (macro)",
      "Camera trước: 8MP",
      "Pin: 5000 mAh, sạc 18W",
    ],
    colors: [
      {
        name: "Xanh",
        thumbnail: "../data/img/redmi13cxanh.jpg",
        bigImage: "../data/img/redmi13cxanh.jpg",
      },
      {
        name: "Đen",
        thumbnail: "../data/img/redmi13cden.jpg",
        bigImage: "../data/img/redmi13cden.jpg",
      },
    ],
    ramStorageOptions: [
      { name: "4GB/128GB", price: 4000000 },
      { name: "6GB/128GB", price: 4300000 },
    ],
  },
];
