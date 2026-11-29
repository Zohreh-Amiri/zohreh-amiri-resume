const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const uploadsDir = path.join(rootDir, 'public', 'uploads');
const backupsRootDir = path.join(rootDir, 'data', 'backups');

function restoreBackup(targetSnapshot) {
  if (!fs.existsSync(backupsRootDir)) {
    console.error('Error: No backups directory found at', backupsRootDir);
    process.exit(1);
  }

  let folderToRestore = targetSnapshot;

  if (!folderToRestore) {
    // Find latest snapshot
    const snapshots = fs.readdirSync(backupsRootDir)
      .filter(f => f.startsWith('snapshot-') && fs.statSync(path.join(backupsRootDir, f)).isDirectory())
      .sort()
      .reverse();

    if (snapshots.length === 0) {
      console.error('Error: No snapshot directories found.');
      process.exit(1);
    }
    folderToRestore = path.join(backupsRootDir, snapshots[0]);
    console.log(`Selecting latest snapshot: ${snapshots[0]}`);
  } else if (!path.isAbsolute(folderToRestore)) {
    folderToRestore = path.join(backupsRootDir, folderToRestore);
  }

  if (!fs.existsSync(folderToRestore)) {
    console.error(`Error: Snapshot folder does not exist: ${folderToRestore}`);
    process.exit(1);
  }

  // 1. Restore Database
  const backupDb = path.join(folderToRestore, 'db.json');
  if (fs.existsSync(backupDb)) {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    fs.copyFileSync(backupDb, path.join(dataDir, 'db.json'));
    console.log('✓ Restored data/db.json');
  }

  // 2. Restore Uploads
  const backupUploads = path.join(folderToRestore, 'uploads');
  if (fs.existsSync(backupUploads)) {
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
    const files = fs.readdirSync(backupUploads);
    for (const f of files) {
      fs.copyFileSync(path.join(backupUploads, f), path.join(uploadsDir, f));
    }
    console.log(`✓ Restored ${files.length} media files into public/uploads/`);
  }

  console.log(`\nRestore operation completed from: ${folderToRestore}\n`);
}

const arg = process.argv[2];
restoreBackup(arg);
