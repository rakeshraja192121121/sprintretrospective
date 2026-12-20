"use client";
import { useState } from "react";
import Link from "next/link";
import { draftActions, type ActionDraft } from "@/lib/retro-planner.mjs";

export default function RetroPlanner() {
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<ActionDraft[]>([]);
  const [message, setMessage] = useState("");
  const update = (index: number, patch: Partial<ActionDraft>) =>
    setItems(previous => previous.map((item, i) => i === index ? { ...item, ...patch } : item));
  function generate() {
    const next = draftActions(notes);
    if (!next.length) { setMessage("Enter at least one note."); return; }
    if (items.length && !window.confirm("Replace the current action drafts?")) return;
    setItems(next);
    setMessage("Drafts created. Edit each action and assign an owner.");
  }
  function exportPlan() {
    const content = "# Retrospective action plan\n\n" + items.map(item =>
      "- [" + (item.done ? "x" : " ") + "] " + (item.action.trim() || item.note) +
      " — Owner: " + (item.owner.trim() || "Unassigned") + "\n  Source: " + item.note
    ).join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url; a.download = "retro-action-plan.md"; a.click();
    URL.revokeObjectURL(url);
  }
  return <main className="mx-auto max-w-3xl space-y-5 p-6">
    <Link href="/sprint-retro-board" className="underline">Back to retro board</Link>
    <h1 className="text-2xl font-bold">Retro action planner</h1>
    <p>Turn retrospective notes into editable action drafts. This local planner does not send notes to an AI service or save them to the board. Export before leaving.</p>
    <label className="block font-medium" htmlFor="notes">Retrospective notes (one per line)</label>
    <textarea id="notes" className="w-full rounded border p-3" rows={6} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Improve handoffs&#10;Review estimates earlier" />
    <button className="rounded bg-blue-700 px-4 py-2 text-white" onClick={generate}>Create drafts</button>
    <p role="status">{message}</p>
    {items.length > 0 && <section className="space-y-4">
      <h2 className="text-xl font-semibold">Action drafts</h2>
      <p>{items.filter(item => item.done).length} of {items.length} completed</p>
      {items.map((item, index) => <div key={index} className="space-y-2 rounded border p-4">
        <p className="break-words">Source: {item.note}</p>
        <label className="block">Action
          <input className="block w-full rounded border p-2" value={item.action} placeholder="Write a concrete action" onChange={e => update(index, { action: e.target.value })} />
        </label>
        <label className="block">Owner
          <input className="block w-full rounded border p-2" value={item.owner} placeholder="Unassigned" onChange={e => update(index, { owner: e.target.value })} />
        </label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={item.done} onChange={e => update(index, { done: e.target.checked })} /> Completed</label>
      </div>)}
      <button className="rounded bg-blue-700 px-4 py-2 text-white" onClick={exportPlan}>Export Markdown</button>
    </section>}
  </main>;
}
