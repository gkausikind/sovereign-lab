const services = [
  {
    name: "Compliance Advisory",
    text: "Regulatory interpretation and control design across RBI, DPDP Act 2023 and GDPR, translated into obligations teams can implement.",
  },
  {
    name: "Risk",
    text: "Risk taxonomy, registers and control mapping that connect regulation to accountable owners and evidence.",
  },
  {
    name: "Analytics",
    text: "Decision-grade analysis of compliance, surveillance and portfolio data, with methods a reviewer can reproduce.",
  },
  {
    name: "AI",
    text: "AI governance, policy checks and audit trails for models and agents handling regulated data.",
  },
  {
    name: "Technology",
    text: "Working prototypes and production-minded builds that prove the control, not just describe it.",
  },
    {
    name: "Data Protection Assessment",
    text: "A structured RBI, DPDP and GDPR assessment that produces an evidence pack and a prioritised fix list.",
  },
];

const labs = [
  {
    category: "Regulation",
    title: "Regulatory Corpus",
    text: "RBI, DPDP Act 2023 and GDPR Articles 44 to 49 in one searchable source of truth.",
    href: "/lab/day-01-regulations",
    status: "Live",
  },
  {
    category: "Risk",
    title: "Risk Taxonomy and Risk Register",
    text: "Eight risks mapped to the regulatory corpus, in a downloadable CSV a chief risk officer can open.",
    href: "/lab/day-02-risk-taxonomy",
    status: "Live",
  },
  {
    category: "Governance",
    title: "Policy Check Agent",
    text: "Blocks Aadhaar, PAN and payment data from leaving approved regions, mapped to regulation and risk IDs.",
    href: "/lab/day-03-policy-check",
    status: "Live",
  },
  {
    category: "Audit",
    title: "Audit Trail and Tamper-Proof Log",
    text: "Every block decision saved with audit ID, timestamp, regulation ID, risk ID and hash chain. Exportable for audit.",
    href: "/lab/day-04-audit-trail",
    status: "Live",
  },
  {
    category: "AI Security",
    title: "Sandboxing for Sensitive Data",
    text: "PII stays inside an isolated microVM. Network, file and console leaks are blocked. Only the hash leaves.",
    href: "/lab/day-05-sandboxing",
    status: "Live",
  },
  {
    category: "Data Residency",
    title: "Cloud Storage Concepts",
    text: "S3, GCS and Azure Blob compared by region. Where bank data physically lives, and why it matters.",
    href: "/lab/cloud-storage-101",
    status: "Concept",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#14243E]">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8CDB4] pb-6">
          <a href="/" className="leading-tight">
            <div className="font-serif text-2xl font-semibold tracking-wide">K Ghosh</div>
            <div className="text- uppercase tracking-[0.25em] text-[#8A6D2F]">
              Compliance · Risk · Analytics · AI · Tech
            </div>
          </a>
          <nav className="flex items-center gap-5 text-sm font-medium">
            <a href="#services" className="hover:text-[#8A6D2F]">Services</a>
            <a href="#labs" className="hover:text-[#8A6D2F]">Labs</a>
          <a href="/india-entry" className="hover:text-[#8A6D2F]">India Entry</a>
            <a href="/data-protection-assessment" className="hover:text-[#8A6D2F]">Assessment</a>
            <a href="#contact" className="rounded-full bg-[#0F2340] px-4 py-2 text-white hover:bg-[#1B3A66]">Contact</a>
          </nav>
        </header>

        <section className="mt-10 rounded-3xl bg-[#0F2340] px-6 py-12 text-white md:px-12 md:py-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#D9B45B]">
            Compliance Advisory · Risk · Analytics · AI · Technology
          </div>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Regulation, risk and AI governance, built into working systems.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C9D4E6]">
            Advisory and hands-on builds for banks and regulated firms working through
            RBI, DPDP Act 2023 and GDPR obligations. Every claim on this site links to
            a live artifact you can open, test and audit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/data-protection-assessment" className="rounded-full bg-[#C19A3D] px-5 py-3 text-sm font-semibold text-[#0F2340] hover:bg-[#D9B45B]">
              Start the data protection assessment
            </a>
            <a href="#labs" className="rounded-full border border-[#48638C] px-5 py-3 text-sm font-semibold text-white hover:border-[#D9B45B]">
              Explore the live labs
            </a>
          </div>
        </section>

        <section id="services" className="mt-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#8A6D2F]">Services</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold">What I help with</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.name} className="rounded-2xl border border-[#E0D5B8] bg-white p-6">
                <h3 className="font-serif text-xl font-semibold">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5A73]">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="labs" className="mt-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#8A6D2F]">Working proof</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold">Live labs</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5A73]">
            Small, working systems for data sovereignty in Indian banking. Open one,
            run it, download the evidence.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {labs.map((lab) => (
              <a
                key={lab.href}
                href={lab.href}
                className="group rounded-2xl border border-[#E0D5B8] bg-white p-6 transition hover:border-[#C19A3D]"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-[#C19A3D] px-2 py-1 text- font-semibold uppercase tracking-widest text-[#8A6D2F]">
                    {lab.status}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#7A879C]">{lab.category}</span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold group-hover:text-[#8A6D2F]">{lab.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5A73]">{lab.text}</p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#8A6D2F]">Open lab →</div>
              </a>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-16 rounded-3xl border border-[#E0D5B8] bg-white px-6 py-10 md:px-12">
          <div className="text-xs uppercase tracking-[0.3em] text-[#8A6D2F]">Contact</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold">Start with the assessment</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5A73]">
            The fastest way to see how I work: run the data protection assessment,
            review the evidence pack it produces, then decide what to fix first.
          </p>
          <a href="/data-protection-assessment" className="mt-6 inline-block rounded-full bg-[#0F2340] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1B3A66]">
            Open the assessment
          </a>
        </section>

        <footer className="mt-16 border-t border-[#D8CDB4] pt-6 text-xs text-[#7A879C]">
          © 2026 K Ghosh · ghoshk.com · Compliance Advisory, Risk, Analytics, AI and Technology
        </footer>
      </div>
    </div>
  );
}