import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const modules = process.env.PETCARE_AUDIT_MODULES;
const auditRequire = modules ? createRequire(path.join(modules, '..', 'package.json')) : require;
const lighthouse = (await import(pathToFileURL(auditRequire.resolve('lighthouse')).href)).default;
const chromeLauncher = createRequire(auditRequire.resolve('lighthouse'))('chrome-launcher');
const root = process.cwd();
const output = path.join(root, 'e8-validador/lighthouse');
fs.mkdirSync(output, { recursive: true });
const pages = ['index', 'servicos', 'produtos', 'artigo', 'contacto', 'sobre'];
const server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
    fs.readFile(file, (error, data) => {
        if (error) return res.writeHead(404).end();
        const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };
        res.setHeader('Content-Type', (types[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8');
        res.end(data);
    });
});

let chrome;
try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    console.log(`Lighthouse móvel: ${base}`);
    chrome = await chromeLauncher.launch({
        chromePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
        chromeFlags: ['--headless=new', '--no-first-run', '--no-default-browser-check']
    });
    const summaries = [];
    for (const name of pages) {
        const result = await lighthouse(`${base}/${name}.html`, {
            port: chrome.port,
            formFactor: 'mobile',
            onlyCategories: ['accessibility', 'seo'],
            output: ['json', 'html'],
            locale: 'pt-PT',
            logLevel: 'error'
        });
        const report = result.lhr;
        if (report.runtimeError) throw new Error(JSON.stringify(report.runtimeError));
        if (report.configSettings.formFactor !== 'mobile') throw new Error('Auditoria fora do modo móvel.');
        fs.writeFileSync(path.join(output, `${name}.json`), result.report[0]);
        fs.writeFileSync(path.join(output, `${name}.html`), result.report[1]);
        const summary = {
            pagina: `${name}.html`,
            ferramenta: 'Lighthouse',
            versao: report.lighthouseVersion,
            modo: report.configSettings.formFactor,
            data: report.fetchTime,
            acessibilidade: report.categories.accessibility.score * 100,
            seo: report.categories.seo.score * 100,
            sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(root, `${name}.html`))).digest('hex'),
            falhas: Object.entries(report.audits).filter(([, audit]) => audit.score !== null && audit.score < 1).map(([id, audit]) => ({ id, titulo: audit.title, pontuacao: audit.score })),
            relatorio: `lighthouse/${name}.html`
        };
        summaries.push(summary);
        console.log(JSON.stringify(summary));
    }
    fs.writeFileSync(path.join(root, 'e8-validador/lighthouse-resumo.json'), JSON.stringify(summaries, null, 2) + '\n');
    if (summaries.some(result => result.acessibilidade < 90 || result.seo < 90)) process.exitCode = 1;
} finally {
    if (chrome) await chrome.kill();
    await new Promise(resolve => server.close(resolve));
}
