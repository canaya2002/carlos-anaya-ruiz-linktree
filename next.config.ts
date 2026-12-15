import type { NextConfig } from "next";

/**
 * Esta página de enlaces se mudó al sitio principal:
 * https://www.carlosanayaruiz.com/es/enlaces
 * Todas las rutas redirigen ahí con 308 (permanente). Next.js conserva la query
 * (UTM) al redirigir. El código anterior se queda en el repo como respaldo.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/", destination: "https://www.carlosanayaruiz.com/es/enlaces", permanent: true },
      { source: "/:path*", destination: "https://www.carlosanayaruiz.com/es/enlaces", permanent: true },
    ];
  },
};
export default nextConfig;
