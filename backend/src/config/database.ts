import postgres from "postgres";
import dotenv from "dotenv";

dotenv.config();

class Database {
    private static instance: Database;
    private sql: postgres.Sql;

    private constructor() {
        this.sql = postgres({
            host: process.env.DB_HOST || "localhost",
            port: Number(process.env.DB_PORT) || 5432,
            username: process.env.DB_USER || "postgres",
            password: process.env.DB_PASSWORD || "",
            database: process.env.DB_NAME || "postgres",

            max: 10,
            idle_timeout: 20,
            connect_timeout: 10,
        });
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public getClient(): postgres.Sql {
        return this.sql;
    }

    public async transaction(
        callback: (sql: postgres.TransactionSql) => Promise<void>
    ): Promise<void> {
        await this.sql.begin(callback);
    }

    public async testConnection(): Promise<boolean> {
        try {
            await this.sql`SELECT 1`;
            console.log("Database connected successfully");
            return true;
        } catch (error) {
            console.error("Database connection failed:", error);
            return false;
        }
    }

    public async close(): Promise<void> {
        await this.sql.end();
        console.log("Database connection closed");
    }
}

export default Database;
