require("dotenv").config();
const path = require("path");
const fs = require("fs");
const { migrate } = require("drizzle-orm/mysql2/migrator");
const { db, pool } = require("./dbconnection");

async function runMigration() {
  const migrationsFolder = path.join(__dirname, "migrations");
  if (!fs.existsSync(migrationsFolder)) {
    console.log("⚠️ No migrations folder found at ./db/migrations.");
    pool.end();
    return;
  }
  try {
    await migrate(db, { migrationsFolder: "./db/migrations" });
    console.log("✅ Migrations applied successfully!");
  } catch (error) {
    console.error("❌ Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    pool.end();
  }
}

runMigration();