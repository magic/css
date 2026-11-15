import is from '@magic/types'
import deep from '@magic/deep'

import parse from './parse/index.js'

/**
 * @param {any} mod
 * @returns {any}
 */
const recurseSelectors = mod => {
  let res

  if (is.array(mod)) {
    res = mod.map(recurseSelectors)
  } else if (!is.obj(mod)) {
    res = mod
  }

  return deep.flatten(res).filter(a => a)
}

/**
 * @param {any} styles
 * @param {Record<string, any>} [opts]
 * @returns {string[]}
 */
const selectors = (styles, opts = {}) => {
  const parsed = parse(styles, opts)
  return recurseSelectors(parsed)
}

export default selectors
