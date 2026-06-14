import db from "./db.js";

async function initDB() {
  try {
    const sql = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL
      )
    `;

    await db.query(sql);

    console.log("Table 'products' created successfully");
    process.exit();
  } catch (error) {
    console.error("Error creating table:", error.message);
    process.exit(1);
  }
}

initDB();
