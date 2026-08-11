import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "TactiQ — Real-Time Football Intelligence",
  description: "Live match signals, spatial analysis and coach-ready decisions in one football intelligence workspace.",
};
export const viewport: Viewport = { themeColor: "#080d12", colorScheme: "dark" };

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
