// Inline logos, because a remote image would make the captures depend on the network.
export const squareLogo = createLogo('<rect x="4" y="4" width="24" height="24" />')
export const roundLogo = createLogo('<circle cx="16" cy="16" r="12" />')

function createLogo(shape: string): string {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="#8AE234">${shape}</svg>`,
  )}`
}
