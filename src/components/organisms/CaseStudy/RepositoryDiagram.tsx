"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUp, ArrowUpRight, Database, FileCode2, FlaskConical, Terminal, Workflow } from "lucide-react";

const nodes = {
  menu: { label: "MainMenu", Icon: Terminal, file: "UI/MainMenu" },
  manager: { label: "TaskManager", Icon: Workflow, file: "TaskManager" },
  contract: { label: "ITaskRepository", Icon: FileCode2, file: "ITaskRepository" },
  json: { label: "JsonTaskRepository", Icon: Database, file: "JsonTaskRepository" },
  fake: { label: "FakeTaskRepository", Icon: FlaskConical, file: "FakeTaskRepository" },
};

type NodeKey = keyof typeof nodes;

export function RepositoryDiagram({ source }: { source: string }) {
  const t = useTranslations("architecture");
  const [chosen, setChosen] = useState<NodeKey>("manager");
  const [preview, setPreview] = useState<NodeKey | null>(null);
  const active = preview ?? chosen;
  const project = source + "/blob/main/PersonalmanagementSystem.ConsoleApp/";
  const tests = source + "/blob/main/TestPersonalManagementSystem/TaskManagerTests/";
  const current = nodes[active];

  function node(id: NodeKey) {
    const { Icon, label } = nodes[id];
    return (
      <button type="button" aria-pressed={id === chosen} data-preview={id === active} key={id}
        className="inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#1c1c22] px-2 py-2 font-mono text-[11px] text-white transition-colors hover:border-primary focus-visible:outline-white data-[preview=true]:border-primary data-[preview=true]:bg-primary data-[preview=true]:text-ink sm:px-3 sm:text-sm"
        onClick={() => setChosen(id)} onFocus={() => setPreview(id)} onBlur={() => setPreview(null)}
        onPointerLeave={() => setPreview(null)}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setPreview(id); }}>
        <Icon className="hidden size-4 shrink-0 sm:block" aria-hidden="true" />
        <span>{id === "json" || id === "fake" ? <>{label.slice(0, 8)}<wbr />{label.slice(8)}</> : label}</span>
      </button>
    );
  }

  return (
    <section id="architecture" className="scroll-mt-28">
      <h2 className="mb-5 content-title">{t("title")}</h2>
      <div className="overflow-hidden rounded-2xl bg-surface-dark text-white">
        <div className="flex flex-col items-center gap-1 bg-[radial-gradient(ellipse_at_center,#242337,transparent_75%)] px-3 py-6">
          {node("menu")}
          <ArrowDown aria-hidden="true" className="size-5 text-white/60" />
          {node("manager")}
          <ArrowDown aria-hidden="true" className="size-5 text-white/60" />
          {node("contract")}
          <div className="grid w-full max-w-md grid-cols-2 gap-2">
            {(["json", "fake"] as const).map(id => (
              <div key={id} className="flex min-w-0 flex-col items-center gap-1">
                <ArrowUp aria-hidden="true" className={`size-6 text-white/60 ${id === "json" ? "ml-auto mr-[23%] rotate-45" : "mr-auto ml-[23%] -rotate-45"}`} />
                {node(id)}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/15 p-5 sm:px-7">
          <p aria-live="polite" className="min-h-[4.5em] text-meta leading-6 text-white/80 sm:min-h-12">{t(active)}</p>
          <a href={(active === "fake" ? tests : project) + current.file + ".cs"} className="mt-2 inline-flex min-h-11 max-w-full items-center gap-1 text-meta text-primary hover:underline" target="_blank" rel="noopener noreferrer">
            {t("source")} · {current.label} <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
      <a className="mt-4 inline-flex min-h-11 items-center gap-1 text-meta underline underline-offset-4" href={tests + "OverdueTaskTests.cs"} target="_blank" rel="noopener noreferrer">
        {t("tests")} <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </section>
  );
}
