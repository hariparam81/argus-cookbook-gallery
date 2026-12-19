import { PreviewBanner, TopBar, Footer } from '../../components/Chrome';
import CodeSnippet from '../../components/CodeSnippet';
import Gallery from '../../components/Gallery';
import CostCalculator from '../../components/CostCalculator';
import { site, bookCallHref } from '../../data/site';
import { pricing, pricingLabel } from '../../data/pricing';

export const metadata = {
  title: 'NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs',
  description: "Don't start from a model. Start from a cookbook. Runnable cookbooks for high-volume AI work, with the evaluation and the cost per unit shown up front.",
  alternates: { canonical: '/cookbooks/' },
  openGraph: { type: 'website', siteName: 'Collegium Machina Labs', title: 'NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs', url: '/cookbooks/', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs' }] },
};

const R = '../';

export default function Cookbooks() {
  return (
    <>
      <PreviewBanner />
      <TopBar variant="gallery" root={R} />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>{site.hero}</h1>
              <p className="lede">Runnable cookbooks for startups and SMBs with high-volume AI work: classify, extract, triage and review on metered tokens, with the evaluation and the cost per unit shown up front.</p>
              <div className="ctas">
                <a className="btn btn-primary" href="#cookbooks">Find your use case</a>
                <a className="btn btn-ghost" href={bookCallHref()}>Book a call</a>
              </div>
              <div className="stats">
                <div><b>OpenAI-compatible</b>At launch: change one URL</div>
                <div><b>Metered per token</b>At launch: a budget cap per key</div>
                <div><b>Measured cards</b>No estimates shown as results</div>
              </div>
            </div>
            <CodeSnippet />
          </div>
        </section>

        <section id="cookbooks">
          <div className="wrap">
            <div className="head">
              <h2>Start from your use case</h2>
              <p>Eight cookbooks, each planned as a repo you can clone at launch: code, evaluation, performance, economics and production notes. CB-01 shows its recorded mock run, labelled as such; the rest are planned. Cards fill in from measured runs as each cookbook passes its evaluation.</p>
            </div>
            <Gallery />
          </div>
        </section>

        <section className="band" id="how">
          <div className="wrap">
            <div className="head"><h2>How it works</h2></div>
            <div className="steps">
              <div className="step"><h3>Pick a cookbook</h3><p>Start from the job, not the model. Each cookbook names the model it was measured on and what it costs per unit of work.</p></div>
              <div className="step"><h3>Run it on your data</h3><p>At launch: clone the repo, set the endpoint and a trial key, and run one command. Each key is planned to carry its own budget cap, so a trial can't run away.</p></div>
              <div className="step"><h3>Scale on metered tokens</h3><p>Move the same code to production volume, or book a call for assisted onboarding.</p></div>
            </div>
          </div>
        </section>

        <section id="models">
          <div className="wrap">
            <div className="head">
              <h2>Models</h2>
              <p>Each card names the model it was measured on. More open-weight models appear here as cookbooks are measured on them.</p>
            </div>
            <div className="models">
              <div className="model"><b>gpt-oss-120b</b><span className="tiny">Model under test for CB-01, CB-02 text mode, CB-03 and CB-06</span></div>
            </div>
          </div>
        </section>

        <section className="band" id="pricing">
          <div className="wrap">
            <div className="head">
              <h2>Pricing</h2>
              <p>At launch, cost per unit on each card comes from measured token counts on NeoCloudz Token Factory. Until NeoCloudz confirms its rates, a hosted provider's published rates stand in, labelled as provisional.</p>
            </div>
            <div className="price-grid">
              <div className="panel">
                <span className="prov">{pricingLabel()}</span>
                <table>
                  <thead><tr><th>{pricing.model}, USD per 1M tokens</th><th>Input / output</th></tr></thead>
                  <tbody>
                    <tr><td>{pricing.source}, standing in for {pricing.endpoint}</td><td>${pricing.input} / ${pricing.output}</td></tr>
                  </tbody>
                </table>
                <p className="tiny">Source: {pricing.sourceNote}, as of {pricing.asOf}. Not a NeoCloudz list price; replaced when NeoCloudz confirms its rates.</p>
              </div>
              <CostCalculator />
            </div>
          </div>
        </section>

        <section>
          <div className="wrap strips">
            <div className="strip">
              <div><span className="tag">NeoCloudz managed service</span><h3>Need a model tuned to your data?</h3><p className="small muted">Fine-tuning and bring-your-own-weights are run by NeoCloudz.</p></div>
              <a className="btn btn-ghost" href={site.neocloudzUrl}>Talk to an architect</a>
            </div>
            <div className="strip">
              <div><span className="tag">NeoCloudz offering</span><h3>AI Factory as a Service</h3><p className="small muted">Dedicated AI compute pods, on-prem, in colocation or at the edge.</p></div>
              <a className="btn btn-ghost" href={site.neocloudzUrl}>Learn more at NeoCloudz</a>
            </div>
          </div>
        </section>

        <section className="cta" id="book-a-call">
          <div className="wrap">
            <h2>Bring us your highest-volume job</h2>
            <p>Tell us what you need to process and how much of it. We'll point you to the cookbook that fits and help you run it.</p>
            <div className="ctas">
              <a className="btn btn-primary" href={bookCallHref()}>Book a call</a>
            </div>
            {!site.bookCallUrl && <p className="tiny" style={{ marginTop: 14 }}>Booking link to be connected before launch.</p>}
          </div>
        </section>
      </main>
      <Footer variant="gallery" root={R} />
    </>
  );
}
