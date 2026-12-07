import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/parts",
        destination: "/equipments",
        permanent: true,
      },
      {
        source: "/parts/",
        destination: "/equipments",
        permanent: true,
      },
      {
        source: "/home-2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home-2/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/products",
        destination: "/equipments",
        permanent: true,
      },
      {
        source: "/products/",
        destination: "/equipments",
        permanent: true,
      },
      {
        source: "/privacy-policy-2",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/privacy-policy-2/",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/2026/12/which-air-filtration-system-spare-parts-should-you-keep-on-the-shelf",
        destination: "/blog/which-air-filtration-system-spare-parts-should-you-keep-on-the-shelf",
        permanent: true,
      },
      {
        source: "/2026/11/planning-a-filtration-shutdown-how-to-build-your-spare-parts-list",
        destination: "/blog/planning-a-filtration-shutdown-how-to-build-your-spare-parts-list",
        permanent: true,
      },
      {
        source: "/2026/10/replacing-drum-filter-media-what-to-confirm-before-you-order",
        destination: "/blog/replacing-drum-filter-media-what-to-confirm-before-you-order",
        permanent: true,
      },
      {
        source: "/2026/09/dust-collector-still-leaking-after-a-filter-change-what-to-check",
        destination: "/blog/dust-collector-still-leaking-after-a-filter-change-what-to-check",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
