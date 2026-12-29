const http = require("http");
const fs = require("fs");
const path = require("path");

http.createServer((req, res) => {
  fs.readFile(path.join(__dirname, "index.html"), (err, page) => {
    if (err) {
      res.writeHead(500);
      return res.end("index.html is missing");
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(page);
  });
}).listen(process.env.PORT || 3000);
const http = require("http");
const fs = require("fs");
const path = require("path");
const dns = require("dns").promises;
const net = require("net");

const KEY = process.env.PROXY_KEY; // your proxy password, set on Render

// Never let the proxy reach private or internal addresses
const blocked = new net.BlockList();
[["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
 ["172.16.0.0", 12], ["192.168.0.0", 16], ["224.0.0.0", 3]].forEach(([a, n]) => blocked.addSubnet(a, n));

async function safeFetch(address) {
  let url = new URL(address);
  for (let hop = 0; hop < 6; hop++) {
    if (!/^https?:$/.test(url.protocol)) throw new Error("Only web pages are allowed");
    const found = await dns.lookup(url.hostname.replace(/^\[|\]$/g, ""), { all: true });
    if (found.some(f => f.family !== 4 ? !/^[23]/.test(f.address) : blocked.check(f.address)))
      throw new Error("That address is blocked");
    const page = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(20000),
      headers: { "user-agent": "Mozilla/5.0 (Linux; Android 14) Mobile" },
    });
    const next = page.headers.get("location");
    if (page.status >= 300 && page.status < 400 && next) { url = new URL(next, url); continue; }
    return { page, url };
  }
  throw new Error("Too many redirects");
}

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Links go back through the proxy; pictures and styles load straight from the site
function rewrite(html, url) {
  html = html.replace(/<base\b[^>]*>|<meta[^>]+http-equiv[^>]*>/gi, "");
  html = html.replace(/(<a\b[^>]*?\shref=)(["'])(.*?)\2/gi, (all, start, q, link) => {
    try {
      let to = new URL(link.replace(/&amp;/g, "&"), url);
      if (to.hostname.endsWith("duckduckgo.com") && to.searchParams.get("uddg"))
        to = new URL(to.searchParams.get("uddg"));
      if (!/^https?:$/.test(to.protocol)) return all;
      const mine = "/proxy?key=" + encodeURIComponent(KEY) + "&url=" + encodeURIComponent(to.href);
      return start + q + esc(mine) + q + ' target="_self"';
    } catch { return all; }
  });
  // <base> must not break our /proxy links, so make them absolute to this server
  return html;
}

http.createServer(async (req, res) => {
  const here = new URL(req.url, "http://" + req.headers.host);
  if (here.pathname !== "/proxy") {
    return fs.readFile(path.join(__dirname, "index.html"), (err, page) => {
      res.writeHead(err ? 500 : 200, { "content-type": "text/html; charset=utf-8" });
      res.end(err ? "index.html is missing" : page);
    });
  }
  const headers = {
    "content-type": "text/html; charset=utf-8",
    "content-security-policy": "sandbox",
    "referrer-policy": "no-referrer",
  };
  if (!KEY || here.searchParams.get("key") !== KEY) {
    res.writeHead(403, headers);
    return res.end(KEY ? "Wrong password" : "Add PROXY_KEY in Render first");
  }
  try {
    const { page, url } = await safeFetch(here.searchParams.get("url"));
    const type = page.headers.get("content-type") || "";
    if (!type.includes("text/html")) throw new Error("Only web pages can be shown here");
    const origin = "https://" + req.headers.host;
    const base = '<base href="' + esc(url.href) + '">';
    let html = rewrite(await page.text(), url).replaceAll('href="/proxy?', 'href="' + origin + '/proxy?');
    html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + base) : base + html;
    res.writeHead(page.status, headers);
    res.end(html);
  } catch (err) {
    res.writeHead(502, headers);
    res.end("Could not load: " + esc(err.message));
  }
}).listen(process.env.PORT || 3000);
