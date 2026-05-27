/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "192.168.*.*",
  ],
  transpilePackages: [
    "@starter/bridge-contract",
    "@starter/bridge-web",
    "@starter/navigation-contract",
    "@starter/navigation-web",
    "@starter/ui",
  ],
};

export default nextConfig;
