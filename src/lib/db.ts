import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'aptitude-test.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    const fs = require('fs');
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');

    db.exec(`
      CREATE TABLE IF NOT EXISTS test_results (
        id TEXT PRIMARY KEY,
        test_type TEXT NOT NULL CHECK(test_type IN ('developer', 'employee')),
        user_name TEXT NOT NULL,
        department TEXT,
        experience TEXT,
        answers TEXT NOT NULL,
        category_scores TEXT NOT NULL,
        total_score INTEGER NOT NULL,
        result_type TEXT NOT NULL,
        result_label TEXT NOT NULL,
        result_description TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    const indexExists = db.prepare(
      "SELECT name FROM sqlite_master WHERE type='index' AND name='idx_test_type'"
    ).get();
    if (!indexExists) {
      db.exec('CREATE INDEX idx_test_type ON test_results(test_type);');
      db.exec('CREATE INDEX idx_created_at ON test_results(created_at DESC);');
    }

    // Migration: deduplicate and add unique index for upsert (same name + test_type = update)
    const upsertIndexExists = db.prepare(
      "SELECT name FROM sqlite_master WHERE type='index' AND name='idx_user_test_unique'"
    ).get();
    if (!upsertIndexExists) {
      // Remove older duplicates before creating unique index (keep the latest)
      db.exec(`
        DELETE FROM test_results WHERE id NOT IN (
          SELECT id FROM (
            SELECT id, ROW_NUMBER() OVER (PARTITION BY user_name, test_type ORDER BY created_at DESC) as rn
            FROM test_results
          ) WHERE rn = 1
        );
      `);
      db.exec('CREATE UNIQUE INDEX idx_user_test_unique ON test_results(user_name, test_type);');
    }

    // Migration: add consistency and timing columns
    const columns = db.prepare("PRAGMA table_info(test_results)").all() as { name: string }[];
    const columnNames = new Set(columns.map(c => c.name));

    if (!columnNames.has('consistency_score')) {
      db.exec('ALTER TABLE test_results ADD COLUMN consistency_score INTEGER;');
    }
    if (!columnNames.has('consistency_data')) {
      db.exec('ALTER TABLE test_results ADD COLUMN consistency_data TEXT;');
    }
    if (!columnNames.has('timing_data')) {
      db.exec('ALTER TABLE test_results ADD COLUMN timing_data TEXT;');
    }
  }
  return db;
}
