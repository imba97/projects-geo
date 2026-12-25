// VitePress clean URLs use a directory only for index.md.
export function pageRoute(relativePath: string): string {
  const path = relativePath.replaceAll('\\', '/').replace(/\.md$/, '')
  return '/' + path.replace(/(^|\/)index$/, '$1')
}
