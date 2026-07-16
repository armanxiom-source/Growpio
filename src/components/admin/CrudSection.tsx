import { useState } from "react";
import { useUpsertRow, useDeleteRow, useReorderRow } from "@/hooks/use-content";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, X } from "lucide-react";

export type FieldType = "text" | "textarea" | "number" | "boolean" | "select";
export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
  placeholder?: string;
};

type Props<T extends Record<string, any>> = {
  title: string;
  rows: T[];
  fields: FieldDef[];
  table: string;
  singleton?: boolean;
  primaryKey?: keyof T; // display label field
  extraDefaults?: Record<string, any>;
};

export function CrudSection<T extends Record<string, any>>({
  title, rows, fields, table, singleton, primaryKey, extraDefaults = {},
}: Props<T>) {
  const upsert = useUpsertRow(table);
  const del = useDeleteRow(table);
  const reorder = useReorderRow(table);
  const [editing, setEditing] = useState<any | null>(null);

  const startAdd = () => {
    const empty: Record<string, any> = { ...extraDefaults };
    fields.forEach((f) => (empty[f.key] = f.type === "number" ? 0 : f.type === "boolean" ? false : ""));
    setEditing(empty);
  };

  async function save(row: any) {
    try {
      await upsert.mutateAsync(row);
      toast.success(`${title} saved`);
      setEditing(null);
    } catch (e: any) { toast.error(e.message ?? "Save failed"); }
  }
  async function remove(id: string) {
    if (!confirm("Delete this item? This can't be undone.")) return;
    try { await del.mutateAsync(id); toast.success("Deleted"); }
    catch (e: any) { toast.error(e.message); }
  }
  async function move(row: any, dir: -1 | 1) {
    const idx = rows.findIndex((r: any) => r.id === row.id);
    const swap = rows[idx + dir];
    if (!swap) return;
    await reorder.mutateAsync({ id: row.id, display_order: (swap as any).display_order });
    await reorder.mutateAsync({ id: (swap as any).id, display_order: row.display_order });
  }

  return (
    <section className="card-surface rounded-2xl p-6 md:p-7">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-xl md:text-2xl font-bold">{title}</h2>
        {!singleton && !editing && (
          <button onClick={startAdd} className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            <Plus size={14} /> Add New
          </button>
        )}
        {singleton && rows.length === 0 && !editing && (
          <button onClick={startAdd} className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            <Plus size={14} /> Create
          </button>
        )}
      </div>

      {editing && <RowForm fields={fields} value={editing} onCancel={() => setEditing(null)} onSave={save} saving={upsert.isPending} />}

      {singleton ? (
        rows[0] && !editing && (
          <div className="rounded-xl border border-border p-4 space-y-2">
            {fields.map((f) => (
              <div key={f.key} className="grid grid-cols-[140px_1fr] text-sm gap-3">
                <div className="text-muted-foreground">{f.label}</div>
                <div className="truncate">{String((rows[0] as any)[f.key] ?? "")}</div>
              </div>
            ))}
            <div className="pt-2">
              <button onClick={() => setEditing(rows[0])} className="inline-flex items-center gap-2 text-sm text-primary">
                <Pencil size={14} /> Edit
              </button>
            </div>
          </div>
        )
      ) : (
        <div className="space-y-2">
          {rows.map((r: any, i) => (
            <div key={r.id} className="rounded-xl border border-border p-4 flex items-center gap-3">
              <div className="flex flex-col">
                <button onClick={() => move(r, -1)} disabled={i === 0} className="disabled:opacity-30"><ArrowUp size={14} /></button>
                <button onClick={() => move(r, 1)} disabled={i === rows.length - 1} className="disabled:opacity-30"><ArrowDown size={14} /></button>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{primaryKey ? r[primaryKey] : r.title || r.label || r.plan_name}</div>
                <div className="text-xs text-muted-foreground truncate">
                  {fields.filter(f => f.key !== primaryKey).slice(0, 2).map(f => `${f.label}: ${r[f.key]}`).join(" · ")}
                </div>
              </div>
              <button onClick={() => setEditing(r)} className="h-8 px-3 rounded-full text-sm border border-border hover:border-primary hover:text-primary"><Pencil size={14} /></button>
              <button onClick={() => remove(r.id)} className="h-8 px-3 rounded-full text-sm border border-border hover:border-red-500 hover:text-red-500"><Trash2 size={14} /></button>
            </div>
          ))}
          {rows.length === 0 && <div className="text-sm text-muted-foreground">No entries yet.</div>}
        </div>
      )}
    </section>
  );
}

function RowForm({ fields, value, onCancel, onSave, saving }: {
  fields: FieldDef[]; value: any; onCancel: () => void; onSave: (v:any)=>void; saving: boolean;
}) {
  const [v, setV] = useState<any>(value);
  return (
    <div className="rounded-xl border border-primary/40 bg-primary/5 p-4 mb-4 space-y-3">
      {fields.map((f) => (
        <div key={f.key} className="space-y-1">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">{f.label}</label>
          {f.type === "textarea" ? (
            <textarea rows={3} value={v[f.key] ?? ""} onChange={(e)=>setV({...v, [f.key]: e.target.value})}
              className="w-full rounded-lg bg-surface-2 border border-border px-3 py-2 focus:outline-none focus:border-primary" />
          ) : f.type === "number" ? (
            <input type="number" value={v[f.key] ?? 0} onChange={(e)=>setV({...v, [f.key]: Number(e.target.value)})}
              className="w-full h-10 rounded-lg bg-surface-2 border border-border px-3 focus:outline-none focus:border-primary" />
          ) : f.type === "boolean" ? (
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!v[f.key]} onChange={(e)=>setV({...v, [f.key]: e.target.checked})} /> Enabled
            </label>
          ) : f.type === "select" ? (
            <select value={v[f.key] ?? ""} onChange={(e)=>setV({...v, [f.key]: e.target.value})}
              className="w-full h-10 rounded-lg bg-surface-2 border border-border px-3 focus:outline-none focus:border-primary">
              <option value="">— Select —</option>
              {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ) : (
            <input value={v[f.key] ?? ""} placeholder={f.placeholder} onChange={(e)=>setV({...v, [f.key]: e.target.value})}
              className="w-full h-10 rounded-lg bg-surface-2 border border-border px-3 focus:outline-none focus:border-primary" />
          )}
        </div>
      ))}
      <div className="flex gap-2 pt-1">
        <button onClick={() => onSave(v)} disabled={saving}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-50">
          <Save size={14} /> {saving ? "Saving…" : "Save"}
        </button>
        <button onClick={onCancel}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-border text-sm">
          <X size={14} /> Cancel
        </button>
      </div>
    </div>
  );
}
