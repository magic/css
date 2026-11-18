import { has, type Test } from '@magic/test'

import css from '../src/index.js'

const styleFunction = (opts: { color: string }) => ({
  body: {
    color: opts.color,
  },
})

const expect = 'body { color: green; }\n'

export default [
  {
    fn: css(styleFunction, { color: 'green' }),
    expect: has.property('css', expect),
    info: 'can handle styles that are functions',
  },
] satisfies Test[]
