import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "White Paper For Freedom",
  description: "WP4F — White Paper viewer",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-gray-100 m-0 p-0">
        {children}
      </body>
    </html>
  );
}
