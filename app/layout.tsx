import type { Metadata } from "next";
import { Noto_Sans_SC } from 'next/font/google';
import "./globals.css";

// 加载 Noto Sans SC 字体，支持生僻汉字
const notoSansSC = Noto_Sans_SC({
  subsets: ['chinese-simplified'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "文档编辑器",
  description: "文字编辑器",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSansSC.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
