import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true,
	async rewrites() {
		return [
			{
				source: "/be/:path*",
				destination:
					"https://scholarship-app-be-production.up.railway.app/:path*",
			},
		];
	},
};

export default nextConfig;
