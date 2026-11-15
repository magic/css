import { has, is, type Test } from '@magic/test'

import css from '../src/index.js'

const color = 'green'

const testObj = {
  color,
  p: { color },
  '.nestedClass': { color },
  '&.addedClass': { color },
  '#nestedId': { color },
  '&#addedId': { color },
}

const styleObject = {
  div: testObj,
  '.topLvl': testObj,
  '#topLvl': testObj,
}

const parsed = css.classes(styleObject)

export default [
  { fn: () => css.classes, expect: is.fn, info: 'css.classes is a function' },
  { fn: parsed, expect: has.not.includes('div'), info: 'top level html tags exist' },
  { fn: parsed, expect: has.includes('.topLvl'), info: 'top level css classes exist' },
  { fn: parsed, expect: has.not.includes('#topLvl'), info: 'top level css ids exist' },

  { fn: parsed, expect: has.not.includes('div p'), info: 'nested p in div tags exists' },
  { fn: parsed, expect: has.includes('.topLvl p'), info: 'nested p in class works' },
  { fn: parsed, expect: has.not.includes('#topLvl p'), info: 'nested p in id works' },

  {
    fn: parsed,
    expect: has.includes('.topLvl.addedClass'),
    info: 'added class in class exists',
  },
  {
    fn: parsed,
    expect: has.includes('.topLvl .nestedClass'),
    info: 'nested class in class exists',
  },
  { fn: parsed, expect: has.includes('.topLvl#addedId'), info: 'added id in class exists' },
  { fn: parsed, expect: has.includes('.topLvl #nestedId'), info: 'nested id in class exists' },

  {
    fn: parsed,
    expect: has.not.includes('#topLvl.addedClass'),
    info: 'added class in class exists',
  },
  {
    fn: parsed,
    expect: has.not.includes('#topLvl .nestedClass'),
    info: 'nested class in class exists',
  },
  { fn: parsed, expect: has.not.includes('#topLvl#addedId'), info: 'added id in class exists' },
  { fn: parsed, expect: has.not.includes('#topLvl #nestedId'), info: 'nested id in class exists' },
] satisfies Test[]
