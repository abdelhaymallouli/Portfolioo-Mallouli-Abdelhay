import { getTranslations } from "next-intl/server";
import { Plus } from "lucide-react";
import { Container, Section } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";

export async function FAQ() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Array<{ question: string; answer: string }>;

  return (
    <Section id="faq">
      <Container className="grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <SectionHeading title={t("title")} />
        <div className="divide-y divide-line-strong border-y border-line-strong">
          {items.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-body font-medium tracking-tight sm:text-base [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-open:bg-primary group-hover:bg-white">
                  <Plus aria-hidden="true" className="size-4 transition-transform group-open:rotate-45" />
                </span>
              </summary>
              <p className="max-w-prose pb-5 text-pretty text-body text-ink/80 sm:pr-12">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
