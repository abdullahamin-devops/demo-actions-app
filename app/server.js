const express = require('express');
const app = express();
app.get('/', (_req, res) => res.send('Hello from GitHub Actions pipeline 👋'));
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Listening on ${port}`));
