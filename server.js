const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const publicRoute = require('./Routes/public');
const privateRoute = require('./Routes/private');

// Route registration
app.use(publicRoute);
app.use(privateRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
