export namespace fontFileTypes {
  function eot(url: any): string
  function woff2(url: any): string
  function woff(url: any): string
  function ttf(url: any): string
  function svg(url: any, family: any): string
}
export function fontFaces({ res, name, items }: { res: any; name: any; items: any }): any
