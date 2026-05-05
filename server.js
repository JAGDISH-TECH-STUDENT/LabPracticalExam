const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const publicRoute = require('./src/public');
const privateRoute = require('./src/private');
app.use(publicRoute);
app.use(privateRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
