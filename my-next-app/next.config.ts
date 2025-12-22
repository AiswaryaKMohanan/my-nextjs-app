import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[{hostname:'sp.yimg.com'},{hostname:'fakestoreapi.com'}]
  }
};

export default nextConfig;
