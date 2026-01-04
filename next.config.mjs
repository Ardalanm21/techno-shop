/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jiawaz-digital.bantaco.ir",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
