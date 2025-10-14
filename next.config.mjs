import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: "/rvdata/env-files/passioninvesco.env" });

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com","redvisionweb.com","www.redvisionweb.com"],
  },
};

export default nextConfig;
