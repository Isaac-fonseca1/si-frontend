"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Modal, Input, Select, Button, useConfirm } from "@/shared/ui";
import {
  useCreateProperty,
  useUpdateProperty,
  useDeleteProperty,
} from "../hooks/use-properties";
import { PROPERTY_TYPE_LABEL, PROPERTY_PURPOSE_LABEL } from "../config";
import type {
  Property,
  PropertyType,
  PropertyPurpose,
} from "../types";

const TYPES = Object.keys(PROPERTY_TYPE_LABEL) as PropertyType[];
const PURPOSES = Object.keys(PROPERTY_PURPOSE_LABEL) as PropertyPurpose[];

export function PropertyModal({
  open,
  property,
  onClose,
}: {
  open: boolean;
  property?: Property;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title={property ? "Editar imóvel" : "Novo imóvel"}>
      <PropertyForm property={property} onClose={onClose} />
    </Modal>
  );
}

function PropertyForm({
  property,
  onClose,
}: {
  property?: Property;
  onClose: () => void;
}) {
  const editing = !!property;
  const confirm = useConfirm();
  const createProperty = useCreateProperty();
  const updateProperty = useUpdateProperty();
  const deleteProperty = useDeleteProperty();

  const [title, setTitle] = useState(property?.title ?? "");
  const [type, setType] = useState<PropertyType>(property?.type ?? "APARTMENT");
  const [purpose, setPurpose] = useState<PropertyPurpose>(property?.purpose ?? "SALE");
  const [price, setPrice] = useState(property?.price?.toString() ?? "");
  const [bedrooms, setBedrooms] = useState(property?.bedrooms?.toString() ?? "");
  const [bathrooms, setBathrooms] = useState(property?.bathrooms?.toString() ?? "");
  const [area, setArea] = useState(property?.area?.toString() ?? "");
  const [city, setCity] = useState(property?.city ?? "");
  const [neighborhood, setNeighborhood] = useState(property?.neighborhood ?? "");
  const [description, setDescription] = useState(property?.description ?? "");

  const saving = createProperty.isPending || updateProperty.isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = {
      title,
      type,
      purpose,
      price: Number(price) || 0,
      bedrooms: bedrooms ? Number(bedrooms) : undefined,
      bathrooms: bathrooms ? Number(bathrooms) : undefined,
      area: area ? Number(area) : undefined,
      city,
      neighborhood: neighborhood || undefined,
      description: description || undefined,
    };
    const opts = { onSuccess: onClose };
    if (editing) updateProperty.mutate({ id: property.id, data }, opts);
    else createProperty.mutate(data, opts);
  }

  async function handleDelete() {
    if (!property) return;
    const ok = await confirm({
      title: "Excluir imóvel",
      description: `"${property.title}" será removido do portfólio.`,
      confirmText: "Excluir",
      danger: true,
    });
    if (ok) deleteProperty.mutate(property.id, { onSuccess: onClose });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-6">
      <Input label="Título" value={title} onChange={(e) => setTitle(e.target.value)} required />

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Tipo"
          value={type}
          onChange={(v) => setType(v as PropertyType)}
          options={TYPES.map((t) => ({ value: t, label: PROPERTY_TYPE_LABEL[t] }))}
        />
        <Select
          label="Finalidade"
          value={purpose}
          onChange={(v) => setPurpose(v as PropertyPurpose)}
          options={PURPOSES.map((p) => ({ value: p, label: PROPERTY_PURPOSE_LABEL[p] }))}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input label="Preço (R$)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <Input label="Área (m²)" type="number" value={area} onChange={(e) => setArea(e.target.value)} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input label="Quartos" type="number" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} />
        <Input label="Banheiros" type="number" value={bathrooms} onChange={(e) => setBathrooms(e.target.value)} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input label="Cidade" value={city} onChange={(e) => setCity(e.target.value)} required />
        <Input label="Bairro" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Descrição</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </div>

      <div className="flex items-center justify-between pt-2">
        {editing ? (
          <Button type="button" variant="ghost" onClick={handleDelete} className="text-red-600 hover:bg-red-50">
            <Trash2 className="h-4 w-4" /> Excluir
          </Button>
        ) : (
          <span />
        )}
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" loading={saving}>Salvar</Button>
        </div>
      </div>
    </form>
  );
}
