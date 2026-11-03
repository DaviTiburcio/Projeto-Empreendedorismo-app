import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nodeModules = path.join(projectRoot, 'node_modules');
const vendor = path.join(projectRoot, 'www', 'vendor');

function copyRequired(source, destination) {
  if (!fs.existsSync(source)) {
    throw new Error(`Dependência não encontrada: ${source}. Execute npm install primeiro.`);
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true, force: true });
}

// Ícones Font Awesome + seus arquivos de fonte locais.
copyRequired(
  path.join(nodeModules, '@fortawesome', 'fontawesome-free', 'css', 'all.min.css'),
  path.join(vendor, 'fontawesome', 'css', 'all.min.css')
);
copyRequired(
  path.join(nodeModules, '@fortawesome', 'fontawesome-free', 'webfonts'),
  path.join(vendor, 'fontawesome', 'webfonts')
);

// Chart.js, antes carregado por CDN.
copyRequired(
  path.join(nodeModules, 'chart.js', 'dist', 'chart.umd.min.js'),
  path.join(vendor, 'chart.umd.min.js')
);

// Fontes auto-hospedadas. O diretório "files" mantém os caminhos relativos dos CSS.
function copyFontPackage(packageName, fontName, cssFiles) {
  const packageRoot = path.join(nodeModules, ...packageName.split('/'));
  const destinationRoot = path.join(vendor, 'fonts', fontName);
  copyRequired(path.join(packageRoot, 'files'), path.join(destinationRoot, 'files'));
  for (const cssFile of cssFiles) {
    copyRequired(path.join(packageRoot, cssFile), path.join(destinationRoot, cssFile));
  }
}

copyFontPackage('@fontsource/outfit', 'outfit', [
  '300.css', '400.css', '500.css', '600.css', '700.css', '800.css'
]);
copyFontPackage('@fontsource/jetbrains-mono', 'jetbrains-mono', [
  '400.css', '700.css'
]);

console.log('Recursos locais de fontes, ícones e gráficos preparados em www/vendor/.');
