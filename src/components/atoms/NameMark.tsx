import { SITE } from "@/data/content";
import { cn } from "@/lib/utils";

/** Match the visual width of the two names inside their respective panels. */
export function NameMark({ placement }: { placement: "hero" | "footer" }) {
  const [firstName, lastName] = SITE.name.split(" ");
  const hero = placement === "hero";

  return (
    <div aria-hidden="true" className="pointer-events-none relative w-full [container-type:inline-size]">
      <p
        className={cn(
          "select-none whitespace-nowrap bg-linear-to-b bg-clip-text pb-[0.025em] text-center font-brand font-semibold tracking-[-0.03em] text-transparent",
          hero
            ? "from-[#818181] sm:from-[#575757] from-10% to-[#444] sm:to-[#171717] to-80% text-[length:var(--name-size)]"
            : "from-white/30 to-white/5 text-[26.5cqw] sm:text-[length:calc(25.25cqw_-_20px)] [text-box:trim-end_cap_alphabetic]",
          "leading-[1.12]",
        )}
      >
        {hero ? firstName : lastName}
      </p>
    </div>
  );
}
