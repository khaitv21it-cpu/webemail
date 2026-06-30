function productImg(num) {
  return 'images/products/' + num + '.png';
}

const PRODUCTS = [
  {
    id: 1,
    name: "Kem Nền Bắt Sáng Che Phủ Siêu Nhẹ",
    category: "Trang điểm mặt",
    badge: "Bán chạy",
    shortDesc: "Lớp nền mịn màng, bắt sáng tự nhiên — 35ml.",
    price: 289000,
    oldPrice: 339000,
    image: productImg(1),
    description: "Kem Nền Maybelline Bắt Sáng Che Phủ Siêu Nhẹ 35ml giúp tạo lớp nền mịn màng, tự nhiên với hiệu ứng bắt sáng, mang đến làn da căng bóng và rạng rỡ. Kết cấu mỏng nhẹ, dễ tán, không gây nặng mặt.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Dung tích": "35ml",
      "Loại da": "Mọi loại da",
      "Độ che phủ": "Trung bình đến cao",
      "Hiệu ứng": "Bắt sáng, căng bóng"
    },
    usage: "Chấm lên khuôn mặt, tán đều bằng cọ hoặc mút trang điểm từ trong ra ngoài."
  },
  {
    id: 2,
    name: "Phấn Phủ Mịn Da Kiềm Dầu Chống Nắng",
    category: "Trang điểm mặt",
    badge: null,
    shortDesc: "Cố định lớp nền, kiềm dầu & chống nắng — 6g.",
    price: 199000,
    oldPrice: 249000,
    image: productImg(2),
    description: "Phấn Phủ Maybelline Mịn Da Kiềm Dầu Chống Nắng 6g cố định lớp nền, kiểm soát bã nhờn, hạn chế bóng dầu. Hộp nhỏ gọn kèm bông phấn và gương.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Khối lượng": "6g",
      "Loại da": "Da dầu, hỗn hợp",
      "Công dụng": "Kiềm dầu, chống nắng"
    },
    usage: "Dùng bông phấn phủ đều lên mặt sau bước kem nền."
  },
  {
    id: 3,
    name: "Phấn Má Hồng Fit Me Mono Blush",
    category: "Trang điểm mặt",
    badge: "Mới",
    shortDesc: "Má hồng tự nhiên, dễ tán — 4.5g.",
    price: 179000,
    oldPrice: 219000,
    image: productImg(3),
    description: "Phấn Má Hồng Fit Me Mono Blush mang đến đôi má ửng hồng tự nhiên. Chất phấn mịn, lên màu chuẩn, điều chỉnh độ đậm nhạt dễ dàng.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Khối lượng": "4.5g",
      "Kết cấu": "Phấn nén mịn"
    },
    usage: "Dùng cọ má hồng tán nhẹ lên gò má theo chuyển động tròn."
  },
  {
    id: 4,
    name: "Bảng Màu Nâu Mắt The Nudes Palette",
    category: "Trang điểm mắt",
    badge: "Bán chạy",
    shortDesc: "9.6g — nhiều tông nâu từ nhạt đến đậm.",
    price: 349000,
    oldPrice: 399000,
    image: productImg(4),
    description: "Bảng phấn mắt The Nudes gồm nhiều tông nâu, phù hợp trang điểm hằng ngày và dự tiệc. Chất phấn mịn, bám màu tốt, ít rơi bột.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Khối lượng": "9.6g",
      "Loại": "Bảng phấn mắt nén"
    },
    usage: "Màu nhạt làm nền, màu đậm cho góc mắt, phối hợp tạo chiều sâu."
  },
  {
    id: 5,
    name: "Chuốt Chân Mày Brow Drama 12H",
    category: "Trang điểm mắt",
    badge: null,
    shortDesc: "Định hình & tạo màu chân mày — giữ nếp 12h.",
    price: 159000,
    oldPrice: 189000,
    image: productImg(5),
    description: "Brow Drama 12H giúp định hình và tạo màu chân mày tự nhiên. Gel màu bám tốt, giữ nếp 12 giờ, đầu cọ dễ sử dụng.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Màu": "Nâu",
      "Kết cấu": "Gel màu"
    },
    usage: "Chải theo chiều lông sợi chân mày từ đầu đến đuôi."
  },
  {
    id: 6,
    name: "Mascara The Colossal Volume Chống Nước",
    category: "Trang điểm mắt",
    badge: "Bán chạy",
    shortDesc: "Mi dày, cong tơi — chống thấm nước.",
    price: 219000,
    oldPrice: 259000,
    image: productImg(6),
    description: "Mascara The Colossal Volume tạo hàng mi dày, cong và tơi tự nhiên. Công thức chống thấm nước, hạn chế lem trôi suốt ngày.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Màu": "Đen",
      "Công dụng": "Chống nước, tơi mi"
    },
    usage: "Chuốt mi từ gốc đến ngọn theo chuyển động zigzag."
  },
  {
    id: 7,
    name: "Son Kem Lì Sensational Liquid Matte",
    category: "Son môi",
    badge: null,
    shortDesc: "Son kem lì mềm mịn, lên màu chuẩn — 7ml.",
    price: 169000,
    oldPrice: 199000,
    image: productImg(7),
    description: "Son kem lì Sensational Liquid Matte mang đến đôi môi mềm mịn, lên màu chuẩn ngay lần thoa đầu. Bám màu tốt, không nặng môi.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Dung tích": "7ml",
      "Kết cấu": "Kem lỏng lì"
    },
    usage: "Thoa từ lòng môi ra viền môi bằng đầu cọ."
  },
  {
    id: 8,
    name: "Son SuperStay Matte Ink",
    category: "Son môi",
    badge: "Bán chạy",
    shortDesc: "Bám màu 16 giờ, chống lem — 5ml.",
    price: 249000,
    oldPrice: 289000,
    image: productImg(8),
    description: "Son SuperStay Matte Ink bám màu lên đến 16 giờ, chống lem trôi hiệu quả. Chất son mềm mịn, đầu cọ hình mũi tên dễ viền môi.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Dung tích": "5ml",
      "Độ bền": "Lên đến 16 giờ"
    },
    usage: "Thoa lên môi, đợi vài giây để son khô hoàn toàn."
  },
  {
    id: 9,
    name: "[Mini] Nước Tẩy Trang Mắt Môi",
    category: "Chăm sóc da",
    badge: "Mini",
    shortDesc: "Tẩy trang mắt môi, kể cả chống nước — 40ml.",
    price: 89000,
    oldPrice: 109000,
    image: productImg(9),
    description: "Nước tẩy trang chuyên dụng vùng mắt và môi. Công thức hai lớp dầu-nước hòa tan mascara và son lì. Dung tích mini tiện mang theo.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Dung tích": "40ml",
      "Loại": "Tẩy trang mắt môi"
    },
    usage: "Lắc đều, thấm bông tẩy trang, đặt lên mắt/môi vài giây rồi lau nhẹ."
  },
  {
    id: 10,
    name: "Kem Lót Baby Skin Pore Eraser",
    category: "Trang điểm mặt",
    badge: "Yêu thích",
    shortDesc: "Se lỗ chân lông, lớp nền mịn màng.",
    price: 189000,
    oldPrice: 229000,
    image: productImg(10),
    description: "Kem lót Baby Skin Pore Eraser tạo lớp nền mịn trước khi trang điểm. Gel trong suốt se lỗ chân lông, giúp kem nền bám lâu hơn.",
    specs: {
      "Thương hiệu": "Maybelline New York",
      "Kết cấu": "Gel trong suốt",
      "Loại da": "Da dầu, hỗn hợp"
    },
    usage: "Thoa lượng nhỏ lên vùng cần se lỗ chân lông trước kem nền."
  }
];

const BESTSELLER_IDS = [1, 6, 8, 4, 10];

function formatPrice(amount) {
  return amount.toLocaleString('vi-VN') + 'đ';
}

function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}
