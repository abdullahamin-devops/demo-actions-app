module.exports = {
  apps: [{
    name: "demo-actions-prod",
    script: "app/server.js",
    env: { NODE_ENV: "production", PORT: 4002 } // production on 4002
  }]
}
