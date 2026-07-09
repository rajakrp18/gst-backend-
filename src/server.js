const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize, Party } = require('./models');
const apiRoutes = require('./routes/api');
const seedDatabase = require('./seeders/demoData');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'GST Billing Suite API',
    timestamp: new Date(),
  });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('[Database] Connection established successfully.');

    await sequelize.sync();

    // Check if seeding is needed
    const partyCount = await Party.count();
    if (partyCount === 0) {
      console.log('[Database] Empty database detected. Seeding Indian GST demo data...');
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log(`[Server] Executive GST Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('[Server] Failed to start server:', error);
  }
}

startServer();
