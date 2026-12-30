import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const MAX_BYTES = 4_000_000;
const hostLabel = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/i;

const obj = (v) => (v && typeof v === "object" ? v : {});
const arr = (v) => (Array.isArray(v) ? v : []);
const str = (v) => (typeof v === "string" ? v : "");

function publicUrl(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password || url.port) return null;
  const labels = url.hostname.replace(/\.$/, "").split(".");
  const tld = labels.at(-1) ?? "";
  if (labels.length < 2 || !labels.every((l) => hostLabel.test(l))) return null;
  if (!/^(?:[a-z]{2,}|xn--[a-z0-9-]+)$/i.test(tld)) return null;
  if (/^(?:local|localhost|internal|intranet|lan|home|corp|arpa|test|invalid)$/i.test(tld))
    return null;
  return url;
}

async function readText(res) {
  const reader = res.body?.getReader();
  if (!reader) return "";
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      break;
    }
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.length;
  }
  const charset =
    /charset=["']?([\w-]+)/i.exec(res.headers.get("content-type") ?? "")?.[1] ??
    /<meta[^>]+charset=["']?([\w-]+)/i.exec(
      new TextDecoder("latin1").decode(bytes.slice(0, 2048)),
    )?.[1] ??
    "utf-8";
  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
}

async function fetchPublic(address) {
  let next = address;
  for (let hop = 0; hop < 6; hop++) {
    const url = publicUrl(next);
    if (!url) return null;
    const res = await fetch(url.href, {
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
      headers: {
        "user-agent": UA,
        accept: "text/html,*/*;q=0.8",
        "accept-language": "en,*;q=0.5",
      },
    });
    const to = res.headers.get("location");
    if (res.status < 300 || res.status > 399 || !to) return { res, url: url.href };
    await res.body?.cancel();
    next = new URL(to, url).href;
  }
  return null;
}

async function callParallel(name, args) {
  const res = await fetch("https://search.parallel.ai/mcp", {
    method: "POST",
    signal: AbortSignal.timeout(25_000),
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });
  if (!res.ok) throw new Error(`search service answered ${res.status}`);
  const body = await res.text();
  const line = body.startsWith("{") ? body : (/^data: (.*)$/m.exec(body)?.[1] ?? "{}");
  const text = str(obj(arr(obj(obj(JSON.parse(line)).result).content)[0]).text);
  return obj(JSON.parse(text));
}

async function readable(url) {
  try {
    const data = await callParallel("web_fetch", { urls: [url], full_content: true });
    const hit = obj(arr(data.results)[0]);
    const markdown = str(hit.full_content) || arr(hit.excerpts).map(str).join("\n\n");
    if (markdown)
      return {
        kind: "text",
        url,
        title: str(hit.title) || url,
        markdown: markdown.slice(0, 80_000),
      };
  } catch (err) {
    console.error("readable copy failed", err);
  }
  return { kind: "error", message: "That site didn’t let this browser in." };
}

async function loadPage(address) {
  if (!publicUrl(address)) return { kind: "error", message: "That isn’t a public web address." };
  try {
    const got = await fetchPublic(address);
    if (!got)
      return { kind: "error", message: "That address leads somewhere this browser can’t go." };
    const { res, url } = got;
    const type = (res.headers.get("content-type") ?? "").toLowerCase();
    if (res.ok) {
      const media = /^(image|video|audio)\//.exec(type)?.[1];
      if (media || !/html|xml|text\/plain/.test(type)) {
        await res.body?.cancel();
        return { kind: media ?? "file", url };
      }
    }
    const html = await readText(res);
    if (!res.ok || /<title>\s*(?:just a moment|attention required|access denied)/i.test(html))
      return readable(url);
    const policy = res.headers.get("content-security-policy") ?? "";
    const framable = !res.headers.get("x-frame-options") && !/frame-ancestors/i.test(policy);
    return { kind: "page", url, html, framable };
  } catch (err) {
    console.error("page load failed", err);
    return readable(address);
  }
}

