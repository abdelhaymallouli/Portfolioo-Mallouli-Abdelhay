"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import type { Certification } from "@/data/career";

const CertificationsDialog = dynamic(
  () => import("@/components/molecules/CertificationsDialog").then((mod) => mod.CertificationsDialog),
  { ssr: false },
);

export function CertificationsButton({ certifications }: { certifications: Certification[] }) {
  const t = useTranslations("certifications");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group relative grid w-full cursor-pointer items-center gap-1.5 border-t border-line-strong py-5 text-left md:grid-cols-[23%_1fr] md:gap-5"
      >
        <span className="text-base font-semibold tracking-tight sm:text-lg">{t("title")}</span>
        <span className="pr-8 text-meta leading-6 text-ink">
          {t("viewAll", { count: certifications.length })}
        </span>
        <ArrowUpRight aria-hidden="true" className="absolute top-4 right-0 size-8 rounded-full border border-line-strong p-1.5 group-hover:bg-primary motion-safe:transition-colors" />
      </button>
      {open && (
        <CertificationsDialog open={open} certifications={certifications} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
