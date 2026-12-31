import PillarCube from "../components/PillarCube";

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

const demos = [
  {
    title: "Data Protection Assessment Demo",
    text: "Capped demo on sample data. See the method and sample output before any engagement.",
    href: "/data-protection-assessment",
    tag: "Sample data",
  },
  {
    title: "Policy Check Agent",
    text: "Watch regulated data get blocked from leaving approved regions, with regulation mapping.",
    href: "/lab/day-03-policy-check",
    tag: "Live lab",
  },
  {
    title: "Audit Trail",
    text: "Hash-chained decision log, exportable for audit review.",
    href: "/lab/day-04-audit-trail",
    tag: "Live lab",
  },
];

export default function Home() {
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
            <a href="#services" className="hover:text-[#9A7434]">Services</a>
            <a href="#labs" className="hover:text-[#9A7434]">Labs</a>
            <a href="/india-entry" className="hover:text-[#9A7434]">India Entry</a>
            <a href="/data-protection-assessment" className="hover:text-[#9A7434]">Assessment</a>
            <a
              href="#contact"
              className="rounded-full bg-[#0B1F3A] px-4 py-2 text-white hover:bg-[#9A7434]"
            >
              Contact
            </a>
          </nav>
        </header>

        <section className="mt-8 rounded-3xl bg-[#0B1F3A] px-6 py-12 text-white md:px-12 md:py-16">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
                Compliance · Risk · Analytics · AI
              </p>
              <h1 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                Regulation, translated into controls that hold up in audit.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#C9D2DE]">
                Advisory and working prototypes for banks and fintechs facing RBI, DPDP Act 2023
                and GDPR obligations. Start with a structured assessment, see the evidence pack,
                then fix in priority order.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/data-protection-assessment"
                  className="rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3EA]"
                >
                  Run the assessment
                </a>
                <a
                  href="#labs"
                  className="rounded-full border border-[#C9D2DE] px-6 py-3 text-sm font-semibold text-white hover:border-[#C6A15B] hover:text-[#C6A15B]"
                >
                  See live labs
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#C9D2DE]">
                <span><strong className="text-white">RBI · DPDP · GDPR</strong> coverage</span>
                <span><strong className="text-white">5</strong> live labs</span>
                <span><strong className="text-white">Evidence pack</strong> output</span>
              </div>
            </div>
            <div className="flex justify-center">
              <PillarCube />
            </div>
          </div>
        </section>

        <section id="services" className="py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7434]">Services</p>
          <h2 className="mt-3 font-serif text-3xl text-[#0B1F3A] md:text-4xl">What I help with</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => {
              const featured = service.name === "Data Protection Assessment";
              return (
                <article
                  key={service.name}
                  className={
                    featured
                      ? "rounded-2xl bg-[#0B1F3A] p-7 text-white"
                      : "rounded-2xl border border-[#D8CDB4] bg-white/60 p-7"
                  }
                >
                  <h3 className="font-serif text-xl">{service.name}</h3>
                  <p className={featured ? "mt-3 text-sm leading-6 text-[#C9D2DE]" : "mt-3 text-sm leading-6 text-[#43536B]"}>
                    {service.text}
                  </p>
                  {featured && (
                    <a
                      href="/data-protection-assessment"
                      className="mt-5 inline-block text-sm font-semibold text-[#C6A15B] hover:text-white"
                    >
                      Start assessment →
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="labs" className="pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7434]">Labs</p>
          <h2 className="mt-3 font-serif text-3xl text-[#0B1F3A] md:text-4xl">Live labs, named by problem</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#43536B]">
            Working experiments, not slideware. Each lab maps regulation to risk, control and audit evidence.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {labs.map((lab) => (
              <a
                key={lab.href}
                href={lab.href}
                className="group rounded-2xl bg-[#0B1F3A] p-7 text-white transition hover:bg-[#12294D]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                    {lab.category}
                  </span>
                  <span className="rounded-full border border-[#C6A15B] px-2 py-0.5 text-[11px] text-[#C6A15B]">
                    {lab.status}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl leading-snug">{lab.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#C9D2DE]">{lab.text}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-[#C6A15B] group-hover:text-white">
                  Open lab →
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="demos" className="pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7434]">Demos</p>
          <h2 className="mt-3 font-serif text-3xl text-[#0B1F3A] md:text-4xl">Try before you engage</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {demos.map((demo) => (
              <a
                key={demo.title}
                href={demo.href}
                className="rounded-2xl border border-[#D8CDB4] bg-white/60 p-7 transition hover:border-[#C6A15B]"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7434]">
                  {demo.tag}
                </span>
                <h3 className="mt-4 font-serif text-xl text-[#0B1F3A]">{demo.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#43536B]">{demo.text}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#D8CDB4] bg-white/60 px-6 py-10 md:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7434]">About</p>
          <h2 className="mt-3 font-serif text-3xl text-[#0B1F3A]">Banking regulation, product ownership, working builds</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#43536B]">
            MS in Financial Engineering from London. VP and Product Owner experience across
            regulations, risk, compliance and financial crime in banking. Engagement models:
            advisory, structured assessment, and prototype builds that prove the control.
          </p>
          <a href="/india-entry" className="mt-5 inline-block text-sm font-semibold text-[#9A7434] hover:text-[#0B1F3A]">
            Entering India? Start with the checklist →
          </a>
        </section>

        <section id="contact" className="my-16 rounded-3xl bg-[#0B1F3A] px-6 py-12 text-white md:px-12">
          <h2 className="font-serif text-3xl md:text-4xl">Start with the assessment</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#C9D2DE]">
            A structured RBI, DPDP and GDPR assessment that produces an evidence pack and a
            prioritised fix list. Sample output first, no commitment.
          </p>
          <a
            href="/data-protection-assessment"
            className="mt-8 inline-block rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3EA]"
          >
            Run the assessment
          </a>
          <a
            href="mailto:kausikbiz26@gmail.com?subject=Consulting%20enquiry%20via%20ghoshk.com"
            className="mt-4 block w-fit rounded-full border border-[#C6A15B] px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 sm:ml-3 sm:mt-8 sm:inline-block"
          >
            kausikbiz26@gmail.com
          </a>
        </section>
      </div>

      <footer className="bg-[#0B1F3A] text-[#C9D2DE]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm md:px-8">
          <span className="font-serif text-lg text-white">K Ghosh</span>
          <nav className="flex flex-wrap gap-5">
            <a href="#services" className="hover:text-[#C6A15B]">Services</a>
            <a href="#labs" className="hover:text-[#C6A15B]">Labs</a>
            <a href="/india-entry" className="hover:text-[#C6A15B]">India Entry</a>
            <a href="/data-protection-assessment" className="hover:text-[#C6A15B]">Assessment</a>
            <a href="mailto:kausikbiz26@gmail.com" className="hover:text-[#C6A15B]">kausikbiz26@gmail.com</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
