import { site } from '../data/site';

// Links are plain anchors with paths relative to the site root, so the static
// export works on GitHub Pages and from a preview folder alike.
export function PreviewBanner() {
  if (!site.preview) return null;
  return (
    <div className="preview" role="note">
      Private preview. Not published. No cookbook has a measured run. CB-01 shows a recorded mock run (no model called); every other card is planned. Prices are provisional and costs are estimates.
    </div>
  );
}

export function TopBar({ variant, root }) {
  const r = root; // '' on the home page, '../' one level down
  if (variant === 'gallery') {
    return (
      <header className="top">
        <div className="wrap">
          <a className="mark" href={`${r}cookbooks/`}>
            <span className="dot" aria-hidden="true" />
            {site.brand} <small>{site.byline}</small>
          </a>
          <nav className="nav" aria-label="Gallery">
            <a href="#cookbooks">Cookbooks</a>
            <a href="#models">Models</a>
            <a href="#pricing">Pricing</a>
            <a href={`${r}`}>Collegium Machina Labs</a>
          </nav>
          <a className="btn btn-primary" href="#book-a-call">Book a call</a>
        </div>
      </header>
    );
  }
  return (
    <header className="top">
      <div className="wrap">
        <a className="mark" href={`${r}`}>
          <span className="dot" aria-hidden="true" />
          Collegium Machina Labs
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#about">About</a>
          <a href="#how">How we work</a>
          <a href="#team">Team</a>
          <a href={`${r}cookbooks/`}>Cookbooks</a>
        </nav>
        <a className="btn btn-primary" href="#contact">Talk to us</a>
      </div>
    </header>
  );
}

export function Footer({ variant, root }) {
  const r = root;
  return (
    <footer>
      <div className="wrap">
        <div>
          {variant === 'gallery' ? site.brandLine : 'Collegium Machina Labs'}
          <div className="tiny" style={{ marginTop: 6 }}>
            {variant === 'gallery'
              ? 'Cards show measured results only; CB-01 shows a labelled mock run. Pricing is provisional.'
              : 'An AI company with a human at every gate.'}
          </div>
        </div>
        <nav aria-label="Footer">
          <a href={`${r}`}>Collegium Machina Labs</a>
          <a href={`${r}#team`}>Team</a>
          <a href={`${r}cookbooks/`}>Cookbooks</a>
        </nav>
      </div>
    </footer>
  );
}
