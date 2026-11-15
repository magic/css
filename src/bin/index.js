#!/usr/bin/env node

import path from 'path'

import cli from '@magic/cli'
import fs from '@magic/fs'
import log from '@magic/log'

import css from '../index.js'

const cwd = process.cwd()

const { args, commands } = cli({
  commands: ['full', 'parse', 'stringify'],
  options: [
    ['--in', '--i', '-i'],
    ['--out', '--o', '-o'],
    ['--minified', '--m', '-m'],
  ],
  single: ['--in', '--out', '--minified'],
  help: {
    name: '@magic/css',
    header: 'css in js pipeline.',
    commands: {
      full: 'get a full result object.',
      parse: 'convert css in js to an array of key value pairs',
      stringify: 'convert css in js to css',
    },
    options: {
      '--in': 'directory with index.js (or index.ts) that has a css in js object as default export',
      '--out': 'directory to write output files to. omit to print to stdout',
      '--minified': 'output minified css',
    },
    example: `
mcss parse --in ./css --out ./css
mcss stringify --in ./styles --out ./css
`.trim(),
  },
})

/**
 * @param {string} style
 */
const logResult = style => log.success('mcss output', `\n\n${style}\n`)

/**
 * @param {{ args: any, commands: any, style: string }} param0
 * @returns {Promise<void>}
 */
const maybeWrite = async ({ args, commands, style }) => {
  const outFile = commands.stringify ? 'main.css' : 'theme.js'

  if (args.out) {
    if (!path.isAbsolute(args.out)) {
      args.out = path.join(cwd, args.out)
    }

    if (!args.out.endsWith('.css') && !args.out.endsWith('.js')) {
      args.out = path.join(args.out, outFile)
    }

    const dirname = path.dirname(args.out)
    await fs.mkdirp(dirname)

    await fs.writeFile(args.out, style)
  } else {
    logResult(style)
  }

  log.success('mcss is done.')
}

const run = async () => {
  if (!args.in) {
    args.in = cwd
    log.info('--in not specified, using process.cwd()', args.in)
  } else if (!path.isAbsolute(args.in)) {
    args.in = path.join(cwd, args.in)
  }

  if (!args.in.endsWith('index.js') && !args.in.endsWith('index.ts')) {
    // prefer index.js, fall back to index.ts (supported by node >= 22.18 via type stripping)
    const jsTheme = path.join(args.in, 'index.js')
    args.in = (await fs.exists(jsTheme)) ? jsTheme : path.join(args.in, 'index.ts')
  }

  const { default: theme } = await import(args.in)

  const result = await css(theme)

  if (!result) {
    log.error('EMPTY_THEME', 'The theme is empty, there is no css to generate.')
    return
  }

  if (commands.full) {
    const style = JSON.stringify(result, null, 2)
    maybeWrite({ args, commands, style })
  } else if (commands.stringify) {
    const style = Object.prototype.hasOwnProperty.call(args, 'minified')
      ? result.minified
      : result.css
    maybeWrite({ args, commands, style })
  } else if (commands.parse) {
    const style = JSON.stringify(result.parsed, null, 2)
    maybeWrite({ args, commands, style })
  } else {
    log.error('MISSING_COMMAND', 'Either parse, stringify or full are required.')
  }
}

run()
