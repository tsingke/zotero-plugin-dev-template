/**
 * scripts/release.mjs — 自动发布脚本
 *
 * 1. 构建生产版本
 * 2. 打包为 XPI
 * 3. 生成 update.json
 * 4. 可选：创建 GitHub Release
 *
 * 用法：
 *   node scripts/release.mjs        # 打包 XPI + 生成 update.json
 *   node scripts/release.mjs --publish  # 同时发布 GitHub Release
 */

import { execSync } from 'child_process';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf-8'));
const manifest = JSON.parse(
  readFileSync(resolve(ROOT, 'addon/manifest.json'), 'utf-8')
);

const VERSION = pkg.version;
const PLUGIN_ID = manifest.applications.zotero.id;
const XPI_NAME = `my-plugin-${VERSION}.xpi`;
const DIST_DIR = resolve(ROOT, 'dist');

async function main() {
  console.log(`\n🔨 发布 My Plugin v${VERSION}\n`);

  // 1. 生产构建
  console.log('📦 Step 1: Building...');
  execSync('node scripts/build.mjs', { cwd: ROOT, stdio: 'inherit' });

  // 2. 确保 dist 目录存在
  if (!existsSync(DIST_DIR)) {
    execSync(`mkdir -p "${DIST_DIR}"`, { cwd: ROOT });
  }

  // 3. 打包 XPI（ZIP 格式）
  console.log(`📦 Step 2: Packaging ${XPI_NAME}...`);
  execSync(
    `cd addon && zip -r "${resolve(DIST_DIR, XPI_NAME)}" . -x "*.DS_Store"`,
    { stdio: 'inherit' }
  );

  // 4. 计算 SHA-256 哈希
  console.log('🔐 Step 3: Computing hash...');
  const hash = execSync(`shasum -a 256 "${resolve(DIST_DIR, XPI_NAME)}"`, {
    encoding: 'utf-8',
    cwd: ROOT,
  }).split(' ')[0];
  console.log(`   SHA-256: ${hash}`);

  // 5. 生成 update.json
  console.log('📝 Step 4: Generating update.json...');
  const updateJson = {
    addons: {
      [PLUGIN_ID]: {
        updates: [
          {
            version: VERSION,
            update_link: `https://github.com/your-name/my-zotero-plugin/releases/download/v${VERSION}/${XPI_NAME}`,
            update_hash: `sha256:${hash}`,
            applications: {
              zotero: {
                strict_min_version: '7.0',
                strict_max_version: '10.*',
              },
            },
          },
        ],
      },
    },
  };
  writeFileSync(
    resolve(DIST_DIR, 'update.json'),
    JSON.stringify(updateJson, null, 2)
  );

  // 6. 复制到 addon/ 根目录（供开发环境使用）
  writeFileSync(
    resolve(ROOT, 'update.json'),
    JSON.stringify(updateJson, null, 2)
  );

  console.log(`\n✅ 发布完成！`);

  // 可选：发布到 GitHub
  if (process.argv.includes('--publish')) {
    console.log('\n🚀 Step 5: Publishing to GitHub...');
    execSync(
      `gh release create v${VERSION} "${resolve(DIST_DIR, XPI_NAME)}" "${resolve(DIST_DIR, 'update.json')}" --generate-notes`,
      { cwd: ROOT, stdio: 'inherit' }
    );
    console.log('✅ Published to GitHub!');
  }

  console.log(`\n📋 输出文件：`);
  console.log(`   ${resolve(DIST_DIR, XPI_NAME)}`);
  console.log(`   ${resolve(DIST_DIR, 'update.json')}`);
  console.log(`   ${resolve(ROOT, 'update.json')} (dev 用)`);
  console.log(`\n📌 更新 URL：${updateJson.addons[PLUGIN_ID].updates[0].update_link}`);
}

main().catch((e) => {
  console.error('Release failed:', e);
  process.exit(1);
});
