import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vitor Godoy Rodrigues | Software, Dados e Automação",
  description: "Portfólio de Vitor Godoy Rodrigues: aplicações desktop, engenharia de dados e automação de processos.",
  metadataBase: new URL("https://011godoyy.github.io/portfolio"),
  openGraph: {
    title: "Vitor Godoy Rodrigues | Software, Dados e Automação",
    description: "Projetos que transformam rotinas operacionais em software seguro e decisões orientadas por dados.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://011godoyy.github.io/portfolio/og.png", width: 1680, height: 945, alt: "Vitor Godoy Rodrigues - Software, Dados e Automação" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vitor Godoy Rodrigues | Software, Dados e Automação",
    description: "Aplicações desktop, dados e automação de processos.",
    images: ["https://011godoyy.github.io/portfolio/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
