import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Forge Gym Web — Dark, Fast Websites Built for Gyms",
  description:
    "Four complete gym website concepts covering powerlifting, conditioning, personal training, and recovery clubs.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} bg-[#09090B] text-[#F2F1EC]`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#09090B] font-sans text-[#F2F1EC] antialiased selection:bg-[#E05A2B] selection:text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
