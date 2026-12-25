"use client";

import { useState } from "react";

const TABLE: { label: string; cells: [string, string, string] }[] = [
  { label: "Docs", cells: ["30", "Unlimited", "Unlimited"] },
  { label: "Storage", cells: ["1 GB", "10 GB", "50 GB"] },
  { label: "Version history", cells: ["Last 3 versions", "30 days", "30 days"] },
  { label: "Workspaces", cells: ["1", "Unlimited", "Unlimited"] },
  { label: "People per shared workspace", cells: ["No sharing", "You and 2 others", "Up to 10"] },
  { label: "Priority support", cells: ["No", "Yes", "Yes"] },
];

const FAQS = [
  {
    q: "What is Founding Member?",
    a: "A one-time $99 payment for Pro, for life. There is no subscription and nothing to renew. It's limited to 500 members. If you already use TWO, you can get it from Settings in the app.",
  },
  {
    q: "Does Founding Member include Team?",
    a: "No. It includes everything in Pro, so you can share a workspace with 2 people. Team will be its own plan.",
  },
  {
    q: "Is the Free plan really free?",
    a: "Yes. You can keep up to 30 docs for as long as you like, and you don't need a card. Docs you make from Ideas count toward the 30.",
  },
  {
    q: "What happens when my trial ends?",
    a: "You move to the Free plan automatically. Nothing is deleted, and you can upgrade again at any time.",
  },
  {
    q: "Can I get a refund?",
    a: "You can get a refund for Founding Member within 14 days. If you're ever charged by mistake, email us within 14 days for a full refund.",
  },
  {
    q: "Do you charge per person?",
    a: "No. Inviting someone into a shared workspace never changes your bill.",
  },
  {
    q: "Does TWO use AI?",
    a: "No. There is no AI in the app, and your words are never used to train anything.",
  },
  {
    q: "Can I use it on my Mac or iPad?",
    a: "Yes. TWO runs in any browser, and you can add it to your Dock or Home Screen. Native Mac and iPad apps are on the roadmap.",
  },
];

export function PricingClient() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="hm">
      <section className="hm-wrap pc-hero">
        <h1 className="display">Pricing</h1>
        <p className="hs-sub">TWO is free for up to 30 docs. For more, pay $99 once or $6 a month.</p>

        <div className="hk-plans pc-plans">
          <div className="hk-plan">
            <h3>Free</h3>
            <p className="hk-amt">$0</p>
            <p className="hk-per">forever</p>
            <ul>
              <li>30 docs, plus Notes</li>
              <li>Split view and tabs</li>
              <li>Studio, Planner and templates</li>
              <li>1 GB storage</li>
            </ul>
            <a href="https://app.two.so/signup" className="hk-btn">Start free</a>
          </div>
          <div className="hk-plan hk-founding">
            <h3>Founding Member</h3>
            <p className="hk-amt">$99</p>
            <p className="hk-per">once, Pro for life</p>
            <ul>
              <li>Everything in Pro, for life</li>
              <li>One payment, no subscription</li>
              <li>Share a workspace with 2 people</li>
              <li>Limited to 500 members</li>
            </ul>
            <a href="https://app.two.so/signup?plan=founding" className="hs-btn">Get lifetime Pro</a>
          </div>
          <div className="hk-plan">
            <div className="pc-head">
              <h3>Pro</h3>
              <div className="pc-toggle" role="group" aria-label="Billing period">
                <button type="button" className={yearly ? undefined : "on"} aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
                <button type="button" className={yearly ? "on" : undefined} aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
              </div>
            </div>
            <p className="hk-amt">{yearly ? "$5" : "$6"}</p>
            <p className="hk-per">{yearly ? "a month, billed $60 a year" : "a month"}</p>
            <ul>
              <li>Unlimited docs and workspaces</li>
              <li>Share a workspace with 2 people</li>
              <li>10 GB storage</li>
              <li>30 days of version history</li>
            </ul>
            <a href="https://app.two.so/signup?plan=pro" className="hk-btn">Try 14 days free</a>
          </div>
          <div className="pc-team">
            <h3>Team</h3>
            <p>$10 a month for up to 10 people, with 50 GB storage.</p>
            <span>Coming soon</span>
          </div>
        </div>
        <p className="hk-more">You don&apos;t need a card for the trial. When it ends, you move to Free and keep all your docs.</p>
      </section>

      <section className="hm-wrap hk-section">
        <h2 className="display">Compare plans</h2>
        <table className="pc-table">
          <thead>
            <tr>
              <td />
              <th scope="col">Free</th>
              <th scope="col">Pro and Founding Member</th>
              <th scope="col">Team, coming soon</th>
            </tr>
          </thead>
          <tbody>
            {TABLE.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td data-plan="Free">{row.cells[0]}</td>
                <td data-plan="Pro">{row.cells[1]}</td>
                <td data-plan="Team">{row.cells[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pc-all">
          <h3>Included in every plan</h3>
          <p>Split view, tabs, Notes, Planner, Studio (beta), Library, Activity, live sync, templates, and export to PDF and Markdown.</p>
        </div>
      </section>

      <section className="hm-wrap hk-section">
        <h2 className="display">Questions about pricing</h2>
        <dl className="pc-faq">
          {FAQS.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
        <p className="hk-more"><a href="/resources/help" className="hs-link">Help Center</a></p>
      </section>

      <section className="hm-wrap hk-section hk-center hk-end">
        <h2 className="display">Start writing for free</h2>
        <div className="hs-actions">
          <a href="https://app.two.so/signup" className="hs-btn">Start free</a>
          <a href="/demo" className="hs-link">Try the demo</a>
        </div>
      </section>
    </div>
  );
}
