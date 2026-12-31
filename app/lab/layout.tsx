export default function LabLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#16283F]">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#C6A15B] py-6">
          <a href="/" className="leading-tight">
            <div className="font-serif text-2xl font-semibold tracking-wide text-[#0B1F3A]">K Ghosh</div>
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#9A7434]">
              Compliance Advisory
            </div>
          </a>
          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a href="/#services" className="hover:text-[#9A7434]">Services</a>
            <a href="/#labs" className="hover:text-[#9A7434]">Labs</a>
            <a href="/india-entry" className="hover:text-[#9A7434]">India Entry</a>
            <a href="/data-protection-assessment" className="hover:text-[#9A7434]">Assessment</a>
            <a
              href="/#contact"
              className="rounded-full bg-[#0B1F3A] px-4 py-2 text-white hover:bg-[#9A7434]"
            >
              Contact
            </a>
          </nav>
        </header>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-8 md:px-8">
        <div className="overflow-hidden rounded-3xl">{children}</div>
        <p className="mt-6 text-sm">
          <a href="/#labs" className="font-semibold text-[#9A7434] hover:text-[#0B1F3A]">
            ← Back to all labs
          </a>
        </p>
      </main>

      <footer className="bg-[#0B1F3A] text-[#C9D2DE]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm md:px-8">
          <span className="font-serif text-lg text-white">K Ghosh</span>
          <nav className="flex flex-wrap gap-5">
            <a href="/#services" className="hover:text-[#C6A15B]">Services</a>
            <a href="/#labs" className="hover:text-[#C6A15B]">Labs</a>
            <a href="/india-entry" className="hover:text-[#C6A15B]">India Entry</a>
            <a href="/data-protection-assessment" className="hover:text-[#C6A15B]">Assessment</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
