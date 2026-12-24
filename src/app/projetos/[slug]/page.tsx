import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Container } from "@/components/ui";
import { getProject, projects } from "@/content/projects";

// Só existem os projetos do arquivo de conteúdo; qualquer outro endereço é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function CasePage({ params }: PageProps<"/projetos/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <article>
      <ViewTransition name={`panel-${project.slug}`} share="panel" default="none">
        <header className="on-color overflow-hidden text-white" style={{ background: project.color }}>
          <Container className="pt-14 pb-12 sm:pt-20">
            <p className="text-xl">{project.kind}</p>
            <h1
              className={`mt-4 -ml-[0.05em] leading-[0.85] font-semibold tracking-tighter whitespace-nowrap ${
                project.name.length > 10 ? "text-[clamp(2.9rem,13vw,12rem)]" : "text-[clamp(4.25rem,18vw,17.5rem)]"
              }`}
            >
              {project.name}
            </h1>
            <div className="mt-8 grid gap-8 sm:mt-20 sm:gap-10 lg:grid-cols-[7fr_5fr] lg:items-end">
              <p className="max-w-2xl text-2xl leading-snug sm:text-4xl sm:leading-snug">{project.summary}</p>
              <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-white/75">Contexto</dt>
                  <dd className="font-medium">{project.team}</dd>
                </div>
                <div>
                  <dt className="text-white/75">Ferramentas</dt>
                  <dd className="font-medium">{project.stack.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </Container>
        </header>
      </ViewTransition>


      <Container className="py-16 sm:py-32">
        <h2 className="text-2xl font-semibold tracking-tight">O problema</h2>
        <p className="mt-6 max-w-5xl font-display text-2xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-[1.15]">
          {project.problem}
        </p>
      </Container>

      <section aria-labelledby="titulo-decisoes" className="border-y border-line bg-surface py-16 sm:py-32">
        <Container>
          <h2 id="titulo-decisoes" className="text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
            {project.decisionsTitle ?? "Decisões"}
          </h2>
          <div className="mt-10 grid gap-12 sm:mt-16 sm:gap-28">
            {project.decisions.map((decision) =>
              decision.discarded ? (
              <div key={decision.title} className="reveal">
                <h3 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-[1.1]">
                  {decision.title}
                </h3>
                <div className="mt-8 grid gap-8 md:grid-cols-[7fr_5fr] md:gap-16">
                  <div>
                    <h4 className="font-semibold">Por quê</h4>
                    <p className="mt-2 max-w-xl text-xl">{decision.why}</p>
                  </div>
                  <div className="self-start rounded-panel bg-ground p-6">
                    <h4 className="font-semibold">O que ficou de fora</h4>
                    <p className="mt-2 text-muted">{decision.discarded}</p>
                  </div>
                </div>
              </div>
              ) : (
                <div key={decision.title} className="reveal grid gap-4 md:grid-cols-[5fr_7fr] md:gap-16">
                  <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">{decision.title}</h3>
                  <p className="max-w-2xl sm:text-xl">{decision.why}</p>
                </div>
              ),
            )}
          </div>
        </Container>
      </section>

      <Container className="py-16 sm:py-32">
        <h2 className="text-5xl leading-none font-semibold tracking-tight sm:text-7xl">Cores do projeto</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-[3fr_2fr_2fr_1fr_1fr_1fr]">
          {project.tokens.map((token) => (
            <li key={token.name} className="min-w-0">
              <div
                className="h-20 rounded-panel sm:h-36 border border-ink/10 lg:h-72"
                style={{ background: token.value }}
              />
              <p className="mt-3 text-base font-medium break-words">{token.name.replace(/^--/, "")}</p>
              <p className="text-base text-muted">{token.value}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="titulo-resultado" className="bg-tint py-16 sm:py-32">
        <Container>
          <h2 id="titulo-resultado" className="text-2xl font-semibold tracking-tight">
            Onde chegou
          </h2>
          <p className="mt-6 max-w-4xl text-2xl leading-snug sm:text-4xl sm:leading-snug">{project.result}</p>
          {project.links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-12 items-center text-xl font-medium text-accent underline underline-offset-8 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          )}
        </Container>
      </section>

      <Link href="/#mais" className="on-color group block bg-ink text-white focus-visible:-outline-offset-8">
        <Container className="py-14 sm:py-20">
          <span className="flex items-baseline gap-6 font-display text-5xl leading-none font-semibold tracking-tighter sm:text-8xl">
            Ver outros projetos
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-soft group-hover:translate-x-3 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </Container>
      </Link>
    </article>
  );
}
