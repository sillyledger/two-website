import type { Metadata } from "next";
import { SolutionsPicker } from "@/components/solutions-picker";
import { PageCta } from "@/components/page-cta";

export const metadata: Metadata = {
  title: "Solutions: TWO for Writers, Creatives, Solo Operators & Teams",
};

const SPECS = [
  { label: "AI", value: "None. Your words are never used to train anything." },
  { label: "Split view", value: "Two docs side by side, on every plan" },
  { label: "Saving", value: "As you type, synced live across your devices" },
  { label: "Studio", value: "Ideas and Canvas, on every plan (beta)" },
  { label: "Works on", value: "Any browser. Installs on Mac and iPad." },
  { label: "Price", value: "Free for 30 docs. Pro is $6 a month, never per seat." },
];

export default function SolutionsPage() {
  return (
    <div className="features-frame">
      <section className="six-hero">
        <h1 className="display">Who TWO is for</h1>
        <p className="six-intro">
          See how writers, creatives, solo workers and small teams use TWO.
        </p>
      </section>

      <SolutionsPicker />

      <section className="six-section six-two">
        <div>
          <h2 className="display">What every plan has in common</h2>
        </div>
        <div className="six-specs">
          {SPECS.map((s) => (
            <div className="six-spec" key={s.label}>
              <span>{s.label}</span>
              <span>{s.value}</span>
            </div>
          ))}
        </div>
      </section>

      <PageCta
        title="Start writing for free"
        primary={{ label: "Start for free", href: "https://app.two.so/signup" }}
        secondary={{ label: "Try the demo", href: "/demo" }}
        note="Free for 30 docs. No card needed."
      />
    </div>
  );
}
