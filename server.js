// Express server that serves the built Angular app
const express = require('express');
const path = require('path');

const app = express();
const distDir = path.join(__dirname, 'dist', 'parliament-meeting');

app.disable('x-powered-by');
app.use(express.static(distDir));

// Send index.html for every other route so Angular's router can handle it
app.get('/{*splat}', (req, res) => {
  res.sendFile('index.html', { root: distDir });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}`));
