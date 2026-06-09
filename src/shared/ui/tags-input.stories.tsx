import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { TagsInput } from "./tags-input";

const meta = {
  title: "Design System/TagsInput",
  component: TagsInput,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Input de etiquetas: digite e tecle **Enter** (ou vírgula) para adicionar; **Backspace** remove a última.",
      },
    },
  },
  args: { value: [], onChange: () => {} },
} satisfies Meta<typeof TagsInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [tags, setTags] = useState<string[]>(["investidor", "urgente"]);
    return (
      <div className="w-72">
        <TagsInput value={tags} onChange={setTags} />
      </div>
    );
  },
};
