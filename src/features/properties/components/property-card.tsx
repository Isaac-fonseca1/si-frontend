"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Building2 } from "lucide-react";
import { Badge } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { PROPERTY_TYPE_LABEL, PROPERTY_PURPOSE_LABEL } from "../config";
import type { Property } from "../types";
import { propertyImage } from "../lib/property-image";

export function PropertyCard({
  property: p,
  onClick,
}: {
  property: Property;
  onClick?: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      onClick={onClick}
      className={cn(
        "group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg",
        onClick && "cursor-pointer",
      )}
    >
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={propertyImage(p)}
            alt={p.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-300">
            <Building2 className="h-12 w-12" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge tone="brand" className="bg-white/90 backdrop-blur">
            {PROPERTY_TYPE_LABEL[p.type]}
          </Badge>
          <Badge className="bg-slate-900/70 text-white backdrop-blur">
            {PROPERTY_PURPOSE_LABEL[p.purpose]}
          </Badge>
        </div>
      </div>

      <div className="p-4">
        <h3 className="truncate font-semibold text-slate-900">{p.title}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          {p.neighborhood ? `${p.neighborhood}, ` : ""}
          {p.city}
        </p>

        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
          {p.bedrooms != null && (
            <span className="flex items-center gap-1">
              <Bed className="h-4 w-4" /> {p.bedrooms}
            </span>
          )}
          {p.bathrooms != null && (
            <span className="flex items-center gap-1">
              <Bath className="h-4 w-4" /> {p.bathrooms}
            </span>
          )}
          {p.area != null && (
            <span className="flex items-center gap-1">
              <Maximize className="h-4 w-4" /> {p.area}m²
            </span>
          )}
        </div>

        <div className="mt-3 border-t border-slate-100 pt-3">
          <span className="text-xl font-bold text-brand-600">
            {formatBRL(p.price)}
          </span>
          {p.purpose === "RENT" && (
            <span className="text-sm text-slate-400">/mês</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
