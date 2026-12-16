import { Chalk } from 'chalk'
import boxen from 'boxen'
import { writeFileSync } from 'node:fs'
import { stripVTControlCharacters as strip } from 'node:util'

// Pin basic 16-color output so the card doesn't depend on the terminal it was built in
const chalk = new Chalk({ level: 1 })
const muted = chalk.dim.white
const link = (base, path) => muted(base) + chalk.blue(path)

// Groups of [label, value] rows, separated by a blank line
const groups = [
  [
    ['Work', chalk.cyan('Staff Software Engineer at ZenBusiness')],
    ['LinkedIn', link('https://linkedin.com/in/', 'jonathanwagoner')],
    ['Web', link('https://', 'itsjwags.com')],
    ['GitHub', link('https://github.com/', 'itsjwags')],
    ['X', link('https://x.com/', 'itsjwags')]
  ],
  [
    ['Card', chalk.magenta('npx itsjwags')]
  ]
]

// Right-align labels to the longest one
const labelWidth = Math.max(...groups.flat().map(([label]) => label.length)) + 1
const body = groups
  .map((rows) => rows.map(([label, value]) => `${muted(`${label}:`.padStart(labelWidth))}  ${value}`).join('\n'))
  .join('\n\n')

// Center the heading over the body
const heading = `${chalk.white('Jonathan Wagoner')} ~ ${chalk.white('itsjwags')}`
const bodyWidth = Math.max(...strip(body).split('\n').map((line) => line.length))
const indent = ' '.repeat(Math.floor((bodyWidth - strip(heading).length) / 2))

// Color the border with our pinned chalk (boxen's borderColor would use its own, unpinned instance)
const card = chalk.cyan(boxen(`${indent}${heading}\n\n${body}`, {
  padding: 1,
  margin: 1,
  borderStyle: 'double'
}))

writeFileSync(new URL('./bin/output', import.meta.url), card)
