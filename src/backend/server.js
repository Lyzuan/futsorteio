import http from "node:http";

import { POSITIONS, TEAM_NAMES } from "./constants.js";

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3001);

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  response.end(JSON.stringify(payload));
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    response.end();
    return;
  }

  if (request.method === "GET" && request.url === "/health") {
    sendJson(response, 200, {
      status: "ok",
      service: "futsorteio-backend",
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (request.method === "GET" && request.url === "/api/meta") {
    sendJson(response, 200, {
      positions: POSITIONS,
      teamNames: TEAM_NAMES,
    });
    return;
  }

  sendJson(response, 404, {
    error: "Route not found",
    path: request.url,
  });
});

server.listen(port, host, () => {
  console.log(`Futsorteio backend running at http://${host}:${port}`);
});
