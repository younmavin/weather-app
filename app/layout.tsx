import type { Metadata, Viewport } from "next";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: "오늘의 날씨",
  description: "오늘의 날씨를 검색해 보세요.",
  keywords: "날씨 웹",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/favicon.ico" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "날씨" },
  openGraph: {
    type: "website",
    title: "날씨 웹",
    description: "오늘의 날씨를 검색해 보세요.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F6FC" },
    { media: "(prefers-color-scheme: dark)", color: "#12172B" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
