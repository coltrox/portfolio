import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Button, Container, Swatch, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sistema",
  description: "Cores, tipografia, componentes e regras de movimento deste site.",
};

const colors = [
  { name: "ground", value: "#F6F8F7" },
  { name: "surface", value: "#FFFFFF" },
  { name: "ink", value: "#141A18" },
  { name: "muted", value: "#55605B" },
  { name: "line", value: "#D9DFDC" },
  { name: "accent", value: "#0F5C46" },
  { name: "accent-strong", value: "#0A4534" },
  { name: "tint", value: "#DFEAE5" },
];

const motionRules = [
  "Só a posição se move. O texto nunca começa invisível.",
  "A entrada dura 700 ms e a troca de página, 420 ms.",
  "O painel do projeto vira o topo do caso, para mostrar que é o mesmo lugar.",
  "Com a opção de reduzir movimento ligada, nada se move.",
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-8 border-t border-line py-12 md:grid-cols-[1fr_3fr]">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function SystemPage() {
  return (
    <Container className="pt-16 pb-28 sm:pt-24">
      <h1 className="enter max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl">
        O sistema por trás deste site
      </h1>
      <p className="mt-6 mb-16 max-w-xl text-xl text-muted">
        Poucas peças, usadas em todas as páginas.
      </p>

      <Block title="Cores">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {colors.map((color) => (
            <Swatch key={color.name} {...color} />
          ))}
        </div>
      </Block>

      <Block title="Tipografia">
        <p className="font-display text-5xl leading-tight font-semibold tracking-tight sm:text-7xl">Bricolage Grotesque</p>
        <p className="mt-2 text-muted">Títulos e nomes de projeto, peso 600.</p>
        <p className="mt-10 text-3xl">Instrument Sans</p>
        <p className="mt-2 text-muted">Texto corrido em 18 px, com largura limitada para facilitar a leitura.</p>
      </Block>

      <Block title="Botão">
        <div className="flex flex-wrap gap-3">
          <Button href="/#projetos">Principal</Button>
          <Button href="/#projetos" variant="outline">
            Secundário
          </Button>
        </div>
        <p className="mt-5 max-w-xl text-muted">
          Um principal por área. A altura mínima é de 48 px, e o foco do teclado sempre aparece.
        </p>
      </Block>

      <Block title="Etiqueta">
        <div className="flex flex-wrap items-center gap-3">
          <Tag>Sobre fundo claro</Tag>
          <span className="rounded-panel bg-accent p-4">
            <Tag onColor>Sobre cor</Tag>
          </span>
        </div>
      </Block>

      <Block title="Movimento">
        <ul className="grid max-w-xl gap-3">
          {motionRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </Block>
    </Container>
  );
}
