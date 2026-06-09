import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Inbox } from "lucide-react";
import { EmptyState } from "./empty-state";

const meta = {
  title: "Design System/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    icon: Inbox,
    title: "Nenhum item ainda",
    description: "Crie o primeiro registro para começar.",
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SemDescricao: Story = { args: { description: undefined } };
