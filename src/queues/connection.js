const { Redis } = require("ioredis");

const options = { maxRetriesPerRequest: null };

const connection = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, options)
  : new Redis({
      host: process.env.REDIS_HOST || "localhost",
      port: Number(process.env.REDIS_PORT || 6379),
      ...options,
    });

module.exports = connection;