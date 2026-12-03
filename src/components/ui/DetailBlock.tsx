import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { FadeUp } from "@/components/animation/FadeUp";
import { cn } from "@/lib/utils";

interface DetailBlockProps {
  label: string;
  children: ReactNode;
  theme?: "dark" | "light";
  id?: string;
  className?: string;
}

/** Editorial two-column block for detail pages: label on the left, content on the right. */
export function DetailBlock({ label, children, theme = "light", id, className }: DetailBlockProps) {
  return (
    <Section theme={theme} id={id} padded={false} className={cn("py-12 md:py-24", className)}>
      <div className="container-site">
        <div className="grid-12 gap-y-6">
          <FadeUp className="col-span-4 md:col-span-8 lg:col-span-3">
            <h2 className="label font-sans text-fg-2">{label}</h2>
          </FadeUp>
          <FadeUp delay={0.08} className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
            {children}
          </FadeUp>
        </div>
      </div>
    </Section>
  );
}

/** Two-column list of short statements, each with a hairline and index. */
export function PointGrid({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {items.map((t, i) => (
        <li key={t} className="flex flex-col gap-3 border-t border-line pt-4">
          <span className="label text-fg-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-lead">{t}</span>
        </li>
      ))}
    </ul>
  );
}
