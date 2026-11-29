import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';

// Keep email credentials outside the tracked website settings.
if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const child = spawn(process.execPath, ['node_modules/nuxt/bin/nuxt.mjs', 'dev', ...process.argv.slice(2)], { stdio: 'inherit' });
child.on('exit', code => process.exit(code ?? 1));
