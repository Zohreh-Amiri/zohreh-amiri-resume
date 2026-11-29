import fs from 'fs';
import os from 'os';
import path from 'path';
import { DatabaseSchema } from './types';
import { initialSeedData } from './seed-data';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');
const TMP_DB_FILE = path.join(os.tmpdir(), 'zohreh_amiri_db.json');
const IS_SERVERLESS_RO = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

function ensureLocalDirectories(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
}

export function getDatabase(): DatabaseSchema {
  // On serverless environments (like Vercel), check writable /tmp cache first for runtime updates
  if (IS_SERVERLESS_RO && fs.existsSync(TMP_DB_FILE)) {
    try {
      const rawTmp = fs.readFileSync(TMP_DB_FILE, 'utf-8');
      const parsedTmp = JSON.parse(rawTmp);
      return {
        ...initialSeedData,
        ...parsedTmp,
      };
    } catch {
      // Fall through to bundled DB_FILE or seed data
    }
  }

  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      return {
        ...initialSeedData,
        ...parsed,
      };
    } catch (error) {
      console.error('Failed to read bundled database, falling back to seed data:', error);
      return initialSeedData;
    }
  }

  if (!IS_SERVERLESS_RO) {
    try {
      saveDatabase(initialSeedData);
    } catch {
      // Ignore write failures in read-only environments
    }
  }

  return initialSeedData;
}

export function saveDatabase(data: DatabaseSchema): void {
  const serialized = JSON.stringify(data, null, 2);

  if (!IS_SERVERLESS_RO) {
    try {
      ensureLocalDirectories();
      const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
      fs.writeFileSync(tempFile, serialized, 'utf-8');
      fs.renameSync(tempFile, DB_FILE);

      // Periodic lightweight backup (keep last 5 backups)
      try {
        const backupFile = path.join(BACKUP_DIR, `db-backup-${Date.now()}.json`);
        fs.writeFileSync(backupFile, serialized, 'utf-8');

        const files = fs.readdirSync(BACKUP_DIR)
          .filter(f => f.startsWith('db-backup-'))
          .sort()
          .reverse();

        if (files.length > 5) {
          for (const oldFile of files.slice(5)) {
            fs.unlinkSync(path.join(BACKUP_DIR, oldFile));
          }
        }
      } catch (backupError) {
        console.warn('Backup rotation note:', backupError);
      }
      return;
    } catch (err: any) {
      if (err?.code !== 'EROFS' && err?.code !== 'EACCES' && err?.code !== 'EPERM') {
        throw err;
      }
    }
  }

  // Fallback atomic write in OS temp directory on serverless / read-only filesystems
  const tempTmpFile = `${TMP_DB_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempTmpFile, serialized, 'utf-8');
  fs.renameSync(tempTmpFile, TMP_DB_FILE);
}

export function getCollection<K extends keyof DatabaseSchema>(key: K): DatabaseSchema[K] {
  const db = getDatabase();
  return db[key];
}

export function updateCollection<K extends keyof DatabaseSchema>(
  key: K,
  updatedData: DatabaseSchema[K]
): void {
  const db = getDatabase();
  db[key] = updatedData;
  saveDatabase(db);
}

// Helper queries
export function getPublishedBlogPosts() {
  const db = getDatabase();
  return db.blogPosts.filter(p => p.status === 'published');
}

export function getBlogPostBySlug(slug: string) {
  const db = getDatabase();
  return db.blogPosts.find(p => p.slug === slug);
}

export function getPublishedProjects() {
  const db = getDatabase();
  return db.projects.filter(p => p.status === 'published');
}

export function getProjectBySlug(slug: string) {
  const db = getDatabase();
  return db.projects.find(p => p.slug === slug);
}

export function getApprovedComments(postId: string) {
  const db = getDatabase();
  return db.comments.filter(c => c.postId === postId && c.status === 'approved');
}
