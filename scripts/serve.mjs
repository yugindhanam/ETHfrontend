import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { URL } from "node:url";
import process from "node:process";

const root = fileURLToPath(new URL("../dist/", import.meta.url));
const types = {
  ".html": "text/html",
  ".rsc": "text/x-component",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};
http
  .createServer(async (req, res) => {
    try {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405).end();
        return;
      }
      const url = new URL(req.url, "http://localhost");
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === "/_next/image") pathname = url.searchParams.get("url") || "";
      const caseMatch = /^\/work\/([a-z0-9-]+)\/?$/.exec(pathname);
      const flightRequest = req.headers.rsc === "1" || url.searchParams.has("_rsc");
      if (caseMatch) pathname = `/pages/${caseMatch[1]}.${flightRequest ? "rsc" : "html"}`;
      else if (pathname === "/" || /^\/(work|services|about|contact)\/?$/.test(pathname))
        pathname = flightRequest ? "/index.rsc" : "/index.html";
      const file = path.resolve(root, "." + pathname);
      if (!file.startsWith(root)) {
        res.writeHead(403).end();
        return;
      }
      const info = await stat(file);
      const data = await readFile(file);
      const headers = {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
        "Accept-Ranges": "bytes",
      };
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
      if (range) {
        const start = Number(range[1]),
          end = Math.min(Number(range[2] || info.size - 1), info.size - 1);
        if (start > end) {
          res.writeHead(416).end();
          return;
        }
        res.writeHead(206, {
          ...headers,
          "Content-Range": `bytes ${start}-${end}/${info.size}`,
          "Content-Length": end - start + 1,
        });
        res.end(req.method === "HEAD" ? undefined : data.subarray(start, end + 1));
      } else {
        res.writeHead(200, { ...headers, "Content-Length": data.length });
        res.end(req.method === "HEAD" ? undefined : data);
      }
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    }
  })
  .listen(4173, "127.0.0.1", () => process.stdout.write("OnlyAgents: http://localhost:4173\n"));
