export type PropertyType = "APARTMENT" | "HOUSE" | "LAND" | "COMMERCIAL";
export type PropertyPurpose = "SALE" | "RENT";

export interface Property {
  id: string;
  title: string;
  description?: string | null;
  type: PropertyType;
  purpose: PropertyPurpose;
  price: number;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: number | null;
  city: string;
  neighborhood?: string | null;
  active: boolean;
}

export interface PropertyFilters {
  q?: string;
  type?: PropertyType | "";
  purpose?: PropertyPurpose | "";
  maxPrice?: string;
}

export const PROPERTY_TYPE_LABEL: Record<PropertyType, string> = {
  APARTMENT: "Apartamento",
  HOUSE: "Casa",
  LAND: "Terreno",
  COMMERCIAL: "Comercial",
};

export const PROPERTY_PURPOSE_LABEL: Record<PropertyPurpose, string> = {
  SALE: "Venda",
  RENT: "Aluguel",
};
