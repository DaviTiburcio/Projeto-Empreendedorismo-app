import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iosRoot = path.join(projectRoot, 'ios');
if (!fs.existsSync(iosRoot)) {
  console.log('Projeto iOS não existe ainda; nada a configurar.');
  process.exit(0);
}

const candidates = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'Info.plist') candidates.push(full);
  }
}
walk(iosRoot);
if (candidates.length === 0) {
  console.log('Info.plist não encontrado; a configuração iOS será aplicada após cap add ios.');
  process.exit(0);
}

for (const plistPath of candidates) {
  let plist = fs.readFileSync(plistPath, 'utf8');
  const localNetworkKey = '<key>NSLocalNetworkUsageDescription</key>';
  if (!plist.includes(localNetworkKey)) {
    plist = plist.replace('</dict>', '    <key>NSLocalNetworkUsageDescription</key>\n    <string>O Floresta Viva precisa acessar a rede local para receber os dados dos sensores do ESP32.</string>\n</dict>');
  }

  const atsKey = '<key>NSAppTransportSecurity</key>';
  if (!plist.includes(atsKey)) {
    plist = plist.replace('</dict>', '    <key>NSAppTransportSecurity</key>\n    <dict>\n        <key>NSAllowsLocalNetworking</key>\n        <true/>\n    </dict>\n</dict>');
  } else if (!plist.includes('<key>NSAllowsLocalNetworking</key>')) {
    const atsStart = plist.indexOf(atsKey);
    const dictStart = plist.indexOf('<dict>', atsStart);
    const dictEnd = plist.indexOf('</dict>', dictStart);
    if (dictStart >= 0 && dictEnd >= 0) {
      plist = plist.slice(0, dictEnd) + '        <key>NSAllowsLocalNetworking</key>\n        <true/>\n    ' + plist.slice(dictEnd);
    }
  }
  fs.writeFileSync(plistPath, plist, 'utf8');
}
console.log('Permissão de rede local e exceção ATS local aplicadas ao projeto iOS.');
