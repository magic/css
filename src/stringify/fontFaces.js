import deep from '@magic/deep'
import log from '@magic/log'
import is from '@magic/types'

import { recurseStringify } from './recurseStringify.js'

/** @type {Record<string, (url: string, family: string) => string>} */
export const fontFileTypes = {
  /** @param {string} url */
  eot: url => `src: url('${url}.eot'); src: url('${url}.eot#iefix') format('embedded-opentype')`,
  /** @param {string} url */
  woff2: url => `url('${url}.woff2') format('woff2')`,
  /** @param {string} url */
  woff: url => `url('${url}.woff') format('woff')`,
  /** @param {string} url */
  ttf: url => `url('${url}.ttf') format('truetype')`,
  /** @param {string} url @param {string} family */
  svg: (url, family) => `url('${url}.svg#${family}') format('svg')`,
}

/**
 * @param {string} name
 * @param {Record<string, any>} font
 * @returns {any}
 */
const fontV1 = (name, font) => {
  log.warn('W_DEPRECATED', 'font name', font.family, 'is declared in a deprecated way.')
  log('See: https://magic.github.io/css/#styles-webfonts for more information.')

  const {
    family,
    url: fontUrl,
    types: fontTypes = 'woff2',
    weights: fontWeights = 400,
    styles: fontStyles = 'normal',
    ...rest
  } = font

  /** @type {string} */
  let url = fontUrl
  /** @type {any[]} */
  let types = fontTypes
  /** @type {any[]} */
  let weights = fontWeights
  /** @type {any[]} */
  let styles = fontStyles

  if (!url.endsWith('/')) {
    url += '/'
  }

  if (!is.array(weights)) {
    weights = [weights]
  }

  if (!is.array(types)) {
    types = [types]
  }

  if (!is.array(styles)) {
    styles = [styles]
  }

  return weights.map(fontWeight => {
    return styles.map(fontStyle => {
      const weightStyleUrl = `${url}${family}-${fontWeight}-${fontStyle}`

      let fontString = `${name} ${recurseStringify({
        fontFamily: `'${family}'`,
        fontStyle,
        fontWeight,
        ...rest,
      })}`

      let fontFileString = 'src:'
      if (types.includes('eot')) {
        fontFileString = ''
      }

      /** @type {string[]} */
      const fontFileStrings = []
      Object.entries(fontFileTypes).map(([name, fn]) => {
        if (types.includes(name)) {
          const str = fn(weightStyleUrl, family)
          fontFileStrings.push(str)
        }
      })

      fontFileString += fontFileStrings.join(',') + ';'

      fontString = fontString.replace('}\n', `${fontFileString} }\n`)
      return fontString
    })
  })
}

/**
 * @param {string} name
 * @param {Record<string, any>} font
 * @returns {any}
 */
const fontV2 = (name, font) => {
  const { family, styles, url: fontUrl, types: fontTypes = 'woff2', ...rest } = font

  /** @type {string} */
  let url = fontUrl
  /** @type {any[]} */
  let types = fontTypes

  if (!url.endsWith('/')) {
    url += '/'
  }

  if (!is.array(types)) {
    types = [types]
  }

  const fontStrings = Object.entries(styles).map(entry => {
    const [fontStyle, weights] = entry

    return Object.entries(weights).map(([fontWeight, local]) => {
      const weightStyleUrl = `${url}${family}-${fontWeight}-${fontStyle}`

      /** @type {string[]} */
      const fontFileStrings = []

      let fontFileString = ''
      if (types.includes('eot')) {
        fontFileString = ''
      }

      /** @type {any[]} */
      const locals = local
      locals.forEach(l => {
        fontFileStrings.push(`local('${l}')`)
      })

      Object.entries(fontFileTypes).map(([name, fn]) => {
        if (types.includes(name)) {
          const str = fn(weightStyleUrl, family)
          fontFileStrings.push(str)
        }
      })

      fontFileString += fontFileStrings.join(',')

      const props = recurseStringify({
        fontFamily: `'${family}'`,
        fontStyle,
        fontWeight,
        src: fontFileString,
        ...rest,
      })

      const fontString = `${name} ${props}`

      return fontString
    })
  })

  return deep.flatten(fontStrings).join('\n')
}

/**
 * @param {{ res: string, name: string, items: any }} param0
 * @returns {any}
 */
export const fontFaces = ({ res, name, items }) => {
  if (is.array(items)) {
    /** @type {any[]} */
    const fonts = items
    const fontStrings = fonts.map(font => {
      if (is.objectNative(font.styles)) {
        return fontV2(name, font)
      } else {
        return fontV1(name, font)
      }
    })

    return deep.flatten(fontStrings).join('\n')
  } else {
    const { fontFamily, fontDir = '', fontRoot, ...rest } = items
    res = `${name} ${recurseStringify({ fontFamily: `'${fontFamily}'`, ...rest })}`

    const eotString = `src: url('${fontDir}${fontFamily}.eot');`

    const srcString = `${eotString} src: ${[
      `url('${fontDir}${fontFamily}.eot#iefix') format('embedded-opentype')`,
      `url('${fontDir}${fontFamily}.ttf') format('truetype')`,
      `url('${fontDir}${fontFamily}.woff2') format('woff2')`,
      `url('${fontDir}${fontFamily}.woff') format('woff')`,
      `url('${fontDir}${fontFamily}.svg#${fontFamily}') format('svg');`,
    ].join(', ')}`

    return res.replace('}\n', `${srcString} }\n`)
  }
}
