import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PropertyCard } from "./property-card";
import type { Property } from "../types";

const apartment: Property = {
  id: "p1",
  title: "Apartamento 3 quartos no Batel",
  description: "Alto padrão com varanda gourmet.",
  type: "APARTMENT",
  purpose: "SALE",
  price: 890000,
  bedrooms: 3,
  bathrooms: 2,
  area: 110,
  city: "Curitiba",
  neighborhood: "Batel",
  active: true,
};

const meta = {
  title: "Properties/PropertyCard",
  component: PropertyCard,
  tags: ["autodocs"],
  args: { property: apartment },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PropertyCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Venda: Story = {};

export const Aluguel: Story = {
  args: {
    property: {
      ...apartment,
      title: "Studio mobiliado no Centro",
      purpose: "RENT",
      price: 2200,
      bedrooms: 1,
      bathrooms: 1,
      area: 38,
      neighborhood: "Centro",
    },
  },
};

export const Terreno: Story = {
  args: {
    property: {
      ...apartment,
      title: "Terreno 450m² em São José",
      type: "LAND",
      price: 380000,
      bedrooms: null,
      bathrooms: null,
      area: 450,
      neighborhood: null,
      city: "São José dos Pinhais",
    },
  },
};
