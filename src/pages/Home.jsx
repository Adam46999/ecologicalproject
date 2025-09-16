import Layout from "../components/Layout";
import SectionCard from "../components/SectionCard";
import FactorsChart from "../components/FactorsChart";
import InfoCallout from "../components/InfoCallout";
import Glossary from "../components/Glossary";
import FAQ from "../components/FAQ";
import SearchBox from "../components/SearchBox"; // already added
import { initialFactors } from "../data/initialFactors";

const glossaryItems = [
  {
    term: "Bloom",
    def: "Rapid increase in cyanobacteria population, often forming surface scums.",
  },
  {
    term: "Nutrient loading",
    def: "Input of phosphorus/nitrogen from watershed, runoff, or point sources.",
  },
  {
    term: "Residence time",
    def: "How long water stays in the lake—higher values mean more stagnation.",
  },
  {
    term: "Stratification",
    def: "Stable layering of water; can trap nutrients and light near the surface.",
  },
  {
    term: "Light availability",
    def: "Solar radiation reaching the photic zone enabling photosynthesis.",
  },
  {
    term: "Threshold",
    def: "Value where risk changes sharply (e.g., P > certain level increases bloom risk).",
  },
];

const faqItems = [
  {
    q: "What am I looking at?",
    a: "A concise visualization of environmental factors that typically influence cyanobacteria bloom risk. Values shown are placeholders and will be replaced with your real course/lab data.",
  },
  {
    q: "How should I read the chart?",
    a: "Higher scores indicate stronger association with bloom risk. Sort by score to see top drivers, or switch to List view for quick reading. Hover the chart to see exact values.",
  },
  {
    q: "Are these factors final?",
    a: "No. They are a starting point. You can update the data source later (DB) to reflect your lecturer’s inputs, specific lake context, or seasonality.",
  },
  {
    q: "Will this page answer questions?",
    a: "In the next step we add a Search box and a Results panel. After that, we connect the page to your RAG endpoint to generate answers from scientific sources.",
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="mb-8 md:mb-10">
        <div className="rounded-3xl bg-gradient-to-r from-blue-50 to-emerald-50 ring-1 ring-inset ring-gray-100 p-6 md:p-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              Determine environmental conditions that lead to cyanobacteria
              bloom in lakes
            </h2>
            <p className="text-gray-600 mt-3">
              This page explains the main drivers with a clean visualization and
              brief guidance. Data is placeholder for now and will be replaced
              by your DB.
            </p>

            {/* NEW: CTA to search */}
            <a
              href="#search"
              className="inline-flex items-center gap-2 mt-5 rounded-xl bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 active:scale-[0.99] transition"
            >
              Start with Search
              <span aria-hidden>↘</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quick orientation */}
      <div className="grid gap-6 mb-4">
        <InfoCallout title="How this page works">
          <ul className="list-disc ps-5 space-y-1">
            <li>
              <b>Step 1:</b> Use the search to ask your question.
            </li>
            <li>
              <b>Step 2:</b> Review the chart and notes to understand key
              drivers.
            </li>
            <li>
              <b>Next:</b> We will add Results and connect RAG.
            </li>
          </ul>
        </InfoCallout>
      </div>

      {/* Sections with larger spacing so they don't look crowded */}
      <div className="grid gap-8 md:gap-10">
        {/* NEW: Search first & prominent */}
        <div id="search">
          <SectionCard
            title="Ask a Question"
            subtitle="Type an ecological question (RAG connection comes next)."
            rightSlot={
              <span className="rounded-full bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 ring-1 ring-blue-200">
                Start here
              </span>
            }
          >
            <SearchBox onSearch={(q) => console.log("Search (UI only):", q)} />
          </SectionCard>
        </div>

        {/* Factors */}
        <SectionCard
          title="Key Environmental Factors"
          subtitle="Overview chart and explanatory notes"
        >
          <FactorsChart data={initialFactors} />
        </SectionCard>

        {/* Glossary */}
        <SectionCard
          title="Glossary"
          subtitle="Short definitions to make terms immediately clear"
        >
          <Glossary items={glossaryItems} />
        </SectionCard>

        {/* FAQ */}
        <SectionCard title="FAQ" subtitle="Quick answers to common questions">
          <FAQ items={faqItems} />
        </SectionCard>
      </div>
    </Layout>
  );
}
