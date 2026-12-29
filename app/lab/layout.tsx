import type { ReactNode } from "react";

export default function LabLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="bg-[#0A0A0B] px-8 pt-6">
        <div className="mx-auto max-w-6xl">
          <a href="/" className="text-xs tracking-widest text-zinc-400 hover:text-[#C5A880]">
            &larr; GHOSHK.COM HOME
          </a>
        </div>
      </div>
      {children}
    </>
  );
}