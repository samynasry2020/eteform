/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    // Image extensions skip middleware, so legacy favicon URLs are redirected here.
    return [
      { source: "/images/favicon-196x196.png", destination: "/favicon.ico", permanent: true },
      { source: "/favicon.ico.png", destination: "/favicon.ico", permanent: true },
    ];
  },
}
