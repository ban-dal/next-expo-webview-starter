/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.*.*"],
  transpilePackages: ["@starter/webview-bridge", "@starter/ui"],
};

export default nextConfig;
