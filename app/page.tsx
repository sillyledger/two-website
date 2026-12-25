import type { Metadata } from "next";
import { createClient } from "../lib/supabase";
import { HomeHero } from "@/components/home-hero";
import { HomeJourney } from "@/components/home-journey";

export const metadata: Metadata = {
  title: "Minimalist Docs Editor & Writing App for iPad, Mac & Web",
};

export const revalidate = 3600;

function formatMonthYear(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export default async function Home() {
  const supabase = createClient();
  const { data: latestPosts } = await supabase
    .from("posts")
    .select("id, title, slug, published_at")
    .eq("target_site", "two.so")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(4);

  return (
    <div className="hm">
      {/* ============ HERO ============ */}
      <HomeHero />

      {/* ============ JOURNEY ============ */}
      <HomeJourney />

      {/* ============ TOOLKIT ============ */}
      <section className="hm-wrap hk-section">
        <div className="hk-top">
          <h2 className="display">Quietly there when you need it.</h2>
          <p>Small tools that stay out of the way until you reach for them. All of them are on the Free plan.</p>
        </div>
        <dl className="hk-tools">
          <div>
            <dt>Notes</dt>
            <dd>For anything too small to be a doc.</dd>
            <dd className="hk-bit" aria-hidden="true">
              <span className="hk-tag"><i style={{ background: "var(--indigo)" }} />Journal</span>
              <span className="hk-tag"><i style={{ background: "var(--clay)" }} />Clients</span>
              <span className="hk-tag"><i style={{ background: "var(--green)" }} />Reading</span>
            </dd>
          </div>
          <div>
            <dt>Planner</dt>
            <dd>Tasks with a due date, tied to the doc they belong to.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-check" />Finish chapter three<span className="hk-due">Today</span></dd>
          </div>
          <div>
            <dt>Quick Jump</dt>
            <dd>Type a few letters and open any doc or note.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-field">harb<i /></span><span className="hk-key">⌘K</span></dd>
          </div>
          <div>
            <dt>Version history</dt>
            <dd>Go back to how it read before you changed it.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-line"><i /><i /><i className="on" /><i /></span></dd>
          </div>
          <div>
            <dt>Live sync</dt>
            <dd>Every edit shows up on your other screens.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-tag"><i style={{ background: "var(--green)" }} />Up to date</span></dd>
          </div>
          <div>
            <dt>Export</dt>
            <dd>Take your writing with you, any time.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-tag">PDF</span><span className="hk-tag">Markdown</span><span className="hk-tag">Copy</span></dd>
          </div>
          <div>
            <dt>Templates</dt>
            <dd>For the pages you write every week.</dd>
            <dd className="hk-bit" aria-hidden="true"><span className="hk-tag">Meeting notes</span><span className="hk-tag">Weekly review</span></dd>
          </div>
        </dl>
        <p className="hk-more"><a href="/product/features" className="hs-link">See all features</a></p>
      </section>

      {/* ============ WHAT TWO LEAVES OUT ============ */}
      <section className="hm-wrap hk-section hk-center hk-no">
        <h2 className="display"><span>No AI.</span> <span>No blocks.</span> <span>No seat fees.</span></h2>
        <div className="hk-why">
          <p>No suggestions, no summaries, no chatbot in the margin.</p>
          <p>Open it and write. There is no system to build before the first sentence.</p>
          <p>One flat price. Bring someone into a workspace and your bill stays the same.</p>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="hm-wrap hk-section hk-center">
        <h2 className="display">Free to start. Or pay once.</h2>
        <div className="hk-plans">
          <div className="hk-plan">
            <h3>Free</h3>
            <p className="hk-amt">$0</p>
            <p className="hk-per">forever</p>
            <ul>
              <li>30 docs, plus Notes</li>
              <li>Split view, Studio, Planner</li>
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
              <li>Limited to 500 members</li>
            </ul>
            <a href="https://app.two.so/signup?plan=founding" className="hs-btn">Get lifetime Pro</a>
          </div>
          <div className="hk-plan">
            <h3>Pro</h3>
            <p className="hk-amt">$6</p>
            <p className="hk-per">a month, or $5 billed yearly</p>
            <ul>
              <li>Unlimited docs and workspaces</li>
              <li>Share a workspace, no seat fees</li>
              <li>10 GB storage, 30-day history</li>
            </ul>
            <a href="https://app.two.so/signup?plan=pro" className="hk-btn">Try 14 days free</a>
          </div>
        </div>
        <p className="hk-more">Team, for up to 10 people, is coming soon. <a href="/pricing" className="hs-link">Compare all plans</a></p>
      </section>

      {/* ============ BLOG ============ */}
      <section className="hm-wrap hk-section">
        <h2 className="display">Latest blog posts</h2>
        {latestPosts && latestPosts.length > 0 && (
          <ul className="hk-posts">
            {latestPosts.map((post) => (
              <li key={post.id}>
                <a href={`/blog/${post.slug}`}>
                  <b>{post.title}</b>
                  {post.published_at && <span>{formatMonthYear(post.published_at)}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="hk-more"><a href="/blog" className="hs-link">Read all posts</a></p>
      </section>

      {/* ============ CTA ============ */}
      <section className="hm-wrap hk-section hk-center hk-end">
        <h2 className="display">Start with one doc.<br />Open a second one later.</h2>
        <div className="hs-actions">
          <a href="https://app.two.so/signup" className="hs-btn">Start writing free</a>
          <a href="/pricing" className="hs-link">See pricing</a>
        </div>
      </section>
    </div>
  );
}
