export default css
/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {Promise<false | { css: string; classes: any; ids: any; selectors: any; parsed: [any, any][]; minified: string }>}
 */
declare function css(
  style: any,
  opts?: Record<string, any>,
): Promise<
  | false
  | {
      css: string
      classes: any
      ids: any
      selectors: any
      parsed: [any, any][]
      minified: string
    }
>
declare namespace css {
  export { parse }
  export { stringify }
  export { write }
  export { minify }
  export { classes }
  export { selectors }
  export { ids }
}
import parse from './parse/index.js'
import stringify from './stringify/index.js'
import write from './write.js'
import minify from './minify.js'
/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {any}
 */
declare function classes(style: any, opts?: Record<string, any>): any
import selectors from './selectors.js'
/**
 * @param {any} style
 * @param {Record<string, any>} [opts]
 * @returns {any}
 */
declare function ids(style: any, opts?: Record<string, any>): any
