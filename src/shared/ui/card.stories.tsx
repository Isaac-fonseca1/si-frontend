import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./card";

const meta = {
  title: "Design System/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-72 p-5">
      <h3 className="font-semibold text-slate-900">Título do card</h3>
      <p className="mt-1 text-sm text-slate-500">
        Container base do design system: borda, cantos arredondados e sombra suave.
      </p>
    </Card>
  ),
};
