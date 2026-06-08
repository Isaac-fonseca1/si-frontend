import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./badge";

const meta = {
  title: "Design System/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Etiqueta" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge tone="slate">Novo</Badge>
      <Badge tone="blue">Em contato</Badge>
      <Badge tone="violet">Qualificado</Badge>
      <Badge tone="amber">Negociação</Badge>
      <Badge tone="emerald">Ganho</Badge>
      <Badge tone="red">Perdido</Badge>
      <Badge tone="brand">Destaque</Badge>
    </div>
  ),
};
