import postcss from 'postcss'
import autoprefixer from 'autoprefixer'

import parse from '../parse/index.js'
import recurseStringify from './recurseStringify.js'

import { fontFaces } from './fontFaces.js'

/**
 * @param {{ name: string; items: any; plugins: any }} param0
 * @returns {string}
 */
const keyframes = ({ name, items, plugins }) => `${name} { ${recurseStringify(items, plugins)} }\n`
/**
 * @param {{ name: string; items: any; plugins: any }} param0
 * @returns {string}
 */
const mediaqueries = ({ name, items, plugins }) =>
  `${name} { ${recurseStringify(items, plugins)} }\n`

/*
 * stringify the styles css object into a valid css string.
 */
/**
 * @param {any} styles
 * @param {Record<string, any>} [opts]
 * @returns {Promise<string>}
 */
const stringify = async (styles, opts = {}) => {
  const { plugins = {} } = opts

  plugins.stringify = {
    '@font-face': fontFaces,
    '@keyframes': keyframes,
    '@media': mediaqueries,
    ...plugins.stringify,
  }

  const parsed = parse(styles, opts)

  const stringified = recurseStringify(parsed, plugins.stringify, opts)

  /*
   * test the resulting css using postcss and autoprefix vendors where needed.
   */
  const result = await postcss([autoprefixer]).process(stringified, { from: undefined })

  result.warnings().forEach(warn => {
    console.warn(warn.toString())
  })

  return result.css
}

export default stringify
