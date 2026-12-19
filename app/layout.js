import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import { site } from '../data/site';

export const metadata = {
  // The canonical domain is set up at G4 (HOSTING.md); canonical and social URLs point there.
  metadataBase: new URL(`https://${site.domain}`),
  title: 'Collegium Machina Labs: AI solutions and the NeoCloudz Token Factory Cookbooks',
  description: 'Collegium Machina Labs builds AI solutions from scratch with a team of AI employees, under a human as the overall authority. Home of the NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs.',
  robots: { index: false, follow: false }, // private preview until G4
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Collegium Machina Labs',
    title: 'Collegium Machina Labs: AI solutions and the NeoCloudz Token Factory Cookbooks',
    description: 'Runnable cookbooks for high-volume AI work, with the evaluation and the cost per unit shown up front.',
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0c0a09' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
