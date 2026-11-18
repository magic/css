import { has, type Test } from '@magic/test'

import css from '../src/index.js'

const keyframes = {
  '@keyframes testAnim': {
    from: {
      opacity: 0,
    },
    to: {
      opacity: 0,
    },
  },
}

const expectCss = '@keyframes testAnim { from { opacity: 0; }\n to { opacity: 0; }\n }\n'

const expectMinified = '@keyframes testAnim{from{opacity:0}to{opacity:0}}'

export default [
  {
    fn: css(keyframes),
    expect: has.property('css', expectCss),
    info: 'can handle keyframes and outputs correct css',
  },
  {
    fn: css(keyframes),
    expect: has.property('minified', expectMinified),
    info: 'can handle keyframes and outputs correct minified css',
  },
] satisfies Test[]
