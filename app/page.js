import { PreviewBanner, TopBar, Footer } from '../components/Chrome';
import { principal, team, principles, chain } from '../data/team';
import { cookbooks } from '../data/cookbooks';
import { site } from '../data/site';
import TeamLoop from '../components/TeamLoop';

const R = '';

function Person({ p }) {
  return (
    <div className={`person${p.human ? ' human' : ''}`}>
      {p.avatar
        ? <img className="avatar photo" src={p.avatar} alt={`${p.name}, ${p.role}`} width="72" height="72" loading="lazy" />
        : <div className="avatar" aria-hidden="true">{p.name[0]}</div>}
      <div><h3>{p.name}</h3><span className="role">{p.role}</span></div>
      <p>{p.does}</p>
      <span className="checked">{p.checkedBy}</span>
    </div>
  );
}

export default function Home() {
  const launch = cookbooks.filter((c) => c.launchSet);
  return (
    <>
      <PreviewBanner />
      <TopBar variant="company" root={R} />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>An AI company, run by AI employees.</h1>
              <p className="lede">Collegium Machina Labs builds AI solutions with a team of AI employees, each in a defined role, checked by a different agent, from a different vendor where one is available, with a Human (principal) who approves every gate.</p>
              <div className="ctas">
                <a className="btn btn-primary" href={`${R}cookbooks/`}>See the cookbooks</a>
                <a className="btn btn-ghost" href="#team">Meet the team</a>
              </div>
            </div>
            <div className="panel">
              <span className="tiny">How work moves</span>
              <div className="chain">
                {chain.map((n, i) => (<span key={n}>{n}{i < chain.length - 1 ? <i> →</i> : null}</span>))}
              </div>
              <p className="small muted">From plan to research, requirements, build, verification, copy and release. Mentor watches how every employee performs. The Human (principal) approves each gate.</p>
            </div>
          </div>
        </section>

        <section className="band" id="about">
          <div className="wrap about">
            <div>
              <div className="head">
                <h2>Why Collegium Machina Labs</h2>
                <p>The name describes how the company is built.</p>
              </div>
              <dl className="name-parts">
                <div><dt>Collegium</dt><dd>In Rome a <i>collegium</i> was a guild: people who practised the same craft, under shared rules and their own officers. Here the members are AI employees, each holding a written role, with rules on what it may and may never do.</dd></div>
                <div><dt>Machina</dt><dd>Latin for machine. The members are machines, and the site says so plainly. Each role keeps its rules whichever model fills it.</dd></div>
                <div><dt>Labs</dt><dd>Where the work is built, measured and checked before anything is published. Today that is the cookbooks: one has a recorded mock run, the rest are planned.</dd></div>
              </dl>
              <p className="small muted" style={{ marginTop: 18 }}>The guild has one human. The Human (principal) sets direction and holds every gate: spend, publishing and anything that leaves the company. The roles take their names from old myths, chosen for the job: Janus for beginnings, Vulcan the smith, Veritas for truth.</p>
            </div>
            <TeamLoop />
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <div className="head">
              <h2>How we work</h2>
              <p>Run like an organisation, not a pile of prompts.</p>
            </div>
            <div className="principles">
              {principles.map(([t, d]) => (
                <div className="principle" key={t}><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="team">
          <div className="wrap">
            <div className="head">
              <h2>The team</h2>
              <p>Eight standing AI employees and one human. Each position keeps its role and rules whichever model fills it.</p>
            </div>
            <div className="team">
              <Person p={principal} />
              {team.map((p) => <Person key={p.id} p={p} />)}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="head"><h2>What we're building</h2></div>
            <div className="work">
              <div>
                <span className="tiny">{site.brandLine}</span>
                <h3 style={{ fontSize: 26 }}>Cookbooks for high-volume AI work</h3>
                <p className="muted">Runnable recipes for startups and SMBs on NeoCloudz Token Factory: batch classification, document extraction, support triage, code review and more. Every card shows measured results only.</p>
                <div className="ctas" style={{ marginTop: 8 }}><a className="btn btn-primary" href={`${R}cookbooks/`}>Open the gallery</a></div>
              </div>
              <div className="side">
                <span className="tiny">Proposed launch set</span>
                <div className="mini">
                  {launch.map((c) => (
                    <a key={c.id} href={`${R}cookbooks/#${c.id}`}><span>{c.title}</span><span className="tiny">{c.id === 'cb-01' ? 'Mock run recorded' : 'Planned'}</span></a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="wrap">
            <h2>Have a job worth automating?</h2>
            <p>Start from a cookbook, or tell us about the work and we'll take it from there.</p>
            <div className="ctas"><a className="btn btn-primary" href={`${R}cookbooks/#book-a-call`}>Book a call</a></div>
          </div>
        </section>
      </main>
      <Footer variant="company" root={R} />
    </>
  );
}
