import { db } from "./src/db/index.js";
import { agents, vehicles } from "./src/db/schema.js";

async function seed() {
  await db.run(
    `CREATE TABLE IF NOT EXISTS agents (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT NOT NULL,
      efficiency REAL NOT NULL,
      lastSync TEXT NOT NULL
    )`
  );
  
  await db.run(
    `CREATE TABLE IF NOT EXISTS vehicles (
      id TEXT PRIMARY KEY,
      model TEXT NOT NULL,
      range INTEGER NOT NULL,
      horsepower INTEGER NOT NULL,
      status TEXT NOT NULL
    )`
  );

  // Clear existing
  await db.delete(agents);
  await db.delete(vehicles);

  await db.insert(agents).values([
    { id: "A1", name: "Omega Phanuel L0", type: "Command", status: "Active", efficiency: 99.9, lastSync: new Date().toISOString() },
    { id: "A2", name: "Aetheris HydroSyn SI", type: "Energy", status: "Active", efficiency: 100.0, lastSync: new Date().toISOString() },
    { id: "A3", name: "Colossus Ledger", type: "Audit", status: "Synchronized", efficiency: 99.8, lastSync: new Date().toISOString() },
  ]);

  await db.insert(vehicles).values([
    { id: "V1", model: "Tesla AETHERIS L023", range: 1177, horsepower: 2300, status: "Active" },
    { id: "V2", model: "Thrower AeroMotive Stealth", range: 950, horsepower: 1850, status: "Standby" },
  ]);

  console.log("Database seeded");
}

seed().catch(console.error);
