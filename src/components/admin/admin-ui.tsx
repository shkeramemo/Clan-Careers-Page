import type { ReactNode } from "react";
import type { ApplicationStatus } from "@/types/careers";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-[#fff7ea] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300">
        {description}
      </p>
    </div>
  );
}

export function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20">
      <p className="text-sm text-stone-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-[#fff7ea]">{value}</p>
    </div>
  );
}

export function Panel({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-[#fff7ea]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-stone-400">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className="inline-flex rounded-lg border border-[#d8b46a]/30 bg-[#d8b46a]/10 px-3 py-1 text-xs font-semibold text-[#f0d99d]">
      {status}
    </span>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-b border-white/10 pb-3 sm:grid-cols-[110px_1fr]">
      <span className="text-stone-500">{label}</span>
      <span className="break-words text-stone-300">{value}</span>
    </div>
  );
}

export function RecommendationCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <h3 className="text-lg font-semibold text-[#fff7ea]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-400">{description}</p>
    </article>
  );
}