async function webSearch(query) {
  try {
    const data = await callParallel("web_search", { objective: query, search_queries: [query] });
    const hits = arr(data.results).map((r) => {
      const hit = obj(r);
      const snippet = arr(hit.excerpts)
        .map(str)
        .join(" ")
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[#*_\\|>]+/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 180);
      return { url: str(hit.url), title: str(hit.title) || str(hit.url), snippet };
    });
    if (hits.length) return hits.filter((h) => h.url);
  } catch (err) {
    console.error("web search failed, using Wikipedia", err);
  }
  const res = await fetch(
    `https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srsearch=${encodeURIComponent(query)}`,
    { headers: { "user-agent": UA }, signal: AbortSignal.timeout(15_000) },
  );
  return arr(obj(obj(await res.json()).query).search).map((r) => {
    const title = str(obj(r).title);
    return {
      title: `${title} – Wikipedia`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`,
      snippet: str(obj(r).snippet)
        .replace(/<[^>]+>/g, "")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&"),
    };
  });
}

async function videoSearch(query) {
  const res = await fetch(
    `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    {
      headers: { "user-agent": UA, "accept-language": "en", cookie: "SOCS=CAI" },
      signal: AbortSignal.timeout(15_000),
    },
  );
  const json = /ytInitialData = (\{.*?\});<\/script>/s.exec(await res.text())?.[1];
  if (!json) throw new Error("no video list");
  const hits = [];
  const walk = (node) => {
    if (!node || typeof node !== "object" || hits.length >= 20) return;
    const video = obj(obj(node).videoRenderer);
    const id = str(video.videoId);
    if (id) {
      const run = (v) => str(obj(arr(obj(v).runs)[0]).text);
      const title = arr(obj(video.title).runs)
        .map((r) => str(obj(r).text))
        .join("");
      hits.push({
        id,
        title,
        by: run(video.longBylineText),
        length: str(obj(video.lengthText).simpleText),
      });
      return;
    }
    Object.values(node).forEach(walk);
  };
  walk(JSON.parse(json));
  return hits;
}

async function photoSearch(query) {
  const res = await fetch(
    `https://api.openverse.org/v1/images/?page_size=20&q=${encodeURIComponent(query)}`,
    { headers: { "user-agent": "o9-system/1.0" }, signal: AbortSignal.timeout(15_000) },
  );
  if (!res.ok) throw new Error(`photo search answered ${res.status}`);
  return arr(obj(await res.json()).results).map((r) => {
    const p = obj(r);
    const license = str(p.license).toUpperCase();
    return {
      url: str(p.url),
      thumb: str(p.thumbnail),
      title: str(p.title),
      by: [str(p.creator), license && `CC ${license}`].filter(Boolean).join(", "),
      source: str(p.foreign_landing_url),
    };
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);
  try {
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(html);
    }
    if (url.pathname === "/api/page") {
      const target = url.searchParams.get("url") || "";
      return sendJson(res, 200, await loadPage(target));
    }
    if (url.pathname === "/api/search") {
      const q = (url.searchParams.get("q") || "").trim();
      if (!q) return sendJson(res, 200, []);
      return sendJson(res, 200, await webSearch(q));
    }
    if (url.pathname === "/api/videos") {
      const q = (url.searchParams.get("q") || "").trim();
      if (!q) return sendJson(res, 200, []);
      return sendJson(res, 200, await videoSearch(q));
    }
    if (url.pathname === "/api/photos") {
      const q = (url.searchParams.get("q") || "").trim();
      if (!q) return sendJson(res, 200, []);
      return sendJson(res, 200, await photoSearch(q));
    }
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  } catch (err) {
    console.error(err);
    sendJson(res, 500, { kind: "error", message: "Something went wrong on the server." });
  }
});

server.listen(PORT, () => console.log(`o|9 running on http://localhost:${PORT}`));
