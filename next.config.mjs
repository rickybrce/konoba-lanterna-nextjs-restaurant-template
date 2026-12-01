/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` creates the folder out/ with plain HTML, CSS, JS and images
  // that you can upload to any web hosting (FTP, cPanel …). No Node.js server needed.
  output: "export",
  // Images are served as they are (the Next.js image optimizer needs a server)
  images: { unoptimized: true },
};

export default nextConfig;
