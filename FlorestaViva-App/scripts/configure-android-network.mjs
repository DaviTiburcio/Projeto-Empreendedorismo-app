import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidRoot = path.join(projectRoot, 'android');
const manifestPath = path.join(androidRoot, 'app', 'src', 'main', 'AndroidManifest.xml');
const xmlDir = path.join(androidRoot, 'app', 'src', 'main', 'res', 'xml');
const networkConfigPath = path.join(xmlDir, 'network_security_config.xml');

if (!fs.existsSync(manifestPath)) {
  throw new Error('AndroidManifest.xml não encontrado. Execute primeiro npm run cap:add:android.');
}

fs.mkdirSync(xmlDir, { recursive: true });
fs.writeFileSync(networkConfigPath, `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="false">192.168.4.1</domain>
    </domain-config>
</network-security-config>
`, 'utf8');

let manifest = fs.readFileSync(manifestPath, 'utf8');
if (!/android:name=["']android\.permission\.INTERNET["']/.test(manifest)) {
  manifest = manifest.replace(/<application\b/, '    <uses-permission android:name="android.permission.INTERNET" />\n\n    <application');
}

const appStart = manifest.indexOf('<application');
if (appStart < 0) throw new Error('Tag <application> não encontrada no AndroidManifest.xml.');
const appEnd = manifest.indexOf('>', appStart);
if (appEnd < 0) throw new Error('Abertura da tag <application> está inválida.');
let appTag = manifest.slice(appStart, appEnd + 1);
const networkAttr = 'android:networkSecurityConfig="@xml/network_security_config"';
if (/android:networkSecurityConfig=["'][^"']*["']/.test(appTag)) {
  appTag = appTag.replace(/android:networkSecurityConfig=["'][^"']*["']/, networkAttr);
} else {
  appTag = appTag.replace(/>$/, ` ${networkAttr}>`);
}
manifest = manifest.slice(0, appStart) + appTag + manifest.slice(appEnd + 1);
fs.writeFileSync(manifestPath, manifest, 'utf8');

console.log('Configuração Android aplicada: HTTP permitido somente para 192.168.4.1.');
