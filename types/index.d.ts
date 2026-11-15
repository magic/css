export default css
declare function css(
  style: any,
  opts: any,
): Promise<
  | false
  | {
      css: string
      classes: any
      ids: any
      selectors: any
      parsed: [any, any][]
      minified: any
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
declare function classes(style: any, opts: any): any
import selectors from './selectors.js'
declare function ids(style: any, opts: any): any
