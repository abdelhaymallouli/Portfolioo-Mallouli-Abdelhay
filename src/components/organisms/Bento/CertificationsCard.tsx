"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { Plus } from "lucide-react";
import { Card } from "@/components/atoms/Card";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { CertRow } from "@/components/molecules/CertRow";
import { Reveal } from "@/components/motion/Reveal";
import type { Certification } from "@/data/career";

const CertificationsDialog = dynamic(
  () =>
    import("@/components/molecules/CertificationsDialog").then(
      (mod) => mod.CertificationsDialog,
    ),
  { ssr: false },
);

/**
 * How many certifications the card lists before deferring to the dialog.
 * Four matches the height of the adjacent Languages card.
 */
const CERTS_SHOWN = 4;

/**
 * CertificationsCard — previews the top certifications and owns the
 * modal state for viewing the complete list.
 */
export function CertificationsCard({
  certifications,
}: {
  certifications: Certification[];
}) {
  const t = useTranslations("evidence");
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <>
      <Reveal delay={0.2} offset={16} className="md:col-span-1">
        <Card className="flex h-full flex-col border border-line bg-card p-8 shadow-subtle">
          <Eyebrow as="h3">{t("certifications")}</Eyebrow>
          <ul className="mt-5 flex flex-col divide-y divide-line">
            {certifications.slice(0, CERTS_SHOWN).map((cert) => (
              <li key={cert.title} className="first:pt-0 last:pb-0">
                <CertRow cert={cert} />
              </li>
            ))}
          </ul>

          {certifications.length > CERTS_SHOWN && (
            <button
              type="button"
              onClick={() => setCertsOpen(true)}
              className="group/more mt-auto flex items-center gap-2 border-t border-line pt-4 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-line transition-colors group-hover/more:border-line-strong group-hover/more:bg-hover">
                <Plus
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/more:rotate-90"
                  aria-hidden="true"
                />
              </span>
              <span className="link-underline">
                {t("more", {
                  count: certifications.length - CERTS_SHOWN,
                })}
              </span>
            </button>
          )}
        </Card>
      </Reveal>

      <CertificationsDialog
        open={certsOpen}
        certifications={certifications}
        onClose={() => setCertsOpen(false)}
      />
    </>
  );
}
