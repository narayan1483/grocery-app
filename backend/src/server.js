require('dotenv').config();
const app = require('./app');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 5000;

// Ensure database directory exists
const dbDir = path.join(__dirname, '../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log(`Created database folder at: ${dbDir}`);
}

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`  FreshCart Backend Server is Running!`);
  console.log(`  Local URL:  http://localhost:${PORT}`);
  console.log(`  Health API: http://localhost:${PORT}/api/products`);
  console.log(`  Press CTRL+C to stop the server`);
  console.log(`===============================================`);
});
