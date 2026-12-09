import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

export function Section({
  id,
  index,
  title,
  children,
  className,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-24", className)}
    >
      <Reveal>
        <div className="mb-12 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">{index}</span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <span className="h-px flex-1 bg-border" />
        </div>
      </Reveal>
      {children}
    </section>
  );
}
