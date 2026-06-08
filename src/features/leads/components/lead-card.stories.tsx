import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LeadCard } from "./lead-card";
import type { Lead } from "../types";

const baseLead: Lead = {
  id: "1",
  name: "Ana Paula Souza",
  email: "ana@email.com",
  phone: "41 99999-0001",
  company: "Souza Invest",
  source: "WEBSITE",
  priority: "HIGH",
  budget: 890000,
  notes: null,
  tags: ["investidor", "pré-aprovado"],
  expectedCloseDate: null,
  position: 0,
  stageChangedAt: new Date().toISOString(),
  stageId: "s4",
  stage: {
    id: "s4",
    name: "Negociação",
    color: "#f59e0b",
    position: 3,
    category: "OPEN",
    probability: 75,
    rottingDays: 14,
  },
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

export const PrioridadeAlta: Story = {
  args: { lead: { ...baseLead, priority: "HIGH" } },
};

export const SemEmpresaNemImovel: Story = {
  args: {
    lead: {
      ...baseLead,
      company: null,
      property: null,
      propertyId: null,
      tags: [],
      priority: "LOW",
      source: "WHATSAPP",
    },
  },
};

export const Overlay: Story = { args: { overlay: true } };

export const Parado: Story = {
  args: {
    lead: { ...baseLead, isRotting: true, daysInStage: 30 },
  },
};
