const express = require('express');
const _ = require('lodash');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from DevSecOps test app!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
