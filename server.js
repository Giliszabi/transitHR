const express = require("express");
const path = require("path");
const basicAuth = require("express-basic-auth");

const app = express();
const port = Number(process.env.PORT || 8080);

const authUser = process.env.BASIC_AUTH_USER;
const authPass = process.env.BASIC_AUTH_PASS;
const htmlFile = process.env.HTML_FILE || "transitplus-berkalk-demo.html";
const normalizedHtmlFile = path.basename(htmlFile);
const htmlAbsolutePath = path.join(__dirname, normalizedHtmlFile);

if (!authUser || !authPass) {
  console.error("Missing BASIC_AUTH_USER or BASIC_AUTH_PASS environment variable.");
  process.exit(1);
}

app.use(
  basicAuth({
    users: { [authUser]: authPass },
    challenge: true,
    realm: "transitHR-demo"
  })
);

app.get("/", (_req, res) => {
  res.sendFile(htmlAbsolutePath);
});

app.get(`/${normalizedHtmlFile}`, (_req, res) => {
  res.sendFile(htmlAbsolutePath);
});

// Explicit deny-list fallback: everything else is blocked.
app.all("*", (_req, res) => {
  res.status(403).type("text/plain").send("Forbidden");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
