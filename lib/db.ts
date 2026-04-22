import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(process.cwd(), "gymsaas.db");
const db = new Database(dbPath);

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS gyms (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    owner_email TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS members (
    id TEXT PRIMARY KEY,
    gym_id TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    gender TEXT,
    membership_start DATE NOT NULL,
    membership_end DATE NOT NULL,
    qr_code TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gym_id) REFERENCES gyms(id)
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id TEXT PRIMARY KEY,
    member_id TEXT NOT NULL,
    check_in_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id)
  );
`);

// Seed initial gym if none exists
const existingGym = db.prepare("SELECT * FROM gyms LIMIT 1").get();
if (!existingGym) {
  db.prepare("INSERT INTO gyms (id, name, owner_email) VALUES (?, ?, ?)")
    .run("default-gym", "PowerHouse Gym", "admin@powerhouse.com");
}

export default db;
