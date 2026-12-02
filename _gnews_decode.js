// Decode Google News RSS article links to publisher URLs
const ids = process.argv.slice(2);

function req(id) {
  const payload = [[["Fbv4je", JSON.stringify(["garturlreq", [["en-US", "US", ["FINANCE_TOP_INDICES", "WEB_TEST_1_0_0"], null, null, 1, 1, "US:en", null, 180, null, null, null, null, null, 0, null, null, [1608992183, 723341000]], "en-US", "US", 1, [2, 3, 4, 8], 1, 0, "655000234", 0, 0, null, 0], id, 0, 1]), null, "generic"]]];
  return fetch("https://news.google.com/_/DotsSplashUi/data/batchexecute", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
    },
    body: "f.req=" + encodeURIComponent(JSON.stringify(payload))
  }).then(r => r.text());
}

(async () => {
  for (const id of ids) {
    try {
      const txt = await req(id);
      const m = txt.match(/https?:\\?\/\\?\/[^"\\]+/g);
      let url = null;
      if (m) {
        for (const raw of m) {
          const u = raw.replace(/\\\//g, "/");
          if (!u.includes("news.google.com") && !u.includes("gstatic") && u.length > 20) { url = u; break; }
        }
      }
      console.log(id.slice(0, 24) + " => " + (url || "NOT_FOUND"));
    } catch (e) {
      console.log(id.slice(0, 24) + " => ERR " + e.message);
    }
  }
})();
