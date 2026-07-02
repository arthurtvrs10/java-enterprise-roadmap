import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tavares Devv | Full Stack Enterprise Roadmap",
  description:
    "Roadmap Full Stack prático para evoluir do Júnior ao Sênior com projetos reais em Java, Spring Boot, Node.js e NestJS.",
  keywords: [
    "Full Stack",
    "Java",
    "Spring Boot",
    "Node.js",
    "NestJS",
    "Roadmap",
    "Portfolio",
    "Projetos"
  ],
  openGraph: {
    title: "Tavares Devv | Full Stack Enterprise Roadmap",
    description:
      "Projetos práticos, documentação para iniciantes e trilhas Full Stack para evoluir do Júnior ao Sênior.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
