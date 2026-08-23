import { pool } from "../db/pool";

async function seed() {
  try {
    await pool.query(`
            INSERT INTO worker_types(name) 
            VALUES ('MASON'),('CARPENTER'),('ELECTRICIAN'),('ENGINEER')      
                
            
            `);
  } catch (err) {
    console.error("Seeding Failed", err);
  } finally {
    await pool.end();
  }
}

seed();
