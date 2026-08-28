/**
 * ============================================================================
 * CẤU HÌNH TRANG BÍ MẬT "MOON" (MOON EASTER EGG CONFIG)
 * ============================================================================
 * - Mật khẩu mở khóa: 29082003
 * - 10 ảnh trôi nổi trong đêm trăng: moon-1.png -> moon-10.png (tự động fallback nếu chưa có)
 * - Video kỷ niệm bí mật: /videos/video.mp4
 */

export interface MoonPhoto {
  id: number;
  src: string;
  fallbackSrc: string;
  caption: string;
  date?: string;
  tag?: string;
  leftPercent: number;  // Vị trí ngang (%)
  topPercent: number;   // Vị trí dọc (px hoặc %)
  rotation: number;     // Góc nghiêng ban đầu (độ)
  floatDelay: number;   // Delay chuyển động
}

export interface MoonConfig {
  password: string;
  recipientName: string;
  moonGreeting: string;
  moonSubtitle: string;
  photos: MoonPhoto[];
  giftBox: {
    title: string;
    subtitle: string;
    letterTitle: string;
    letterParagraphs: string[];
    signature: string;
    videoPromptText: string;
    videoButtonText: string;
  };
  video: {
    src: string;
    title: string;
    description: string;
  };
}

export const moonConfig: MoonConfig = {
  // Mật khẩu bí mật để mở khóa trang Moon
  password: "29082003",

  recipientName: "Moon (Thanh Hương)",
  moonGreeting: "Sinh nhật vui vẻ nhé Moon 🌙✨",
  moonSubtitle: "Đáng lẽ trang này sẽ hoành tráng hơn trang đầu tiên nhưng mà không kịp nâng cấp rồi :)).",

  // 10 ảnh trôi nổi siêu cute trong không gian đêm trăng
  photos: [
    {
      id: 1,
      src: "/images/moon-1.png",
      fallbackSrc: "/images/moon-1.png",
      caption: "Hello Kitty & Trăng Khuyết 🎀🌙",
      date: "Cực kỳ đáng yêu",
      tag: "HelloKitty",
      leftPercent: 8,
      topPercent: 80,
      rotation: -6,
      floatDelay: 0,
    },
    {
      id: 2,
      src: "/images/moon-2.png",
      fallbackSrc: "/images/moon-2.png",
      caption: "Cinnamoroll Ước Nguyện ☁️✨",
      date: "Bồng bềnh mây sao",
      tag: "Cinnamoroll",
      leftPercent: 82,
      topPercent: 120,
      rotation: 5,
      floatDelay: 0.8,
    },
    {
      id: 3,
      src: "/images/moon-3.png",
      fallbackSrc: "/images/moon-3.png",
      caption: "Bánh Cá Taiyaki Kem Dâu 🐟🍦",
      date: "Ngọt ngào thơm phức",
      tag: "Taiyaki",
      leftPercent: 4,
      topPercent: 320,
      rotation: 4,
      floatDelay: 1.5,
    },
    {
      id: 4,
      src: "/images/moon-4.png",
      fallbackSrc: "/images/moon-4.png",
      caption: "Trà Sữa Túc Tắc Tea 🧋💖",
      date: "Full trân châu ngon xỉu",
      tag: "TucTacTea",
      leftPercent: 86,
      topPercent: 360,
      rotation: -5,
      floatDelay: 2.1,
    },
    {
      id: 5,
      src: "/images/moon-5.png",
      fallbackSrc: "/images/moon-5.png",
      caption: "Mặt Trăng Khuyết Say Giấc 🌙⭐",
      date: "Êm đềm ngủ ngoan",
      tag: "SweetMoon",
      leftPercent: 10,
      topPercent: 560,
      rotation: -3,
      floatDelay: 0.4,
    },
    {
      id: 6,
      src: "/images/moon-6.png",
      fallbackSrc: "/images/moon-6.png",
      caption: "Mặt Trời Tí Hon Rạng Rỡ ☀️🌈",
      date: "Tỏa nắng ấm áp",
      tag: "SunnyVibes",
      leftPercent: 84,
      topPercent: 600,
      rotation: 6,
      floatDelay: 1.8,
    },
    {
      id: 7,
      src: "/images/moon-7.png",
      fallbackSrc: "/images/moon-7.png",
      caption: "Kuromi & My Melody Sinh Nhật 🎂🎉",
      date: "Tiệc bánh dâu kem",
      tag: "SanrioParty",
      leftPercent: 6,
      topPercent: 800,
      rotation: 5,
      floatDelay: 1.2,
    },
    {
      id: 8,
      src: "/images/moon-8.png",
      fallbackSrc: "/images/moon-8.png",
      caption: "Capybara & Hoa Anh Đào 🍊🌸",
      date: "Thư thái chill chill",
      tag: "Capybara",
      leftPercent: 85,
      topPercent: 840,
      rotation: -4,
      floatDelay: 2.5,
    },
    {
      id: 9,
      src: "/images/moon-9.png",
      fallbackSrc: "/images/moon-9.png",
      caption: "Bánh Kem Trái Tim Dâu Tây 🍓🍰",
      date: "Tươi mọng hấp dẫn",
      tag: "SweetCake",
      leftPercent: 12,
      topPercent: 1040,
      rotation: -6,
      floatDelay: 0.7,
    },
    {
      id: 10,
      src: "/images/moon-10.png",
      fallbackSrc: "/images/moon-10.png",
      caption: "Gấu Bông Ôm Sao May Mắn 🧸🌟",
      date: "Lấp lánh ước mơ",
      tag: "StarryBear",
      leftPercent: 80,
      topPercent: 1080,
      rotation: 4,
      floatDelay: 1.9,
    },
  ],

  // Hộp quà bí mật dưới ánh trăng
  giftBox: {
    title: "Hộp Quà Ánh Trăng Dành Riêng Cho Moon 🎁✨",
    subtitle: "Chạm vào hộp quà để mở bức thư đêm trăng bí mật",
    letterTitle: "Gửi Moon — Thanh Hương ✨🌙",
    letterParagraphs: [
      "Bên kia chúc nghe công nghiệp quá :))",
      "QNhat chúc mí người tuổi mới luôn luôn vui tươi nhé cười đẹp thì cười nhiều lên ",
      "Đừng quá stress vì công việc mệt quá thì nghỉ mịa cho khỏe kiếm việc khác làm haha dù gì cũng giỏi mà sợ gì thất nghiệp",
      "Chúc cuộc sống mí người luôn tràn đầy hạnh phúc ",
      "Và luôn đẹp gái nhennnnnnn ^-^ ",
      "Hết nghĩ đc rồi v:"
       
    ],
    signature: "From: QNhat 🌙",
    videoPromptText: "video duy nhất còn lưu trong máy muốn thì cứ xem kaka",
    videoButtonText: "Xem video nè 🎬🍿",
  },

  // Video bí mật
  video: {
    src: "/videos/video.mp4",
    title: "Quay video để chúc sinh nhật cơ mà xem lại nhìn ghê quá :)) nên lấy video này 🎬",
    description: "Đố biết video ni được quay vào ngày tháng nào",
  },
};
