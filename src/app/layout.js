import { Poppins } from "next/font/google";
import StoreProvider from "@/components/StoreProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "CNAPP Dashboard",
  description: "Dynamic cloud security dashboard with customisable widgets",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="min-h-screen bg-page text-slate-900 antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
