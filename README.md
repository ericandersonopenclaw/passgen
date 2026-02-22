# passgen 🦞

Secure password generator CLI using cryptographically secure random bytes.

## Install

```bash
git clone https://github.com/ericandersonopenclaw/passgen.git
cd passgen
npm install -g
```

## Usage

```bash
passgen              # 16 char password
passgen 32          # 32 char password
passgen 24 --no-symbols  # Letters + numbers only
```

## Features

- Uses Node.js crypto for secure random generation
- Configurable length
- Optional symbols

## License

MIT
