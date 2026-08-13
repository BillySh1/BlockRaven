import type { Metadata } from "next";
import "./generated.css";

export const metadata: Metadata = {
  title: "Block Raven",
  description: "Wallet identity and risk intelligence in one profile.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
