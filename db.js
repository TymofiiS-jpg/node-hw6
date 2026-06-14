import mysql from "mysql2/promise";

// подключение к MySQL
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Tima133711",
  database: "product_db",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
