import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdPlacement({ slot }: { slot?: string }) {
  const initialized = useRef(false);
  const valid = !!slot && /^\d+$/.test(slot);
  useEffect(() => {
    if (!valid || initialized.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      initialized.current = true;
    } catch {
      // The ad service may be unavailable or blocked by the visitor.
    }
  }, [valid, slot]);

  if (!valid) return null;
  return <aside aria-label="Advertisement" className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
    <p className="mb-2 text-center font-mono text-[10px] uppercase tracking-[.2em] text-neutral-500">Advertisement</p>
    <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-client="ca-pub-4677263162198463" data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
  </aside>;
}
