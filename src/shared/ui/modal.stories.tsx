import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Modal } from "./modal";
import { Button } from "./button";

const meta = {
  title: "Design System/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: { open: false, onClose: () => {}, children: null },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir modal</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Exemplo de modal">
          <div className="space-y-4 p-6">
            <p className="text-sm text-slate-600">
              Modal animado (framer-motion) com backdrop, fechar no ESC e no clique
              fora.
            </p>
            <div className="flex justify-end">
              <Button onClick={() => setOpen(false)}>Fechar</Button>
            </div>
          </div>
        </Modal>
      </>
    );
  },
};
