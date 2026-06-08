import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Select, type SelectOption } from "./select";

const OPTIONS: SelectOption[] = [
  { value: "WEBSITE", label: "Site" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "REFERRAL", label: "Indicação" },
  { value: "SOCIAL", label: "Redes sociais" },
  { value: "PORTAL", label: "Portal" },
];

const meta = {
  title: "Design System/Select",
  component: Select,
  tags: ["autodocs"],
  args: { options: OPTIONS, value: "", onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Select customizado e acessível (combobox + listbox). Substitui o `<select>` nativo. Suporta teclado (setas, Enter, Esc, Home/End), fecha ao clicar fora e anima a abertura. `onChange` recebe o **valor** selecionado (não o evento).",
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Componente controlado para as stories (mantém o valor selecionado). */
function Controlled(props: Partial<React.ComponentProps<typeof Select>>) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <div className="w-64">
      <Select options={OPTIONS} {...props} value={value} onChange={setValue} />
    </div>
  );
}

export const Default: Story = {
  render: () => <Controlled label="Origem do lead" />,
};

export const ComValorInicial: Story = {
  render: () => <Controlled label="Origem" value="WHATSAPP" />,
};

export const Pequeno: Story = {
  render: () => <Controlled label="Origem (sm)" size="sm" value="PORTAL" />,
};

export const Desabilitado: Story = {
  render: () => <Controlled label="Origem" value="WEBSITE" disabled />,
};
