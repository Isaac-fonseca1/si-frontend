"use client";

import { useState } from "react";
import Papa from "papaparse";
import { Upload, Download, FileText } from "lucide-react";
import { Modal, Button } from "@/shared/ui";
import { toast } from "@/shared/lib/notify";
import { useImportLeads } from "../hooks/use-leads";

type Row = Record<string, string>;

const TEMPLATE =
  "name,email,phone,company,budget,source\n" +
  "João Silva,joao@email.com,41 99999-0000,Acme Ltda,500000,WEBSITE\n" +
  "Maria Souza,maria@email.com,41 98888-0000,,750000,PORTAL\n";

export function ImportLeadsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const importLeads = useImportLeads();
  const [rows, setRows] = useState<Row[]>([]);
  const [fileName, setFileName] = useState("");

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        const valid = res.data.filter((r) => r.name?.trim());
        if (valid.length === 0) toast.error("Nenhuma linha válida (coluna 'name').");
        setRows(valid);
      },
    });
  }

  function downloadTemplate() {
    const blob = new Blob([TEMPLATE], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "modelo-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport() {
    const payload = rows.map((r) => ({
      name: r.name,
      email: r.email || undefined,
      phone: r.phone || undefined,
      company: r.company || undefined,
      budget: r.budget ? Number(r.budget) : undefined,
      source: r.source || undefined,
    }));
    importLeads.mutate(payload, {
      onSuccess: () => {
        setRows([]);
        setFileName("");
        onClose();
      },
    });
  }

  return (
    <Modal open={open} onClose={onClose} title="Importar leads (CSV)">
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
          <span className="text-slate-500">
            O arquivo deve ter cabeçalho com as colunas do modelo.
          </span>
          <button
            onClick={downloadTemplate}
            className="flex shrink-0 items-center gap-1 font-medium text-brand-600 hover:underline"
          >
            <Download className="h-4 w-4" /> Modelo
          </button>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-6 text-slate-400 transition hover:border-brand-400 hover:text-brand-600">
          <Upload className="h-6 w-6" />
          <span className="text-sm font-medium">
            {fileName || "Clique para selecionar o CSV"}
          </span>
          <input type="file" accept=".csv" className="hidden" onChange={handleFile} />
        </label>

        {rows.length > 0 && (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-700">
              <FileText className="h-4 w-4" /> {rows.length} lead(s) prontos para importar
            </p>
            <div className="max-h-40 overflow-auto rounded-lg border border-slate-200 thin-scroll">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 text-left text-slate-500">
                  <tr>
                    <th className="px-2 py-1.5">Nome</th>
                    <th className="px-2 py-1.5">E-mail</th>
                    <th className="px-2 py-1.5">Orçamento</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 8).map((r, i) => (
                    <tr key={i} className="border-t border-slate-100">
                      <td className="px-2 py-1.5 text-slate-700">{r.name}</td>
                      <td className="px-2 py-1.5 text-slate-500">{r.email}</td>
                      <td className="px-2 py-1.5 text-slate-500">{r.budget}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            onClick={handleImport}
            loading={importLeads.isPending}
            disabled={rows.length === 0}
          >
            Importar {rows.length > 0 ? rows.length : ""}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
