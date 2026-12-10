
// Load environment variables first
require('dotenv').config();

// DNS configuration for local environments with SRV lookup issues
if (process.env.NODE_ENV !== 'production') {
  try {
    const dns = require('dns');
    dns.setServers(['8.8.8.8', '8.8.4.4']);
  } catch {
    // Ignore if DNS override is unsupported
  }
}

// Import requirements
const app = require('./app');
const connectDb = require('./config/db');

const PORT = process.env.PORT || 3000;

// Start server
const startServer = async () => {
  try {
    await connectDb();

    app.listen(PORT, () => {
      console.log(`Server is Running on Port ${PORT}`);
    });
  } catch (err) {
    console.error('Server Failed to Start:', err.message);
    process.exit(1);
  }
};

startServer();
