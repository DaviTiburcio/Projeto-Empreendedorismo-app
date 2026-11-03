import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const node = process.execPath;

for (const [platform, script] of [
  ['android', 'configure-android-network.mjs'],
  ['ios', 'configure-ios-network.mjs']
]) {
  const platformDir = path.join(root, platform);
  if (!fs.existsSync(platformDir)) continue;

  const result = spawnSync(node, [path.join(root, 'scripts', script)], {
    cwd: root,
    stdio: 'inherit'
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
