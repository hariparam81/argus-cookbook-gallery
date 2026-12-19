import { PreviewBanner, TopBar, Footer } from '../components/Chrome';
import { principal, team, principles, chain, genres, domains } from '../data/team';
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
  return (
    <>
      <PreviewBanner />
      <TopBar variant="company" root={R} />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>An AI company, run by AI employees.</h1>
              <p className="lede">Collegium Machina Labs builds AI solutions from scratch. The work is done end to end by a team of AI employees, each in a defined role and checked by another, with a Human (principal) as the overall authority.</p>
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
              <p className="small muted">From plan to research, requirements, build, verification, copy and release. Mentor watches how every employee performs. The Human (principal) has the final say.</p>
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
                <div><dt>Labs</dt><dd>Where solutions are built from scratch, measured and checked, with the work done end to end by AI employees.</dd></div>
              </dl>
              <p className="small muted" style={{ marginTop: 18 }}>The guild has one human: the Human (principal), the overall authority, who sets direction and has the final word. The roles take their names from old myths, chosen for the job: Janus for beginnings, Vulcan the smith, Veritas for truth.</p>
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
            <div className="head">
              <h2>What we're building</h2>
              <p>AI solutions across modalities and domains, each built from scratch, evaluated and costed before it ships.</p>
            </div>
            <div className="genres">
              {genres.map(([t, d]) => (
                <div className="genre" key={t}><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
            <div className="domains" aria-label="Domains">
              <span className="tiny">Domains</span>
              <div>{domains.map((d) => <span className="chip static" key={d}>{d}</span>)}</div>
            </div>
            <div className="ctas" style={{ marginTop: 28 }}>
              <a className="btn btn-primary" href={`${R}cookbooks/`}>See the cookbooks</a>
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
