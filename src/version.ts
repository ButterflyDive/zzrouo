// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { readFileSync } from 'node:fs';

export const PACKAGE_INFO = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
) as { name: string; version: string; description: string };
export const PACKAGE_VERSION = PACKAGE_INFO.version;
