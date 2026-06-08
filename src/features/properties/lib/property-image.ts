import type { Property, PropertyType } from "../types";

// Pequeno acervo de imagens (Unsplash) por tipo de imóvel.
const POOL: Record<PropertyType, string[]> = {
  HOUSE: [
    "photo-1568605114967-8130f3a36994",
    "photo-1570129477492-45c003edd2be",
  ],
  APARTMENT: [
    "photo-1502672260266-1c1ef2d93688",
    "photo-1493809842364-78817add7ffb",
  ],
  LAND: ["photo-1500382017468-9049fed747ef", "photo-1416879595882-3373a0480b5b"],
  COMMERCIAL: [
    "photo-1486406146926-c627a92ad1ab",
    "photo-1497366754035-f200968a6e72",
  ],
};

/** Escolhe uma imagem estável a partir do id do imóvel. */
export function propertyImage(p: Property): string {
  const pool = POOL[p.type];
  let hash = 0;
  for (let i = 0; i < p.id.length; i++) hash = p.id.charCodeAt(i) + hash * 31;
  const id = pool[Math.abs(hash) % pool.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=70`;
}
