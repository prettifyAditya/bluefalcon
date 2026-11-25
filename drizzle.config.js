import "dotenv/config";

const user = process.env.DB_USER || "root";
const password = process.env.DB_PASS || process.env.DB_PASSWORD || "";
const host = process.env.DB_HOST || "localhost";
const port = process.env.DB_PORT || 3306;
const database = process.env.DB_NAME || "bluefalconweb";

const auth = password ? `${user}:${encodeURIComponent(password)}` : user;
const url = process.env.DATABASE_URL || `mysql://${auth}@${host}:${port}/${database}`;

/** @type {import("drizzle-kit").Config} */
export default {
  schema: "./db/schema",
  out: "./db/migrations",
  dialect: "mysql",
  dbCredentials: {
    url,
  },
};