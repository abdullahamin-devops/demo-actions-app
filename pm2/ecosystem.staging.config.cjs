module.exports = {
  apps: [{
    name: "demo-actions-staging",
    script: "app/server.js",
    env: { NODE_ENV: "staging", PORT: 4001 } // staging on 4001
  }]
}
