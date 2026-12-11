// Abre o Chromium do Playwright. Variáveis opcionais:
//   PLAYWRIGHT_DIR = pasta node_modules/playwright de algum projeto (padrão: o do diretório atual)
//   CHROMIUM_EXE   = executável do Chromium, quando a versão que o Playwright espera não está instalada
const path = require('path');
const dir = process.env.PLAYWRIGHT_DIR || path.join(process.cwd(), 'node_modules', 'playwright');
const { chromium } = require(dir);
exports.abrir = () => chromium.launch({ headless: true, ...(process.env.CHROMIUM_EXE ? { executablePath: process.env.CHROMIUM_EXE } : {}) });
