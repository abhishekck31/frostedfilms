// Tells Bing (and other IndexNow engines) to crawl every URL in the live sitemap.
// Run after each deploy:  node scripts/indexnow.mjs
const HOST = "www.frostedfilms.in";
const KEY = "27f037e5899b553265de08d8f5013d38"; // must match public/27f037e5899b553265de08d8f5013d38.txt

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
