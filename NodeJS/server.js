const http = require("http");
const { URL } = require("url");

let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

const sendJSON = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

const parseBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      if (!body) return resolve(null);
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const parts = pathname.split("/").filter(Boolean); // ["api", "users", "1"]

  // Root
  if (req.method === "GET" && pathname === "/") {
    return sendJSON(res, 200, "Hello, Welcome to the node server");
  }

  // /api/users
  if (parts[0] === "api" && parts[1] === "users") {
    const id = parts[2] ? Number(parts[2]) : null;

    // GET /api/users
    if (req.method === "GET" && id === null) {
      return sendJSON(res, 200, users);
    }

    // GET /api/users/:id
    if (req.method === "GET" && id !== null) {
      const user = users.find((u) => u.id === id);
      return user
        ? sendJSON(res, 200, user)
        : sendJSON(res, 404, { error: "User not found" });
    }

    // POST /api/users
    if (req.method === "POST" && id === null) {
      try {
        const body = await parseBody(req);
        if (!body || !body.name)
          return sendJSON(res, 400, { error: "Missing name" });
        const newUser = { id: Date.now(), name: body.name };
        users.push(newUser);
        return sendJSON(res, 201, newUser);
      } catch {
        return sendJSON(res, 400, { error: "Invalid JSON" });
      }
    }

    // PUT /api/users/:id
    if (req.method === "PUT" && id !== null) {
      try {
        const body = await parseBody(req);
        if (!body || !body.name)
          return sendJSON(res, 400, { error: "Missing name" });
        const idx = users.findIndex((u) => u.id === id);
        if (idx === -1) return sendJSON(res, 404, { error: "User not found" });
        users[idx].name = body.name;
        return sendJSON(res, 200, users[idx]);
      } catch {
        return sendJSON(res, 400, { error: "Invalid JSON" });
      }
    }

    // DELETE /api/users/:id
    if (req.method === "DELETE" && id !== null) {
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return sendJSON(res, 404, { error: "User not found" });
      const deleted = users.splice(idx, 1)[0];
      return sendJSON(res, 200, deleted);
    }
  }

  // Not found
  sendJSON(res, 404, { error: "Not found" });
});

// Log every request
server.on("request", (req, res) => {
  console.log(`Request for ${req.url}`);
});

server.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
