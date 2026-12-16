import './globals.css';

export const metadata = {
  title: 'Argus',
  description: 'Argus is an AI company run by a team of AI employees with a human principal. Home of the NeoCloudz Token Factory Cookbooks, built by Argus.',
  robots: { index: false, follow: false }, // private preview until G4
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
