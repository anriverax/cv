/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, "src/styles")]
  },
  images: {
    // El optimizador de Next 13 tiene fallos criticos sin parche en esta version.
    // Las imagenes ya estan comprimidas; reactivar solo tras migrar a Next 16.
    unoptimized: true
  }
};

module.exports = nextConfig;
