const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const uploadsDir = path.join(rootDir, 'public', 'uploads');
const backupsRootDir = path.join(rootDir, 'data', 'backups');

function createBackup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFolder = path.join(backupsRootDir, `snapshot-${timestamp}`);

  if (!fs.existsSync(backupFolder)) {
    fs.mkdirSync(backupFolder, { recursive: true });
  }

  // 1. Backup Database JSON
  const dbFile = path.join(dataDir, 'db.json');
  if (fs.existsSync(dbFile)) {
    fs.copyFileSync(dbFile, path.join(backupFolder, 'db.json'));
    console.log('✓ Database snapshot created: db.json');
  } else {
    console.warn('! db.json not found to backup.');
  }

  // 2. Backup Uploaded Media
  const backupUploadsFolder = path.join(backupFolder, 'uploads');
  if (fs.existsSync(uploadsDir)) {
    fs.mkdirSync(backupUploadsFolder, { recursive: true });
    const files = fs.readdirSync(uploadsDir);
    for (const f of files) {
      const src = path.join(uploadsDir, f);
      const dst = path.join(backupUploadsFolder, f);
      if (fs.statSync(src).isFile()) {
        fs.copyFileSync(src, dst);
      }
    }
    console.log(`✓ Media files snapshot created (${files.length} items)`);
  }

  // 3. Backup Manifest
  const manifest = {
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    owner: 'Zohreh Amiri Sardari',
    mediaCount: fs.existsSync(uploadsDir) ? fs.readdirSync(uploadsDir).length : 0,
  };
  fs.writeFileSync(path.join(backupFolder, 'manifest.json'), JSON.stringify(manifest, null, 2));

  console.log(`\n========================================`);
  console.log(`Backup completed successfully at:`);
  console.log(backupFolder);
  console.log(`========================================\n`);
}

createBackup();
