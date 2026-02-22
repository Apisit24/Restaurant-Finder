import postgres from "postgres";
import dotenv from "dotenv";

dotenv.config();

const sql = postgres({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "postgres",
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
});

export const testConnection = async (): Promise<boolean> => {
    try {
        await sql`SELECT 1`;
        console.log("Database connected successfully");
        return true;
    } catch (error) {
        console.error("Database connection failed:", error);
        return false;
    }
};

export const closeConnection = async (): Promise<void> => {
    await sql.end();
    console.log("Database connection closed");
};

export default sql;
