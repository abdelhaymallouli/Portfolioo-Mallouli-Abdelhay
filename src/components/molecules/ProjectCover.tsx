import type { CSSProperties } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { TECH_LABELS } from "@/lib/tech-labels";
import styles from "./ProjectCover.module.css";

type CoverProps = {
  project: Pick<Project, "title" | "poster" | "stack" | "cover" | "gallery">;
  sizes: string;
  eager?: boolean;
  format?: "wide" | "showcase";
};

/** The parent sets the crop. Type and hardware reflow together in narrow tiles. */
export function ProjectCover({ project, sizes, eager, format = "wide" }: CoverProps) {
  const { poster, cover } = project;
  const loading = eager ? "eager" : "lazy";
  if (format === "wide" && poster?.artwork) {
    return <Image src={poster.artwork} alt="" fill sizes={sizes} loading={loading} fetchPriority={eager ? "high" : undefined} className="object-contain" />;
  }

  const src = poster?.screen ?? cover?.src ?? project.gallery?.[0]?.src;
  if (!src) return <span className="m-auto text-ink">{project.title}</span>;
  if (!poster) {
    return <Image src={src} alt={cover?.alt ?? ""} fill sizes={sizes} loading={loading} fetchPriority={eager ? "high" : undefined} className="object-cover object-top" />;
  }

  return (
    <div
      className={styles.cover}
      style={{ "--tint": poster.accent } as CSSProperties}
      role="img"
      aria-label={cover?.alt ?? project.title}
    >
      <div className={styles.scene} data-layout={poster.layout}>
        <div className={styles.horizon} />
        <div className={styles.identity}>{poster.name}</div>
        <div className={styles.headline}>
          {poster.headline[0]} <span>{poster.headline[1]}</span>
        </div>
        <div className={styles.tools}>
          {project.stack.slice(0, 3).map((key) => (
            <span key={key}>{TECH_LABELS[key]}</span>
          ))}
        </div>
        <div className={styles.monitor}>
          <div className={styles.display}>
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              loading={loading} fetchPriority={eager ? "high" : undefined}
              className="object-cover object-top"
            />
          </div>
        </div>
        {poster.inset && (
          <div className={styles.inset}>
            <Image
              src={poster.inset}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 35vw"
              loading={loading} fetchPriority={eager ? "high" : undefined}
              className="object-cover object-top"
            />
          </div>
        )}
      </div>
    </div>
  );
}
