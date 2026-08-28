/**
 * ============================================================================
 * FILE CẤU HÌNH THÔNG TIN SINH NHẬT (BIRTHDAY CONFIG)
 * ============================================================================
 * - Tổng cộng 12 ảnh định dạng .png:
 *   + 6 ảnh ở phần Hero (3 ảnh bên trái, 3 ảnh bên phải): hero-1.png -> hero-6.png
 *   + 6 ảnh ở phần Kỷ niệm (Memory Gallery bên dưới): memory-1.png -> memory-6.png
 * - Bạn có thể dễ dàng thay đổi tên, ngày sinh, lời chúc và ảnh tại đây!
 */

export interface BirthdayPhoto {
  id: number;
  src: string;
  caption: string;
  date?: string;
  tag?: string;
}

export interface BirthdayConfig {
  // Thông tin người nhận
  recipient: {
    name: string;          // Tên người bạn
    nickname: string;      // Biệt danh
    birthDate: string;     // Ngày sinh (vd: "28 Tháng 08")
    ageBadge?: string;     // Badge tuổi
  };

  // Tiêu đề & phụ đề phần Hero
  hero: {
    greeting: string;      // "Happy Birthday"
    subtitle: string;      // Lời chúc ngắn
    scrollHint: string;    // Gợi ý cuộn chuột
  };

  // Màn hình chờ (Intro Overlay)
  intro: {
    title: string;
    buttonText: string;
    hintText: string;
  };

  // 6 ảnh trôi nổi ở phần Hero (3 ảnh bên trái, 3 ảnh bên phải)
  heroPhotos: BirthdayPhoto[];

  // 6 ảnh ở phần Thư viện Kỷ niệm bên dưới (Memory Gallery)
  memoryPhotos: BirthdayPhoto[];

  // Phần Hộp quà & Thư tay bí mật
  giftSection: {
    title: string;
    subtitle: string;
    boxHint: string;
    letterTitle: string;
    letterParagraphs: string[];
    signature: string;
  };

  // Phần Kết & Nút chúc lại
  outro: {
    title: string;
    message: string;
    replayButtonText: string;
    floatingTags: string[];
  };
}

export const birthdayConfig: BirthdayConfig = {
  recipient: {
    name: "Thanh Hương",
    nickname: "Nấm",
    birthDate: "29 Tháng 08",
    ageBadge: "Tuổi mới rạng ngời ✨",
  },

  intro: {
    title: "Có một món quà đặc biệt dành riêng cho cậu...",
    buttonText: "Chạm để mở quà 🎁",
    hintText: "Nhấn vào đây để khám phá bất ngờ",
  },

  hero: {
    greeting: "Happy Birthday",
    subtitle: "Một ngày sinh nhật thật ngọt ngào, ngập tràn niềm vui, nụ cười và luôn được yêu thương trọn vẹn nhất! 🌸",
    scrollHint: "Cuộn xuống đi kakaka 💖",
  },

  // 6 ẢNH Ở HERO (3 ảnh bên trái, 3 ảnh bên phải)
  heroPhotos: [
    // === 3 ẢNH BÊN TRÁI ===
    {
      id: 1,
      src: "/images/hero-1.png",
      caption: "Áo xanh bĩu môi 🎂",
      date: "Bên trái - Trên",
      tag: "Sweet Cake",
    },
    {
      id: 2,
      src: "/images/hero-2.png",
      caption: "Mái ngố chống cằm 🌸",
      date: "Bên trái - Giữa",
      tag: "Beautiful Smile",
    },
    {
      id: 3,
      src: "/images/hero-3.png",
      caption: "Hôn hoa 🍃",
      date: "Bên trái - Dưới",
      tag: "Sunny Days",
    },

    // === 3 ẢNH BÊN PHẢI ===
    {
      id: 4,
      src: "/images/hero-4.png",
      caption: "Bĩu môi nhưng áo trắng 📸",
      date: "Bên phải - Trên",
      tag: "Memories",
    },
    {
      id: 5,
      src: "/images/hero-5.png",
      caption: "Áo trắng và kẹo mút 🎁",
      date: "Bên phải - Giữa",
      tag: "Special Gift",
    },
    {
      id: 6,
      src: "/images/hero-6.png",
      caption: "Bĩu môi nhưng oke ✨",
      date: "Bên phải - Dưới",
      tag: "Sparkle Time",
    },
  ],

  // 6 ẢNH KHÁC NHAU Ở THƯ VIỆN KỶ NIỆM BÊN DƯỚI (MEMORY GALLERY)
  memoryPhotos: [
    {
      id: 7,
      src: "/images/memory-1.png",
      caption: "Tách cafe ấm áp và hoa tulip hồng ☕",
      date: "Kỷ niệm 01",
      tag: "Morning Vibe",
    },
    {
      id: 8,
      src: "/images/memory-2.png",
      caption: "Tiếng cười rộn rã cùng bạn bè 🎉",
      date: "Kỷ niệm 02",
      tag: "Best Friends",
    },
    {
      id: 9,
      src: "/images/memory-3.png",
      caption: "Tiệm hoa ngát hương rực rỡ nắng vàng 💐",
      date: "Kỷ niệm 03",
      tag: "Flower Lover",
    },
    {
      id: 10,
      src: "/images/memory-4.png",
      caption: "Hoàng hôn lãng mạn bên bờ biển dịu êm 🌅",
      date: "Kỷ niệm 04",
      tag: "Sunset Beach",
    },
    {
      id: 11,
      src: "/images/memory-5.png",
      caption: "Bánh dâu tây trái tim ngọt ngào 🍓",
      date: "Kỷ niệm 05",
      tag: "Sweet Dessert",
    },
    {
      id: 12,
      src: "/images/memory-6.png",
      caption: "Lọ đèn đom đóm chứa chan lời chúc 💌",
      date: "Kỷ niệm 06",
      tag: "Pure Wishes",
    },
  ],

  giftSection: {
    title: "Thấy hộp quà không bấm vô đi",
    subtitle: "Bấm đi đọc gì ở đây nữa :)) ✨",
    boxHint: "Chạm vào hộp quà để mở 🎁",
    letterTitle: "Đù mở rồi đó à không biết chúc chi cả :)) chờ xí suy nghĩ✨",
    letterParagraphs: [
      "Chúc mừng sinh nhật nha ",
      "Bước sang tuổi mới, chúc Thanh Hương luôn luôn xinh đẹp, rạng rỡ và giữ mãi nụ cười tỏa nắng trên môi.",
      "Mau giàu dắt F5 đi du lịch. ",
      "Chúc luôn không gặp áp lực trong cuộc sống  ",
      "Không nghĩ ra được gì để chúc nữa cả",
      "Happy Birthday to you! Chúc cho tuổi mới của Thanh Hương thật rực rỡ và hạnh phúc trọn vẹn! 🎂🎉💖",
    ],
    signature: "From: QNhat",
  },

  outro: {
    title: "Một Ngày Sinh Nhật Trọn Vẹn 💖",
    message: "Hy vọng món quà nhỏ này mang lại cho cậu một nụ cười thật tươi trong ngày hôm nay!",
    replayButtonText: "🎂 Chúc lại lần nữa ✨",
    floatingTags: [
      "Xinh Đẹp 🌸",
      "Hạnh Phúc 💕",
      "May Mắn 🍀",
      "Thành Công 🌟",
      "Bình An 🕊️",
      "Luôn Rực Rỡ ✨",
    ],
  },
};
