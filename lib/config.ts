const db = new URL(process.env.DATABASE_URL as string);


export const DB_CONFIG = {
  host: db.hostname,
  port: Number(db.port || 3306),
  user: decodeURIComponent(db.username),
  password: decodeURIComponent(db.password),
  database: db.pathname.replace("/", ""),
  connectionLimit: 1,
};

export const JWT_KEY = process.env.JWT_KEY || "default_secret_key";