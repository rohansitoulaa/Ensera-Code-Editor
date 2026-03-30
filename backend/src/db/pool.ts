// db/pool.ts
import { Pool } from "pg";

const {
  DATABASE_URL,
  PGHOST,
  PGPORT,
  PGDATABASE,
  PGUSER = "postgres",
  PGPASSWORD = "root",
  PGSSLMODE,
  NODE_ENV,
} = process.env;

const isProd = NODE_ENV === "production";
const ssl = DATABASE_URL
  ? (PGSSLMODE && PGSSLMODE !== "disable") || isProd
    ? { rejectUnauthorized: false }
    : undefined
  : (PGSSLMODE && PGSSLMODE !== "disable") || isProd
    ? { rejectUnauthorized: false }
    : undefined;

function resolveDbConfig() {
  if (DATABASE_URL && DATABASE_URL.trim()) {
    let parsed: URL;
    try {
      parsed = new URL(DATABASE_URL);
    } catch {
      throw new Error("Invalid DATABASE_URL format.");
    }

    const passwordFromUrl = decodeURIComponent(parsed.password ?? "");
    const resolvedPassword = passwordFromUrl || (PGPASSWORD ?? "");

    if (typeof resolvedPassword !== "string") {
      throw new Error(
        "Database password is not a string. Set DATABASE_URL or PGPASSWORD in backend/.env.",
      );
    }

    if (!resolvedPassword) {
      throw new Error(
        "Database password is empty. Use DATABASE_URL with user:password@host or set PGPASSWORD.",
      );
    }

    return {
      connectionString: DATABASE_URL,
      password: resolvedPassword,
      ssl,
      max: 20,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
      allowExitOnIdle: false,
    };
  }

  const resolvedPassword = PGPASSWORD ?? "";
  if (!resolvedPassword) {
    throw new Error(
      "PGPASSWORD is missing. Set DATABASE_URL or PGHOST/PGUSER/PGPASSWORD/PGDATABASE in backend/.env.",
    );
  }

  return {
    host: PGHOST,
    port: PGPORT ? Number(PGPORT) : 5432,
    database: PGDATABASE,
    user: PGUSER,
    password: resolvedPassword,
    ssl,
    max: 20,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    allowExitOnIdle: false,
  };
}

export const pool = new Pool(resolveDbConfig());

pool.on("error", (err: Error) => {
  // eslint-disable-next-line no-console
  console.error("Unexpected PG pool error:", err);
});

export async function ensureEditorSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS file_nodes (
      id TEXT PRIMARY KEY,
      instance_id TEXT NOT NULL,
      parent_id TEXT NULL REFERENCES file_nodes(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK (type IN ('file', 'folder')),
      content TEXT NULL,
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      CONSTRAINT file_nodes_content_check CHECK (
        (type = 'file') OR (content IS NULL)
      )
    );
  `);

  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS file_nodes_single_root_per_instance
      ON file_nodes (instance_id)
      WHERE parent_id IS NULL;
  `);

  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS file_nodes_unique_name_per_parent
      ON file_nodes (instance_id, parent_id, name)
      WHERE parent_id IS NOT NULL;
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS file_nodes_instance_parent_idx
      ON file_nodes (instance_id, parent_id);
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS file_nodes_instance_id_idx
      ON file_nodes (instance_id, id);
  `);
}
