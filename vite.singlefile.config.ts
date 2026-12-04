import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

function embedSubseaDataPlugin(): Plugin {
  return {
    name: 'embed-subsea-json-data',
    transformIndexHtml(html) {
      const dataDir = path.resolve(process.cwd(), 'public', 'data');
      const constituents = JSON.parse(
        fs.readFileSync(path.join(dataDir, 'constituents.json'), 'utf-8')
      );
      const backtestResults = JSON.parse(
        fs.readFileSync(path.join(dataDir, 'backtest_results.json'), 'utf-8')
      );
      const quantInputs = JSON.parse(
        fs.readFileSync(path.join(dataDir, 'quant_inputs.json'), 'utf-8')
      );
      const auditLog = JSON.parse(
        fs.readFileSync(path.join(dataDir, 'data_audit_log.json'), 'utf-8')
      );

      const payloadJson = JSON.stringify({
        constituents,
        backtestResults,
        quantInputs,
        auditLog,
      }).replace(/</g, '\\u003c');

      const inlineScript = `<script>window.__SUBSEA_EMBEDDED_DATA__ = ${payloadJson};</script>`;
      return html.replace('</head>', `${inlineScript}\n  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), embedSubseaDataPlugin(), viteSingleFile()],
  build: {
    outDir: 'dist-singlefile',
    emptyOutDir: true,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
  },
});
