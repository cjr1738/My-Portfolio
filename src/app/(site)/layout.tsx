import "@/styles/portfolio.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import ScrollReveal from "@/components/ScrollReveal";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
