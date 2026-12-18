import type {NextConfig} from "next";
const config:NextConfig={async rewrites(){return [{source:"/api/:path*",destination:(process.env.API_SERVER_URL||"http://localhost:5000").replace(/\/$/,"")+"/api/:path*"}]},experimental:{proxyClientMaxBodySize:"55mb"}};
export default config;
