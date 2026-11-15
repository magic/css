import is from '@magic/types'

import parse from './parse/index.js'
import stringify from './stringify/index.js'
import write from './write.js'
import minify from './minify.js'
import selectors from './selectors.js'

/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {any}
 */
const classes = (style, opts) => selectors(style, opts).filter(f => f.startsWith('.'))
/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {any}
 */
const ids = (style, opts) => selectors(style, opts).filter(f => f.startsWith('#'))

/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {Promise<false | { css: string; classes: any; ids: any; selectors: any; parsed: [any, any][]; minified: string }>}
 */
const css = async (style, opts) => {
  if (is.function(style)) {
    style = style(opts)
  }

  if (is.empty(style)) {
    return false
  }

  const css = await stringify(style, opts)

  return {
    css,
    classes: classes(style, opts),
    ids: ids(style, opts),
    selectors: selectors(style, opts),
    parsed: parse(style, opts),
    minified: minify(css),
  }
}

css.parse = parse
css.stringify = stringify
css.write = write
css.minify = minify
css.classes = classes
css.selectors = selectors
css.ids = ids

export default css
