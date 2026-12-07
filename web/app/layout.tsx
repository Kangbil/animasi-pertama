import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio Animasi AI",
  description: "Studio pribadi untuk membuat animasi dengan bantuan AI.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
