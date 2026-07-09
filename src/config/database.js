const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

require('dotenv').config();

const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const sqlitePath = path.join(dataDir, 'gstbilling.sqlite');

let sequelize;

const usePostgres = process.env.DATABASE_URL || (process.env.PG_HOST && process.env.PG_USER);

if (usePostgres) {
  console.log('[Database] Connecting to PostgreSQL...');
  sequelize = new Sequelize(
    process.env.DATABASE_URL || process.env.PG_DATABASE || 'gstbilling',
    process.env.PG_USER || 'postgres',
    process.env.PG_PASSWORD || 'postgres',
    {
      host: process.env.PG_HOST || 'localhost',
      port: process.env.PG_PORT || 5432,
      dialect: 'postgres',
      logging: false,
      pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    }
  );
} else {
  console.log('[Database] Using SQLite persistent database fallback:', sqlitePath);
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: sqlitePath,
    logging: false,
  });
}

module.exports = sequelize;
