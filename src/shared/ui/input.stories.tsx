import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const meta = {
  title: "Design System/Input",
  component: Input,
  tags: ["autodocs"],
  args: { label: "E-mail", placeholder: "voce@email.com" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = {
  args: { label: "Senha", type: "password", hint: "Mínimo de 6 caracteres" },
};
export const WithError: Story = {
  args: { label: "E-mail", error: "Credenciais inválidas" },
};
