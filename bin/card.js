#!/usr/bin/env node

import { readFileSync } from 'node:fs'

console.log(readFileSync(new URL('./output', import.meta.url), 'utf8'))
