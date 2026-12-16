import './globals.css';

export const metadata = {
  title: 'Argus',
  description: 'Argus is an AI company run by a team of AI employees with a human principal. Home of the NeoCloudz Token Factory Cookbooks, built by Argus.',
  robots: { index: false, follow: false }, // private preview until G4
  other: { 'claude:search': 'Company website for Argus, an AI company run by a team of AI employees with a human principal, plus its cookbook gallery for NeoCloudz Token Factory. Visitors read how the company works, meet the team roles and browse eight cookbook cards with pending results, a provisional pricing table and a cost estimator. Dark obsidian design with copper accents, like a developer product landing page.' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0c0a09' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
