import type { Metadata, Viewport } from "next";
import { Quicksand, Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "🎀 Happy Birthday — Chúc Mừng Sinh Nhật!",
  description: "Trang web chúc mừng sinh nhật ngọt ngào, ấm áp và ý nghĩa với muôn vàn lời chúc và kỷ niệm đẹp đẽ.",
  keywords: ["happy birthday", "chúc mừng sinh nhật", "birthday greeting", "pink aesthetic"],
  authors: [{ name: "Birthday Best Wishes" }],
  openGraph: {
    title: "🎀 Happy Birthday — Chúc Mừng Sinh Nhật!",
    description: "Món quà bất ngờ và những lời chúc ngọt ngào nhất dành riêng cho cậu!",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFD6E8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${quicksand.variable} ${dancingScript.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="min-h-screen font-quicksand antialiased text-[#4A303D] selection:bg-[#FF6FA5] selection:text-white">
        {children}
      </body>
    </html>
  );
}
