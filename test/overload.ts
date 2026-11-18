import type { Test } from '@magic/test'

import css from '../src/index.js'

const overload = {
  body: {
    color: ['green', 'red'],
  },
}

const overloadString = `body { color: green; color: red; }\n`

export default [
  {
    fn: css.stringify(overload, { debug: true }),
    expect: overloadString,
    info: 'overloading css properties works',
  },
] satisfies Test[]
