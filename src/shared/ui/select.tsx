"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/shared/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

interface MenuPos {
  top: number;
  left: number;
  width: number;
  flip: boolean;
}

const MENU_MAX_H = 240;

/**
 * Select customizado e acessível (combobox + listbox). O menu é renderizado em
 * um portal com posição fixa (z-index alto), então NÃO afeta o layout de um
 * modal com overflow — flutua acima de tudo. Suporta teclado e fecha ao clicar
 * fora ou rolar a página.
 */
export function Select({
  options,
  value,
  onChange,
  label,
  placeholder = "Selecione…",
  size = "md",
  disabled,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<MenuPos | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const selected = options.find((o) => o.value === value);

  const computePos = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const flip = spaceBelow < MENU_MAX_H && r.top > spaceBelow;
    setPos({ top: flip ? r.top : r.bottom, left: r.left, width: r.width, flip });
  }, []);

  function openMenu() {
    if (disabled) return;
    const idx = options.findIndex((o) => o.value === value);
    setActive(idx >= 0 ? idx : 0);
    computePos();
    setOpen(true);
  }

  // Recalcula a posição imediatamente ao abrir (antes do paint).
  useLayoutEffect(() => {
    if (open) computePos();
  }, [open, computePos]);

  // Fecha ao clicar fora (trigger + menu) e ao rolar/redimensionar.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        !triggerRef.current?.contains(t) &&
        !menuRef.current?.contains(t)
      ) {
        setOpen(false);
      }
    };
    const onScrollResize = () => setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onScrollResize, true);
    window.addEventListener("resize", onScrollResize);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onScrollResize, true);
      window.removeEventListener("resize", onScrollResize);
    };
  }, [open]);

  function choose(index: number) {
    const opt = options[index];
    if (opt) onChange(opt.value);
    setOpen(false);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) return openMenu();
        setActive((a) => Math.min(a + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case "Home":
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case "End":
        if (open) { e.preventDefault(); setActive(options.length - 1); }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openMenu();
        break;
      case "Escape":
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  const trigger = cn(
    "flex w-full items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white text-left text-slate-900 shadow-sm transition",
    "outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 disabled:opacity-60",
    size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2.5 text-sm",
  );

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        className={trigger}
      >
        <span className={cn("truncate", !selected && "text-slate-400")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-slate-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.ul
                ref={menuRef}
                role="listbox"
                initial={{ opacity: 0, y: pos.flip ? 4 : -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: pos.flip ? 4 : -4, scale: 0.98 }}
                transition={{ duration: 0.12 }}
                style={{
                  position: "fixed",
                  top: pos.flip ? undefined : pos.top + 4,
                  bottom: pos.flip ? window.innerHeight - pos.top + 4 : undefined,
                  left: pos.left,
                  width: pos.width,
                  maxHeight: MENU_MAX_H,
                  zIndex: 9999,
                }}
                className="overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-xl thin-scroll"
              >
                {options.map((opt, i) => {
                  const isSelected = opt.value === value;
                  return (
                    <li
                      key={opt.value || `opt-${i}`}
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => choose(i)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-1.5 text-sm",
                        i === active ? "bg-brand-50 text-brand-700" : "text-slate-700",
                      )}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="h-4 w-4 shrink-0 text-brand-600" />}
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
