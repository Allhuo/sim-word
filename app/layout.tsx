import type { Metadata } from "next";
import "./globals.css";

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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
