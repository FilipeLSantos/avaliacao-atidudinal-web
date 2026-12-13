import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "@/lib/theme/theme-provider";
import { LiquidGlassLoader } from "@/components/liquid-glass/liquid-glass-loader";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// roda antes da hidratacao pra evitar flash de tema errado no reload
const SCRIPT_TEMA = `
(function() {
  try {
    var salvo = localStorage.getItem("atitudinal:theme");
    var tema = salvo === "light" || salvo === "dark" || salvo === "system" ? salvo : "system";
    var final = tema;
    if (tema === "system") {
      final = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", final);
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  title: "Atitudinal | Sistema de Avaliação Atitudinal",
  description:
    "Sistema web de avaliação atitudinal para acompanhamento qualitativo de estudantes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="min-h-full flex flex-col bg-fundo font-sans text-texto">
        <ThemeProvider>
          <LiquidGlassLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
