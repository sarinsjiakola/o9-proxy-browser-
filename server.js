
const express = require("express");
const cheerio = require("cheerio");
const dns = require("dns").promises;
const ipaddr = require("ipaddr.js");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>o|9 Proxy Browser</title>
<style>
body{margin:0;background:#080808;color:#fff;font-family:Arial;text-align:center}
header{padding:25px;font-size:28px;letter-spacing:5px}
input{width:75%;padding:15px;border-radius:30px;border:1px solid #555;background:#111;color:white}
button{padding:14px;background:white;color:black;border:0;border-radius:25px;margin:10px}
iframe{width:100%;height:70vh;border:0}
</style>
</head>
<body>
<header>o|9</header>
<form id="f">
<input id="url" placeholder="Search or enter URL">
<button>GO</button>
</form>
<div id="status"></div>
<iframe id="view"></iframe>
<script>
document.getElementById("f").onsubmit=async e=>{
e.preventDefault();
let u=document.getElementById("url").value.trim();
if(!u.includes("."))u="https://www.google.com/search?q="+encodeURIComponent(u);
else if(!u.startsWith("http"))u="https://"+u;
document.getElementById("status").innerText="Loading...";
document.getElementById("view").src="/proxy?url="+encodeURIComponent(u);
};
</script>
</body>
</html>
  `);
});

app.get("/proxy", async (req, res) => {
  try {
    let url = new URL(req.query.url);
    if (!["http:", "https:"].includes(url.protocol)) {
      return res.status(400).send("Only HTTP and HTTPS allowed");
    }

    const addresses = await dns.lookup(url.hostname, { all: true });
    if (!addresses.length) return res.status(400).send("Host unavailable");

    for (const item of addresses) {
      const addr = ipaddr.parse(item.address);
      if (addr.range() !== "unicast") {
        return res.status(403).send("Private or restricted host blocked");
      }
    }

    const response = await fetch(url, {
      redirect: "manual",
      headers: { "User-Agent": "Mozilla/5.0 o9Proxy" },
      signal: AbortSignal.timeout(15000)
    });

    if ([301,302,303,307,308].includes(response.status)) {
      const next = new URL(response.headers.get("location"), url);
      return res.redirect("/proxy?url=" + encodeURIComponent(next.href));
    }

    const type = response.headers.get("content-type") || "";
    res.set("Content-Type", type);
    res.set("X-Frame-Options", "SAMEORIGIN");
    res.send(await response.text());
  } catch (e) {
    res.status(500).send("Could not load site. Try another URL.");
  }
});

app.listen(PORT, () => console.log("o9 proxy running on " + PORT));
