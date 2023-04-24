import { createProxyMiddleware, Options } from "http-proxy-middleware";
import { NextApiRequest, NextApiResponse } from "next";
import { RequestHandler } from "express";

const apiProxyOptions: Options = {
  target: process.env.BASE_URL,
  changeOrigin: true,
  pathRewrite: {
    "^/api": "",
  },
  onProxyReq(proxyReq, req, res) {
    proxyReq.setHeader("Authorization", `Bearer ${process.env.API_TOKEN}`);
  },
};

const apiProxy: RequestHandler = createProxyMiddleware(
  apiProxyOptions
) as RequestHandler;

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  console.log("*************************")
  console.log("*************************")
  console.log(process.env.API_TOKEN)
  console.log("*************************")
  console.log("*************************")

  apiProxy(req as any, res as any, (err) => {
    if (err) {
      console.error("Error in proxy middleware:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  });
};

export default handler;
