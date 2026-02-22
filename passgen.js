#!/usr/bin/env node
/**
 * passgen - Secure password generator
 * Usage: passgen [length]
 */

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`passgen 🦞 - Secure password generator

Usage: passgen [length] [options]

Options:
  -n, --no-symbols  Generate without symbols
  -h, --help        Show this help

Examples:
  passgen           # 16 char password
  passgen 32       # 32 char password
  passgen 24 --no-symbols  # Letters + numbers only
`);
  process.exit(0);
}

const length = parseInt(args[0]) || 16;
const useSymbols = !args.includes('-n') && !args.includes('--no-symbols');

const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

let chars = letters + numbers;
if (useSymbols) chars += symbols;

const crypto = require('crypto');
const password = Array.from(crypto.randomFillSync(Buffer.alloc(length)), 
  byte => chars[byte % chars.length]).join('');

console.log(`🔐 Generated ${length}-character password:\n`);
console.log(password);
console.log('\n' + (useSymbols ? '� letters + numbers + symbols' : '� letters + numbers'));
