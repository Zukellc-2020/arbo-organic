/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Supplier packshots (Organic Blank's Shopify CDN), optimised and cached by Vercel.
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/1/1018/2567/5647/files/**" }],
  },
};

export default nextConfig;
