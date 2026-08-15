import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app/app-shell";
import { AuthGate } from "@/components/auth/auth-gate";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "My Book Library",
    template: "%s | My Book Library",
  },
  description: "A lightweight home library tracker for physical books.",
  icons: {
    icon: "/content-files-close-book-bookmark--Streamline-Pixel.svg",
    shortcut: "/content-files-close-book-bookmark--Streamline-Pixel.svg",
    apple: "/content-files-close-book-bookmark--Streamline-Pixel.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <body>
        <Providers>
          <AuthGate>
            <AppShell>{children}</AppShell>
          </AuthGate>
        </Providers>
      </body>
    </html>
  );
}
