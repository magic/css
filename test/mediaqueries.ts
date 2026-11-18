import { has, type Test } from '@magic/test'

import css from '../src/index.js'

export default [
  {
    fn: () =>
      css({
        body: { color: 'orange' },
        '@media screen and (min-width: 800px)': { body: { color: 'green' } },
      }),
    expect: has.property(
      'minified',
      'body{color:orange}@media screen and (min-width:800px){body{color:green}}',
    ),
    info: 'handles media queries',
  },
] satisfies Test[]
