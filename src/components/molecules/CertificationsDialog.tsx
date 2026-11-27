"use client";

import { useTranslations } from "next-intl";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { CertRow } from "@/components/molecules/CertRow";
import { Modal } from "@/components/molecules/Modal";
import type { Certification } from "@/data/career";

/**
 * CertificationsDialog — the full certifications list in a modal.
 *
 * The Evidence card shows only the first few. This carries the complete set.
 * The dialog shell (scroll-lock, Escape, backdrop, portal, AnimatePresence)
 * lives in `Modal`. This component is content only.
 */
export function CertificationsDialog({
  open,
  certifications,
  onClose,
}: {
  open: boolean;
  certifications: Certification[];
  onClose: () => void;
}) {
  const t = useTranslations("certifications");

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelId="certifications-dialog-title"
      closeLabel={t("close")}
    >
      {/* ── Header ── */}
      <div className="pr-10">
        <Eyebrow as="p" size="xs">
          {t("credentials")}
        </Eyebrow>
        <h2
          id="certifications-dialog-title"
          className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink"
        >
          {t("title")}
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          {t("subtitle", { count: certifications.length })}
        </p>
      </div>

      {/* ── The full list ── */}
      <ul className="mt-6 flex flex-col divide-y divide-line border-t border-line">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <CertRow cert={cert} showArrow />
          </li>
        ))}
      </ul>
    </Modal>
  );
}
