import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LeadCard } from "./lead-card";
import type { Lead } from "../types";

const baseLead: Lead = {
  id: "1",
  name: "Ana Paula Souza",
  email: "ana@email.com",
  phone: "41 99999-0001",
  status: "NEGOTIATION",
  source: "WEBSITE",
  budget: 890000,
  notes: null,
  position: 0,
  property: {
    id: "p1",
    title: "Apartamento 3 quartos no Batel",
    type: "APARTMENT",
    purpose: "SALE",
    price: 890000,
    city: "Curitiba",
    neighborhood: "Batel",
    active: true,
  },
  propertyId: "p1",
  createdAt: "",
  updatedAt: "",
};

const meta = {
  title: "Leads/LeadCard",
  component: LeadCard,
  tags: ["autodocs"],
  args: { lead: baseLead },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LeadCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SemImovel: Story = {
  args: {
    lead: { ...baseLead, property: null, propertyId: null, source: "WHATSAPP" },
  },
};

export const Dragging: Story = { args: { dragging: true } };
export const Overlay: Story = { args: { overlay: true } };
