import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product inventory app",
};

const themeScript = `
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <script dangerouslySetInnerHTML={{ __html: themeScript }}></script>
        <Navbar></Navbar>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
