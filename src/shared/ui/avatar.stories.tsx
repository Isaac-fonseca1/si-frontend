import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar } from "./avatar";

const meta = {
  title: "Design System/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Ana Paula Souza" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ColorByName: Story = {
  render: () => (
    <div className="flex gap-2">
      {["Ana Paula", "Bruno Carvalho", "Carla Mendes", "Diego Lima", "Eduarda Rocha"].map(
        (n) => (
          <Avatar key={n} name={n} />
        ),
      )}
    </div>
  ),
};
