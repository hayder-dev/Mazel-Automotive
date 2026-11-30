/** @type {import('next').NextConfig} */
const nextConfig = {
  // Maakt van de site gewone HTML/CSS/JS-bestanden (map "out") die op elke hosting werken, ook Cloud86.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
