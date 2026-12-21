"use client";

import { useTranslations } from "next-intl";
import { CertRow } from "@/components/molecules/CertRow";
import { Modal } from "@/components/molecules/Modal";
import type { Certification } from "@/data/career";

/**
 * CertificationsDialog — the full certifications list in a modal.
 *
 * Lists the certificates accessible from Skills.
 * The dialog shell (scroll lock, focus, Escape and backdrop)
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
        <h2
          id="certifications-dialog-title"
          className="content-title text-ink"
        >
          {t("title")}
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          {t("subtitle")}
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
