require("dotenv").config();

module.exports = {
  development: {
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASS || "admin",
    database: process.env.DB_NAME || "assets_db",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: "postgres",

    logging: false,

    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },

    define: {
      timestamps: true,
      underscored: true
    }
  },

  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: "postgres",

    logging: false,

    pool: {
      max: 10,
      min: 2,
      acquire: 30000,
      idle: 10000
    },

    define: {
      timestamps: true,
      underscored: true
    }
  }
};