"use client";

import type { ReactNode } from "react";

type ModalShellProps = {
  children: ReactNode;
  labelledBy: string;
  describedBy?: string;
  maxWidthClassName?: string;
  onClose: () => void;
};

export function ModalShell({
  children,
  labelledBy,
  describedBy,
  maxWidthClassName = "max-w-3xl",
  onClose,
}: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={`max-h-[82vh] w-full overflow-y-auto rounded-2xl border border-[#d8b46a]/30 bg-[#0d0c09] p-5 shadow-2xl shadow-black/60 sm:p-6 ${maxWidthClassName}`}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
