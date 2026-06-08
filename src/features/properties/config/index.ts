import type { PropertyType, PropertyPurpose } from "../types";

// Rótulos estáticos da feature de imóveis.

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
