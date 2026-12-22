import {
  clearCommandDefinition,
  type CommandDefinition,
  findCommand,
  formatShellPath,
  normalizeCommand,
} from '@/src/Terminal/Command'

test('normalizes the spacing and the case of a command', () => {
  expect(normalizeCommand('  Blog   OPEN\tpost.md ')).toBe('blog open post.md')
})

function shellPathProvider(): Array<
  [
    string,
    string,
  ]
> {
  return [
    [
      '/',
      '~',
    ],
    [
      '/blog/',
      '~/blog',
    ],
    [
      '/blog/?compact',
      '~/blog',
    ],
    [
      '/projects/huezzle#demo',
      '~/projects/huezzle',
    ],
    [
      '/dise%C3%B1o',
      '~/diseño',
    ],
    [
      '/%E0%A4%A',
      '~/%E0%A4%A',
    ],
  ]
}

test.each(shellPathProvider())('formats the path %s as %s', (path, expected) => {
  expect(formatShellPath(path)).toBe(expected)
})

test('finds a command regardless of its case and spacing', () => {
  const blog: CommandDefinition = {
    type: 'navigation',
    command: 'blog --compact',
    url: '/blog/?compact',
    description: null,
    isPrimary: false,
    isPublic: true,
  }

  expect(
    findCommand(
      [
        clearCommandDefinition,
        blog,
      ],
      ' BLOG   --compact ',
    ),
  ).toBe(blog)
})

test('does not find a command from only a part of its text', () => {
  expect(findCommand([clearCommandDefinition], 'cle')).toBeUndefined()
})
