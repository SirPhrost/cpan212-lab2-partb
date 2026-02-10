const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

app.get("/callback", (req, res) => {
  setTimeout(() => {
    try {
      const data = { id: 1, name: "Shacquile" };
      res.json(data);
    } catch (err) {
      res.status(500).send("Callback error");
    }
  }, 1000);
});

function getDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 2, name: "Shacquile" };
      resolve(data);
    }, 1000);
  });
}

app.get("/promise", (req, res) => {
  getDataPromise()
    .then(data => res.json(data))
    .catch(() => res.status(500).send("Promise error"));
});

async function getDataAsync() {
  return { id: 3, name: "Shacquile" };
}

app.get("/async", async (req, res) => {
  try {
    await new Promise(r => setTimeout(r, 1000));
    const data = await getDataAsync();
    res.json(data);
  } catch {
    res.status(500).send("Async error");
  }
});

app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("data.txt", "utf-8");
    res.send(content);
  } catch {
    res.status(500).send("File read error");
  }
});

function simulateDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(500);
    steps.push("Login complete");

    await simulateDelay(500);
    steps.push("Fetched user data");

    await simulateDelay(500);
    steps.push("Rendered UI");

    res.json({ steps });
  } catch {
    res.status(500).send("Chain error");
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
