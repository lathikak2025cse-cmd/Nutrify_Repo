
// Load environment variables first
require('dotenv').config();

// DNS configuration
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Import requirements
const app = require('./app');
const connectDb = require('./config/db');

// Start server
const startServer = async () => {
    try {
        await connectDb();

        app.listen(process.env.PORT, () => {
            console.log(`Server is Running on Port ${process.env.PORT}`);
        });
    }
    catch (err) {
        console.log("Server Failed to Start");
    }
};

startServer();
