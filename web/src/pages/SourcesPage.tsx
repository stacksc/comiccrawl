import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { api } from "../lib/api";
import { BarChart } from "../components/BarChart";

const MORE: { group: string; note: string; links: [string, string][] }[] = [
  { group: "Organizers we list", note: "Each listing comes from a show's own page, a club's page or the venue's calendar.", links: [
    ["Each convention's own site", "https://collectandcrawl.cloud"]] },
];

export function SourcesPage() {
  const q = useQuery({ queryKey: ["sources"], queryFn: api.sources });
  const ins = useQuery({ queryKey: ["insights"], queryFn: api.insights });
  const rows = (a: [string, number][]) => a.map(([k, v]) => ({ key: k, label: k, value: v }));
  const mo = (m: string) => new Date(m + "-15").toLocaleDateString(undefined, { month: "short", year: "2-digit" });
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Sources</h1>
        <p className="mt-2 text-zinc-400">The sources below are organizer pages we confirmed listings on. Many listings are marked “Unconfirmed date”: the date comes from a listing site, not the organizer's own page. Dates change, so confirm before you go.</p>
      </header>
      {ins.data && (
        <section className="space-y-5">
          <h2 className="text-lg font-semibold">By the numbers</h2>
          <p className="text-sm text-zinc-400">{ins.data.total} shows from {ins.data.series} recurring series. {ins.data.confirmed} are confirmed on the organizer's page; {ins.data.total - ins.data.confirmed} carry an "Unconfirmed date" badge.</p>
          <div><h3 className="mb-2 text-sm font-medium text-zinc-300">By state</h3><BarChart rows={rows(ins.data.by_state.slice(0, 12))} /></div>
          <div><h3 className="mb-2 text-sm font-medium text-zinc-300">By month</h3><BarChart rows={ins.data.by_month.map(([k, v]) => ({ key: k, label: mo(k), value: v }))} /></div>
          <div><h3 className="mb-2 text-sm font-medium text-zinc-300">By organizer</h3><BarChart rows={rows(ins.data.by_organizer)} /></div>
        </section>
      )}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Where our listings come from</h2>
        {q.isLoading && <p className="text-zinc-400">Loading…</p>}
        <ul className="divide-y divide-slate-800 rounded-xl border border-slate-700/50 bg-slate-900/50">
          {q.data?.map((s) => (
            <li key={s.host} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
              <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="flex min-w-0 items-center gap-1.5 text-amber-200 hover:underline">
                <span className="truncate">{s.name}</span><ExternalLink size={12} className="shrink-0" />
              </a>
              <span className="shrink-0 text-xs text-zinc-500">{s.host} · {s.listings} listing{s.listings === 1 ? "" : "s"}{s.last_verified ? ` · checked ${s.last_verified}` : ""}</span>
            </li>
          ))}
        </ul>
      </section>
      {MORE.map((g) => (
        <section key={g.group}>
          <h2 className="text-lg font-semibold">{g.group}</h2>
          <p className="mb-3 text-sm text-zinc-400">{g.note}</p>
          <div className="flex flex-wrap gap-2">
            {g.links.map(([n, u]) => (
              <a key={u} href={u} target="_blank" rel="noopener noreferrer nofollow" className="chip !px-3 !py-1.5 hover:border-amber-400 hover:text-amber-200">{n} <ExternalLink size={11} className="ml-1" /></a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
