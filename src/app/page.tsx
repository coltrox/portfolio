import Link from "next/link";
import { ViewTransition } from "react";
import type { CSSProperties } from "react";
import { Archive } from "@/components/archive";
import { Button, Container } from "@/components/ui";
import { getProject, type Project } from "@/content/projects";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

const lockEasy = getProject("lock-easy")!;
const nima = getProject("nima")!;

// Na home entram as três primeiras decisões. O caso mostra todas.
const lockEasyDecisions = lockEasy.decisions.slice(0, 3);

const nimaParts = [
  { name: "App", text: "Mostra a compatibilidade entre a rotina da pessoa e a do animal.", stack: "React Native" },
  { name: "Painel", text: "Leva a mesma identidade para o computador da ONG.", stack: "React" },
  { name: "Tag NFC", text: "Vai na coleira. Quem encontra o pet lê a tag e chega à página dele.", stack: "A Patinha" },
];

const practice = [
  {
    title: "Sistema antes da tela",
    text: "Começo pelos componentes, estados e tokens. A tela é a combinação deles.",
  },
  {
    title: "Protótipo em código",
    text: "Testo a ideia em React e TypeScript, com o comportamento real, e não só a aparência.",
  },
  {
    title: "IA também é uma ferramenta",
    text: "É mais uma entre as que eu uso. Ela me auxilia em decisões e revisões, no design e no código. Quem decide e constrói sou eu.",
  },
  {
    title: "Interface acessível, código organizado",
    text: "Trabalho bastante com interface de usuário e penso na acessibilidade desde o começo. O código por trás é sempre bem estruturado.",
  },
];

const tools = [
  { area: "Interface", items: "TypeScript, JavaScript, React, Tailwind, HTML e CSS" },
  { area: "Mobile", items: "React Native e Expo" },
  { area: "Back-end", items: "Node.js, Express, APIs REST e Sequelize" },
  { area: "Dados", items: "PostgreSQL, Supabase e MySQL" },
];

const education = [
  { title: "Cibersegurança", place: "PUC-Campinas", when: "Início em 2027" },
  { title: "Técnico em Desenvolvimento de Sistemas", place: "ETEC Bento Quirino", when: "2024 a 2026" },
  { title: "Trilhas de Node.js, 54 horas", place: "TIC em Trilhas, com a Venturus", when: "2025" },
  { title: "Trilhas de desenvolvimento web, 94 horas", place: "TIC em Trilhas, com a Softex", when: "2024" },
  { title: "Inglês avançado", place: "inFlux", when: "Concluído" },
];

