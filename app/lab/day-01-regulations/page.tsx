import RegulationSearch from "@/components/RegulationSearch"

export default function Day01() {
  return (
    <div className="min-h-screen bg-[#0B1F3A] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="text-xs text-[#C6A15B] tracking-widest">LIVE LAB // REGULATIONS</span>
          <h1 className="mt-2 text-4xl font-serif font-semibold text-white">Regulatory Corpus</h1>
          <p className="mt-2 text-[#C9D2DE]">RBI + DPDP Act 2023 + GDPR Art 44-49. Searchable. One searchable source for assessment work.</p>
        </div>
        <RegulationSearch />
        <div className="mt-12 p-4 rounded-xl bg-[#12294D] border border-[#2A3F5F] text-xs text-[#8FA0B5]">
          Tangible Outcome: 10 curated rules, searchable, deployed. Tomorrow this becomes the knowledge base for our Data Sovereignty Guard agent.
        </div>
      </div>
    </div>
  )
}