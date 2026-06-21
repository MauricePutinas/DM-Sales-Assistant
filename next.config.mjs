/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Eindeutigen Projekt-Root für File-Tracing setzen (verhindert Lockfile-Warnung).
  outputFileTracingRoot: process.cwd(),
  eslint: {
    // Lint wird separat ausgeführt; Build soll nicht an Style-Regeln scheitern.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Typen werden strikt geprüft – Build bricht bei echten Typfehlern ab.
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
