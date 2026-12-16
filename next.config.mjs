// Static export for GitHub Pages (REQ-GAL-001). No server, no live endpoint.
// PREVIEW=1 builds with relative asset paths so the export can be opened from any folder.
const preview = process.env.PREVIEW === '1';
export default {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  ...(preview ? { assetPrefix: '.' } : {}),
};
