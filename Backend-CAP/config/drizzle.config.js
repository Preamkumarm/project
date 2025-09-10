// drizzle.config.js
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    schema: './schema.js', // Update this path to match your schema file location
    out: './migrations',
    dialect: 'postgresql',
    dbCredentials: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    },
});
