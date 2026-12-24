import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { Container } from "@/components/ui";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Pedro Coltro, front-end e back-end", template: "%s | Pedro Coltro" },
  description: "Portfólio de Pedro Coltro: projetos de interface, APIs REST e design system, com estudos de caso.",
};

const links = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/sistema", label: "Sistema", desktopOnly: true },
  { href: "/#contato", label: "Contato" },
];

const contacts = [
  { href: "https://linkedin.com/in/pedro-coltro", label: "LinkedIn" },
  { href: "https://github.com/coltrox", label: "GitHub" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${bricolage.variable} ${instrument.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans text-lg leading-relaxed">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <header className="max-sm:sticky max-[359px]:static max-sm:top-0 max-sm:z-40 max-sm:border-b max-sm:border-line max-sm:bg-ground">
          <Container className="flex flex-wrap items-center justify-between gap-x-4 py-1.5 sm:gap-x-6 sm:py-4">
            <Link href="/" className="inline-flex min-h-11 items-center font-display text-lg font-semibold sm:text-xl">
              Pedro Coltro
            </Link>
            <nav aria-label="Principal">
              <ul className="flex gap-4 text-base sm:gap-7">
                {links.map((link) => (
                  <li key={link.href} className={link.desktopOnly ? "max-sm:hidden" : undefined}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-8 transition-colors duration-200 hover:decoration-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </header>
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <footer
          id="contato"
          className="on-color bg-accent text-white"
        >
          <Container className="grid gap-10 py-16 sm:gap-16 sm:py-28 lg:grid-cols-[8fr_4fr] lg:items-end">
            <div>
              <h2 className="text-6xl leading-[0.95] font-semibold tracking-tight sm:text-8xl">Vamos conversar?</h2>
              <p className="mt-6 max-w-lg text-xl">Busco uma vaga para construir produtos, no front-end e no back-end.</p>
            </div>
            <ul className="lg:justify-self-end">
              <li>
                <a
                  href="mailto:pedrocoltro.dev@gmail.com"
                  className="inline-flex min-h-12 items-center text-xl font-medium underline decoration-white/40 underline-offset-8 transition-colors duration-200 hover:decoration-white"
                >
                  pedrocoltro.dev@gmail.com
                </a>
              </li>
              {contacts.map((contact) => (
                <li key={contact.href}>
                  <a
                    href={contact.href}
                    className="inline-flex min-h-12 items-center text-xl font-medium underline decoration-white/40 underline-offset-8 transition-colors duration-200 hover:decoration-white"
                  >
                    {contact.label}
                  </a>
                </li>
              ))}
              <li className="sm:hidden">
                <Link
                  href="/sistema"
                  className="inline-flex min-h-12 items-center text-xl font-medium underline decoration-white/40 underline-offset-8"
                >
                  Sistema visual do site
                </Link>
              </li>
            </ul>
          </Container>
        </footer>
      </body>
    </html>
  );
}
