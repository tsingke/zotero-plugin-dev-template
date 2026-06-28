/**
 * scripts/build.mjs — esbuild 构建脚本
 *
 * 将 src/ 下的 TypeScript 源文件编译打包为单个 JS 文件，
 * 输出到 addon/content/plugin.js，供 bootstrap.js 加载。
 *
 * 用法：
 *   node scripts/build.mjs          # 生产构建
 *   node scripts/build.mjs --dev    # 开发构建（含 sourcemap）
 */

import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, statSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf-8'));

const isDev = process.argv.includes('--dev');

async function main() {
  const start = Date.now();

  const result = await esbuild.build({
    entryPoints: [resolve(ROOT, 'src/index.ts')],
    outfile: resolve(ROOT, 'addon/content/plugin.js'),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    sourcemap: isDev ? 'inline' : false,
    minify: !isDev,
    treeShaking: true,
    legalComments: 'inline',
    // zotero-types 的类型定义仅供 TS 编译用，不实际导入运行时包
    external: [],
  });

  if (result.errors.length) {
    console.error('Build failed:', result.errors);
    process.exit(1);
  }

  // 生成构建信息文件
  const buildInfo = {
    version: pkg.version,
    buildTime: new Date().toISOString(),
    mode: isDev ? 'development' : 'production',
  };
  writeFileSync(
    resolve(ROOT, 'addon/content/build-info.json'),
    JSON.stringify(buildInfo, null, 2)
  );

  const elapsed = Date.now() - start;
  const stats = statSync(resolve(ROOT, 'addon/content/plugin.js'));
  console.log(`✓ Build complete (${isDev ? 'dev' : 'production'}) — ${elapsed}ms`);
  console.log(`  Output: addon/content/plugin.js (${formatSize(stats.size)})`);
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

main().catch((e) => {
  console.error('Build failed:', e);
  process.exit(1);
});
