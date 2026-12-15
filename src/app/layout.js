import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";
import CustomCursor from "../components/CustomCursor";
import BackgroundEffects from "../components/BackgroundEffects";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Nadhir.dev | Software Developer Portfolio",
  description: "Building seamless digital experiences with modern technologies. I specialize in turning complex problems into elegant, user-centric solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Round"
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 selection:bg-primary selection:text-white font-display">
        <SmoothScroll>
          <BackgroundEffects />
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
