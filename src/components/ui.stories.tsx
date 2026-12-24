import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Swatch, Tag } from "./ui";

const meta = { title: "Componentes" } satisfies Meta;
export default meta;

type Story = StoryObj;

export const BotaoPrincipal: Story = {
  name: "Botão principal",
  render: () => <Button href="#">Ver projetos</Button>,
};

export const BotaoSecundario: Story = {
  name: "Botão secundário",
  render: () => (
    <Button href="#" variant="outline">
      Ver o sistema
    </Button>
  ),
};

export const Etiqueta: Story = {
  render: () => <Tag>TypeScript</Tag>,
};

export const EtiquetaSobreCor: Story = {
  name: "Etiqueta sobre cor",
  render: () => (
    <div className="rounded-xl bg-accent p-6">
      <Tag onColor>TypeScript</Tag>
    </div>
  ),
};

export const Amostra: Story = {
  name: "Amostra de cor",
  render: () => (
    <div className="w-40">
      <Swatch name="accent" value="#0F5C46" />
    </div>
  ),
};
