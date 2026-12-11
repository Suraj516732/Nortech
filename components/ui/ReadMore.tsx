"use client";

import { useId, useState } from "react";

type ReadMoreProps = {
  /** Always visible. */
  preview: React.ReactNode;
  /** Shown after expand. */
  rest: React.ReactNode;
  className?: string;
};

/** Mobile “Read more” disclosure. Hidden wrapper on md+ so callers can dual-render if needed. */
export function ReadMore({ preview, rest, className = "" }: ReadMoreProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={className}>
      {preview}
      {open ? <div id={panelId}>{rest}</div> : null}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 font-semibold text-scarlet underline-offset-4 hover:underline"
      >
        {open ? "Read less" : "Read more"}
      </button>
    </div>
  );
}
