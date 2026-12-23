/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The catalogue used to live at /course.
    return [{ source: "/course", destination: "/courses", permanent: true }];
  },
};

export default nextConfig;
