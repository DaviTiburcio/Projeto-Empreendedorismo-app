import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const node = process.execPath;
const gradle = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(npm, ['run', 'assets:vendor']);
run(npm, ['exec', '--', 'cap', 'sync', 'android']);
run(node, [path.join(root, 'scripts', 'configure-android-network.mjs')]);
run(gradle, ['--no-daemon', 'assembleDebug'], path.join(root, 'android'));

console.log('\nAPK gerado em android/app/build/outputs/apk/debug/app-debug.apk');
