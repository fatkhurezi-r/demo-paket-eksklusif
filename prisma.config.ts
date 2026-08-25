import path from 'node:path';
import { defineConfig } from 'prisma/config';
import { PrismaBetterSQLite } from '@prisma/adapter-better-sqlite3';
import Database from 'better-sqlite3';

export default defineConfig({
  earlyAccess: true,
  schema: path.join('prisma', 'schema.prisma'),
  datasource: {
    url: `file:${path.join('prisma', 'dev.db')}`,
  },
  migrate: {
    adapter: () => {
      const db = new Database(path.join('prisma', 'dev.db'));
      return new PrismaBetterSQLite(db);
    }
  }
});
