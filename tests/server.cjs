"use strict";
// Loopback-only, one disposable reservation per test. No production storage.
const { createServer } = require("node:http");

function page(title, content) {
  return `<!doctype html><html lang="en"><meta charset="utf-8">
    <title>${title}</title><main><h1>${title}</h1>${content}</main></html>`;
}

function form(name = "", slot = "", error = "") {
  const safe = name.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const invalid = field => error === field ? 'aria-invalid="true" aria-describedby="error"' : "";
  const message = error === "name" ? "Enter your name." : "9 am is full. Choose 10 am.";
  return page(error ? "Correct your pickup" : "Book a pickup", `
    ${error ? '<p id="error"><a href="#' + error + '">' + message + '</a></p>' : ""}
    <form method="post" action="/book">
      <label for="name">Name</label>
      <input id="name" name="name" autocomplete="name" required value="${safe}" ${invalid("name")}>
      <label for="slot">Pickup time</label>
      <select id="slot" name="slot" ${invalid("slot")}>
        <option value="9">9 am</option>
        <option value="10" ${slot === "10" ? "selected" : ""}>10 am</option>
      </select>
      <button>Reserve</button>
    </form>`);
}

module.exports = function fixture() {
  const saved = [];
  const server = createServer(async (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    if (req.method === "GET" && req.url === "/") return res.end(form());
    if (req.method === "GET" && req.url === "/receipt" && saved.length)
      return res.end(page("Pickup confirmed", "<p>10 am</p>"));
    if (req.method !== "POST" || req.url !== "/book") return res.writeHead(404).end();
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 4096) return res.writeHead(413).end();
    }
    const data = new URLSearchParams(body);
    const name = data.get("name") || "";
    const slot = data.get("slot");
    if (!name.trim() || slot !== "10")
      return res.writeHead(422).end(form(name, slot, name.trim() ? "slot" : "name"));
    if (saved.length && saved[0].name !== name) return res.writeHead(409).end();
    if (!saved.length) saved.push({ name, slot });
    res.writeHead(303, { Location: "/receipt" }).end();
  });
  return { server, saved };
};
