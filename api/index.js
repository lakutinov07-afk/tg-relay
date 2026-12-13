export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const target = "https://api." + "telegram.org" + url.pathname + url.search;
  const response = await fetch(target, {
    method: req.method,
    headers: { "Content-Type": "application/json" },
    body: req.method !== "GET" && req.method !== "HEAD" ? JSON.stringify(req.body) : undefined,
  });
  const data = await response.text();
  res.status(response.status).send(data);
}
