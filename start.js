// start.js
const { execSync } = require('child_process');

console.log('Installing dependencies with pnpm...');
// 尝试使用 pnpm，如果面板没有，回退到 npm
try {
  execSync('pnpm install', { stdio: 'inherit' });
} catch (e) {
  console.log('pnpm not found, trying npx pnpm...');
  execSync('npx pnpm install', { stdio: 'inherit' });
}

console.log('Building shared package...');
execSync('pnpm --filter @tanktrouble/shared build', { stdio: 'inherit' });

console.log('Starting server...');
execSync('pnpm --filter @tanktrouble/server dev', { stdio: 'inherit' });