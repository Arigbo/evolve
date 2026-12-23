import { Funnel_Display, Funnel_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/motion/smoothScroll";
import Providers from "@/components/providers";
import { catalog } from "@/lib/catalog";
import "./styles/main.scss";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", preload: false });
const logo = localFont({ src: "./fonts/asimovian.woff2", variable: "--font-logo" });

export const metadata = {
  title: { default: "Evolve: hands-on tech training", template: "%s | Evolve" },
  description:
    "Learn AI, web development, design, data, cloud, mobile and cybersecurity. Free lessons with tests, and a practical project in every course.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131120" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={[display, sans, mono, logo].map((f) => f.variable).join(" ")}
    >
      <body>
        <SmoothScroll />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Providers courses={catalog.map((c) => c.title)}>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
