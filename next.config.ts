import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  "env":{
    API_KEY:'very-secret-key',
    BACKEND_URL:'http://localhost:8080'
  }
};

export default nextConfig;
