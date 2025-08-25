import "./globals.css";
import Providers from "./providers";
import BodyWrapper from "./BodyWrapper";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "My Colorful Store",
  description: "A vibrant Next.js + Tailwind app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="
    min-h-screen
    text-[var(--text-color)]
    bg-gradient-to-b
    from-[var(--bg-gradient-start)]
    to-[var(--bg-gradient-end)]
    transition-colors
    duration-700
  "
        suppressHydrationWarning={true}
      >
        <Providers>
          <BodyWrapper>
            {children}
          </BodyWrapper>
        </Providers>
      </body>
    </html>
  );
}


