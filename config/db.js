import { Pool } from "pg";
const pool = new Pool({
  host: "localhost",
  password: "postgres",
  port: 5432,
  user: "postgres",
  database: "docker_db",
});
export default pool;