function CaseLink({ project }: { project: Project }) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      aria-label={`Ler o caso ${project.name}`}
      className="group inline-flex min-h-12 items-center gap-3 text-xl font-medium underline underline-offset-8"
    >
      Ler o caso
      <span
        aria-hidden="true"
        className="transition-transform duration-300 ease-out-soft group-hover:translate-x-2 motion-reduce:transition-none"
      >
        →
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <Container className="pt-10 pb-16 sm:pt-16 sm:pb-20">
        <h1 className="enter text-[clamp(2.9rem,7.6vw,7.25rem)] leading-[0.95] font-semibold tracking-tight">
          Construo o produto inteiro, da tela à API.
        </h1>
        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[7fr_5fr] lg:items-end">
          <p className="enter max-w-xl text-xl sm:text-2xl sm:leading-relaxed" style={order(1)}>
            Sou Pedro Coltro, desenvolvedor front-end e back-end em Campinas. Trabalho com React, TypeScript, Node.js e APIs REST.
          </p>
          <div className="enter flex flex-wrap gap-3 lg:justify-end" style={order(2)}>
            <Button href="#projetos">Ver projetos</Button>
            <Button href="#sobre" variant="outline">
              Sobre mim
            </Button>
          </div>
        </div>
      </Container>

      <div id="projetos">
        {/* Lock Easy: faixa inteira, nome no tamanho da tela. */}
        <ViewTransition name="panel-lock-easy" share="panel" default="none">
          <section
            aria-labelledby="nome-lock-easy"
            className="on-color overflow-hidden text-white"
            style={{ background: lockEasy.color }}
          >
            <Container className="py-14 sm:py-20">
              <p className="text-xl">{lockEasy.kind}</p>
              <h2
                id="nome-lock-easy"
                className="reveal mt-4 -ml-[0.05em] text-[clamp(4.25rem,18vw,17.5rem)] leading-[0.85] font-semibold tracking-tighter whitespace-nowrap"
              >
                {lockEasy.name}
              </h2>
              <div className="mt-6 grid gap-8 sm:mt-20 sm:gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
                <div>
                  <p className="max-w-md text-2xl leading-snug sm:text-3xl sm:leading-snug">{lockEasy.summary}</p>
                  <p className="mt-6">
                    {lockEasy.team}, com {lockEasy.stack.join(", ")}
                  </p>
                  <div className="mt-6">
                    <CaseLink project={lockEasy} />
                  </div>
                </div>
                <ul>
                  {lockEasyDecisions.map((decision) => (
                    <li key={decision.title} className="border-t border-white/30 py-4 last:pb-0 sm:py-6">
                      <h3 className="text-xl leading-tight font-semibold tracking-tight sm:text-3xl">
                        {decision.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-white/85 max-sm:hidden">{decision.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        </ViewTransition>

        {/* API: bloco escuro de um lado, regras do servidor do outro. */}
        <section aria-labelledby="nome-api" className="bg-surface lg:grid lg:grid-cols-[5fr_7fr]">
          <div className="on-color flex flex-col justify-between gap-4 bg-ink px-5 py-14 sm:gap-24 sm:py-12 text-white sm:px-8 lg:min-h-[44rem] lg:py-16 lg:pl-[max(2rem,calc((100vw-84rem)/2+2rem))]">
            <p className="text-xl">TIC em Trilhas, com a Venturus, na ETEC</p>
            <div>
              <h2 id="nome-api" className="text-6xl leading-[0.95] font-semibold tracking-tighter sm:text-7xl xl:text-8xl">
                API de Adoção de Pets
              </h2>
              <p className="mt-6 max-w-sm text-2xl leading-snug sm:text-xl sm:leading-[1.4]">O back-end completo de uma plataforma de adoção.</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 px-5 py-10 sm:gap-14 sm:px-8 sm:py-14 lg:px-20 lg:py-16">
            <p className="reveal max-w-2xl font-display text-2xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-[1.1]">
              Sem responder o questionário, ninguém entra na fila. A regra fica na API, não na tela.
            </p>
            <div className="grid gap-10 sm:grid-cols-2">
              <div className="max-sm:hidden">
                <h3 className="text-xl font-semibold">O que ela cobre</h3>
                <p className="mt-2 text-muted">
                  Tutores, questionário, animais com foto, fila de pedidos, doações e login com senha protegida por hash.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Projeto em equipe</h3>
                <p className="mt-2 text-muted">Node.js, Express, Sequelize, PostgreSQL, JWT</p>
                <a
                  href="https://github.com/coltrox/Api-Adocao-Animais"
                  aria-label="Ver o código da API de Adoção de Pets"
                  className="mt-4 inline-flex min-h-12 items-center text-xl font-medium text-accent underline underline-offset-8 hover:text-ink"
                >
                  Ver o código
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Nima: um produto em três lugares. */}
        <ViewTransition name="panel-nima" share="panel" default="none">
          <section aria-labelledby="nome-nima" className="on-color text-white" style={{ background: nima.color }}>
            <Container className="py-14 sm:py-20">
              <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
                <div>
                  <p className="text-xl">{nima.kind}</p>
                  <h2
                    id="nome-nima"
                    className="reveal mt-4 -ml-[0.05em] text-[clamp(6rem,17vw,15rem)] leading-[0.85] font-semibold tracking-tighter"
                  >
                    {nima.name}
                  </h2>
                </div>
                <div>
                  <p className="text-2xl leading-snug sm:text-3xl sm:leading-snug">{nima.summary}</p>
                  <p className="mt-4">{nima.team}</p>
                  <div className="mt-4">
                    <CaseLink project={nima} />
                  </div>
                </div>
              </div>
              <ul className="mt-8 grid sm:mt-16 sm:gap-4 md:grid-cols-3">
                {nimaParts.map((part) => (
                  <li
                    key={part.name}
                    className="flex flex-col justify-between gap-1 border-t border-white/30 py-4 last:pb-0 sm:min-h-56 sm:gap-10 sm:rounded-panel sm:border-0 sm:bg-white/12 sm:p-8 sm:last:pb-8"
                  >
                    <h3 className="text-xl leading-tight font-semibold tracking-tight sm:text-4xl sm:leading-none">{part.name}</h3>
                    <div>
                      <p className="max-w-sm">{part.text}</p>
                      <p className="mt-2 text-base max-sm:hidden">{part.stack}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        </ViewTransition>
      </div>

      <section id="mais" aria-labelledby="titulo-mais" className="py-16 sm:py-32">
        <Container>
          <h2 id="titulo-mais" className="mb-10 text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
            Mais projetos
          </h2>
          <Archive />
        </Container>
      </section>

      <section aria-labelledby="titulo-pratica" className="bg-tint py-16 sm:py-32">
        <Container className="grid gap-8 sm:gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h2
            id="titulo-pratica"
            className="self-start text-5xl leading-none font-semibold tracking-tight sm:text-7xl lg:sticky lg:top-16"
          >
            Como trabalho
          </h2>
          <dl className="grid gap-8 sm:gap-20">
            {practice.map((item) => (
              <div key={item.title} className="reveal">
                <dt className="font-display text-2xl leading-tight font-semibold tracking-tight sm:text-5xl">
                  {item.title}
                </dt>
                <dd className="mt-2 max-w-xl sm:mt-4 sm:text-xl">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="sobre" aria-labelledby="titulo-sobre" className="py-16 sm:py-32">
        <Container>
          <h2 id="titulo-sobre" className="text-5xl leading-none font-semibold tracking-tight sm:text-7xl">
            Sobre mim
          </h2>
          <p className="mt-8 max-w-4xl text-2xl leading-snug sm:text-4xl sm:leading-snug">
            Sou técnico em Desenvolvimento de Sistemas e começo Cibersegurança na PUC-Campinas em 2027. Gosto de cuidar
            de todas as partes: a interface, a API, o banco de dados e o sistema no ar.
          </p>
          <div className="mt-12 grid gap-12 sm:mt-20 sm:gap-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">O que eu uso</h3>
              <dl className="mt-6 grid gap-6">
                {tools.map((tool) => (
                  <div key={tool.area}>
                    <dt className="text-muted">{tool.area}</dt>
                    <dd className="text-xl leading-snug font-medium sm:text-2xl">{tool.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Formação</h3>
              <ul className="mt-6 grid gap-6">
                {education.map((item) => (
                  <li key={item.title} className="grid gap-x-6 sm:grid-cols-[1fr_auto]">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-muted max-sm:order-last sm:row-span-2 sm:text-right">{item.when}</p>
                    <p className="text-muted">{item.place}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
