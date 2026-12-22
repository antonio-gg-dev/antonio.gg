import svgLoader from 'vite-svg-loader'
import { type Plugin } from 'vite'

/**
 * Inlines the SVG files imported with `?component` as Vue components.
 * SVGO only cleans what breaks inlining: the geometry of the files stays untouched.
 *
 * VitePress bundles its own Vite version, so the return type keeps only what both versions share.
 */
export function createSvgLoader(): Pick<Plugin, 'name' | 'enforce'> {
  return svgLoader({
    defaultImport: 'url',
    svgoConfig: {
      plugins: [
        'removeXMLProcInst',
        'cleanupIds',
        {
          name: 'addAttributesToSVGElement',
          params: { attributes: [{ fill: 'currentColor' }] },
        },
      ],
    },
  })
}
